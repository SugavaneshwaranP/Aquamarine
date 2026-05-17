'use client';

import React, { useLayoutEffect, useRef, useCallback } from 'react';
import type { ReactNode } from 'react';

export interface ScrollStackItemProps {
  itemClassName?: string;
  children: ReactNode;
}

export const ScrollStackItem: React.FC<ScrollStackItemProps> = ({ children, itemClassName = '' }) => (
  <div
    className={`scroll-stack-card relative w-full min-h-screen origin-top rounded-t-[60px] md:rounded-t-[100px] shadow-[0_-20px_50px_rgba(0,0,0,0.3)] overflow-hidden pb-[100vh] ${itemClassName}`.trim()}
    style={{
      willChange: 'transform, filter, opacity',
      backfaceVisibility: 'hidden',
    }}
  >
    {children}
  </div>
);

interface ScrollStackProps {
  className?: string;
  children: ReactNode;
  itemScale?: number;
  baseScale?: number;
  blurAmount?: number;
  onStackComplete?: () => void;
}

const ScrollStack: React.FC<ScrollStackProps> = ({
  children,
  className = '',
  baseScale = 0.92,
  blurAmount = 4,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLElement[]>([]);
  const positionsRef = useRef<{ top: number; height: number }[]>([]);
  const rafRef = useRef<number | null>(null);

  const updateTransforms = useCallback(() => {
    if (!cardsRef.current.length) return;

    const scrollTop = window.scrollY;
    const vh = window.innerHeight;

    cardsRef.current.forEach((card, i) => {
      const pos = positionsRef.current[i];
      if (!pos) return;

      const triggerStart = pos.top;
      
      let translateY = 0;
      let scale = 1;
      let blur = 0;

      if (scrollTop > triggerStart) {
        // Pin this card at the top
        translateY = scrollTop - triggerStart;
        
        // Calculate how much this card is "covered" by the ones coming after it
        for (let j = i + 1; j < cardsRef.current.length; j++) {
           const nextPos = positionsRef.current[j];
           if (scrollTop > nextPos.top) {
              const progressCovered = Math.min(1, (scrollTop - nextPos.top) / vh);
              scale -= progressCovered * (1 - baseScale) * (1 / (cardsRef.current.length - i));
              blur += progressCovered * blurAmount * (1 / (cardsRef.current.length - i));
           }
        }
      }

      // ── PERFORMANCE OPTIMIZATION: Only rewrite style strings if values meaningfully changed ──
      const finalTranslateY = Math.round(translateY);
      const finalScale = parseFloat(Math.max(baseScale, scale).toFixed(4));
      const finalBlur = parseFloat(blur.toFixed(2));

      const transformStr = `translate3d(0px, ${finalTranslateY}px, 0px) scale(${finalScale})`;
      if (card.style.transform !== transformStr) {
        card.style.transform = transformStr;
      }

      const filterStr = finalBlur > 0.1 ? `blur(${finalBlur}px)` : 'none';
      if (card.style.filter !== filterStr) {
        card.style.filter = filterStr;
      }

      const zIndexStr = `${cardsRef.current.length + i}`;
      if (card.style.zIndex !== zIndexStr) {
        card.style.zIndex = zIndexStr;
      }
    });
  }, [baseScale, blurAmount]);

  useLayoutEffect(() => {
    const calculatePositions = () => {
      const cards = Array.from(containerRef.current?.querySelectorAll('.scroll-stack-card') || []) as HTMLElement[];
      cardsRef.current = cards;
      positionsRef.current = cards.map(card => ({
        top: card.offsetTop,
        height: card.offsetHeight
      }));
    };

    calculatePositions();
    
    const onScroll = () => {
      if (rafRef.current === null) {
        rafRef.current = requestAnimationFrame(() => {
          updateTransforms();
          rafRef.current = null;
        });
      }
    };

    const resizeObserver = new ResizeObserver(() => {
      calculatePositions();
      updateTransforms();
    });

    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('load', calculatePositions);

    const timeoutId = setTimeout(calculatePositions, 1000);
    updateTransforms();

    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('load', calculatePositions);
      resizeObserver.disconnect();
      clearTimeout(timeoutId);
    };
  }, [updateTransforms]);

  return (
    <div ref={containerRef} className={`relative w-full ${className}`}>
      <div className="scroll-stack-inner relative">
        {children}
      </div>
      <div className="scroll-stack-end h-px w-full" />
    </div>
  );
};

export default ScrollStack;

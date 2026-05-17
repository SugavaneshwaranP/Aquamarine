'use client';

import { ElementType, useEffect, useRef, useState, createElement, useMemo, useCallback } from 'react';
import { gsap } from 'gsap';

interface TextTypeProps {
  className?: string;
  showCursor?: boolean;
  hideCursorWhileTyping?: boolean;
  cursorCharacter?: string | React.ReactNode;
  cursorBlinkDuration?: number;
  cursorClassName?: string;
  text: string | string[];
  as?: ElementType;
  typingSpeed?: number;
  initialDelay?: number;
  pauseDuration?: number;
  deletingSpeed?: number;
  loop?: boolean;
  textColors?: string[];
  variableSpeed?: { min: number; max: number };
  onSentenceComplete?: (sentence: string, index: number) => void;
  onComplete?: () => void;
  startOnVisible?: boolean;
  reverseMode?: boolean;
}

const TextType = ({
  text,
  as: Component = 'div',
  typingSpeed = 50,
  initialDelay = 0,
  pauseDuration = 2000,
  deletingSpeed = 30,
  loop = true,
  className = '',
  showCursor = true,
  hideCursorWhileTyping = false,
  cursorCharacter = '|',
  cursorClassName = '',
  cursorBlinkDuration = 0.5,
  textColors = [],
  variableSpeed,
  onSentenceComplete,
  onComplete,
  startOnVisible = false,
  reverseMode = false,
  ...props
}: TextTypeProps & React.HTMLAttributes<HTMLElement>) => {
  const [displayedText, setDisplayedText] = useState('');
  const [currentCharIndex, setCurrentCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(!startOnVisible);
  const cursorRef = useRef<HTMLSpanElement>(null);
  const containerRef = useRef<HTMLElement>(null);

  const textArray = useMemo(() => (Array.isArray(text) ? text : [text]), [text]);

  const onCompleteRef = useRef(onComplete);
  const onSentenceCompleteRef = useRef(onSentenceComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    onSentenceCompleteRef.current = onSentenceComplete;
  }, [onSentenceComplete]);

  const getCurrentTextColor = () => {
    if (textColors.length === 0) return 'inherit';
    return textColors[currentTextIndex % textColors.length];
  };

  useEffect(() => {
    if (!startOnVisible || !containerRef.current) return;

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.1 }
    );

    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [startOnVisible]);

  useEffect(() => {
    if (showCursor && cursorRef.current) {
      gsap.set(cursorRef.current, { opacity: 1 });
      gsap.to(cursorRef.current, {
        opacity: 0,
        duration: cursorBlinkDuration,
        repeat: -1,
        yoyo: true,
        ease: 'power2.inOut'
      });
    }
  }, [showCursor, cursorBlinkDuration]);

  useEffect(() => {
    if (!isVisible) return;

    let isMounted = true;
    let timeoutId: ReturnType<typeof setTimeout>;
    
    let localTextIndex = 0;
    let localCharIndex = 0;
    let localIsDeleting = false;
    let localDisplayedText = '';

    const type = () => {
      if (!isMounted) return;

      const currentText = textArray[localTextIndex];
      const processedText = reverseMode ? currentText.split('').reverse().join('') : currentText;

      if (localIsDeleting) {
        if (localDisplayedText === '') {
          localIsDeleting = false;
          setIsDeleting(false);
          if (localTextIndex === textArray.length - 1 && !loop) {
            onCompleteRef.current?.();
            return;
          }
          
          onSentenceCompleteRef.current?.(textArray[localTextIndex], localTextIndex);
          localTextIndex = (localTextIndex + 1) % textArray.length;
          localCharIndex = 0;
          setCurrentTextIndex(localTextIndex);
          setCurrentCharIndex(0);
          
          timeoutId = setTimeout(type, pauseDuration);
        } else {
          localDisplayedText = localDisplayedText.slice(0, -1);
          setDisplayedText(localDisplayedText);
          timeoutId = setTimeout(type, deletingSpeed);
        }
      } else {
        if (localCharIndex < processedText.length) {
          const nextChar = processedText[localCharIndex];
          localDisplayedText = localDisplayedText + nextChar;
          localCharIndex++;
          setDisplayedText(localDisplayedText);
          setCurrentCharIndex(localCharIndex);
          
          const speed = variableSpeed 
            ? Math.random() * (variableSpeed.max - variableSpeed.min) + variableSpeed.min 
            : typingSpeed;
            
          timeoutId = setTimeout(type, speed);
        } else {
          if (!loop && localTextIndex === textArray.length - 1) {
            onCompleteRef.current?.();
            return;
          }
          localIsDeleting = true;
          setIsDeleting(true);
          timeoutId = setTimeout(type, pauseDuration);
        }
      }
    };

    timeoutId = setTimeout(type, initialDelay);

    return () => {
      isMounted = false;
      clearTimeout(timeoutId);
    };
  }, [isVisible, textArray, initialDelay, loop, pauseDuration, typingSpeed, deletingSpeed, reverseMode, variableSpeed]);

  const shouldHideCursor =
    hideCursorWhileTyping && (currentCharIndex < textArray[currentTextIndex].length || isDeleting);

  return createElement(
    Component,
    {
      ref: containerRef,
      className: `inline-block whitespace-pre-wrap tracking-tight ${className}`,
      ...props
    },
    <span className="inline" style={{ color: getCurrentTextColor() || 'inherit' }}>
      {displayedText}
    </span>,
    showCursor && (
      <span
        ref={cursorRef}
        className={`ml-1 inline-block opacity-100 ${shouldHideCursor ? 'hidden' : ''} ${cursorClassName}`}
      >
        {cursorCharacter}
      </span>
    )
  );
};

export default TextType;

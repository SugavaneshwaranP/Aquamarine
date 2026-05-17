'use client'

import { useRef, useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'

export default function SceneThree() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [progress, setProgress] = useState(0)
  const offsetTopRef = useRef<number>(0)
  const scrollHeightRef = useRef<number>(0)
  const rafRef = useRef<number | null>(null)

  useEffect(() => {
    const measure = () => {
      if (!containerRef.current) return
      const cardEl = containerRef.current.closest('.scroll-stack-card') as HTMLElement
      if (cardEl) {
        offsetTopRef.current = cardEl.offsetTop
        scrollHeightRef.current = containerRef.current.offsetHeight - window.innerHeight
      }
    }

    measure()
    window.addEventListener('resize', measure)
    const loadTimer = setTimeout(measure, 500)

    const handleScroll = () => {
      if (rafRef.current === null) {
        rafRef.current = requestAnimationFrame(() => {
          const scrollTop = window.scrollY
          const relativeScroll = scrollTop - offsetTopRef.current
          const latestProgress = Math.max(0, Math.min(1, relativeScroll / Math.max(1, scrollHeightRef.current)))
          setProgress(latestProgress)
          rafRef.current = null
        })
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      window.removeEventListener('resize', measure)
      window.removeEventListener('scroll', handleScroll)
      clearTimeout(loadTimer)
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current)
      }
    }
  }, [])

  const [activeBeat, setActiveBeat] = useState(1)
  useEffect(() => {
    if (progress < 0.5) {
      setActiveBeat(1)
    } else {
      setActiveBeat(2)
    }
  }, [progress])

  const interpolate = (val: number, inputRange: number[], outputRange: number[]) => {
    if (val <= inputRange[0]) return outputRange[0]
    if (val >= inputRange[inputRange.length - 1]) return outputRange[outputRange.length - 1]
    
    for (let i = 0; i < inputRange.length - 1; i++) {
      const min = inputRange[i]
      const max = inputRange[i + 1]
      if (val >= min && val <= max) {
        const p = (val - min) / (max - min)
        const outMin = outputRange[i]
        const outMax = outputRange[i + 1]
        return outMin + p * (outMax - outMin)
      }
    }
    return outputRange[0]
  }

  const textY = interpolate(progress, [0, 1], [30, -30])
  
  const introOp = interpolate(progress, [0, 0.05, 0.45, 0.5], [1, 1, 0, 0])
  const introY = interpolate(progress, [0, 0.5], [0, -30])
  
  const promiseOp = interpolate(progress, [0.5, 0.55, 0.95, 1.0], [0, 1, 1, 1])
  const promiseY = interpolate(progress, [0.5, 1.0], [30, 0])

  return (
    <section ref={containerRef} className="h-[450vh] relative" style={{ backgroundColor: '#07203F' }}>
      
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
        
        {/* ── ARTISTIC PENCIL OVERLAY ── */}
        <div 
          className="absolute inset-0 z-0 pointer-events-none grayscale mix-blend-screen opacity-10"
        >
          <Image
            src="/pencil_underwater.png"
            alt="Pencil Sketch"
            fill
            className="object-cover"
          />
        </div>

        {/* God rays */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <motion.div
            animate={{ opacity: [0.2, 0.4, 0.2], x: [0, 50, 0] }}
            transition={{ duration: 10, repeat: Infinity }}
            className="absolute -top-20 left-1/4 w-[2px] h-[120%] bg-blue-400/20 blur-xl rotate-12"
            />
            <motion.div
            animate={{ opacity: [0.1, 0.3, 0.1], x: [0, -30, 0] }}
            transition={{ duration: 15, repeat: Infinity }}
            className="absolute -top-20 left-1/2 w-[4px] h-[120%] bg-cyan-400/10 blur-2xl rotate-12"
            />
        </div>

        <div className="max-w-5xl mx-auto relative z-10 w-full px-8 flex flex-col items-center">
            
            {/* CENTRAL CONTENT GLASSMORPHIC CARD */}
            <div 
              className="relative h-[70vh] w-full max-w-4xl rounded-[32px] backdrop-blur-md bg-black/60 border-2 border-[#EBDED4] shadow-2xl overflow-hidden p-10 flex flex-col justify-center items-center text-center"
            >
                
                {/* Beat 1: Ocean Sanctuary */}
                <motion.div 
                  style={{ opacity: introOp, y: introY }} 
                  className={`absolute inset-10 flex flex-col items-center justify-center transition-all duration-500 ${activeBeat === 1 ? 'visible opacity-100 pointer-events-auto' : 'invisible opacity-0 pointer-events-none'}`}
                >
                    <div className="flex items-center justify-center gap-3 mb-6">
                        <div className="h-px w-12" style={{ backgroundColor: '#A65E46' }} />
                        <span 
                          className="font-black uppercase tracking-[0.5em] text-xs"
                          style={{ color: '#D9AA90' }}
                        >
                          Ocean Sanctuary
                        </span>
                        <div className="h-px w-12" style={{ backgroundColor: '#A65E46' }} />
                    </div>
                    
                    <h2 className="text-2xl md:text-4xl font-black uppercase tracking-tighter leading-snug mb-8 text-center max-w-2xl" style={{ color: '#EBDED4' }}>
                      “We are a bridge between the surface and the silent world below.”
                    </h2>
                    
                    <p 
                      className="text-sm md:text-base font-bold leading-relaxed max-w-xl px-6 border-y-2 py-6 border-[#A65E4630]"
                      style={{ color: '#D9AA90' }}
                    >
                      For certified divers looking to explore the hidden gems of Chennai’s coast. Visit vibrant reefs and encounter local marine life with our expert guides.
                    </p>
                </motion.div>

                {/* Beat 2: Silent Promise */}
                <motion.div 
                  style={{ opacity: promiseOp, y: promiseY }} 
                  className={`absolute inset-10 flex flex-col items-center justify-center transition-all duration-500 ${activeBeat === 2 ? 'visible opacity-100 pointer-events-auto' : 'invisible opacity-0 pointer-events-none'}`}
                >
                    <div className="flex items-center justify-center gap-3 mb-6">
                        <div className="h-px w-12" style={{ backgroundColor: '#A65E46' }} />
                        <span 
                          className="font-black uppercase tracking-[0.5em] text-xs"
                          style={{ color: '#A65E46' }}
                        >
                          Silent Promise
                        </span>
                        <div className="h-px w-12" style={{ backgroundColor: '#A65E46' }} />
                    </div>
                    
                    <h3 className="text-xl md:text-3xl font-black uppercase tracking-tighter leading-snug mb-6 text-center max-w-2xl" style={{ color: '#EBDED4' }}>
                      As members of PADI AWARE and Green Fins, our commitment goes beyond the surface.
                    </h3>

                    {/* Inclusions badging row */}
                    <div className="flex flex-wrap justify-center gap-2 mb-6">
                      {[
                        { label: 'Dive Against Debris', icon: '🗑️' },
                        { label: 'Reef Adoption', icon: '🪸' },
                        { label: 'Marine Conservation', icon: '🐬' },
                        { label: 'Eco Briefing', icon: '🌿' }
                      ].map((init, i) => (
                        <div 
                          key={i}
                          className="manga-border px-3 py-1 font-black uppercase text-[9px] tracking-wider flex items-center gap-1.5 shadow-md"
                          style={{ borderColor: '#EBDED4', color: '#EBDED4', backgroundColor: 'transparent' }}
                        >
                          <span>{init.icon}</span>
                          <span>{init.label}</span>
                        </div>
                      ))}
                    </div>

                    <div className="space-y-3 max-w-xl px-6 py-4 border-y-2 border-[#A65E4630]">
                      <p 
                        className="text-xs md:text-sm font-bold uppercase tracking-wider"
                        style={{ color: '#D9AA90' }}
                      >
                        Explore the vibrant life of the Bay of Bengal from the surface.
                      </p>
                      <p 
                        className="text-[10px] md:text-xs font-black uppercase tracking-[0.2em]"
                        style={{ color: '#A65E46' }}
                      >
                        We actively work to protect the marine ecosystem.
                      </p>
                    </div>
                </motion.div>
            </div>

        </div>
      </div>
    </section>
  )
}

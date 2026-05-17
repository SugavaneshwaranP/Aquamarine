'use client'

import { useRef, useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import SpeedLines from '@/components/SpeedLines'

const scene4Images = [
  '/color_reef.png',
  '/scene4_conservation_manga_1778909813113.png',
  '/color_underwater.png',
]

export default function SceneFour() {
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

  const activeBeat = progress < 0.33 ? 1 : progress < 0.66 ? 2 : 3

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

  const imageY = interpolate(progress, [0, 1], [40, -40])

  const getBeatStyle = (index: number) => {
    const start = index * 0.33
    const end = start + 0.33
    
    let op = 0
    if (index === 0) {
      op = interpolate(progress, [0, 0.25, 0.33], [1, 1, 0])
    } else if (index === 2) {
      op = interpolate(progress, [0.66, 0.74, 1.0], [0, 1, 1])
    } else {
      op = interpolate(progress, [start, start + 0.08, end - 0.08, end], [0, 1, 1, 0])
    }
    
    const y = index === 2
      ? interpolate(progress, [0.66, 1.0], [40, 0])
      : index === 0
      ? interpolate(progress, [0, 0.33], [0, -40])
      : interpolate(progress, [start, end], [40, -40])
      
    return { opacity: op, y }
  }

  return (
    <section ref={containerRef} className="h-[450vh] relative" style={{ backgroundColor: '#051020' }}>
      
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
        
        {/* ── ARTISTIC PENCIL OVERLAY ── */}
        <div 
          className="absolute inset-0 z-0 pointer-events-none grayscale mix-blend-multiply opacity-15"
        >
          <Image
            src="/pencil_reef.png"
            alt="Pencil Sketch"
            fill
            className="object-cover"
          />
        </div>

        {/* Ambient blobs */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 18, repeat: Infinity }}
            className="absolute -top-24 -right-24 w-[500px] h-[500px] rounded-full blur-3xl"
            style={{ backgroundColor: '#07203F', opacity: 0.3 }}
            />
        </div>

        {/* Matched grid: 35% for widescreen visual panel, 65% for large text container to align with Scene 1 and Scene 2 */}
        <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-[35%_65%] gap-20 items-center px-8 w-full">

            {/* LEFT: Dynamic manga illustrations with cross-fade (35%) */}
            <div className="relative w-full">
                <SpeedLines />
                <div className="manga-border p-1 bg-[#07203F] border-[#EBDED4] shadow-2xl relative z-10 rounded-[40px] overflow-hidden aspect-[4/3] w-full">
                  {scene4Images.map((img, i) => (
                    <motion.div
                      key={i}
                      className="absolute inset-0 w-full h-full"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: activeBeat === (i + 1) ? 1 : 0 }}
                      transition={{ duration: 0.5 }}
                    >
                      <Image
                        src={img}
                        alt={`Scene 4 Fold ${i + 1}`}
                        fill
                        className="object-cover rounded-[38px]"
                        priority={i === 0}
                      />
                    </motion.div>
                  ))}
                  <div className="absolute inset-0 screentone opacity-5 pointer-events-none" />
                </div>
            </div>

            {/* RIGHT: Large text container (65%) matched to h-[65vh] */}
            <div className="w-full max-w-2xl mx-auto lg:mx-0 pl-8">
              <div 
                className="relative h-[65vh] w-full rounded-[32px] backdrop-blur-md bg-black/60 border-2 border-[#EBDED4] shadow-2xl overflow-hidden"
              >
                  {/* Beat 1: Designed For The Deep */}
                  {(() => {
                    const style = getBeatStyle(0)
                    const isCurrent = activeBeat === 1
                    return (
                      <motion.div 
                        style={{ opacity: style.opacity, y: style.y }} 
                        className={`absolute inset-10 flex flex-col justify-center transition-all duration-500 ${isCurrent ? 'visible opacity-100 pointer-events-auto' : 'invisible opacity-0 pointer-events-none'}`}
                      >
                          <div className="flex items-center gap-3 mb-6">
                            <div className="h-px w-8" style={{ backgroundColor: '#A65E46' }} />
                            <span className="font-black uppercase tracking-[0.3em] text-xs" style={{ color: '#A65E46' }}>
                              Designed For The Deep
                            </span>
                          </div>
                          
                          <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tighter mb-6 leading-snug" style={{ color: '#EBDED4' }}>
                            Take your first breath underwater or continue your professional journey with Chennai’s most dedicated dive tribe.
                          </h3>
                      </motion.div>
                    )
                  })()}

                  {/* Beat 2: World-Class Training */}
                  {(() => {
                    const style = getBeatStyle(1)
                    const isCurrent = activeBeat === 2
                    return (
                      <motion.div 
                        style={{ opacity: style.opacity, y: style.y }} 
                        className={`absolute inset-10 flex flex-col justify-center transition-all duration-500 ${isCurrent ? 'visible opacity-100 pointer-events-auto' : 'invisible opacity-0 pointer-events-none'}`}
                      >
                          <div className="flex items-center gap-3 mb-4">
                            <div className="h-px w-8" style={{ backgroundColor: '#A65E46' }} />
                            <span className="font-black uppercase tracking-[0.3em] text-xs" style={{ color: '#A65E46' }}>
                              World-Class Training
                            </span>
                          </div>
                          
                          <h4 className="text-xl md:text-2xl font-black uppercase tracking-tight mb-4 leading-snug" style={{ color: '#EBDED4' }}>
                            As a certified PADI Dive Centre, we adhere to the strictest safety protocols and training standards.
                          </h4>

                          {/* Achievements badges */}
                          <div className="flex flex-wrap gap-3 mb-6">
                            {['100% Safety Record', '500+ Certified Divers'].map((tag, i) => (
                              <div 
                                key={i}
                                className="manga-border px-3.5 py-1 font-black uppercase text-[10px] tracking-widest shadow-md"
                                style={{ backgroundColor: '#07203F', borderColor: '#A65E46', color: '#EBDED4' }}
                              >
                                ⚡ {tag}
                              </div>
                            ))}
                          </div>
                          
                          <p 
                            className="text-base md:text-lg font-bold italic leading-relaxed pl-6 border-l-4"
                            style={{ color: '#D9AA90', borderColor: '#EBDED4' }}
                          >
                            “Every dive is a new story waiting to be told.”
                          </p>
                      </motion.div>
                    )
                  })()}

                  {/* Beat 3: Start Today CTA */}
                  {(() => {
                    const style = getBeatStyle(2)
                    const isCurrent = activeBeat === 3
                    return (
                      <motion.div 
                        style={{ opacity: style.opacity, y: style.y }} 
                        className={`absolute inset-10 flex flex-col justify-center transition-all duration-500 ${isCurrent ? 'visible opacity-100 pointer-events-auto' : 'invisible opacity-0 pointer-events-none'}`}
                      >
                          <div className="flex items-center gap-3 mb-4">
                            <div className="h-px w-8" style={{ backgroundColor: '#A65E46' }} />
                            <span className="font-black uppercase tracking-[0.3em] text-xs animate-pulse" style={{ color: '#A65E46' }}>
                              START TODAY.
                            </span>
                          </div>
                          
                          <h3 className="text-2xl md:text-3xl font-black uppercase tracking-tighter mb-8 leading-snug" style={{ color: '#EBDED4' }}>
                            Book your slot now and join us in the crystal clear waters of Kovalam.
                          </h3>

                          <div className="flex flex-wrap gap-4">
                            <button 
                              className="manga-border px-8 py-3.5 font-black uppercase tracking-widest text-sm transition-all hover:scale-105 active:scale-95 shadow-xl"
                              style={{ backgroundColor: '#A65E46', color: '#EBDED4', borderColor: '#EBDED4' }}
                            >
                              Book Experience Now
                            </button>
                            <button 
                              className="manga-border px-8 py-3.5 font-black uppercase tracking-widest text-sm transition-all hover:scale-105 active:scale-95 shadow-xl"
                              style={{ backgroundColor: 'transparent', color: '#EBDED4', borderColor: '#EBDED4' }}
                            >
                              Contact Our Team
                            </button>
                          </div>
                      </motion.div>
                    )
                  })()}
              </div>
            </div>
        </div>
      </div>
    </section>
  )
}

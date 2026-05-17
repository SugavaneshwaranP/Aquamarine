'use client'

import { motion } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'
import Image from 'next/image'
import SpeedLines from '@/components/SpeedLines'

const courses = [
  {
    subtitle: 'Beginner Experience',
    title: 'Discover Scuba',
    description: 'Start your journey with a safe, guided dive in the shallow reefs of Kovalam. Feel the weightlessness and breathe underwater for the first time.',
    inclusions: ['Equipment Included', 'PADI Instructor', 'Underwater Photos'],
    image: '/course_discover.png',
  },
  {
    subtitle: 'Global Certification',
    title: 'PADI Courses',
    description: 'Get certified globally with world-class instruction. From Open Water to Divemaster, we build confident explorers with international standards.',
    inclusions: ['eLearning Access', 'Certification Card', 'Pool Sessions'],
    image: '/course_padi.png',
  },
  {
    subtitle: 'Certified Explorers',
    title: 'Fun Dives',
    description: 'For certified divers looking to explore the hidden gems of Chennai\'s coast. Visit vibrant reefs and encounter local marine life with our expert guides.',
    inclusions: ['Guided Tours', 'Tanks & Weights', 'Local Reefs'],
    image: '/course_fun.png',
  },
  {
    subtitle: 'Family Friendly',
    title: 'Ocean Snorkelling',
    description: 'Explore the vibrant life of the Bay of Bengal from the surface. Suitable for families and non-swimmers. A gentle way to connect with the ocean.',
    inclusions: ['Surface Support', 'Snorkel Gear', 'Eco Briefing'],
    image: '/course_snorkel.png',
  }
]

export default function SceneTwo() {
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

  const activeBeat = progress < 0.25 ? 1 : progress < 0.5 ? 2 : progress < 0.75 ? 3 : 4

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
    const start = index * 0.25
    const end = start + 0.25
    
    let op = 0
    if (index === 0) {
      op = interpolate(progress, [0, 0.17, 0.25], [1, 1, 0])
    } else if (index === 3) {
      op = interpolate(progress, [0.75, 0.83, 1.0], [0, 1, 1])
    } else {
      op = interpolate(progress, [start, start + 0.08, end - 0.08, end], [0, 1, 1, 0])
    }
    
    const y = index === 3
      ? interpolate(progress, [start, 1.0], [40, 0])
      : index === 0
      ? interpolate(progress, [0, 0.25], [0, -40])
      : interpolate(progress, [start, end], [40, -40])
      
    return { opacity: op, y }
  }

  return (
    <section ref={containerRef} className="h-[450vh] relative" style={{ backgroundColor: '#02000D' }}>
      
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden">
        {/* ── ARTISTIC PENCIL OVERLAY ── */}
        <div 
          className="absolute inset-0 z-0 pointer-events-none grayscale mix-blend-overlay opacity-12"
        >
          <Image
            src="/pencil_briefing.png"
            alt="Pencil Sketch"
            fill
            className="object-cover"
          />
        </div>

        {/* Animated ocean shimmer overlay */}
        <div className="absolute inset-0 pointer-events-none opacity-20">
          <motion.div
            animate={{ opacity: [0.1, 0.3, 0.1] }}
            transition={{ duration: 8, repeat: Infinity }}
            className="absolute inset-0"
          />
        </div>

        <div className="max-w-7xl mx-auto w-full relative z-10 grid grid-cols-1 lg:grid-cols-[35%_65%] gap-20 items-center px-8">
            
            {/* LEFT: Dynamic manga illustrations with cross-fade (35%) */}
            <div className="relative w-full">
                <SpeedLines />
                <div className="manga-border p-1 bg-[#07203F] border-[#EBDED4] shadow-2xl relative z-10 rounded-[40px] overflow-hidden aspect-[4/3] w-full">
                    {courses.map((course, i) => (
                      <motion.div
                        key={i}
                        className="absolute inset-0 w-full h-full"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: activeBeat === (i + 1) ? 1 : 0 }}
                        transition={{ duration: 0.5 }}
                      >
                        <Image
                          src={course.image}
                          alt={course.title}
                          fill
                          className="object-cover rounded-[38px]"
                        />
                      </motion.div>
                    ))}
                    <div className="absolute inset-0 screentone opacity-10 pointer-events-none" />
                </div>
            </div>

            {/* RIGHT: Sequential Course Content (65%) */}
            <div className="w-full max-w-2xl mx-auto lg:mx-0 pl-8">
              <div 
                className="relative h-[65vh] w-full rounded-[32px] backdrop-blur-md bg-black/60 border-2 border-[#EBDED4] shadow-2xl overflow-hidden"
              >
                  {courses.map((course, index) => {
                    const style = getBeatStyle(index)
                    const isCurrent = activeBeat === (index + 1)
                    return (
                      <motion.div 
                        key={index}
                        style={{ opacity: style.opacity, y: style.y }} 
                        className={`absolute inset-10 flex flex-col justify-center transition-all duration-500 ${isCurrent ? 'visible opacity-100 pointer-events-auto' : 'invisible opacity-0 pointer-events-none'}`}
                      >
                          <div className="flex items-center gap-3 mb-4">
                            <div className="h-px w-8" style={{ backgroundColor: '#A65E46' }} />
                            <span className="font-black uppercase tracking-[0.3em] text-xs" style={{ color: '#A65E46' }}>
                              {course.subtitle}
                            </span>
                          </div>
                          
                          <h3 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-4" style={{ color: '#EBDED4' }}>
                            {course.title}
                          </h3>
                          
                          <p 
                            className="text-base font-bold leading-relaxed mb-6 border-l-4 pl-6"
                            style={{ color: '#D9AA90', borderColor: '#A65E46' }}
                          >
                            {course.description}
                          </p>

                          {/* Inclusions badging row */}
                          <div className="flex flex-wrap gap-2.5 mb-8">
                            {course.inclusions.map((inc, i) => (
                              <div 
                                key={i}
                                className="manga-border px-3 py-1 font-black uppercase text-[9px] tracking-widest shadow-md transition-transform hover:scale-105"
                                style={{ backgroundColor: '#07203F', borderColor: '#A65E46', color: '#EBDED4' }}
                              >
                                ⚡ {inc}
                              </div>
                            ))}
                          </div>

                          <div className="flex">
                            <button 
                              className="manga-border px-8 py-3 font-black uppercase tracking-widest text-sm transition-all hover:scale-105 active:scale-95 shadow-xl"
                              style={{ backgroundColor: '#A65E46', color: '#EBDED4', borderColor: '#EBDED4' }}
                            >
                              Dive In
                            </button>
                          </div>
                      </motion.div>
                    )
                  })}
              </div>
            </div>
        </div>
      </div>
    </section>
  )
}

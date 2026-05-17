'use client'

import { motion } from 'framer-motion'
import { useRef, useState, useEffect } from 'react'
import Image from 'next/image'
import SpeedLines from '@/components/SpeedLines'

const scene1Images = [
  '/color_classroom.png',
  '/scene_classroom_1778907907038.png',
  '/scene1_bg_new_1778904264586.png',
  '/scene1_chars_new_1778904282645.png',
  '/scene1_instructor_new_1778904542538.png',
]

export default function SceneOne() {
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
    if (progress < 0.20) {
      setActiveBeat(1)
    } else if (progress < 0.40) {
      setActiveBeat(2)
    } else if (progress < 0.60) {
      setActiveBeat(3)
    } else if (progress < 0.80) {
      setActiveBeat(4)
    } else {
      setActiveBeat(5)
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

  // 1. Intro Title & Core Mission (0 - 0.20)
  const beat1Op = interpolate(progress, [0, 0.15, 0.20], [1, 1, 0])
  const beat1Y = interpolate(progress, [0, 0.20], [0, -30])

  // 2. Buttons & Foundations (0.20 - 0.40)
  const beat2Op = interpolate(progress, [0.20, 0.23, 0.35, 0.40], [0, 1, 1, 0])
  const beat2Y = interpolate(progress, [0.20, 0.40], [30, -30])

  // 3. The Origins (0.40 - 0.60)
  const beat3Op = interpolate(progress, [0.40, 0.43, 0.55, 0.60], [0, 1, 1, 0])
  const beat3Y = interpolate(progress, [0.40, 0.60], [30, -30])

  // 4. Sanctuary & Team Philosophy (0.60 - 0.80)
  const beat4Op = interpolate(progress, [0.60, 0.63, 0.75, 0.80], [0, 1, 1, 0])
  const beat4Y = interpolate(progress, [0.60, 0.80], [30, -30])

  // 5. Final Inspirational Quote (0.80 - 1.0)
  const beat5Op = interpolate(progress, [0.80, 0.83, 1.0], [0, 1, 1])
  const beat5Y = interpolate(progress, [0.80, 1.0], [30, 0])

  return (
    <section ref={containerRef} className="h-[450vh] relative" style={{ backgroundColor: '#0C1524' }}>
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        
        {/* ── ARTISTIC PENCIL OVERLAY ── */}
        <div className="absolute inset-0 z-0 pointer-events-none grayscale mix-blend-multiply opacity-15">
          <Image src="/pencil_instructor.png" alt="Pencil Sketch" fill className="object-cover" />
        </div>

        {/* Cinematic Glow */}
        <div className="absolute inset-0 pointer-events-none">
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 20, repeat: Infinity }}
            className="absolute -top-40 -left-40 w-[700px] h-[700px] rounded-full blur-[140px]"
            style={{ backgroundColor: '#07203F', opacity: 0.3 }}
          />
        </div>

        <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-[35%_65%] gap-20 items-center px-8 relative z-10">

          {/* LEFT: Dynamic manga illustrations with cross-fade (35%) */}
          <div className="relative w-full mx-auto lg:mx-0">
            <SpeedLines />
            <div className="manga-border p-1 bg-[#07203F] border-[#EBDED4] shadow-2xl relative z-10 rounded-[40px] overflow-hidden aspect-[4/3] w-full">
              {scene1Images.map((img, i) => (
                <motion.div
                  key={i}
                  className="absolute inset-0 w-full h-full"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: activeBeat === (i + 1) ? 1 : 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <Image
                    src={img}
                    alt={`Scene 1 Fold ${i + 1}`}
                    fill
                    className="object-cover rounded-[38px]"
                    priority={i === 0}
                  />
                </motion.div>
              ))}
              <div className="absolute inset-0 screentone opacity-10 pointer-events-none" />
            </div>
          </div>

          {/* RIGHT: Narrative Sequence */}
          <div className="w-full max-w-2xl mx-auto lg:mx-0 pl-8">
            <div 
              className="relative h-[65vh] w-full rounded-[32px] backdrop-blur-md bg-black/60 border-2 border-[#EBDED4] shadow-2xl p-10 overflow-hidden flex flex-col justify-center"
              style={{ borderColor: '#EBDED4' }}
            >

              {/* Beat 1: Intro Title & Core Mission */}
              <motion.div 
                style={{ opacity: beat1Op, y: beat1Y }} 
                className={`absolute inset-10 flex flex-col justify-center transition-all duration-500 ${activeBeat === 1 ? 'visible opacity-100 pointer-events-auto' : 'invisible opacity-0 pointer-events-none'}`}
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="h-px w-12" style={{ backgroundColor: '#A65E46' }} />
                  {activeBeat === 1 && (
                    <span 
                      className="font-black uppercase tracking-[0.4em] text-xs"
                      style={{ color: '#EBDED4' }}
                    >
                      Deep Blue Origins
                    </span>
                  )}
                </div>
                <h2 className="text-6xl md:text-7xl font-black uppercase tracking-tighter leading-[0.85] mb-8" style={{ color: '#EBDED4' }}>
                  {activeBeat === 1 && <span>Aquamarine</span>}
                </h2>
                {activeBeat === 1 && (
                  <p 
                    className="text-xl font-medium leading-relaxed max-w-xl border-l-4 pl-8"
                    style={{ color: '#EBDED4', borderColor: '#A65E46' }}
                  >
                    Aquamarine Dive & Tour Company is more than a PADI Dive Centre. We are a bridge between the surface and the silent world below.
                  </p>
                )}
              </motion.div>

              {/* Beat 2: Start Adventure & Our Story Buttons */}
              <motion.div 
                style={{ opacity: beat2Op, y: beat2Y }} 
                className={`absolute inset-10 flex flex-col justify-center transition-all duration-500 ${activeBeat === 2 ? 'visible opacity-100 pointer-events-auto' : 'invisible opacity-0 pointer-events-none'}`}
              >
                 <div className="flex flex-wrap gap-6 justify-center">
                   <button className="px-12 py-5 rounded-2xl bg-[#A65E46] text-[#EBDED4] font-black uppercase tracking-widest text-lg shadow-[0_10px_40px_rgba(166,94,70,0.3)] hover:scale-105 active:scale-95 transition-all">
                     Start Adventure
                   </button>
                   <button className="px-12 py-5 rounded-2xl border-2 border-[#EBDED4] text-[#EBDED4] font-black uppercase tracking-widest text-lg hover:bg-[#EBDED4] hover:text-[#02000D] transition-all">
                     Our Story
                   </button>
                 </div>
              </motion.div>

              {/* Beat 3: Founded in 2024 & Location */}
              <motion.div 
                style={{ opacity: beat3Op, y: beat3Y }} 
                className={`absolute inset-10 flex flex-col justify-center transition-all duration-500 ${activeBeat === 3 ? 'visible opacity-100 pointer-events-auto' : 'invisible opacity-0 pointer-events-none'}`}
              >
                 <div className="relative border-l-4 pl-8" style={{ borderColor: '#A65E46' }}>
                   <div className="text-2xl md:text-3xl font-bold leading-relaxed mb-6" style={{ color: '#EBDED4' }}>
                     {activeBeat === 3 && (
                       <p>
                         Founded in 2024 and located along Kovalam’s scenic East Coast Road, we welcome divers of all levels to explore, grow, and connect with the marine world.
                       </p>
                     )}
                   </div>
                   <div className="h-1 w-16 bg-[#A65E46] mt-4" />
                 </div>
              </motion.div>

              {/* Beat 4: Sanctuary & Team */}
              <motion.div 
                style={{ opacity: beat4Op, y: beat4Y }} 
                className={`absolute inset-10 flex flex-col justify-center transition-all duration-500 ${activeBeat === 4 ? 'visible opacity-100 pointer-events-auto' : 'invisible opacity-0 pointer-events-none'}`}
              >
                 <div className="space-y-8">
                   <div className="border-l-4 pl-10" style={{ borderColor: '#A65E46' }}>
                     <div className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-4" style={{ color: '#EBDED4' }}>
                       {activeBeat === 4 && (
                         <>
                           <span className="inline-block mr-2">A sanctuary for </span>
                           <span style={{ color: '#A65E46' }} className="inline-block">explorers.</span>
                         </>
                       )}
                     </div>
                   </div>
                   <div className="text-lg font-medium max-w-lg leading-relaxed" style={{ color: '#D9AA90' }}>
                     {activeBeat === 4 && (
                       <p>
                         Our team consists of professionals passionate about ocean exploration, safety, and community.
                       </p>
                     )}
                   </div>
                 </div>
              </motion.div>

              {/* Beat 5: Final Quote */}
              <motion.div 
                style={{ opacity: beat5Op, y: beat5Y }} 
                className={`absolute inset-10 flex flex-col justify-center transition-all duration-500 ${activeBeat === 5 ? 'visible opacity-100 pointer-events-auto' : 'invisible opacity-0 pointer-events-none'}`}
              >
                 <div className="text-3xl md:text-4xl font-black uppercase tracking-tighter leading-snug italic text-right" style={{ color: '#EBDED4' }}>
                   {activeBeat === 5 && (
                     <>
                       <span>Your journey into the extraordinary begins with </span>
                       <span style={{ color: '#A65E46' }} className="block mt-2">
                         a single breath.
                       </span>
                     </>
                   )}
                 </div>
                 <div className="flex justify-end gap-2 mt-8">
                   {[1, 2, 3].map(i => <div key={i} className="h-1 w-8" style={{ backgroundColor: '#A65E46' }} />)}
                 </div>
              </motion.div>

            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

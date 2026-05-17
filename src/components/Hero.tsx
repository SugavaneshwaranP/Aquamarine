'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import Image from 'next/image'

const courses = [
  { icon: '🌊', name: 'Discover Scuba Diving' },
  { icon: '🤿', name: 'PADI Certification' },
  { icon: '🐠', name: 'Fun Dives' },
  { icon: '🫧', name: 'Professional Snorkelling' },
]

export default function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start']
  })

  const contentY = useTransform(scrollYProgress, [0, 1], [0, -100])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])

  return (
    <section ref={ref} className="h-screen w-full relative overflow-hidden flex flex-col" style={{ backgroundColor: '#02000D' }}>
      
      {/* ── CINEMATIC POSTER BACKGROUND ── */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero_premium_manga_cinematic_1778914447105.png"
          alt="Aquamarine Poster"
          fill
          className="object-cover opacity-50 scale-105 animate-slow-zoom"
          priority
        />
        {/* Palette-matched overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#02000D] via-[#02000D]/60 to-[#07203F]/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#02000D] via-[#07203F]/40 to-transparent" />
      </div>

      {/* ── GRAIN TEXTURE ── */}
      <div className="absolute inset-0 z-[1] pointer-events-none opacity-10 mix-blend-overlay" />

      {/* ── MAIN POSTER LAYOUT ── */}
      <motion.div 
        style={{ y: contentY, opacity }}
        className="relative z-10 h-full flex flex-col justify-between p-4 md:p-10"
      >
        
        {/* TOP ROW: Branding & Immediate Info */}
        <div className="flex flex-col md:flex-row justify-between items-start pt-14 gap-6">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            style={{ backgroundColor: '#07203F', borderColor: '#D9AA90' }}
            className="p-4 manga-border shadow-2xl"
          >
            <p className="font-black uppercase tracking-[0.5em] text-[8px] mb-1" style={{ color: '#D9AA90' }}>Premiere Dive Center</p>
            <h2 className="text-xl font-black tracking-tighter uppercase italic" style={{ color: '#EBDED4' }}>Aquamarine</h2>
          </motion.div>

          {/* GLASS CARDS: Location & Contact */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col gap-2"
          >
            <div className="p-3 px-5 manga-border flex flex-col md:items-end shadow-xl" style={{ backgroundColor: '#EBDED4', borderColor: '#A65E46' }}>
              <p className="font-black uppercase tracking-[0.2em] text-[8px] mb-0.5" style={{ color: '#A65E46' }}>Base of Operations</p>
              <p className="font-black text-xs uppercase tracking-tight" style={{ color: '#02000D' }}>📍 Kovalam, Chennai, TN</p>
            </div>
            <div className="p-3 px-5 manga-border flex flex-col md:items-end shadow-xl" style={{ backgroundColor: '#EBDED4', borderColor: '#A65E46' }}>
              <p className="font-black uppercase tracking-[0.2em] text-[8px] mb-0.5" style={{ color: '#A65E46' }}>Direct Line</p>
              <p className="font-black text-lg tracking-tighter" style={{ color: '#02000D' }}>📞 +91 97911 96774</p>
            </div>
          </motion.div>
        </div>

        {/* MIDDLE ROW: The Big Reveal */}
        <div className="w-full flex flex-col items-center text-center -mt-10">
          <div className="flex flex-col items-center">
            <h1 className="text-[clamp(3rem,8vw,8rem)] font-black uppercase leading-[0.8] tracking-tighter drop-shadow-2xl flex flex-col items-center" style={{ color: '#EBDED4' }}>
              <span>AQUA</span>
              <span>MARINE</span>
            </h1>
            <p
              className="font-black uppercase tracking-[0.4em] text-[10px] mt-3"
              style={{ color: '#D9AA90' }}
            >
              Dive & Tour Co. · Established 2024
            </p>
          </div>
        </div>

        {/* BOTTOM ROW: Courses & CTA */}
        <div className="w-full max-w-7xl mx-auto flex flex-col gap-6 items-center">
          
          {/* Courses Strip */}
          <div className="p-3 px-6 manga-border flex flex-wrap justify-center gap-x-8 gap-y-2 shadow-xl" style={{ backgroundColor: '#EBDED4', borderColor: '#A65E46' }}>
            {courses.map((course, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.8 + i * 0.1 }}
                className="flex items-center gap-2 group cursor-default"
              >
                <span className="text-lg group-hover:scale-125 transition-transform">{course.icon}</span>
                <span className="font-black uppercase tracking-tighter text-[9px]" style={{ color: '#02000D' }}>
                  {course.name}
                </span>
              </motion.div>
            ))}
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between w-full gap-6 mb-2">
            <div className="hidden lg:block px-4 py-2 manga-border text-[8px] font-black uppercase tracking-widest" style={{ backgroundColor: '#07203F', color: '#D9AA90', borderColor: '#D9AA90' }}>
               PADI CERTIFIED · EXPERT GUIDES · ECO CONSERVATION
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.2 }}
              className="flex flex-col items-center md:items-end w-full md:w-auto"
            >
              <button 
                className="w-full md:w-auto px-12 py-4 font-black uppercase tracking-tighter text-xl shadow-2xl transition-all hover:scale-105 manga-border"
                style={{ backgroundColor: '#A65E46', color: '#EBDED4', borderColor: '#D9AA90' }}
              >
                Start Journey →
              </button>
              <p className="font-black uppercase tracking-widest text-[8px] mt-3" style={{ color: '#D9AA90' }}>Scroll to Explore</p>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* ── BOTTOM FADE ── */}
      <div className="absolute bottom-0 left-0 w-full h-24 pointer-events-none z-10" 
           style={{ background: 'linear-gradient(to top, #02000D, transparent)' }} />

      <style jsx global>{`
        @keyframes slow-zoom {
          0% { transform: scale(1.05); }
          100% { transform: scale(1.15); }
        }
        .animate-slow-zoom {
          animation: slow-zoom 30s infinite alternate ease-in-out;
        }
      `}</style>
    </section>
  )
}

'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import Image from 'next/image'
import SpeedLines from './SpeedLines'

interface MangaSceneProps {
  image: string
  title: string
  description: string
  cta?: string
  children?: React.ReactNode
  reverse?: boolean
}

export default function MangaScene({ image, title, description, cta, children, reverse }: MangaSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start']
  })

  const y = useTransform(scrollYProgress, [0, 1], [100, -100])
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.8])

  return (
    <section 
      ref={containerRef}
      className="min-h-screen flex items-center justify-center p-8 md:p-24 relative overflow-hidden"
    >
      <motion.div 
        style={{ opacity, scale }}
        className={`max-w-7xl w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center ${reverse ? 'md:flex-row-reverse' : ''}`}
      >
        <div className={`relative ${reverse ? 'md:order-2' : ''}`}>
          <SpeedLines />
          <motion.div 
            style={{ y }}
            className="manga-border bg-white p-2 relative z-10"
          >
            <Image 
              src={image} 
              alt={title} 
              width={800} 
              height={600} 
              className="w-full h-auto grayscale-[0.2] hover:grayscale-0 transition-all duration-500"
            />
            <div className="absolute inset-0 screentone pointer-events-none" />
          </motion.div>
          
          {/* Floating Detail */}
          <div className={`absolute -bottom-6 ${reverse ? '-left-6' : '-right-6'} z-20`}>
            <div className="manga-border bg-yellow-300 px-4 py-2 font-black text-xs uppercase rotate-12">
              Deep Sea Log
            </div>
          </div>
        </div>


        <div className="flex flex-col gap-6">
          <div className="manga-text-box">
            <h2 className="text-4xl font-black uppercase tracking-tighter mb-2">{title}</h2>
            <p className="text-lg leading-relaxed">{description}</p>
          </div>
          
          {cta && (
            <button className="manga-border bg-black text-white px-8 py-4 font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-colors self-start">
              {cta}
            </button>
          )}

          {children}
        </div>
      </motion.div>
    </section>
  )
}

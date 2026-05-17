'use client'

import { useEffect, useRef } from 'react'
import { motion, useScroll } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SmoothScroll from '@/components/SmoothScroll'
import Hero from '@/components/Hero'
import SceneOne from '@/scenes/SceneOne'
import SceneTwo from '@/scenes/SceneTwo'
import SceneThree from '@/scenes/SceneThree'
import SceneFour from '@/scenes/SceneFour'
import FinalCTA from '@/components/FinalCTA'
import ScrollStack, { ScrollStackItem } from '@/components/ScrollStack'

gsap.registerPlugin(ScrollTrigger)

function ScrollProgressInner() {
  const { scrollYProgress } = useScroll()
  return (
    <motion.div 
      style={{ scaleY: scrollYProgress, backgroundColor: '#A65E46' }}
      className="absolute inset-0 origin-top"
    />
  )
}

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null)

  return (
    <SmoothScroll>
      <main ref={containerRef} className="relative" style={{ backgroundColor: '#02000D' }}>
        
        {/* Navigation - Fixed Z-index */}
        <nav className="fixed top-0 left-0 w-full z-[150] p-6 flex justify-between items-center pointer-events-none">
          <div 
            className="manga-border px-6 py-2 font-black rotate-[-1deg] pointer-events-auto cursor-pointer shadow-2xl transition-transform hover:scale-105"
            style={{ backgroundColor: '#07203F', color: '#EBDED4', borderColor: '#D9AA90' }}
          >
            AQUA MARINE
          </div>
          <div className="flex gap-4 pointer-events-auto">
            <button 
              className="manga-border px-6 py-2 font-bold transition-all hover:scale-105"
              style={{ backgroundColor: '#EBDED4', color: '#02000D', borderColor: '#A65E46' }}
            >
              CURRICULUM
            </button>
          </div>
        </nav>

        {/* ── DIVE DEPTH GAUGE (Aligned to centered content margin) ── */}
        <div className="fixed inset-y-0 right-0 left-0 max-w-7xl mx-auto pointer-events-none z-[150] hidden md:block">
          <div className="absolute right-8 top-1/2 -translate-y-1/2 flex flex-col items-center gap-4 pointer-events-auto">
             <span className="text-[10px] font-black uppercase tracking-widest vertical-text rotate-180" style={{ color: '#D9AA90' }}>Surface</span>
             <div className="h-40 w-1 bg-neutral-800 relative overflow-hidden manga-border !border" style={{ borderColor: '#A65E4660' }}>
                <ScrollProgressInner />
             </div>
             <span className="text-[10px] font-black uppercase tracking-widest vertical-text rotate-180" style={{ color: '#A65E46' }}>The Deep</span>
          </div>
        </div>

        {/* ── OPTIMIZED SCROLL STACK ── */}
        <ScrollStack baseScale={0.94} blurAmount={3}>
          
          {/* First item has no rounded top for a clean entry */}
          <ScrollStackItem itemClassName="!rounded-t-0">
            <Hero />
          </ScrollStackItem>

          <ScrollStackItem>
            <SceneOne />
          </ScrollStackItem>

          <ScrollStackItem>
            <SceneTwo />
          </ScrollStackItem>

          <ScrollStackItem>
            <SceneThree />
          </ScrollStackItem>

          <ScrollStackItem>
            <SceneFour />
          </ScrollStackItem>

          <ScrollStackItem>
            <FinalCTA />
          </ScrollStackItem>

        </ScrollStack>

        {/* Footer: Minimal & Magazine-inspired */}
        <footer className="relative z-[160] py-24 px-8 border-t-8" style={{ backgroundColor: '#02000D', borderTopColor: '#A65E46' }}>
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-16">
            
            {/* Branding & Mission */}
            <div className="max-w-md">
              <h3 className="text-5xl font-black uppercase tracking-tighter mb-8 italic" style={{ color: '#EBDED4' }}>
                Aquamarine
              </h3>
              <p className="text-lg font-bold leading-relaxed border-l-4 pl-6" style={{ color: '#D9AA90', borderColor: '#A65E46' }}>
                A sanctuary for explorers, <br />
                a bridge between the surface <br />
                and the silent world below.
              </p>
            </div>

            {/* Links Grid */}
            <div className="grid grid-cols-2 gap-12">
              <div className="flex flex-col gap-4">
                <p className="text-xs font-black uppercase tracking-[0.3em] mb-2" style={{ color: '#A65E46' }}>Explore</p>
                <a href="#" className="font-bold transition-colors uppercase text-sm hover:text-white" style={{ color: '#D9AA90' }}>Legacy</a>
                <a href="#" className="font-bold transition-colors uppercase text-sm hover:text-white" style={{ color: '#D9AA90' }}>Curriculum</a>
                <a href="#" className="font-bold transition-colors uppercase text-sm hover:text-white" style={{ color: '#D9AA90' }}>The Tribe</a>
                <a href="#" className="font-bold transition-colors uppercase text-sm hover:text-white" style={{ color: '#D9AA90' }}>Inquiry</a>
              </div>
              <div className="flex flex-col gap-4">
                <p className="text-xs font-black uppercase tracking-[0.3em] mb-2" style={{ color: '#A65E46' }}>Direct</p>
                <p className="font-bold uppercase text-sm" style={{ color: '#EBDED4' }}>📞 +91 97911 96774</p>
                <p className="font-bold uppercase text-sm" style={{ color: '#D9AA90' }}>📍 Kovalam, Chennai, TN</p>
                <p className="font-bold uppercase text-sm" style={{ color: '#A65E46' }}>✉️ hello@aquamarine.com</p>
              </div>
            </div>
          </div>

          <div className="max-w-7xl mx-auto mt-24 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
            <p className="text-xs font-black uppercase tracking-widest" style={{ color: '#D9AA9040' }}>
              © 2026 AQUA MARINE DIVE SHOP. ALL RIGHTS RESERVED.
            </p>
            <div className="flex gap-8">
              {['Instagram', 'Vimeo', 'Journal'].map((link) => (
                <span 
                  key={link} 
                  className="text-xs font-black uppercase tracking-widest cursor-pointer transition-colors hover:text-white"
                  style={{ color: '#D9AA90' }}
                >
                  {link}
                </span>
              ))}
            </div>
          </div>
        </footer>
        
        {/* Screen Tone Overlay */}
        <div className="fixed inset-0 screentone pointer-events-none z-[200] opacity-5" />
      </main>
    </SmoothScroll>
  )
}

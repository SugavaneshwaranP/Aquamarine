'use client'

import { motion } from 'framer-motion'

export default function FinalCTA() {
  return (
    <section
      className="h-screen relative flex flex-col items-center justify-center py-32 px-8 overflow-hidden"
      style={{ backgroundColor: '#07203F' }}
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 opacity-10 mix-blend-screen" />
        <motion.div
          animate={{ scale: [1, 1.4, 1], opacity: [0.08, 0.2, 0.08] }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] rounded-full blur-[120px]"
          style={{ backgroundColor: '#A65E46' }}
        />
        <motion.div
          animate={{ scale: [1.2, 1, 1.2], opacity: [0.04, 0.1, 0.04] }}
          transition={{ duration: 14, repeat: Infinity }}
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] rounded-full blur-[100px]"
          style={{ backgroundColor: '#D9AA90' }}
        />
      </div>

      {/* Top divider */}
      <div className="relative z-10 w-full flex items-center gap-4 max-w-3xl mx-auto mb-20">
        <div className="flex-1 h-px" style={{ background: 'linear-gradient(to right, transparent, #D9AA9040)' }} />
        <span className="text-[10px] font-black uppercase tracking-[0.6em]" style={{ color: '#D9AA90', opacity: 0.6 }}>Your Story Awaits</span>
        <div className="flex-1 h-px" style={{ background: 'linear-gradient(to left, transparent, #D9AA9040)' }} />
      </div>

      <div className="relative z-10 text-center max-w-5xl mx-auto flex flex-col items-center gap-10">

        <motion.h2
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="text-8xl md:text-[11rem] font-black uppercase tracking-tighter leading-[0.82]"
        >
          <span style={{ color: '#EBDED4' }}>Dive</span><br />
          <span style={{
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundImage: 'linear-gradient(to right, #D9AA90, #EBDED4, #A65E46)',
            backgroundClip: 'text'
          }}>
            Deeper.
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl md:text-2xl font-bold max-w-xl leading-relaxed"
          style={{ color: '#D9AA90' }}
        >
          Your journey into the extraordinary begins with a{' '}
          <span className="font-black" style={{ color: '#EBDED4' }}>single breath.</span>
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="flex flex-wrap justify-center gap-5 mt-4"
        >
          <motion.button
            whileHover={{ y: -4, scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="px-14 py-5 text-xl font-black uppercase tracking-tighter transition-all manga-border"
            style={{ backgroundColor: '#A65E46', color: '#EBDED4', borderColor: '#D9AA90' }}
          >
            Start Your Journey →
          </motion.button>
          <motion.button
            whileHover={{ y: -4, backgroundColor: '#EBDED4', color: '#02000D' }}
            whileTap={{ scale: 0.97 }}
            className="px-14 py-5 text-xl font-black uppercase tracking-tighter transition-all manga-border"
            style={{ backgroundColor: 'transparent', color: '#EBDED4', borderColor: '#D9AA90' }}
          >
            Book Experience
          </motion.button>
        </motion.div>

        {/* Contact strip */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="flex items-center gap-8 mt-4"
          style={{ color: '#D9AA90', opacity: 0.6 }}
        >
          <span className="text-xs font-black uppercase tracking-widest">📞 +91 97911 96774</span>
          <div className="h-4 w-px" style={{ backgroundColor: '#D9AA9040' }} />
          <span className="text-xs font-black uppercase tracking-widest">📍 Kovalam, Chennai</span>
        </motion.div>
      </div>

      {/* Bottom edge */}
      <div className="absolute bottom-0 left-0 w-full h-px" style={{ background: 'linear-gradient(to right, transparent, #A65E4660, transparent)' }} />
    </section>
  )
}

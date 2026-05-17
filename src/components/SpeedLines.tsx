'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

export default function SpeedLines() {
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  if (!isMounted) return null

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
      <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
        {[...Array(20)].map((_, i) => (
          <motion.line
            key={i}
            x1={Math.random() * 100}
            y1={Math.random() * 100}
            x2={Math.random() * 100 + 20}
            y2={Math.random() * 100 + 20}
            stroke="black"
            strokeWidth="0.1"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: [0, 1, 0] }}
            transition={{
              duration: 0.2,
              repeat: Infinity,
              delay: Math.random() * 2,
              repeatDelay: Math.random() * 5
            }}
          />
        ))}
      </svg>
    </div>
  )
}


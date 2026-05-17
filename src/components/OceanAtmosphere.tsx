'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

export default function OceanAtmosphere() {
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  if (!isMounted) return null

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {/* Light Rays */}
      <div className="absolute inset-0 opacity-30">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={`ray-${i}`}
            className="absolute top-0 w-[20%] h-[150%] bg-gradient-to-b from-blue-200/40 to-transparent"
            style={{
              left: `${i * 25}%`,
              transformOrigin: 'top center',
              rotate: -20 + Math.random() * 10,
            }}
            animate={{
              opacity: [0.2, 0.5, 0.2],
              x: [0, 50, 0],
            }}
            transition={{
              duration: 5 + i,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Drifting Particles */}
      {[...Array(30)].map((_, i) => (
        <motion.div
          key={`particle-${i}`}
          className="absolute w-1 h-1 bg-white rounded-full opacity-20"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -100],
            x: [0, (Math.random() - 0.5) * 50],
            opacity: [0, 0.5, 0],
          }}
          transition={{
            duration: 10 + Math.random() * 20,
            repeat: Infinity,
            ease: "linear",
            delay: Math.random() * 10,
          }}
        />
      ))}

      {/* Screen Tone Overlay */}
      <div className="absolute inset-0 screentone opacity-[0.03]" />
    </div>
  )
}


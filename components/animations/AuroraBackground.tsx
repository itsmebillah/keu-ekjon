'use client'

import { motion } from 'framer-motion'

export default function AuroraBackground() {
  return (
    <div aria-hidden="true" className="fixed inset-0 overflow-hidden -z-20">

      <motion.div
        animate={{
          x: [0, 100, -50, 0],
          y: [0, -50, 50, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: 'linear',
        }}
        className="
          absolute
          top-[-10%]
          left-[-10%]
          w-[500px]
          h-[500px]
          rounded-full
          bg-purple-500/20
          blur-3xl
        "
      />

      <motion.div
        animate={{
          x: [0, -120, 60, 0],
          y: [0, 80, -60, 0],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: 'linear',
        }}
        className="
          absolute
          bottom-[-10%]
          right-[-10%]
          w-[600px]
          h-[600px]
          rounded-full
          bg-pink-500/20
          blur-3xl
        "
      />

      <motion.div
        animate={{
          x: [0, 80, -80, 0],
          y: [0, -60, 40, 0],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: 'linear',
        }}
        className="
          absolute
          top-[30%]
          left-[40%]
          w-[400px]
          h-[400px]
          rounded-full
          bg-blue-500/20
          blur-3xl
        "
      />
    </div>
  )
}

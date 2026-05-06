'use client'

import { motion } from 'framer-motion'

interface ButtonProps {
  children: React.ReactNode
  className?: string
}

export default function Button({
  children,
  className = '',
}: ButtonProps) {
  return (
    <motion.button
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      className={`
        px-8 py-4 rounded-2xl
        glass
        transition-all duration-300
        hover:shadow-[0_0_30px_rgba(139,92,246,0.25)]
        cursor-pointer
        ${className}
      `}
    >
      {children}
    </motion.button>
  )
}
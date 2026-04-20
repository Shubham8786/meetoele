'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Zap } from 'lucide-react'
import { cn } from '@/lib/utils'

interface LogoProps {
  className?: string
  iconOnly?: boolean
  light?: boolean
}

export default function Logo({ className, iconOnly = false, light = false }: LogoProps) {
  return (
    <div className={cn("flex items-center gap-3 group select-none", className)}>
      {/* Icon: Blue circle with Yellow Bolt */}
      <motion.div 
        whileHover={{ scale: 1.05, rotate: 5 }}
        whileTap={{ scale: 0.95 }}
        className="relative w-10 h-10 md:w-11 md:h-11 rounded-full bg-[#00529B] flex items-center justify-center shadow-lg shadow-blue-900/10 overflow-hidden"
      >
        {/* Inner glow/shine */}
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/10" />
        <Zap 
          className="w-5 h-5 md:w-6 md:h-6 text-[#FBBF24] fill-[#FBBF24] relative z-10" 
          strokeWidth={2.5}
        />
      </motion.div>

      {!iconOnly && (
        <div className="flex flex-col">
          <span className={cn(
            "text-xl md:text-2xl font-black font-poppins tracking-tighter leading-none italic",
            light ? "text-white" : "text-[#00529B]"
          )}>
            MEETO
          </span>
          <span className={cn(
            "text-[8px] md:text-[9px] font-black uppercase tracking-[0.3em] opacity-40 mt-0.5",
            light ? "text-white/70" : "text-[#00529B]"
          )}>
            Electric Solutions
          </span>
        </div>
      )}
    </div>
  )
}

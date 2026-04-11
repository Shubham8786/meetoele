'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { Zap, ArrowRight, ShieldCheck } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative h-screen min-h-[700px] w-full flex items-center overflow-hidden pt-20">
      {/* Background with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-bg.png"
          alt="Futuristic Electrical Grid"
          fill
          className="object-cover opacity-40 scale-110"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A]/80 via-[#0A0A0A]/50 to-[#0A0A0A]" />
        
        {/* Animated Accent Glows */}
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-primary/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-accent/10 rounded-full blur-[120px] animate-pulse delay-700" />
        
        {/* Floating background elements */}
        <div className="absolute inset-0 bg-[url('/images/grid-pattern.svg')] bg-[length:50px_50px] opacity-10" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full glass border-white/10 mb-8"
          >
            <div className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
            </div>
            <span className="text-xs font-bold uppercase tracking-widest text-primary">System Online</span>
          </motion.div>

          {/* Title and Floating Badges */}
          <div className="relative">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-5xl md:text-7xl lg:text-8xl font-bold font-poppins leading-[1.1] mb-8 relative z-10"
            >
              Powering <span className="text-gradient">Smart</span> <br />
              Electrical Solutions
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="hidden lg:flex absolute -right-20 top-20 glass px-4 py-3 rounded-xl border-accent/20 items-center gap-3 shadow-neon-accent"
            >
              <ShieldCheck className="text-accent w-6 h-6" />
              <div>
                <div className="text-[10px] uppercase tracking-wider text-foreground/50 font-bold">Security</div>
                <div className="text-sm font-bold">ISO Certified</div>
              </div>
            </motion.div>
          </div>

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl text-foreground/60 leading-relaxed max-w-2xl mb-12"
          >
            Innovative, reliable, and energy-efficient electrical services for modern businesses and homes. We bridge the gap between technology and safety.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center gap-6 relative z-10"
          >
            <button className="btn-scan w-full sm:w-auto px-8 py-4 bg-primary text-background font-bold rounded-lg shadow-neon hover:shadow-neon-strong transition-all duration-300 flex items-center justify-center space-x-3 group">
              <span>Get Free Quote</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="w-full sm:w-auto px-8 py-4 glass text-white font-bold rounded-lg hover:bg-white/10 glow-hover transition-all duration-300">
              Our Services
            </button>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center space-y-2"
      >
        <span className="text-[10px] uppercase tracking-[0.2em] text-foreground/40 font-bold">Scroll Down</span>
        <div className="w-px h-12 bg-gradient-to-b from-primary to-transparent" />
      </motion.div>
    </section>
  )
}

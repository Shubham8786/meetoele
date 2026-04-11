'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight, Zap, Sun, Wind, ThumbsUp, CheckCircle } from 'lucide-react'

const highlights = [
  { label: 'BLDC Technology', icon: Wind, color: '#0077CC', badge: 'Save up to 65% electricity' },
  { label: 'Solar Solutions', icon: Sun, color: '#22C55E', badge: 'Zero fuel cost' },
  { label: 'IoT Automation', icon: Zap, color: '#0EA5E9', badge: 'Smart & connected' },
]

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-32 pb-20 bg-aurora">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left copy */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-3 px-5 py-2 rounded-2xl glass mb-8 border-primary/20"
            >
              <div className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-primary">
                The Future of Energy
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="text-5xl md:text-7xl lg:text-8xl font-black font-poppins leading-[0.95] mb-8 tracking-tighter"
            >
              Smart Meeto<br />
              <span className="text-gradient">Solutions.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="text-lg md:text-xl leading-relaxed mb-12 max-w-lg opacity-70 font-medium"
            >
              Revolutionizing appliances and solar infrastructure with intelligent BLDC technology and IoT integration.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-5"
            >
              <Link href="/products" className="btn-nextgen-primary text-base px-10 py-4 shadow-blue-strong">
                Explore Products <ArrowRight size={20} />
              </Link>
              <Link href="/contact" className="btn-nextgen-outline text-base px-10 py-4">
                Get Free Quote
              </Link>
            </motion.div>

            {/* Trust signals */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 1 }}
              className="mt-16 flex flex-wrap gap-8 opacity-40 grayscale hover:grayscale-0 transition-all duration-500"
            >
              {['BEE Star Rated', 'ISO Certified', 'Site Survey'].map((trust) => (
                <div key={trust} className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest whitespace-nowrap">
                  <CheckCircle size={14} className="text-secondary" />
                  {trust}
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right — Product highlights with 3D Interaction */}
          <div className="relative">
            {/* Background Glow */}
            <div className="absolute -inset-20 bg-primary/20 blur-[120px] rounded-full opacity-50" />
            
            <div className="flex flex-col gap-6 relative z-10">
              {highlights.map((item, i) => {
                const Icon = item.icon
                return (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    whileHover={{ scale: 1.02, rotateX: -5, rotateY: 5 }}
                    transition={{ delay: 0.4 + i * 0.15, duration: 0.6, type: 'spring' }}
                    className="glass-card flex items-center gap-6 group cursor-pointer border-white/5"
                  >
                    <div
                      className="w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform duration-500"
                      style={{ background: `${item.color}20`, color: item.color }}
                    >
                      <Icon size={32} />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-black font-poppins text-xl tracking-tight mb-1">{item.label}</h3>
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/10 text-secondary text-[10px] font-black uppercase tracking-widest">
                        {item.badge}
                      </div>
                    </div>
                    <ArrowRight size={20} className="opacity-0 group-hover:opacity-100 group-hover:translate-x-2 transition-all duration-300 text-primary" />
                  </motion.div>
                )
              })}

              {/* Stats Capsule */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 0.8 }}
                className="bg-primary p-8 rounded-[2.5rem] text-white shadow-blue-strong flex justify-between items-center group overflow-hidden relative"
              >
                <div className="absolute inset-0 bg-white/10 translate-x-full group-hover:translate-x-[-200%] transition-transform duration-[1.5s] skew-x-[-45deg]" />
                {[
                  { label: 'Installs', value: '500+' },
                  { label: 'States', value: '3' },
                  { label: 'Saving', value: '65%' },
                ].map((stat) => (
                  <div key={stat.label} className="text-center">
                    <div className="text-3xl font-black font-poppins">{stat.value}</div>
                    <div className="text-[9px] text-white/50 font-black uppercase tracking-widest mt-1">{stat.label}</div>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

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
    <section
      className="relative min-h-screen flex items-center overflow-hidden pt-28 pb-16"
      style={{
        background: 'linear-gradient(135deg, #EFF6FF 0%, #F0FDF4 50%, #E0F2FE 100%)',
      }}
    >
      {/* Decorative blobs */}
      <div className="absolute top-20 -right-40 w-[600px] h-[600px] rounded-full opacity-20 blur-[100px]" style={{ background: '#0077CC' }} />
      <div className="absolute bottom-0 -left-20 w-[400px] h-[400px] rounded-full opacity-15 blur-[100px]" style={{ background: '#22C55E' }} />
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle, #0077CC 1px, transparent 1px)', backgroundSize: '30px 30px' }} />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* Left copy */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#0077CC]/20 shadow-sm mb-8"
            >
              <span className="w-2 h-2 rounded-full bg-[#22C55E] animate-pulse" />
              <span className="text-xs font-bold uppercase tracking-widest text-[#0077CC]">
                Meeto Electric Solution Pvt. Ltd.
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold font-poppins leading-[1.15] mb-6"
              style={{ color: '#0F172A' }}
            >
              Powering the Future with{' '}
              <span className="text-gradient">Smart & Energy-Efficient</span>{' '}
              Solutions
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-lg leading-relaxed mb-10 max-w-xl"
              style={{ color: '#475569' }}
            >
              India&apos;s trusted provider of BLDC appliances, solar products, and intelligent IoT electrical systems — for homes, businesses, and industries.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 mb-12"
            >
              <Link href="/products" className="btn-primary text-base px-7 py-3.5">
                Explore Products <ArrowRight size={18} />
              </Link>
              <Link href="/contact" className="btn-outline text-base px-7 py-3.5">
                Get Free Quote
              </Link>
            </motion.div>

            {/* Trust signals */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="flex flex-wrap gap-5"
            >
              {[
                'BEE Star Rated Products',
                'ISO Certified Installation',
                'Free Site Survey',
              ].map((trust) => (
                <div key={trust} className="flex items-center gap-2 text-sm font-semibold" style={{ color: '#475569' }}>
                  <CheckCircle size={16} className="text-[#22C55E]" />
                  {trust}
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right — Product highlights */}
          <div className="flex flex-col gap-5">
            {highlights.map((item, i) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + i * 0.15, duration: 0.6 }}
                  className="card p-6 flex items-center gap-5 cursor-pointer group bg-white"
                >
                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-110"
                    style={{ background: `${item.color}15`, color: item.color }}
                  >
                    <Icon size={28} />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold font-poppins text-lg" style={{ color: '#0F172A' }}>{item.label}</h3>
                    <span className="badge badge-green mt-1">{item.badge}</span>
                  </div>
                  <ArrowRight size={18} className="text-[#CBD5E1] group-hover:text-[#0077CC] group-hover:translate-x-1 transition-all" />
                </motion.div>
              )
            })}

            {/* Stats strip */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6 }}
              className="card p-5 bg-[#0077CC] text-white grid grid-cols-3 gap-4 text-center"
            >
              {[
                { label: 'Installations', value: '500+' },
                { label: 'Clients Served', value: '300+' },
                { label: 'Energy Saved', value: '65%' },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="text-2xl font-bold font-poppins">{stat.value}</div>
                  <div className="text-xs text-white/70 font-semibold mt-0.5">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

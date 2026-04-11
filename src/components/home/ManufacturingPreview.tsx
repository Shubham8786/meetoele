'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Factory, ShieldCheck, Microscope, CheckCircle, ArrowRight } from 'lucide-react'

const pillars = [
  {
    icon: Factory,
    title: 'In-House Manufacturing',
    desc: 'BLDC motors, coolers, fans, and mixer grinders — all manufactured under our own roof with 6-stage quality control.',
    color: '#0077CC',
  },
  {
    icon: ShieldCheck,
    title: 'Quality Assurance',
    desc: 'Every product undergoes electrical, thermal, and load testing before certification and dispatch.',
    color: '#22C55E',
  },
  {
    icon: Microscope,
    title: 'Research & Development',
    desc: 'Continuous R&D in BLDC winding, IoT firmware, and energy monitoring technology drives every new product.',
    color: '#7C3AED',
  },
]

const madeInIndiaFeatures = [
  'BLDC Fans — 28W, BEE 5-Star Rated',
  'BLDC Air Coolers — Inverter motor, 60% savings',
  'BLDC Mixer Grinders — 500W, low noise',
  'Custom OEM / White-label development',
  'IS/IEC compliant manufacturing process',
]

export default function ManufacturingPreview() {
  return (
    <section className="py-24" style={{ background: '#060F1E' }}>
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div>
            <p className="section-label" style={{ color: '#0EA5E9' }}>Made in India</p>
            <h2 className="text-3xl md:text-4xl font-bold font-poppins text-white">
              We Don&apos;t Just Sell — <span style={{ color: '#0077CC' }}>We Manufacture</span>
            </h2>
          </div>
          <Link href="/manufacturing" className="flex items-center gap-2 text-sm font-bold text-[#0077CC] hover:gap-3 transition-all whitespace-nowrap">
            View Full Manufacturing <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left — pillars */}
          <div className="space-y-6">
            {pillars.map((p, i) => {
              const Icon = p.icon
              return (
                <motion.div
                  key={p.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15, duration: 0.55 }}
                  className="flex gap-5 p-5 rounded-2xl"
                  style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: `${p.color}18`, color: p.color }}
                  >
                    <Icon size={22} />
                  </div>
                  <div>
                    <h3 className="font-bold font-poppins text-white mb-1">{p.title}</h3>
                    <p className="text-sm text-white/50 leading-relaxed">{p.desc}</p>
                  </div>
                </motion.div>
              )
            })}
          </div>

          {/* Right — Made in India features */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl p-8"
            style={{ background: 'linear-gradient(135deg, rgba(0,119,204,0.15), rgba(34,197,94,0.08))', border: '1px solid rgba(0,119,204,0.2)' }}
          >
            <div className="flex items-center gap-3 mb-6">
              <span className="text-3xl">🇮🇳</span>
              <div>
                <div className="font-bold font-poppins text-white text-lg">Proudly Made in India</div>
                <div className="text-white/50 text-xs">Designed, developed & manufactured in Nanded, Maharashtra</div>
              </div>
            </div>

            <div className="space-y-4 mb-8">
              {madeInIndiaFeatures.map((f) => (
                <div key={f} className="flex items-center gap-3">
                  <CheckCircle size={16} style={{ color: '#22C55E' }} className="flex-shrink-0" />
                  <span className="text-sm text-white/70">{f}</span>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-3 mb-8">
              {[
                { val: 'BEE ⭐⭐⭐⭐⭐', lbl: 'Star Rating' },
                { val: 'IS/IEC', lbl: 'Compliant' },
                { val: 'MNRE', lbl: 'Approved Products' },
              ].map((s) => (
                <div key={s.lbl} className="text-center py-3 rounded-xl" style={{ background: 'rgba(255,255,255,0.05)' }}>
                  <div className="text-sm font-bold text-white">{s.val}</div>
                  <div className="text-[10px] text-white/40 mt-0.5">{s.lbl}</div>
                </div>
              ))}
            </div>

            <Link href="/manufacturing" className="w-full btn-primary justify-center text-sm">
              Explore Our Manufacturing <ArrowRight size={15} />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

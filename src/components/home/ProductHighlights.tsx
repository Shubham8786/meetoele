'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Wind, Sun, ArrowRight, Zap, CheckCircle } from 'lucide-react'

const categories = [
  {
    title: 'BLDC Appliances',
    subtitle: 'Save up to 65% on electricity',
    description: 'Our BLDC (Brushless DC) fans, coolers, and mixer grinders use advanced motor technology to deliver powerful performance at a fraction of the energy cost.',
    icon: Wind,
    color: '#0077CC',
    bg: 'linear-gradient(135deg, #EFF6FF, #DBEAFE)',
    badge: 'badge-blue',
    badgeText: 'BEE 5-Star Rated',
    products: ['BLDC Ceiling Fans', 'BLDC Coolers', 'BLDC Mixer Grinders'],
    href: '/products',
  },
  {
    title: 'Solar Products',
    subtitle: 'Zero fuel cost, clean energy',
    description: 'Our solar-powered air conditioners, fans, and inverters harness the power of the sun to give you reliable, eco-friendly cooling and power even during grid outages.',
    icon: Sun,
    color: '#22C55E',
    bg: 'linear-gradient(135deg, #F0FDF4, #DCFCE7)',
    badge: 'badge-green',
    badgeText: 'MNRE Approved',
    products: ['Solar Air Conditioners', 'Solar Fans', 'Solar Inverters'],
    href: '/products',
  },
]

export default function ProductHighlights() {
  return (
    <section className="py-24" style={{ backgroundColor: 'var(--background, #FFFFFF)' }}>
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <p className="section-label">Our Products</p>
          <h2 className="text-3xl md:text-4xl font-bold font-poppins" style={{ color: '#0F172A' }}>
            Smart Products for <span className="text-gradient">Smarter Savings</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {categories.map((cat, i) => {
            const Icon = cat.icon
            return (
              <motion.div
                key={cat.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.6 }}
                className="rounded-2xl overflow-hidden border shadow-lg hover:shadow-xl transition-shadow"
                style={{ border: '1px solid #E2E8F0' }}
              >
                {/* Header */}
                <div className="p-10" style={{ background: cat.bg }}>
                  <div className="flex items-start justify-between mb-6">
                    <div
                      className="w-16 h-16 rounded-2xl flex items-center justify-center"
                      style={{ background: 'rgba(255,255,255,0.8)', color: cat.color }}
                    >
                      <Icon size={32} />
                    </div>
                    <span className={`badge ${cat.badge}`}>{cat.badgeText}</span>
                  </div>
                  <h3 className="text-2xl font-bold font-poppins mb-2" style={{ color: '#0F172A' }}>{cat.title}</h3>
                  <p className="font-semibold text-sm mb-4" style={{ color: cat.color }}>{cat.subtitle}</p>
                  <p className="text-sm leading-relaxed" style={{ color: '#475569' }}>{cat.description}</p>
                </div>

                {/* Products list */}
                <div className="p-8 bg-white">
                  <ul className="space-y-3 mb-8">
                    {cat.products.map((p) => (
                      <li key={p} className="flex items-center gap-3 text-sm font-semibold" style={{ color: '#374151' }}>
                        <CheckCircle size={16} style={{ color: cat.color }} />
                        {p}
                      </li>
                    ))}
                  </ul>
                  <div className="flex gap-3">
                    <Link href={cat.href} className="btn-primary flex-1 justify-center">
                      Explore Range <ArrowRight size={16} />
                    </Link>
                    <Link href="/contact" className="btn-outline px-5">
                      Enquire
                    </Link>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* CTA strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mt-12 rounded-2xl p-8 text-white text-center"
          style={{ background: 'linear-gradient(135deg, #0077CC, #0EA5E9)' }}
        >
          <Zap size={32} className="mx-auto mb-4 fill-white opacity-80" />
          <h3 className="text-2xl font-bold font-poppins mb-2">Get a Free Site Survey</h3>
          <p className="text-white/80 mb-6">Our experts will visit your site and recommend the best energy-saving solution for your needs.</p>
          <Link href="/contact" className="inline-flex items-center gap-2 bg-white text-[#0077CC] font-bold px-7 py-3.5 rounded-xl hover:bg-blue-50 transition-colors">
            Book Free Survey <ArrowRight size={18} />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

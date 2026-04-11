'use client'

import { motion } from 'framer-motion'
import { TrendingUp, MapPin, ThumbsUp, Package } from 'lucide-react'

const stats = [
  { value: '500+', label: 'Installations Done', icon: TrendingUp },
  { value: '3', label: 'States Served', icon: MapPin },
  { value: '98%', label: 'Customer Satisfaction', icon: ThumbsUp },
  { value: '20+', label: 'Products Range', icon: Package },
]

export default function StatsBar() {
  return (
    <section style={{ background: '#060F1E' }} className="py-16">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="text-center group"
              >
                <div className="w-12 h-12 rounded-xl bg-[#0077CC]/10 border border-[#0077CC]/20 flex items-center justify-center mx-auto mb-4 group-hover:bg-[#0077CC] transition-colors">
                  <Icon size={22} className="text-[#0077CC] group-hover:text-white transition-colors" />
                </div>
                <div className="text-3xl font-bold font-poppins text-white mb-1">{stat.value}</div>
                <div className="text-sm text-white/50 font-semibold">{stat.label}</div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

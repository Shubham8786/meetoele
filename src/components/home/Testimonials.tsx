'use client'

import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Ramesh Kulkarni',
    city: 'Nanded, Maharashtra',
    role: 'Home Owner',
    rating: 5,
    text: 'Got BLDC fans installed from Meeto Electric and my electricity bill dropped by almost 60%! The installation team was professional and the work was clean. Highly recommend!',
    initials: 'RK',
    color: '#0077CC',
  },
  {
    name: 'Priya Deshmukh',
    city: 'Latur, Maharashtra',
    role: 'Retail Business Owner',
    rating: 5,
    text: 'Meeto Electric installed a solar air conditioner in our shop. We now run AC all day without worrying about electricity costs. Excellent product and after-sales service.',
    initials: 'PD',
    color: '#22C55E',
  },
  {
    name: 'Sachin Patil',
    city: 'Nanded, Maharashtra',
    role: 'Factory Manager',
    rating: 5,
    text: 'We hired them for our factory electrical AMC contract. Their IoT monitoring system is outstanding — we can see live power consumption from our phone. Truly smart solutions!',
    initials: 'SP',
    color: '#0EA5E9',
  },
]

export default function Testimonials() {
  return (
    <section className="py-24 bg-energy-stripe">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <p className="section-label">What Our Clients Say</p>
          <h2 className="text-3xl md:text-4xl font-bold font-poppins" style={{ color: '#0F172A' }}>
            Trusted by <span className="text-gradient">Hundreds of Happy Customers</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              className="card p-8 bg-white flex flex-col gap-5"
            >
              {/* Stars */}
              <div className="flex gap-1">
                {Array.from({ length: t.rating }).map((_, idx) => (
                  <Star key={idx} size={16} className="fill-[#F59E0B] text-[#F59E0B]" />
                ))}
              </div>

              <Quote size={24} style={{ color: t.color, opacity: 0.4 }} />

              <p className="text-sm leading-relaxed flex-1" style={{ color: '#475569' }}>
                &ldquo;{t.text}&rdquo;
              </p>

              <div className="flex items-center gap-4 pt-4 border-t border-[#F1F5F9]">
                <div
                  className="w-11 h-11 rounded-full flex items-center justify-center text-white text-sm font-bold font-poppins flex-shrink-0"
                  style={{ background: t.color }}
                >
                  {t.initials}
                </div>
                <div>
                  <div className="font-bold text-sm font-poppins" style={{ color: '#0F172A' }}>{t.name}</div>
                  <div className="text-xs" style={{ color: '#94A3B8' }}>{t.role} · {t.city}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

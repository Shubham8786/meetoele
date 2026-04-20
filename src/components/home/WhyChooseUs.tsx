'use client'

import { motion } from 'framer-motion'
import { ShieldCheck, Zap, Award, Headphones, Leaf, Star } from 'lucide-react'

const features = [
  {
    title: 'BEE Star Rated Products',
    description: 'All our BLDC appliances carry Bureau of Energy Efficiency star ratings ensuring certified energy savings.',
    icon: Star,
    color: '#F59E0B',
    bg: 'rgba(245,158,11,0.1)',
  },
  {
    title: 'Save Up to 65% Electricity',
    description: 'BLDC motor technology consumes up to 65% less power than conventional motors — reducing your bills significantly.',
    icon: Zap,
    color: '#0077CC',
    bg: 'rgba(0,119,204,0.08)',
  },
  {
    title: 'Eco-Friendly & Sustainable',
    description: 'Our solar-powered appliances and energy-efficient systems help reduce your carbon footprint.',
    icon: Leaf,
    color: '#22C55E',
    bg: 'rgba(34,197,94,0.08)',
  },
  {
    title: 'Safety First Installation',
    description: 'Every installation follows IS/IEC safety standards by certified electrical engineers.',
    icon: ShieldCheck,
    color: '#7C3AED',
    bg: 'rgba(124,58,237,0.08)',
  },
  {
    title: '24/7 AMC Support',
    description: 'Round-the-clock Annual Maintenance Contract support for zero downtime on critical electrical infrastructure.',
    icon: Headphones,
    color: '#0EA5E9',
    bg: 'rgba(14,165,233,0.08)',
  },
  {
    title: 'Certified Professionals',
    description: 'Our engineers are certified and trained for BLDC technology, solar systems, and IoT-based automation.',
    icon: Award,
    color: '#EC4899',
    bg: 'rgba(236,72,153,0.08)',
  },
]

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' as const } },
}

export default function WhyChooseUs() {
  return (
    <section className="py-24" style={{ backgroundColor: 'var(--background, #FFFFFF)' }}>
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="section-label">Why Choose Us</p>
          <h2 className="text-3xl md:text-4xl font-bold font-poppins mb-5" style={{ color: '#0F172A' }}>
            Why Meeto Electric is{' '}
            <span className="text-gradient">India&apos;s Smart Choice</span>
          </h2>
          <p className="leading-relaxed" style={{ color: '#64748B' }}>
            We combine energy-saving technology, certified expertise, and 24/7 support to deliver solutions that pay for themselves.
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-80px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((f) => {
            const Icon = f.icon
            return (
              <motion.div
                key={f.title}
                variants={itemVariants}
                className="card group p-8 bg-white hover:border-[#0077CC]/20"
              >
                <div
                  className="w-13 h-13 w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110"
                  style={{ background: f.bg, color: f.color }}
                >
                  <Icon size={24} />
                </div>
                <h3 className="text-lg font-bold font-poppins mb-2" style={{ color: '#0F172A' }}>{f.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: '#64748B' }}>{f.description}</p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}

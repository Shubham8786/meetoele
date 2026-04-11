'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { HardHat, Settings, Cpu, Sun, ArrowRight } from 'lucide-react'
import Link from 'next/link'

const services = [
  {
    title: 'Electrical Installation',
    description: 'Expert wiring and setup for industrial plants, commercial offices, and residential complexes.',
    icon: HardHat,
    color: '#0077CC',
    bg: 'rgba(0,119,204,0.08)',
    features: ['Industrial wiring', 'Control panels', 'Earthing solutions'],
  },
  {
    title: 'Maintenance & AMC',
    description: 'Annual Maintenance Contracts with regular inspections, fault detection, and emergency response.',
    icon: Settings,
    color: '#0EA5E9',
    bg: 'rgba(14,165,233,0.08)',
    features: ['Preventive maintenance', 'Fault detection', 'UPS & battery care'],
  },
  {
    title: 'IoT Smart Automation',
    description: 'Intelligent automation and real-time monitoring systems for smart energy management.',
    icon: Cpu,
    color: '#7C3AED',
    bg: 'rgba(124,58,237,0.08)',
    features: ['Real-time monitoring', 'Smart lighting', 'Remote access control'],
  },
  {
    title: 'Solar Installation',
    description: 'Design and installation of solar panels, inverters, and solar-powered appliances for zero fuel cost.',
    icon: Sun,
    color: '#22C55E',
    bg: 'rgba(34,197,94,0.08)',
    features: ['Solar panels', 'Solar AC & fans', 'Net metering setup'],
  },
]

function ServiceCard({ service, index }: { service: typeof services[0], index: number }) {
  const [mouse, setMouse] = useState({ x: 0, y: 0 })
  const Icon = service.icon

  function onMove(e: React.MouseEvent<HTMLDivElement>) {
    const r = e.currentTarget.getBoundingClientRect()
    setMouse({ x: e.clientX - r.left, y: e.clientY - r.top })
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.12, duration: 0.55 }}
      onMouseMove={onMove}
      className="card group relative p-8 bg-white overflow-hidden flex flex-col"
    >
      {/* Spotlight */}
      <div
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: `radial-gradient(350px circle at ${mouse.x}px ${mouse.y}px, ${service.color}18, transparent 60%)` }}
      />

      <div
        className="w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110"
        style={{ background: service.bg, color: service.color }}
      >
        <Icon size={28} />
      </div>

      <h3 className="text-xl font-bold font-poppins mb-3" style={{ color: '#0F172A' }}>{service.title}</h3>
      <p className="text-sm leading-relaxed mb-6 flex-1" style={{ color: '#64748B' }}>{service.description}</p>

      <ul className="space-y-2 mb-6">
        {service.features.map((f) => (
          <li key={f} className="flex items-center gap-2 text-xs font-semibold" style={{ color: '#94A3B8' }}>
            <span className="w-1.5 h-1.5 rounded-full" style={{ background: service.color }} />
            {f}
          </li>
        ))}
      </ul>

      <Link
        href="/services"
        className="flex items-center gap-2 text-sm font-bold transition-all"
        style={{ color: service.color }}
      >
        Learn More <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
      </Link>
    </motion.div>
  )
}

export default function ServicesOverview() {
  return (
    <section className="py-24" style={{ backgroundColor: 'var(--muted, #F1F5F9)' }}>
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <p className="section-label">What We Do</p>
            <h2 className="text-3xl md:text-4xl font-bold font-poppins" style={{ color: '#0F172A' }}>
              Complete Electrical &amp;{' '}
              <span className="text-gradient">Solar Solutions</span>
            </h2>
          </div>
          <Link href="/services" className="flex items-center gap-2 text-sm font-bold text-[#0077CC] hover:gap-3 transition-all">
            View All Services <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s, i) => <ServiceCard key={s.title} service={s} index={i} />)}
        </div>
      </div>
    </section>
  )
}

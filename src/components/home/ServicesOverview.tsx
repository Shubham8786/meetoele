'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { HardHat, Settings, Cpu, Sun, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { cn } from '@/lib/utils'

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

export default function ServicesOverview() {
  return (
    <section className="py-32 relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full opacity-[0.03] pointer-events-none" 
        style={{ backgroundImage: 'radial-gradient(circle, var(--accent) 1px, transparent 1px)', backgroundSize: '40px 40px' }} 
      />

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col mb-20">
          <p className="section-label">Capabilities</p>
          <h2 className="text-4xl md:text-6xl font-black font-poppins tracking-tighter" style={{ color: 'var(--foreground)' }}>
            Complete Electrical &<br />
            <span className="text-gradient underline decoration-primary/20 decoration-8 underline-offset-8">Solar Solutions.</span>
          </h2>
        </div>

        <div className="bento-grid">
          {/* Main Service - Large */}
          <div className="md:col-span-2 md:row-span-2">
            <ServiceCard service={services[0]} index={0} className="h-full" />
          </div>

          {/* Secondary Services */}
          <div className="md:col-span-2 md:row-span-1">
            <ServiceCard service={services[3]} index={1} />
          </div>

          <div className="md:col-span-1 md:row-span-1">
            <ServiceCard service={services[1]} index={2} />
          </div>

          <div className="md:col-span-1 md:row-span-1">
            <ServiceCard service={services[2]} index={3} />
          </div>
        </div>

        <div className="mt-16 flex justify-center">
          <Link href="/services" className="btn-nextgen-outline group">
            Discover Full Capabilities 
            <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  )
}

function ServiceCard({ service, index, className }: { service: typeof services[0], index: number, className?: string }) {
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
      transition={{ delay: index * 0.1, duration: 0.6 }}
      onMouseMove={onMove}
      className={cn(
        "glass-card group relative overflow-hidden flex flex-col border-white/5",
        className
      )}
    >
      {/* Dynamic Glow */}
      <div
        className="pointer-events-none absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: `radial-gradient(600px circle at ${mouse.x}px ${mouse.y}px, ${service.color}15, transparent 40%)` }}
      />

      <div
        className="w-16 h-16 rounded-2xl flex items-center justify-center mb-8 shadow-inner transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3"
        style={{ background: service.bg, color: service.color }}
      >
        <Icon size={32} />
      </div>

      <div className="flex-1">
        <h3 className="text-2xl font-black font-poppins tracking-tight mb-4" style={{ color: 'var(--foreground)' }}>
          {service.title}
        </h3>
        <p className="text-sm leading-relaxed mb-8 opacity-60 font-medium">
          {service.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-8">
          {service.features.map((f) => (
            <span key={f} className="px-3 py-1 rounded-full bg-border/30 text-[10px] font-black uppercase tracking-widest opacity-50">
              {f}
            </span>
          ))}
        </div>
      </div>

      <Link
        href="/services"
        className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] transition-all group-hover:gap-4"
        style={{ color: service.color }}
      >
        Explore <ArrowRight size={14} />
      </Link>
    </motion.div>
  )
}

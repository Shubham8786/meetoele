'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { HardHat, Settings, Cpu, Leaf, ArrowRight } from 'lucide-react'
import Link from 'next/link'

const services = [
  {
    title: 'Electrical Installation',
    description: 'Expert planning and installation for industrial, commercial, and residential projects.',
    icon: HardHat,
    color: 'from-blue-500/20 to-cyan-500/20',
  },
  {
    title: 'Maintenance & Repair',
    description: 'Comprehensive electrical maintenance to ensure safety and prevent costly downtime.',
    icon: Settings,
    color: 'from-purple-500/20 to-blue-500/20',
  },
  {
    title: 'Smart IoT Systems',
    description: 'Modernize your infrastructure with intelligent, internet-connected electrical monitoring.',
    icon: Cpu,
    color: 'from-primary/20 to-accent/20',
  },
  {
    title: 'Energy Efficient Solutions',
    description: 'Sustainable energy audits and equipment to reduce your carbon footprint and costs.',
    icon: Leaf,
    color: 'from-emerald-500/20 to-cyan-500/20',
  },
]

function ServiceCard({ service, index }: { service: typeof services[0], index: number }) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect()
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    })
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onMouseMove={handleMouseMove}
      className="group relative p-8 rounded-2xl glass border-white/5 transition-all duration-500 hover:-translate-y-2 overflow-hidden"
    >
      {/* Spotlight Hover Effect */}
      <div 
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100 z-0"
        style={{
          background: `radial-gradient(400px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(0, 191, 255, 0.15), transparent 40%)`
        }}
      />

      {/* Card Gradient Background */}
      <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0`} />
      
      <div className="relative z-10">
        <div className="w-14 h-14 bg-white/5 rounded-xl flex items-center justify-center mb-6 border border-white/10 group-hover:bg-primary group-hover:text-background group-hover:border-primary transition-all duration-500 group-hover:shadow-neon">
          <service.icon size={28} />
        </div>
        <h4 className="text-xl font-bold mb-4 font-poppins">{service.title}</h4>
        <p className="text-foreground/60 text-sm leading-relaxed mb-8">
          {service.description}
        </p>
        <div className="flex items-center text-xs font-bold uppercase tracking-widest text-primary opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500">
          <span>Learn More</span>
          <ArrowRight size={14} className="ml-2" />
        </div>
      </div>
    </motion.div>
  )
}

export default function ServicesOverview() {
  return (
    <section className="py-24 bg-background relative">
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-sm font-bold text-primary uppercase tracking-[0.3em] mb-4">Our Expertise</h2>
            <h3 className="text-4xl md:text-5xl font-bold font-poppins">
              Innovative Solutions for <br /> 
              <span className="text-foreground/40">Complex Challenges.</span>
            </h3>
          </div>
          <Link 
            href="/services" 
            className="group flex items-center space-x-2 text-primary font-bold hover:text-white transition-colors"
          >
            <span>View All Services</span>
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <ServiceCard key={service.title} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}

'use client'

import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/BrandFooter'
import PageHero from '@/components/layout/PageHero'
import WhatsAppButton from '@/components/ui/WhatsAppButton'
import { motion } from 'framer-motion'
import { HardHat, Settings, Cpu, Sun, Shield, CheckCircle, ArrowRight, Phone, MessageCircle, Zap } from 'lucide-react'
import Link from 'next/link'

const allServices = [
  {
    title: 'Electrical Installation',
    description: 'Specialized wiring, control panels, and infrastructure for industrial plants, commercial offices, and residential projects. Full compliance with IS/IEC safety standards.',
    icon: HardHat,
    color: '#0077CC',
    features: ['High-voltage industrial wiring', 'Control panels & switchgear', 'Earthing & bonding systems', 'Load balancing solutions', 'Substation setup work'],
  },
  {
    title: 'Maintenance & AMC',
    description: 'Annual Maintenance Contracts (AMC) with scheduled inspections, emergency response, and preventive care to ensure zero downtime on your electrical infrastructure.',
    icon: Settings,
    color: '#0EA5E9',
    features: ['Scheduled preventive maintenance', '24/7 emergency fault response', 'UPS & battery system care', 'Annual safety audits', 'Priority client support'],
  },
  {
    title: 'IoT Smart Automation',
    description: 'Transform your home or business with intelligent IoT-based monitoring, smart switching, and remote management — control your electrical systems from anywhere.',
    icon: Cpu,
    color: '#7C3AED',
    features: ['Real-time energy monitoring', 'Smart lighting automation', 'Remote access & control', 'Energy consumption analytics', 'Automated fault alerts'],
  },
  {
    title: 'Solar Installation',
    description: 'Complete solar solution from site survey to commissioning — solar panels, inverters, solar AC, and solar fans for residential, commercial, and industrial clients.',
    icon: Sun,
    color: '#22C55E',
    features: ['On-grid & off-grid systems', 'Solar AC and fan installation', 'Net metering registration', 'Government subsidy assistance', 'MNRE approved process'],
  },
]

const amcPlans = [
  {
    name: 'Basic AMC',
    price: '₹2,999',
    period: '/year',
    desc: 'For small homes & shops',
    features: ['2 service visits/year', 'Fault detection inspection', 'Email & phone support', 'Safety certificate'],
    color: '#0077CC',
  },
  {
    name: 'Standard AMC',
    price: '₹7,999',
    period: '/year',
    desc: 'For mid-size businesses',
    features: ['4 service visits/year', 'Priority fault response', 'UPS & inverter checkup', 'Load testing', 'Annual safety audit'],
    color: '#22C55E',
    popular: true,
  },
  {
    name: 'Premium AMC',
    price: '₹18,999',
    period: '/year',
    desc: 'For industries & large offices',
    features: ['12 service visits/year', '24/7 emergency support', 'Full panel maintenance', 'IoT monitoring included', 'Dedicated engineer', 'Compliance reports'],
    color: '#7C3AED',
  },
]

export default function ServicesPage() {
  return (
    <main className="flex min-h-screen flex-col bg-background">
      <Navbar />

      <PageHero
        title="Solutions & Support"
        subtitle="Expert electrical engineering, solar deployment, and smart IoT automation. We don't just install; we ensure your infrastructure runs at peak efficiency."
      />

      {/* Editorial Service Grid */}
      <section className="py-24 relative overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <div className="inline-block px-5 py-2 rounded-full bg-primary/10 text-primary text-[10px] font-black uppercase tracking-[0.3em] mb-6 border border-primary/20">Service Catalog</div>
            <h2 className="text-4xl md:text-5xl font-black font-poppins tracking-tighter italic">Engineered <span className="text-gradient">Integrity.</span></h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {allServices.map((service, i) => (
              <motion.div 
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card p-10 group hover:bg-background transition-colors flex flex-col md:flex-row gap-8 hover:border-primary/30"
              >
                <div className="md:w-1/3">
                  <div className="w-20 h-20 rounded-[2rem] bg-muted flex items-center justify-center mb-6 shadow-inner group-hover:scale-110 transition-transform">
                    <service.icon size={36} className="text-primary" />
                  </div>
                  <h3 className="text-2xl font-black font-poppins tracking-tighter mb-4 leading-none">{service.title}</h3>
                  <Link href="/contact" className="text-primary font-black text-xs uppercase tracking-widest flex items-center gap-2 group/link">
                    Enquire <ArrowRight size={14} className="group-hover/link:translate-x-1 transition-transform" />
                  </Link>
                </div>
                <div className="md:w-2/3 border-l border-border/50 md:pl-8">
                  <p className="text-muted-foreground font-medium mb-6 leading-relaxed italic line-clamp-3">
                    &ldquo;{service.description}&rdquo;
                  </p>
                  <div className="grid grid-cols-1 gap-3">
                    {service.features.slice(0, 4).map((f) => (
                      <div key={f} className="flex items-center gap-3 text-sm font-bold opacity-80 group-hover:opacity-100 transition-opacity">
                         <CheckCircle size={14} className="text-primary" />
                         {f}
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* AMC Pricing Section */}
      <section className="py-32 bg-muted/30 relative overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-black font-poppins tracking-tighter italic mb-4">Maintenance <span className="text-gradient">Excellence.</span></h2>
            <p className="text-xl text-muted-foreground font-medium max-w-2xl mx-auto italic">
              Prevent downtime with Meeto&apos;s Annual Maintenance Contracts. Scalable protection for homes and industries.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {amcPlans.map((plan, i) => (
              <motion.div 
                key={plan.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`glass-premium rounded-[3rem] p-10 flex flex-col relative overflow-hidden ${plan.popular ? 'border-primary shadow-2xl scale-105 z-10' : 'border-border/50 opacity-90'}`}
              >
                {plan.popular && (
                  <div className="absolute top-0 right-0 py-2 px-8 bg-primary text-[10px] font-black uppercase tracking-widest rounded-bl-3xl shadow-lg">
                    Highest Value
                  </div>
                )}
                
                <div className="mb-10">
                  <h3 className="text-2xl font-black font-poppins tracking-tighter mb-1 leading-none">{plan.name}</h3>
                  <p className="text-xs font-bold text-muted-foreground uppercase">{plan.desc}</p>
                </div>

                <div className="mb-10 flex items-baseline gap-1">
                  <span className="text-5xl font-black font-poppins tracking-tighter text-gradient">{plan.price}</span>
                  <span className="text-lg font-black opacity-30 italic">{plan.period}</span>
                </div>

                <div className="space-y-4 mb-12 flex-1">
                  {plan.features.map((f) => (
                    <div key={f} className="flex items-start gap-4">
                      <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <CheckCircle size={12} className="text-primary" />
                      </div>
                      <span className="text-sm font-bold opacity-80">{f}</span>
                    </div>
                  ))}
                </div>

                <Link 
                  href="/contact" 
                  className={`w-full py-5 rounded-2xl text-center font-black uppercase tracking-widest text-xs transition-all ${plan.popular ? 'bg-primary text-white shadow-xl shadow-primary/20 hover:scale-[1.02]' : 'bg-muted hover:bg-border'}`}
                >
                  Request Proposal
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Safety & Compliance (Dark Section) */}
      <section className="py-32 bg-[#060F1E] relative overflow-hidden text-white">
        <div className="absolute inset-0 bg-aurora opacity-10" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <Shield className="text-primary w-20 h-20 mx-auto mb-10 drop-shadow-[0_0_20px_rgba(0,119,204,0.5)]" />
            <h2 className="text-4xl md:text-5xl font-black font-poppins tracking-tighter mb-8 italic">Uncompromising <span className="text-gradient">Safety.</span></h2>
            <p className="text-2xl text-white/60 font-medium leading-relaxed mb-16 italic">
              &ldquo;Safety isn&apos;t a feature; it&apos;s the foundation. Every Meeto project undergoes rigorous load testing and compliance checks to ensure your peace of mind.&rdquo;
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <a href="tel:8788090789" className="glass-premium border-white/10 px-10 py-5 flex items-center justify-center gap-4 hover:border-primary/50 transition-colors group">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                  <Phone size={20} />
                </div>
                <div className="text-left">
                  <div className="text-[10px] font-black uppercase tracking-widest opacity-50">Support Line</div>
                  <div className="text-lg font-black font-poppins">+91 87880 90789</div>
                </div>
              </a>

              <a href="https://wa.me/918055630056" target="_blank" rel="noopener noreferrer" className="glass-premium border-white/10 px-10 py-5 flex items-center justify-center gap-4 hover:border-primary/50 transition-colors group">
                <div className="w-10 h-10 rounded-full bg-[#22C55E]/10 flex items-center justify-center text-[#22C55E] group-hover:scale-110 transition-transform">
                  <MessageCircle size={20} />
                </div>
                <div className="text-left">
                  <div className="text-[10px] font-black uppercase tracking-widest opacity-50">Live Chat</div>
                  <div className="text-lg font-black font-poppins">WhatsApp Meeto</div>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Emergency Call-to-Action */}
      <section className="py-24">
        <div className="container mx-auto px-6">
           <div className="glass-card p-12 md:p-20 relative overflow-hidden flex flex-col items-center text-center">
              <div className="w-20 h-20 rounded-full bg-red-500/10 flex items-center justify-center text-red-500 mb-8 animate-pulse shadow-lg shadow-red-500/10 ring-1 ring-red-500/20">
                <Zap size={32} />
              </div>
              <h2 className="text-3xl font-black font-poppins tracking-tighter italic mb-4">Emergency Support?</h2>
              <p className="text-lg text-muted-foreground font-medium mb-10 max-w-xl mx-auto">
                24/7 priority response for industrial faults and electrical emergencies. Our team is ready to deploy.
              </p>
              <Link href="/contact" className="btn-nextgen-primary px-12 py-5 text-lg">
                Get Immediate Quote
              </Link>
           </div>
        </div>
      </section>

      <WhatsAppButton />
      <Footer />
    </main>
  )
}

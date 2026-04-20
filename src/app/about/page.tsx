'use client'

import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/BrandFooter'
import PageHero from '@/components/layout/PageHero'
import WhatsAppButton from '@/components/ui/WhatsAppButton'
import { motion } from 'framer-motion'
import { Target, Eye, Shield, Award, Leaf, Cpu, Zap, Calendar, MapPin, Building2, Smartphone } from 'lucide-react'

const coreValues = [
  {
    title: 'Safety First',
    description: 'Every installation follows IS/IEC international safety standards executed by certified engineers.',
    icon: Shield,
    color: '#0077CC',
  },
  {
    title: 'Innovation',
    description: 'Constant R&D into BLDC technology, solar power, and IoT automation for future-ready solutions.',
    icon: Cpu,
    color: '#7C3AED',
  },
  {
    title: 'Sustainability',
    description: 'We champion green energy — helping India reduce dependence on fossil fuels, one installation at a time.',
    icon: Leaf,
    color: '#22C55E',
  },
  {
    title: 'Customer Trust',
    description: 'Transparent pricing, honest consultation, and genuine after-sales support — always.',
    icon: Award,
    color: '#F59E0B',
  },
]

const certifications = [
  'BEE (Bureau of Energy Efficiency) Partner',
  'MNRE Approved Solar Installer',
  'IS/IEC Electrical Safety Compliant',
  'BIS Certified Products',
  'CIN: U27501PN2026PTC251189',
]

const milestones = [
  { year: '2026', event: 'Meeto Electric Solution Pvt. Ltd. incorporated in Maharashtra' },
  { year: '2026', event: 'First BLDC fan installation in Nanded — 60% energy saving achieved' },
  { year: '2026', event: 'Launched Solar AC product line for residential clients' },
  { year: '2026', event: 'Completed first commercial IoT Smart Automation project' },
]

export default function AboutPage() {
  return (
    <main className="flex min-h-screen flex-col bg-background">
      <Navbar />

      <PageHero
        title="Our Story"
        subtitle="Built in Nanded, built for India. Meeto Electric Solution is on a mission to democratize smart, energy-efficient technology for every household."
      />

      {/* Intro Section */}
      <section className="py-32 relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-5xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-20"
            >
              <h2 className="text-4xl md:text-5xl font-black font-poppins tracking-tighter mb-8 italic">
                Powering Progress Since <span className="text-gradient">2026</span>
              </h2>
              <div className="space-y-8 text-xl text-muted-foreground leading-relaxed font-medium">
                <p>
                  Meeto Electric Solution Private Limited (CIN: U27501PN2026PTC251189) was founded with a singular vision: to make clean, energy-efficient electrical solutions mainstream across India. Headquartered in Nanded, Maharashtra, we are at the forefront of the BLDC appliance and solar technology revolution.
                </p>
                <p>
                  From BLDC fans that slash electricity bills by 65%, to solar air conditioners that run entirely on sunlight, to intelligent IoT systems that let you monitor and manage energy from your smartphone — we offer end-to-end solutions for homeowners, commercial clients, and industries.
                </p>
              </div>
            </motion.div>

            {/* Premium Info Panel */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="glass-premium rounded-[3rem] p-8 md:p-12 border border-border/50 shadow-2xl"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                {[
                  { label: 'Company Entity', value: 'Meeto Electric Solution Pvt. Ltd.', icon: Building2 },
                  { label: 'Corporate ID (CIN)', value: 'U27501PN2026PTC251189', icon: Award },
                  { label: 'Core Foundation', value: '2026, Maharashtra', icon: Calendar },
                  { label: 'Operational Hub', value: 'Nanded, Maharashtra', icon: MapPin },
                  { label: 'Market Vertical', value: 'BLDC, Solar & IoT', icon: Zap },
                  { label: 'Hotline Connect', value: '+91 8788090789', icon: Smartphone },
                ].map((item) => (
                  <div key={item.label} className="flex gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
                      <item.icon size={20} />
                    </div>
                    <div>
                      <div className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-1">{item.label}</div>
                      <div className="font-bold text-sm tracking-tight">{item.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Bento */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div 
               initial={{ opacity: 0, x: -30 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               className="glass-card p-12 relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 blur-[100px] rounded-full translate-x-1/2 -translate-y-1/2 group-hover:bg-primary/10 transition-colors" />
              <div className="w-16 h-16 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-8">
                <Target size={32} />
              </div>
              <h3 className="text-3xl font-black font-poppins tracking-tighter mb-6">Our Mission</h3>
              <p className="text-lg text-muted-foreground leading-relaxed font-medium">
                To deliver innovative, energy-efficient, and high-performance BLDC appliances, solar systems, and smart electrical solutions that empower Indian homes and businesses to reduce costs, conserve energy, and embrace a sustainable future.
              </p>
            </motion.div>

            <motion.div 
               initial={{ opacity: 0, x: 30 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               className="glass-card p-12 relative overflow-hidden group border-secondary/20"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/5 blur-[100px] rounded-full translate-x-1/2 -translate-y-1/2 group-hover:bg-secondary/10 transition-colors" />
              <div className="w-16 h-16 rounded-2xl bg-secondary/10 text-secondary flex items-center justify-center mb-8">
                <Eye size={32} />
              </div>
              <h3 className="text-3xl font-black font-poppins tracking-tighter mb-6">Our Vision</h3>
              <p className="text-lg text-muted-foreground leading-relaxed font-medium">
                To be India&apos;s most trusted smart electrical brand — where every home runs on clean energy, every business manages power intelligently, and every installation contributes to a carbon-neutral tomorrow.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values Grid */}
      <section className="py-32">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-black font-poppins tracking-tighter mb-4">Foundation of Trust</h2>
            <div className="w-24 h-1.5 bg-primary mx-auto rounded-full" />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {coreValues.map((v, i) => (
              <motion.div 
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card p-8 text-center hover:-translate-y-2 transition-transform"
              >
                <div className="w-16 h-16 rounded-[1.5rem] bg-muted flex items-center justify-center mx-auto mb-6 shadow-inner text-primary">
                  <v.icon size={28} />
                </div>
                <h3 className="text-xl font-black font-poppins mb-3 tracking-tight">{v.title}</h3>
                <p className="text-sm text-muted-foreground font-medium leading-relaxed">{v.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications & Milestones */}
      <section className="py-32 relative">
        <div className="absolute inset-0 bg-primary/[0.02] -skew-y-3 origin-right" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            {/* Certifications */}
            <div>
              <h2 className="text-3xl font-black font-poppins tracking-tighter mb-10">Credentials & Compliance</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {certifications.map((cert) => (
                  <motion.div 
                    key={cert}
                    whileHover={{ x: 10 }}
                    className="flex items-center gap-4 glass-card p-5"
                  >
                    <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
                      <Award size={20} />
                    </div>
                    <span className="font-bold text-xs tracking-tight">{cert}</span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Timeline */}
            <div>
               <h2 className="text-3xl font-black font-poppins tracking-tighter mb-10">Key Milestones</h2>
               <div className="space-y-10 relative before:absolute before:inset-0 before:left-3 before:w-0.5 before:bg-border">
                {milestones.map((m, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="relative pl-10"
                  >
                    <div className="absolute left-0 top-1 w-6 h-6 rounded-full bg-background border-4 border-primary z-10" />
                    <div className="text-xs font-black text-primary uppercase tracking-[0.2em] mb-2">{m.year}</div>
                    <p className="text-lg font-bold tracking-tight">{m.event}</p>
                  </motion.div>
                ))}
               </div>
            </div>
          </div>
        </div>
      </section>

      <WhatsAppButton />
      <Footer />
    </main>
  )
}

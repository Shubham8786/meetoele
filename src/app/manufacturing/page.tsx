'use client'

import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/BrandFooter'
import PageHero from '@/components/layout/PageHero'
import WhatsAppButton from '@/components/ui/WhatsAppButton'
import AIChatbot from '@/components/ui/AIChatbot'
import { motion } from 'framer-motion'
import { Factory, ShieldCheck, Microscope, Cpu, Leaf, Award, Zap, Package, Wrench, BarChart3, ArrowRight } from 'lucide-react'
import Link from 'next/link'

const capabilities = [
  { title: 'BLDC Motor Engineering', description: 'In-house design and assembly of brushless DC motors optimized for fans, coolers, and mixer grinders — delivering 65% energy savings.', icon: Zap, color: '#0077CC' },
  { title: 'Thermal Management', description: 'Advanced heat dissipation technology integrated into our BLDC cooling systems for extended product lifespan and reliability.', icon: Cpu, color: '#7C3AED' },
  { title: 'Energy Efficiency R&D', description: 'Continuous development to push BLDC efficiency boundaries — targeting BEE 5-Star ratings across all product lines.', icon: Leaf, color: '#22C55E' },
  { title: 'Custom OEM/ODM', description: 'We accept custom BLDC appliance development for distributors and white-label partners — specifications, branding, and packaging.', icon: Package, color: '#F59E0B' },
  { title: 'Smart Product Integration', description: 'IoT-ready products with Wi-Fi control modules, app connectivity, and energy monitoring built into our appliances.', icon: Wrench, color: '#0EA5E9' },
  { title: 'Performance Testing', description: 'Every unit undergoes rigorous electrical, thermal, vibration, and longevity testing before leaving our manufacturing facility.', icon: BarChart3, color: '#EC4899' },
]

const qaSteps = [
  { step: '01', title: 'Component Inspection', desc: 'All raw materials are inspected against IS/IEC quality specs before entering production.' },
  { step: '02', title: 'In-Process Checks', desc: 'Real-time monitoring at every assembly stage ensures early detection of anomalies.' },
  { step: '03', title: 'Efficiency Metrics', desc: 'Voltage, current, and power factor verified against BEE 5-Star efficiency standards.' },
  { step: '04', title: 'Thermal Stability', desc: 'Motors are stress-tested at maximum load for extended hours to guarantee durability.' },
  { step: '05', title: 'Visual & Functional Audit', desc: 'Final 360° inspection of every unit before packaging and certification.' },
  { step: '06', title: 'Continuous Feedback', desc: 'Field data analysis feeds back into R&D to drive iterative hardware improvements.' },
]

const rdHighlights = [
  'Heat-optimized BLDC winding and stator design',
  'Capacitor-less ultra-low start power draw',
  'Variable frequency drive (VFD) motor control',
  'Real-time IoT energy consumption tracking',
  'Humidity-responsive auto-cooling algorithms',
  'Advanced hybrid solar-grid switching logic',
]

export default function ManufacturingPage() {
  return (
    <main className="flex min-h-screen flex-col bg-background">
      <Navbar />

      <PageHero
        title="Factory Excellence"
        subtitle="Meeto Electric Solution is a vertically integrated manufacturer of BLDC-powered, high-efficiency appliances. We design, engineer, and build 100% in-house."
      />

      {/* Made in India Hero Banner */}
      <section className="py-20 -mt-20 relative z-20">
        <div className="container mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-premium rounded-[3rem] p-10 md:p-16 border border-border/50 shadow-2xl overflow-hidden relative"
          >
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 blur-[120px] rounded-full translate-x-1/2 -translate-y-1/2" />
            
            <div className="flex flex-col lg:flex-row items-center justify-between gap-12 relative z-10">
              <div className="flex items-center gap-8">
                <div className="w-24 h-24 rounded-[2rem] bg-background shadow-xl flex items-center justify-center border border-border">
                  <Factory size={48} className="text-primary" />
                </div>
                <div>
                  <h2 className="text-3xl font-black font-poppins tracking-tighter italic">Proudly <span className="text-gradient">Made in India.</span></h2>
                  <p className="text-lg text-muted-foreground font-medium">Headquartered in Nanded, Serving the Nation.</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-8 justify-center">
                {[
                  { value: '100%', label: 'In-House Mfg' },
                  { value: 'BEE 5★', label: 'Star Rated' },
                  { value: 'IS/IEC', label: 'Compliant' },
                ].map((stat) => (
                  <div key={stat.label} className="text-center px-8 border-x border-border/50">
                    <div className="text-4xl font-black font-poppins tracking-tighter text-gradient">{stat.value}</div>
                    <div className="text-[10px] font-black uppercase tracking-[0.2em] opacity-40">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Core Manufacturing Capabilities */}
      <section className="py-24">
        <div className="container mx-auto px-6">
           <div className="text-center mb-20">
             <div className="inline-block px-5 py-2 rounded-full bg-primary/10 text-primary text-[10px] font-black uppercase tracking-[0.3em] mb-6 border border-primary/20">Manufacturing Stack</div>
             <h2 className="text-4xl md:text-5xl font-black font-poppins tracking-tighter italic">Precision <span className="text-gradient">Engineering.</span></h2>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {capabilities.map((cap, i) => (
              <motion.div 
                key={cap.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card p-10 group hover:bg-background transition-colors"
              >
                <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mb-8 shadow-inner group-hover:scale-110 transition-transform">
                  <cap.icon size={32} className="text-primary" />
                </div>
                <h3 className="text-2xl font-black font-poppins tracking-tighter mb-4">{cap.title}</h3>
                <p className="text-muted-foreground font-medium leading-relaxed">{cap.description}</p>
              </motion.div>
            ))}
           </div>
        </div>
      </section>

      {/* 6-Stage Quality Process (Vertical Path) */}
      <section className="py-32 bg-muted/30 relative overflow-hidden">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-black font-poppins tracking-tighter mb-4 italic">The <span className="text-gradient">Zero-Defect</span> Process.</h2>
            <p className="text-xl text-muted-foreground font-medium">6 Stages of Uncompromising Quality Control.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-20 relative">
             <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-1 bg-gradient-to-b from-primary via-secondary to-primary hidden md:block opacity-20" />
             
             {qaSteps.map((qa, i) => (
               <motion.div 
                key={qa.step}
                initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className={`glass-card p-8 relative ${i % 2 !== 0 ? 'md:mt-20' : ''}`}
               >
                 <div className="absolute -top-10 left-8 md:static text-6xl font-black font-poppins text-primary/10 mb-4">{qa.step}</div>
                 <h4 className="text-xl font-black font-poppins tracking-tight mb-3 flex items-center gap-3">
                   <ShieldCheck className="text-primary" size={20} />
                   {qa.title}
                 </h4>
                 <p className="text-muted-foreground font-medium leading-relaxed text-sm">{qa.desc}</p>
               </motion.div>
             ))}
          </div>
        </div>
      </section>

      {/* R&D & Innovation Section (Dark Grid) */}
      <section className="py-32 bg-[#060F1E] relative overflow-hidden text-white">
        <div className="absolute inset-0 bg-aurora opacity-10" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            <div>
              <div className="inline-block px-5 py-2 rounded-full bg-blue-500/10 text-blue-400 text-[10px] font-black uppercase tracking-[0.3em] mb-8 border border-blue-500/20 shadow-sm">
                Innovation Lab
              </div>
              <h2 className="text-5xl font-black font-poppins tracking-tighter mb-10 italic">Research & <span className="text-gradient">Legacy.</span></h2>
              <p className="text-xl text-white/60 font-medium leading-relaxed mb-12">
                Our R&D division is where physics meets efficiency. We benchmark our products against world-class standards to ensure every Meeto appliance is a masterpiece of energy engineering.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {rdHighlights.map((h) => (
                  <div key={h} className="flex items-center gap-4 group">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                    <span className="text-sm font-bold opacity-70 group-hover:opacity-100 transition-opacity">{h}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              {[
                { icon: Microscope, title: 'Precision Testing', desc: 'Power analyzers and thermal maps for peak efficiency.' },
                { icon: Award, title: 'BEE Certification', desc: 'Standardized developmental loop for 5-star ratings.' },
                { icon: Cpu, title: 'IoT Firmware', desc: 'Custom smart stack built for seamless home automation.' },
              ].map((item, i) => (
                <motion.div 
                  key={item.title}
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="glass-premium p-8 flex gap-6 border border-white/10 group hover:border-primary/50 transition-colors"
                >
                   <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                      <item.icon size={32} />
                   </div>
                   <div>
                      <h4 className="text-xl font-black font-poppins tracking-tight mb-2">{item.title}</h4>
                      <p className="text-white/50 text-sm font-medium">{item.desc}</p>
                   </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* OEM/ODM CTA */}
      <section className="py-32">
        <div className="container mx-auto px-6 max-w-5xl">
           <div className="glass-premium rounded-[4rem] p-16 md:p-24 text-center border border-border/50 shadow-2xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-primary/[0.02] group-hover:bg-primary/[0.04] transition-colors" />
              <div className="relative z-10">
                <h2 className="text-4xl md:text-5xl font-black font-poppins tracking-tighter mb-8 italic">Custom BLDC <span className="text-gradient">Manufacturing?</span></h2>
                <p className="text-xl text-muted-foreground font-medium mb-12 max-w-2xl mx-auto">
                  Partner with us for OEM/ODM excellence. We develop custom energy-efficient appliances under your brand with our world-class BLDC stack.
                </p>
                <Link href="/contact" className="btn-nextgen-primary px-12 py-5 text-lg">
                  Start OEM Collaboration <ArrowRight size={20} />
                </Link>
              </div>
           </div>
        </div>
      </section>

      <WhatsAppButton />
      <AIChatbot />
      <Footer />
    </main>
  )
}

'use client'

import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/BrandFooter'
import WhatsAppButton from '@/components/ui/WhatsAppButton'
import AIChatbot from '@/components/ui/AIChatbot'
import { motion } from 'framer-motion'
import { Quote, Lightbulb, Target, Award, Users, Droplets, Cpu, Zap, ArrowRight, CheckCircle2 } from 'lucide-react'
import Link from 'next/link'

const expertise = [
  { area: 'Electrical Systems & Power Engineering', icon: Zap, color: '#0077CC' },
  { area: 'BLDC Motor Technology & Design', icon: Cpu, color: '#7C3AED' },
  { area: 'Water Purification Systems', icon: Droplets, color: '#0EA5E9' },
  { area: 'Solar Energy & Renewable Systems', icon: Award, color: '#22C55E' },
  { area: 'IoT Smart Technology', icon: Lightbulb, color: '#F59E0B' },
  { area: 'Strategic Business Leadership', icon: Users, color: '#EC4899' },
]

const timeline = [
  { period: 'Early Career', title: 'Electrical Engineering Foundation', desc: 'Gained deep knowledge in electrical systems, power management, and energy-efficient motor technologies.' },
  { period: 'Mid Career', title: 'Water Purification & Smart Tech', desc: 'Expanded expertise into water purification systems and smart technology solutions.' },
  { period: 'Innovation Phase', title: 'BLDC Technology Research', desc: 'Intensively researched BLDC motor technology and its potential to revolutionize everyday appliances in India.' },
  { period: '2026', title: 'Founded Meeto Electric Solution Pvt. Ltd.', desc: 'Incorporated Meeto Electric with CIN: U27501PN2026PTC251189 — turning vision into reality to deliver affordable, energy-efficient solutions.' },
]

const values = [
  { title: 'Customer First', desc: 'Every product and service decision is driven by genuine customer benefit — not just revenue.', icon: Users },
  { title: 'Innovation Always', desc: 'Continuous R&D and product improvement is non-negotiable. We never stop improving.', icon: Lightbulb },
  { title: 'Affordable Impact', desc: 'Premium quality and advanced technology must be accessible to the common Indian consumer.', icon: Target },
]

export default function DirectorPage() {
  return (
    <main className="flex min-h-screen flex-col bg-background">
      <Navbar />

      {/* Hero Section - Editorial Style */}
      <section className="pt-48 pb-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-aurora opacity-10" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
            
            {/* Image/Identity Card */}
            <motion.div 
               initial={{ opacity: 0, x: -50 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               className="flex justify-center lg:justify-start"
            >
              <div className="relative group">
                <div className="absolute -inset-4 bg-gradient-to-r from-primary to-secondary opacity-20 blur-2xl group-hover:opacity-30 transition-opacity" />
                <div className="glass-premium w-80 h-[28rem] rounded-[3rem] p-8 flex flex-col items-center justify-center text-center relative border border-white/20 shadow-2xl">
                   <div className="w-32 h-32 rounded-full mb-10 bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-4xl font-black text-white shadow-xl ring-8 ring-background">
                     ME
                   </div>
                   <div className="space-y-2 mb-10">
                    <h2 className="text-3xl font-black font-poppins tracking-tighter">The Visionary</h2>
                    <p className="text-xs font-black uppercase tracking-[0.3em] opacity-40">Founder & Director</p>
                   </div>
                   <div className="flex flex-col gap-3 w-full">
                     <div className="px-5 py-3 rounded-2xl bg-primary/10 text-primary text-[10px] font-black uppercase tracking-widest border border-primary/20">
                       Electrical Engineer
                     </div>
                     <div className="px-5 py-3 rounded-2xl bg-secondary/10 text-secondary text-[10px] font-black uppercase tracking-widest border border-secondary/20">
                       R&D Innovator
                     </div>
                   </div>
                </div>
                <motion.div 
                  initial={{ rotate: -5 }}
                  whileHover={{ rotate: 0 }}
                  className="absolute -bottom-6 -right-10 glass-premium px-6 py-4 rounded-3xl border border-white/20 shadow-2xl"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-green-500/10 text-green-500 flex items-center justify-center">
                      <CheckCircle2 size={24} />
                    </div>
                    <div className="font-black text-xs tracking-tight">Make in India<br/>Champion</div>
                  </div>
                </motion.div>
              </div>
            </motion.div>

            {/* Content Area */}
            <motion.div
               initial={{ opacity: 0, x: 50 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
            >
              <div className="inline-block px-5 py-2 rounded-full bg-primary/10 text-primary text-[10px] font-black uppercase tracking-[0.3em] mb-8 border border-primary/20 shadow-sm">
                Director&apos;s Profile
              </div>
              <h1 className="text-5xl md:text-6xl font-black font-poppins tracking-tighter mb-10 italic leading-[1.1]">
                Revolutionizing <span className="text-gradient">Indian Energy</span> Consumption.
              </h1>

              <div className="relative mb-12 group">
                <Quote size={64} className="absolute -top-10 -left-10 text-primary/10 group-hover:text-primary/20 transition-colors" />
                <p className="text-2xl text-muted-foreground font-semibold leading-relaxed relative z-10 italic">
                  &ldquo;Meeto Electric was born from the conviction that energy-efficient technology is not a luxury — it is every Indian&apos;s right. We are building products that don&apos;t just work, they matter.&rdquo;
                </p>
              </div>

              <div className="flex flex-wrap gap-6">
                 <Link href="/contact" className="btn-nextgen-primary px-10 py-5 text-lg">
                    Speak with Director <ArrowRight size={20} />
                 </Link>
                 <Link href="/manufacturing" className="btn-nextgen-outline px-10 py-5 text-lg">
                    Our Factory Legacy
                 </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Philosophies */}
      <section className="py-32 bg-muted/30 relative">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((v, i) => (
              <motion.div 
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card p-12 group hover:bg-background transition-colors"
              >
                <div className="w-16 h-16 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-8 shadow-inner group-hover:scale-110 transition-transform">
                  <v.icon size={32} />
                </div>
                <h3 className="text-2xl font-black font-poppins tracking-tighter mb-4">{v.title}</h3>
                <p className="text-muted-foreground font-medium leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Domain Expertise - Grid */}
      <section className="py-32">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-20">
              <h2 className="text-4xl font-black font-poppins tracking-tighter mb-4">Functional Mastery</h2>
              <div className="w-24 h-1.5 bg-secondary mx-auto rounded-full" />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {expertise.map((e) => (
                <motion.div 
                   key={e.area}
                   whileHover={{ x: 10 }}
                   className="glass-card p-6 flex items-center gap-6 border-l-4"
                   style={{ borderLeftColor: e.color }}
                >
                  <div className="w-12 h-12 rounded-2xl bg-muted flex items-center justify-center text-primary">
                    <e.icon size={24} />
                  </div>
                  <span className="font-black text-sm tracking-tight">{e.area}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* The Journey - Editorial Timeline */}
      <section className="py-32 bg-muted/30">
        <div className="container mx-auto px-6 max-w-4xl">
           <div className="text-center mb-20">
             <h2 className="text-4xl font-black font-poppins tracking-tighter mb-4 italic">The Path to <span className="text-gradient">Meeto</span></h2>
           </div>

           <div className="space-y-12 relative before:absolute before:inset-0 before:left-6 before:w-1 before:bg-gradient-to-b before:from-primary before:to-secondary">
             {timeline.map((t, i) => (
               <motion.div 
                 key={i}
                 initial={{ opacity: 0, x: -30 }}
                 whileInView={{ opacity: 1, x: 0 }}
                 viewport={{ once: true }}
                 className="relative pl-20"
               >
                 <div className="absolute left-3.5 top-2 w-6 h-6 rounded-full bg-background border-4 border-primary z-10" />
                 <div className="glass-premium p-10 rounded-[2.5rem] border border-white/20 shadow-xl">
                    <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-[10px] font-black uppercase tracking-widest mb-4">
                      {t.period}
                    </span>
                    <h3 className="text-2xl font-black font-poppins tracking-tighter mb-4">{t.title}</h3>
                    <p className="text-lg text-muted-foreground font-medium leading-relaxed">
                      {t.desc}
                    </p>
                 </div>
               </motion.div>
             ))}
           </div>
        </div>
      </section>

      {/* Personal Commitment */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/[0.03] -skew-y-3 origin-right" />
        <div className="container mx-auto px-6 relative z-10 text-center max-w-4xl">
           <div className="glass-premium p-16 rounded-[4rem] border border-border/50 shadow-2xl relative">
              <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-20 h-20 rounded-[2rem] bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white shadow-xl">
                <Target size={40} />
              </div>
              <h2 className="text-4xl md:text-5xl font-black font-poppins tracking-tighter mb-8 mt-4">
                Personal Quality Assurance.
              </h2>
              <p className="text-xl text-muted-foreground font-medium leading-relaxed mb-12">
                &ldquo;We stand behind every circuit, every blade, and every panel we install. If you are not fully satisfied with our energy solution, my doors are always open for direct feedback.&rdquo;
              </p>
              <Link href="/contact" className="btn-nextgen-primary px-12 py-5 text-lg">
                 Direct Consultation Line
              </Link>
           </div>
        </div>
      </section>

      <WhatsAppButton />
      <AIChatbot />
      <Footer />
    </main>
  )
}

'use client'

import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/BrandFooter'
import PageHero from '@/components/layout/PageHero'
import { motion } from 'framer-motion'
import { Camera as Instagram, Users as Linkedin, Globe as Facebook, Video as Youtube, Send, MessageCircle, Share2, Users } from 'lucide-react'

const socialPlatforms = [
  {
    name: 'Instagram',
    handle: '@meetoelectricsolution',
    icon: Instagram,
    color: 'linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)',
    description: 'Visual stories of our latest BLDC and Solar installations.',
    stat: '10K+ Community',
  },
  {
    name: 'LinkedIn',
    handle: 'Meeto Electric Solution',
    icon: Linkedin,
    color: '#0077b5',
    description: 'Professional updates on energy tech & corporate partnerships.',
    stat: '500+ Connections',
  },
  {
    name: 'Facebook',
    handle: 'Meeto Electric Official',
    icon: Facebook,
    color: '#1877f2',
    description: 'Community reviews and project photo galleries.',
    stat: '5K+ Followers',
  },
  {
    name: 'YouTube',
    handle: 'Meeto Tech Channel',
    icon: Youtube,
    color: '#ff0000',
    description: 'How-to guides on smart home automation and solar maintenance.',
    stat: '20+ Tutorials',
  },
]

const recentUpdates = [
  { date: 'Today', text: 'New installation completed: 15kW Hybrid Solar Plant in Nanded.' },
  { date: 'Yesterday', text: 'Why BLDC mixers are the future of energy-saving kitchens. [Read More]' },
  { date: '2 Days Ago', text: '500+ households now powered by Meeto smart systems.' },
]

export default function SocialHubPage() {
  return (
    <main className="flex min-h-screen flex-col bg-background">
      <Navbar />
      
      <PageHero 
        title="Social Hub"
        subtitle="Join the green energy revolution. Connect with our community across India."
      />

      {/* Social Grid */}
      <section className="py-24 relative overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {socialPlatforms.map((platform, i) => (
              <motion.a
                key={platform.name}
                href="#"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -10 }}
                className="glass-premium p-8 h-full flex flex-col items-center text-center group border-border/50"
              >
                <div 
                  className="w-20 h-20 rounded-3xl flex items-center justify-center mb-8 shadow-xl transition-transform group-hover:scale-110"
                  style={{ background: platform.color, color: 'white' }}
                >
                  <platform.icon size={40} />
                </div>
                <h2 className="text-xl font-black font-poppins tracking-tighter mb-2 italic">{platform.name}</h2>
                <div className="text-xs font-bold text-primary mb-4">{platform.handle}</div>
                <p className="text-sm text-muted-foreground mb-8 leading-relaxed">
                  {platform.description}
                </p>
                <div className="mt-auto flex items-center gap-2 px-4 py-2 bg-muted/50 rounded-full text-[10px] font-black uppercase tracking-widest opacity-60">
                   <Users size={12} /> {platform.stat}
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Live-ish Stream Section */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-20">
            <div className="flex-1">
               <h2 className="text-4xl font-black font-poppins tracking-tighter mb-8 italic">
                 Live Feed <span className="text-primary italic">.</span>
               </h2>
               <p className="text-xl text-muted-foreground leading-relaxed mb-12">
                 Stay updated with real-time installations, energy-saving tips, and corporate announcements from the Meeto headquarters.
               </p>
               <div className="space-y-6">
                 {recentUpdates.map((update, i) => (
                   <motion.div 
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="flex gap-4 p-4 rounded-2xl bg-background/50 border border-border/50"
                   >
                     <div className="text-[10px] font-black text-primary uppercase pt-1">{update.date}</div>
                     <p className="text-sm font-bold tracking-tight">{update.text}</p>
                   </motion.div>
                 ))}
               </div>
            </div>
            
            <div className="w-full md:w-[400px]">
               <motion.div 
                 animate={{ rotate: [0, 2, 0, -2, 0] }}
                 transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" as const }}
                 className="glass-premium aspect-square rounded-[3rem] p-4 relative"
               >
                 <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 via-transparent to-secondary/20 rounded-[3rem]" />
                 <div className="w-full h-full rounded-[2.5rem] bg-muted flex items-center justify-center overflow-hidden relative">
                    {/* Placeholder for real social preview */}
                    <Share2 size={60} className="text-primary opacity-20" />
                    <div className="absolute bottom-8 left-8 right-8 p-4 glass rounded-2xl">
                       <div className="flex items-center gap-3">
                         <div className="w-8 h-8 rounded-full bg-primary" />
                         <div className="h-2 w-24 bg-muted-foreground/20 rounded" />
                       </div>
                    </div>
                 </div>
               </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Footer for Social */}
      <section className="py-24 text-center">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-center gap-8 mb-12">
            <MessageCircle size={40} className="text-primary animate-pulse" />
            <div className="h-1 w-20 bg-border" />
            <Send size={40} className="text-secondary" />
          </div>
          <h2 className="text-3xl font-black font-poppins tracking-tighter mb-8">Ready to start the conversation?</h2>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-nextgen-primary px-12 py-5"
          >
            Direct Message Us
          </motion.button>
        </div>
      </section>

      <Footer />
    </main>
  )
}

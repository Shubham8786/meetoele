'use client'

import { motion } from 'framer-motion'
import { ShieldCheck, Zap, Award, Headphones, Clock, Rocket } from 'lucide-react'

const features = [
  {
    title: 'Fast Deployment',
    description: 'Rapid response team for installations and emergency repairs.',
    icon: Rocket,
  },
  {
    title: 'Certified Experts',
    description: 'Highly trained engineers with decades of combined experience.',
    icon: Award,
  },
  {
    title: 'Smart Tech First',
    description: 'Leading edge IoT solutions for modern infrastructure.',
    icon: Zap,
  },
  {
    title: 'Safety Guaranteed',
    description: 'Strict adherence to international safety and quality standards.',
    icon: ShieldCheck,
  },
  {
    title: '24/7 Support',
    description: 'Round-the-clock assistance for critical electrical needs.',
    icon: Headphones,
  },
  {
    title: 'Energy Efficient',
    description: 'Saving you costs and reducing environment impact.',
    icon: Clock,
  },
]

export default function WhyChooseUs() {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-0 right-1/4 w-px h-full bg-gradient-to-b from-transparent via-primary to-transparent" />
        <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-primary/30 to-transparent" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-sm font-bold text-primary uppercase tracking-[0.3em] mb-4">Why Meeto Electric</h2>
          <h3 className="text-4xl md:text-5xl font-bold font-poppins mb-6">
            Engineered for <span className="text-gradient">Performance</span>
          </h3>
          <p className="text-foreground/60 leading-relaxed">
            We don't just provide services; we build long-term partnerships through quality, reliability, and technical innovation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group p-8 rounded-2xl glass border-white/5 hover:border-primary/30 transition-all duration-300 hover:bg-white/[0.02]"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-background transition-all duration-300">
                <feature.icon size={24} />
              </div>
              <h4 className="text-xl font-bold mb-3 font-poppins">{feature.title}</h4>
              <p className="text-sm text-foreground/60 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

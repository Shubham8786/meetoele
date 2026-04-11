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

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
}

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

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 relative"
        >
          {/* Animated Circuit Lines (Visual only, hidden on mobile) */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none hidden lg:block opacity-30 z-0" style={{ minHeight: '600px' }}>
            <motion.path 
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              transition={{ duration: 2, ease: "easeInOut" }}
              d="M 150 100 L 300 100 L 350 150 L 500 150 M 600 200 L 700 200 L 750 250 L 900 250" 
              fill="transparent" 
              stroke="var(--color-primary)" 
              strokeWidth="2" 
              strokeDasharray="4 4"
            />
          </svg>

          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={itemVariants}
              className="group relative p-8 rounded-2xl glass border-white/5 hover:border-primary/30 transition-all duration-300 hover:bg-white/[0.02] z-10"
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
        </motion.div>
      </div>
    </section>
  )
}

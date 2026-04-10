'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { CheckCircle2, ArrowRight } from 'lucide-react'
import Link from 'next/link'

const stats = [
  { label: 'Years of Experience', value: '15+' },
  { label: 'Projects Completed', value: '500+' },
  { label: 'Certified Experts', value: '50+' },
]

export default function AboutPreview() {
  return (
    <section className="py-24 bg-[#0F0F0F] relative overflow-hidden">
      {/* Decorative Glow */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Image Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2 relative"
          >
            <div className="relative z-10 rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
              <Image
                src="/images/about-preview.png"
                alt="Meeto Electric Team"
                width={600}
                height={400}
                className="w-full h-auto grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>
            {/* Accent Borders */}
            <div className="absolute -top-4 -left-4 w-24 h-24 border-t-2 border-l-2 border-primary rounded-tl-2xl" />
            <div className="absolute -bottom-4 -right-4 w-24 h-24 border-b-2 border-r-2 border-primary rounded-br-2xl" />
          </motion.div>

          {/* Text Column */}
          <div className="w-full lg:w-1/2">
            <h2 className="text-sm font-bold text-primary uppercase tracking-[0.3em] mb-4">Who We Are</h2>
            <h3 className="text-4xl md:text-5xl font-bold font-poppins mb-8">
              Reliable Power Solutions <br />
              <span className="text-foreground/40">Since 2011.</span>
            </h3>
            <p className="text-foreground/60 leading-relaxed mb-8">
              Meeto Electric Solution Private Limited is a pioneer in providing end-to-end electrical engineering services. We combine traditional expertise with modern IoT technology to deliver systems that are not just functional, but smart and sustainable.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              {[
                'Certified Professional Engineers',
                '24/7 Emergency Support',
                'Advanced IoT Monitoring',
                'Energy Saving Audits',
              ].map((item) => (
                <div key={item} className="flex items-center space-x-3">
                  <CheckCircle2 className="text-primary w-5 h-5 flex-shrink-0" />
                  <span className="text-sm font-medium text-foreground/80">{item}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-12 mb-10">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <div className="text-3xl font-bold text-white font-poppins">{stat.value}</div>
                  <div className="text-xs uppercase tracking-widest text-foreground/40 font-bold">{stat.label}</div>
                </div>
              ))}
            </div>

            <Link
              href="/about"
              className="inline-flex items-center space-x-3 px-8 py-4 glass text-white font-bold rounded-lg hover:bg-primary hover:text-background transition-all duration-300 group"
            >
              <span>Discover Our Story</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

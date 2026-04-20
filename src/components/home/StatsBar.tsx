'use client'

import { motion, useMotionValue, useTransform, animate } from 'framer-motion'
import { useEffect, useRef } from 'react'
import { TrendingUp, MapPin, ThumbsUp, Package } from 'lucide-react'

const stats = [
  { value: 500, suffix: '+', label: 'Installations Done', icon: TrendingUp },
  { value: 3, suffix: '', label: 'States Served', icon: MapPin },
  { value: 98, suffix: '%', label: 'Satisfaction', icon: ThumbsUp },
  { value: 20, suffix: '+', label: 'Products Range', icon: Package },
]

function CountUp({ to, suffix }: { to: number, suffix: string }) {
  const count = useMotionValue(0)
  const rounded = useTransform(count, (latest) => Math.round(latest))
  const ref = useRef(null)

  useEffect(() => {
    const controls = animate(count, to, { duration: 2, ease: "easeOut" as const })
    return controls.stop
  }, [count, to])

  useEffect(() => {
    const unsubscribe = rounded.on("change", (v) => {
      if (ref.current) {
        (ref.current as HTMLElement).textContent = v.toLocaleString() + suffix
      }
    })
    return unsubscribe
  }, [rounded, suffix])

  return <span ref={ref}>0{suffix}</span>
}

export default function StatsBar() {
  return (
    <section className="py-24 bg-muted/30 relative overflow-hidden">
      {/* Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[300px] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, i) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="text-center group"
              >
                <div className="w-16 h-16 rounded-[2rem] bg-background shadow-lg border border-border flex items-center justify-center mx-auto mb-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-500 group-hover:rotate-6">
                  <Icon size={28} className="text-primary group-hover:text-white transition-colors" />
                </div>
                <div className="text-4xl md:text-5xl font-black font-poppins tracking-tighter mb-2">
                  <CountUp to={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-xs font-black uppercase tracking-[0.2em] opacity-40 group-hover:opacity-100 group-hover:text-primary transition-all">
                  {stat.label}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

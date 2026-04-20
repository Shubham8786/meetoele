'use client'

import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/BrandFooter'
import PageHero from '@/components/layout/PageHero'
import { motion } from 'framer-motion'
import { Gavel, CheckCircle, AlertTriangle, Zap, HelpCircle } from 'lucide-react'

const terms = [
  {
    title: 'Service Agreement',
    icon: Gavel,
    content: 'By engaging with Meeto Electric Solution Pvt. Ltd., you agree to our service terms regarding site surveys, installation timelines, and technical requirements for BLDC and solar integrations.',
  },
  {
    title: 'Equipment Warranty',
    icon: CheckCircle,
    content: 'All BLDC fans, solar air conditioners, and IoT devices provided by Meeto carry manufacturer warranties. Warranty claims are subject to proper usage and authorized maintenance only.',
  },
  {
    title: 'Safety Compliance',
    icon: Zap,
    content: 'Electrical work involves inherent risks. Customers must provide safe access to installation sites. We comply with all IS/IEC safety standards and are not liable for external grid-side failures.',
  },
  {
    title: 'Intellectual Property',
    icon: AlertTriangle,
    content: 'All software, designs, and engineering patterns related to our IoT Smart Automation and Green Tech solutions are the sole property of Meeto Electric Solution Pvt. Ltd.',
  },
  {
    title: 'Support & Maintenance',
    icon: HelpCircle,
    content: 'Ongoing maintenance is provided through our AMC (Annual Maintenance Contract) plans. Emergency support is prioritized for active subscription holders.',
  },
]

export default function TermsPage() {
  return (
    <main className="flex min-h-screen flex-col bg-background">
      <Navbar />
      
      <PageHero 
        title="Terms of Service"
        subtitle="The legal framework that ensures quality and safety in every installation."
      />

      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
            {terms.map((term, i) => (
              <motion.div
                key={term.title}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card p-10 relative overflow-hidden group"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2" />
                <div className="w-14 h-14 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-8">
                  <term.icon size={28} />
                </div>
                <h2 className="text-xl font-black font-poppins tracking-tight mb-4">{term.title}</h2>
                <p className="text-muted-foreground leading-relaxed">
                  {term.content}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="mt-20 glass-premium p-8 rounded-3xl border border-primary/20 text-center max-w-2xl mx-auto">
            <p className="text-sm font-bold text-primary mb-2">LEGAL NOTICE</p>
            <p className="text-sm text-muted-foreground leading-relaxed italic">
              Meeto Electric Solution Private Limited (CIN: U27501PN2026PTC251189) is governed by the laws of Maharashtra, India. By using our website or services, you consent to the jurisdiction of the courts in Nanded, Maharashtra.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}

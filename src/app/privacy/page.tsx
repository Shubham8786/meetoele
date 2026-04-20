'use client'

import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/BrandFooter'
import PageHero from '@/components/layout/PageHero'
import { motion } from 'framer-motion'
import { Shield, Lock, Eye, FileText, Bell } from 'lucide-react'

const sections = [
  {
    title: 'Information We Collect',
    icon: Eye,
    content: 'We collect information you provide directly to us, such as when you submit a contact form, request a quote for solar/BLDC installations, or sign up for services. This includes your name, email address, phone number, and site address.',
  },
  {
    title: 'How We Use Your Data',
    icon: Lock,
    content: 'Our primary goal is to provide high-efficiency electrical solutions. We use your data to communicate regarding project estimates, manage AMC subscriptions, and perform IoT-based diagnostics for your smart appliances.',
  },
  {
    title: 'Data Security',
    icon: Shield,
    content: 'We implement industry-standard encryption and security protocols to protect your personal information. Your data related to home energy patterns or site surveys is strictly confidential.',
  },
  {
    title: 'Cookies & Tracking',
    icon: FileText,
    content: 'Our website uses cookies to enhance user experience and analyze site traffic. You can manage your cookie preferences through your browser settings.',
  },
  {
    title: 'Policy Updates',
    icon: Bell,
    content: 'As we expand our solar and IoT services, this policy may be updated. We notify our customers of any significant changes via email or prominent site notices.',
  },
]

export default function PrivacyPage() {
  return (
    <main className="flex min-h-screen flex-col bg-background">
      <Navbar />
      
      <PageHero 
        title="Privacy Policy"
        subtitle="Your trust is our foundation. Learn how Meeto Electric Solution Pvt. Ltd. protects and manages your data."
      />

      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto space-y-12">
            {sections.map((section, i) => (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-premium p-8 md:p-12 rounded-[2.5rem] border border-border/50"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center">
                    <section.icon size={24} />
                  </div>
                  <h2 className="text-2xl font-black font-poppins tracking-tight italic">{section.title}</h2>
                </div>
                <p className="text-lg text-muted-foreground leading-relaxed font-medium">
                  {section.content}
                </p>
              </motion.div>
            ))}

            <div className="pt-12 text-center text-muted-foreground">
              <p className="text-sm font-bold uppercase tracking-widest opacity-40">Last Updated: April 2026</p>
              <p className="mt-4">For any privacy-related queries, contact us at: <a href="mailto:meetoelectricsolution@gmail.com" className="text-primary hover:underline">meetoelectricsolution@gmail.com</a></p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}

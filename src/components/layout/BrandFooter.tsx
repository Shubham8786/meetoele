'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, MessageCircle, ArrowRight } from 'lucide-react'

import Logo from './Logo'

const footerLinks = {
  company: [
    { name: 'About Us', href: '/about' },
    { name: 'Manufacturing', href: '/manufacturing' },
    { name: 'Director Profile', href: '/director' },
    { name: 'Social Hub', href: '/social' },
    { name: 'Contact', href: '/contact' },
  ],
  services: [
    { name: 'Electrical Installation', href: '/services' },
    { name: 'Maintenance & AMC', href: '/services' },
    { name: 'IoT Smart Automation', href: '/services' },
    { name: 'Solar Installation', href: '/services' },
  ],
  products: [
    { name: 'BLDC Fans', href: '/products' },
    { name: 'BLDC Coolers', href: '/products' },
    { name: 'Solar Air Conditioners', href: '/products' },
    { name: 'Solar Fans & Inverters', href: '/products' },
  ],
}

export default function Footer() {
  return (
    <footer className="relative pt-32 pb-12 overflow-hidden bg-background">
      {/* Background Aurora Effect */}
      <div className="absolute bottom-0 left-0 w-full h-[500px] pointer-events-none opacity-20">
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-primary/20 blur-[150px] rounded-full translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-10 left-10 w-[400px] h-[400px] bg-secondary/15 blur-[120px] rounded-full translate-y-1/2 -translate-x-1/4" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-16 mb-24">

          {/* Brand & Mission — 2 cols */}
          <div className="lg:col-span-2 space-y-8">
            <Link href="/">
              <Logo className="scale-110 origin-left" />
            </Link>

            <p className="text-base leading-relaxed text-muted-foreground max-w-sm">
              Powering the future with high-efficiency BLDC appliances and intelligent solar systems. We are dedicated to delivering sustainable innovation to Every Indian Home.
            </p>

            <div className="space-y-4">
              <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary/60">Registered Identity</div>
              <p className="text-sm font-mono text-muted-foreground/60">CIN: U27501PN2026PTC251189</p>
            </div>

            <div className="flex gap-4">
              {[
                { icon: MessageCircle, color: '#25D366', href: 'https://wa.me/918055630056' },
                { icon: Mail, color: '#0077CC', href: 'mailto:meetoelectricsolution@gmail.com' }
              ].map((social, i) => (
                <motion.a
                  key={i}
                  href={social.href}
                  whileHover={{ y: -4 }}
                  className="w-11 h-11 rounded-xl border border-border flex items-center justify-center transition-all hover:border-primary/50 hover:bg-primary/5"
                >
                  <social.icon size={20} className="opacity-70" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links Sections */}
          {[
            { title: 'Company', list: footerLinks.company },
            { title: 'Products', list: footerLinks.products },
          ].map((section) => (
            <div key={section.title}>
              <h4 className="font-black mb-8 font-poppins uppercase tracking-widest text-[11px] opacity-40">{section.title}</h4>
              <ul className="space-y-4">
                {section.list.map((link) => (
                  <li key={link.name}>
                    <Link href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center group gap-0 hover:gap-2">
                      <ArrowRight size={12} className="opacity-0 -ml-3 group-hover:opacity-100 transition-all" />
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact Details */}
          <div>
            <h4 className="font-black mb-8 font-poppins uppercase tracking-widest text-[11px] opacity-40">Get in Touch</h4>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="p-2 rounded-lg bg-primary/10 text-primary">
                  <MapPin size={16} />
                </div>
                <span className="text-xs text-muted-foreground leading-relaxed">
                  1, Nanded Balaji Nagar, Near Hanuman Mandir,
                  Taroda BK, Nanded, Maharashtra 431605
                </span>
              </div>
              <div className="flex items-center gap-4">
                <div className="p-2 rounded-lg bg-primary/10 text-primary">
                  <Phone size={16} />
                </div>
                <div className="space-y-1">
                  <a href="tel:8788090789" className="text-xs text-muted-foreground hover:text-primary transition-colors block font-mono font-bold">+91 87880 90789</a>
                  <a href="tel:8055630056" className="text-xs text-muted-foreground hover:text-primary transition-colors block font-mono font-bold">+91 80556 30056</a>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="p-2 rounded-lg bg-primary/10 text-primary">
                  <Mail size={16} />
                </div>
                <a href="mailto:meetoelectricsolution@gmail.com" className="text-xs text-muted-foreground hover:text-primary transition-colors break-all">
                  meetoelectricsolution@gmail.com
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-10 border-t border-border flex flex-col md:flex-row items-center justify-between gap-6 text-[10px] font-bold uppercase tracking-[0.2em] opacity-40">
          <p>© {new Date().getFullYear()} Meeto Electric Solution Pvt. Ltd.</p>
          <div className="flex items-center gap-8">
            <Link href="/privacy" className="hover:text-primary transition-colors">Privacy</Link>
            <Link href="/terms" className="hover:text-primary transition-colors">Terms</Link>
            <a href="#" className="hover:text-primary transition-colors">Made in India</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

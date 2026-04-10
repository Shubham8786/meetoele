import Link from 'next/link'
import { Zap, Phone, Mail, MapPin, Facebook, Instagram, Globe, Linkedin } from 'lucide-react'

const footerLinks = {
  company: [
    { name: 'About Us', href: '/about' },
    { name: 'Projects', href: '/projects' },
    { name: 'Careers', href: '#' },
    { name: 'Blog', href: '#' },
  ],
  services: [
    { name: 'Electrical Installation', href: '/services' },
    { name: 'Maintenance & Repair', href: '/services' },
    { name: 'Smart IoT Systems', href: '/services' },
    { name: 'Energy Solutions', href: '/services' },
  ],
}

export default function Footer() {
  return (
    <footer className="bg-background border-t border-white/10 pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center space-x-2 group">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center shadow-neon">
                <Zap className="text-background w-5 h-5 fill-current" />
              </div>
              <span className="text-lg font-bold font-poppins tracking-tight uppercase">
                Meeto<span className="text-primary">Electric</span>
              </span>
            </Link>
            <p className="text-foreground/60 leading-relaxed text-sm">
              Providing innovative, reliable, and energy-efficient electrical solutions for a smarter tomorrow. Expert services for industrial, commercial, and residential clients.
            </p>
            <div className="flex items-center space-x-4">
              {[Facebook, Instagram, Globe, Linkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-full glass flex items-center justify-center text-foreground/60 hover:text-primary hover:border-primary transition-all duration-300"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-bold mb-6 font-poppins uppercase tracking-wider text-sm">Quick Links</h4>
            <ul className="space-y-4">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-foreground/60 hover:text-primary transition-colors text-sm">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold mb-6 font-poppins uppercase tracking-wider text-sm">Our Services</h4>
            <ul className="space-y-4">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-foreground/60 hover:text-primary transition-colors text-sm">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold mb-6 font-poppins uppercase tracking-wider text-sm">Get in Touch</h4>
            <ul className="space-y-5">
              <li className="flex items-start space-x-3 group">
                <MapPin className="text-primary mt-1 flex-shrink-0" size={18} />
                <span className="text-foreground/60 text-sm">123 Energy Square, Cyber City, India</span>
              </li>
              <li className="flex items-center space-x-3 group">
                <Phone className="text-primary flex-shrink-0" size={18} />
                <span className="text-foreground/60 text-sm font-medium group-hover:text-primary transition-colors">+91 98765 43210</span>
              </li>
              <li className="flex items-center space-x-3 group">
                <Mail className="text-primary flex-shrink-0" size={18} />
                <span className="text-foreground/60 text-sm group-hover:text-primary transition-colors">info@meeto-electric.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-medium text-foreground/40">
          <p>© {new Date().getFullYear()} Meeto Electric Solution Private Limited. All Rights Reserved.</p>
          <div className="flex items-center space-x-6">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-primary transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

import Link from 'next/link'
import { Zap, Phone, Mail, MapPin, MessageCircle } from 'lucide-react'

const footerLinks = {
  company: [
    { name: 'About Us', href: '/about' },
    { name: 'Manufacturing', href: '/manufacturing' },
    { name: 'Director Profile', href: '/director' },
    { name: 'Admin Panel', href: '/admin' },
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
    <footer style={{ backgroundColor: '#060F1E', color: '#94A3B8' }} className="pt-20 pb-10 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-16">

          {/* Brand — 2 cols */}
          <div className="lg:col-span-2 space-y-5">
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="w-10 h-10 bg-[#0077CC] rounded-lg flex items-center justify-center shadow-md">
                <Zap className="text-white w-5 h-5 fill-current" />
              </div>
              <div>
                <span className="text-lg font-bold font-poppins text-white tracking-tight leading-none block">
                  Meeto<span className="text-[#0077CC]">Electric</span>
                </span>
                <span className="text-[9px] font-semibold uppercase tracking-[0.15em] text-white/40">
                  Solution Pvt. Ltd.
                </span>
              </div>
            </Link>

            <p className="text-sm leading-relaxed text-white/50">
              Powering the future with smart, energy-efficient BLDC appliances, solar products, and intelligent IoT electrical systems across India.
            </p>

            <div className="text-xs text-white/30 space-y-1">
              <p>CIN: U27501PN2026PTC251189</p>
            </div>

            <div className="flex gap-3">
              <a
                href="https://wa.me/918055630056"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-[#25D366]/10 border border-[#25D366]/20 flex items-center justify-center text-[#25D366] hover:bg-[#25D366]/20 transition-colors"
              >
                <MessageCircle size={16} />
              </a>
              <a
                href="mailto:meetoelectricsolution@gmail.com"
                className="w-9 h-9 rounded-lg bg-[#0077CC]/10 border border-[#0077CC]/20 flex items-center justify-center text-[#0077CC] hover:bg-[#0077CC]/20 transition-colors"
              >
                <Mail size={16} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-5 font-poppins uppercase tracking-wider text-xs">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm text-white/50 hover:text-[#0077CC] transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold mb-5 font-poppins uppercase tracking-wider text-xs">Services</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-sm text-white/50 hover:text-[#22C55E] transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold mb-5 font-poppins uppercase tracking-wider text-xs">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="text-[#0077CC] mt-0.5 flex-shrink-0" size={15} />
                <span className="text-xs text-white/50 leading-relaxed">
                  1, Nanded Balaji Nagar, Near Hanuman Mandir,<br />
                  Taroda BK, Nanded, Maharashtra 431605
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-[#0077CC] flex-shrink-0" size={15} />
                <div className="space-y-1">
                  <a href="tel:8788090789" className="text-xs text-white/50 hover:text-[#0077CC] transition-colors block">+91 87880 90789</a>
                  <a href="tel:8055630056" className="text-xs text-white/50 hover:text-[#0077CC] transition-colors block">+91 80556 30056</a>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-[#0077CC] flex-shrink-0" size={15} />
                <a href="mailto:meetoelectricsolution@gmail.com" className="text-xs text-white/50 hover:text-[#0077CC] transition-colors break-all">
                  meetoelectricsolution@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/30">
          <p>© {new Date().getFullYear()} Meeto Electric Solution Pvt. Ltd. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-[#0077CC] transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-[#0077CC] transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

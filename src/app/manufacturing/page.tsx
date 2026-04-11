import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/BrandFooter'
import PageHero from '@/components/layout/PageHero'
import WhatsAppButton from '@/components/ui/WhatsAppButton'
import AIChatbot from '@/components/ui/AIChatbot'
import { Factory, ShieldCheck, Microscope, Cpu, Leaf, Award, CheckCircle, Zap, Package, Wrench, BarChart3 } from 'lucide-react'
import Link from 'next/link'

const capabilities = [
  { title: 'BLDC Motor Engineering', description: 'In-house design and assembly of brushless DC motors optimized for fans, coolers, and mixer grinders — delivering 65% energy savings.', icon: Zap, color: '#0077CC', bg: 'rgba(0,119,204,0.08)' },
  { title: 'Thermal Management', description: 'Advanced heat dissipation technology integrated into our BLDC cooling systems for extended product lifespan and reliability.', icon: Cpu, color: '#7C3AED', bg: 'rgba(124,58,237,0.08)' },
  { title: 'Energy Efficiency R&D', description: 'Continuous development to push BLDC efficiency boundaries — targeting BEE 5-Star ratings across all product lines.', icon: Leaf, color: '#22C55E', bg: 'rgba(34,197,94,0.08)' },
  { title: 'Custom OEM/ODM', description: 'We accept custom BLDC appliance development for distributors and white-label partners — specifications, branding, and packaging.', icon: Package, color: '#F59E0B', bg: 'rgba(245,158,11,0.08)' },
  { title: 'Smart Product Integration', description: 'IoT-ready products with Wi-Fi control modules, app connectivity, and energy monitoring built into our appliances.', icon: Wrench, color: '#0EA5E9', bg: 'rgba(14,165,233,0.08)' },
  { title: 'Performance Testing', description: 'Every unit undergoes rigorous electrical, thermal, vibration, and longevity testing before leaving our manufacturing facility.', icon: BarChart3, color: '#EC4899', bg: 'rgba(236,72,153,0.08)' },
]

const qaSteps = [
  { step: '01', title: 'Incoming Component Inspection', desc: 'All raw materials and components are inspected against IS/IEC quality specs before entering the production line.' },
  { step: '02', title: 'In-Process Quality Checks', desc: 'Quality checkpoints at every stage of assembly ensure defects are caught early — not after final build.' },
  { step: '03', title: 'Electrical Performance Testing', desc: 'Voltage, current, power factor, speed, and efficiency are measured and verified against BEE standards.' },
  { step: '04', title: 'Thermal & Load Testing', desc: 'Products are stress-tested at rated load for extended hours to ensure thermal stability and motor reliability.' },
  { step: '05', title: 'Final Inspection & Certification', desc: 'Each unit receives a final visual and functional inspection. Passing units are tagged and certified before packaging.' },
  { step: '06', title: 'Post-Sale Quality Tracking', desc: 'Field performance data from customers is fed back into R&D to continuously improve future product generations.' },
]

const rdHighlights = [
  'BLDC winding configuration optimization for minimum heat generation',
  'Capacitor-less starting circuits reducing startup power draw',
  'Variable frequency drives for infinitely adjustable motor speed',
  'Smart energy monitoring ICs for real-time consumption tracking',
  'Humidity and temperature sensing for auto-adjustable cooler speed',
  'Hybrid solar-grid switching controllers for solar appliances',
]

const products = [
  { name: 'BLDC Ceiling Fans', spec: '28W | Remote | BEE 5-Star' },
  { name: 'BLDC Air Coolers', spec: '55L | Auto-fill | Inverter motor' },
  { name: 'BLDC Mixer Grinders', spec: '500W | 3 jars | Low noise' },
  { name: 'Solar Air Conditioners', spec: '1T & 1.5T | DC compressor | MNRE' },
  { name: 'Solar Fans', spec: '24W panel | Off-grid | Zero ₹ bill' },
]

export default function ManufacturingPage() {
  return (
    <main className="flex min-h-screen flex-col">
      <Navbar />

      <PageHero
        title="Our Manufacturing"
        subtitle="Made in India — Meeto Electric Solution is a manufacturer of BLDC-powered, energy-efficient appliances. From motor engineering to IoT integration, we build it all in-house."
      />

      {/* Made in India Banner */}
      <section style={{ background: 'linear-gradient(135deg, #0077CC, #0EA5E9)' }} className="py-6">
        <div className="container mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4 text-white">
            <Factory size={32} />
            <div>
              <div className="font-bold font-poppins text-lg">🇮🇳 Proud Indian Manufacturer</div>
              <div className="text-white/80 text-sm">Designed, developed &amp; manufactured in India</div>
            </div>
          </div>
          <div className="flex gap-6 text-white text-center">
            <div><div className="text-2xl font-bold font-poppins">100%</div><div className="text-xs text-white/70">In-House Mfg</div></div>
            <div><div className="text-2xl font-bold font-poppins">BEE ⭐⭐⭐⭐⭐</div><div className="text-xs text-white/70">Star Rated Products</div></div>
            <div><div className="text-2xl font-bold font-poppins">IS/IEC</div><div className="text-xs text-white/70">Compliant</div></div>
          </div>
        </div>
      </section>

      {/* Manufacturing Capabilities */}
      <section className="py-24" style={{ backgroundColor: 'var(--background, #FFFFFF)' }}>
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <p className="section-label">In-House Capabilities</p>
            <h2 className="text-3xl md:text-4xl font-bold font-poppins" style={{ color: '#0F172A' }}>
              What We <span className="text-gradient">Manufacture</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {capabilities.map((cap) => {
              const Icon = cap.icon
              return (
                <div key={cap.title} className="card group bg-white p-8 hover:border-[#0077CC]/20">
                  <div className="w-14 h-14 rounded-xl flex items-center justify-center mb-5 transition-transform group-hover:scale-110" style={{ background: cap.bg, color: cap.color }}>
                    <Icon size={26} />
                  </div>
                  <h3 className="text-lg font-bold font-poppins mb-2" style={{ color: '#0F172A' }}>{cap.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: '#64748B' }}>{cap.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Product Range */}
      <section className="py-20" style={{ backgroundColor: 'var(--muted, #F1F5F9)' }}>
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="section-label">Our Product Range</p>
              <h2 className="text-3xl font-bold font-poppins mb-6" style={{ color: '#0F172A' }}>
                5 Core Products.<br /><span className="text-gradient">All Manufactured In-House.</span>
              </h2>
              <p className="text-sm leading-relaxed mb-8" style={{ color: '#64748B' }}>
                Every product we sell is engineered, assembled, and quality-tested in our own facility.
              </p>
              <div className="space-y-4">
                {products.map((p) => (
                  <div key={p.name} className="flex items-center gap-4 bg-white p-4 rounded-xl border" style={{ borderColor: '#E2E8F0' }}>
                    <CheckCircle size={18} style={{ color: '#22C55E' }} className="flex-shrink-0" />
                    <div>
                      <div className="font-bold text-sm" style={{ color: '#0F172A' }}>{p.name}</div>
                      <div className="text-xs" style={{ color: '#94A3B8' }}>{p.spec}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-8 flex gap-4">
                <Link href="/products" className="btn-primary px-7 py-3">View All Products</Link>
                <Link href="/contact" className="btn-outline px-7 py-3">Custom OEM Enquiry</Link>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'Products Manufactured', value: '5+', color: '#0077CC' },
                { label: 'Years in Manufacturing', value: '1+', color: '#22C55E' },
                { label: 'QA Checkpoints', value: '6 Stage', color: '#7C3AED' },
                { label: 'Energy Savings Achieved', value: '65%', color: '#F59E0B' },
              ].map((stat) => (
                <div key={stat.label} className="card bg-white p-6 text-center">
                  <div className="text-3xl font-bold font-poppins mb-2" style={{ color: stat.color }}>{stat.value}</div>
                  <div className="text-xs font-semibold" style={{ color: '#64748B' }}>{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Quality Assurance */}
      <section className="py-24" style={{ backgroundColor: 'var(--background, #FFFFFF)' }}>
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <p className="section-label">Quality Assurance</p>
            <h2 className="text-3xl md:text-4xl font-bold font-poppins" style={{ color: '#0F172A' }}>
              6-Stage <span className="text-gradient">Quality Process</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {qaSteps.map((qa) => (
              <div key={qa.step} className="card bg-white p-8 group hover:border-[#22C55E]/30 relative overflow-hidden">
                <div className="absolute top-4 right-4 text-6xl font-bold font-poppins opacity-[0.04]" style={{ color: '#0077CC' }}>{qa.step}</div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(34,197,94,0.1)', color: '#22C55E' }}>
                    <ShieldCheck size={20} />
                  </div>
                  <span className="text-xs font-bold" style={{ color: '#22C55E' }}>STEP {qa.step}</span>
                </div>
                <h3 className="font-bold font-poppins text-base mb-2" style={{ color: '#0F172A' }}>{qa.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: '#64748B' }}>{qa.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Research & Development */}
      <section className="py-24" style={{ background: '#060F1E' }}>
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="section-label">Innovation & R&amp;D</p>
              <h2 className="text-3xl font-bold font-poppins mb-6 text-white">
                Research &amp; Development<br />
                <span style={{ color: '#0077CC' }}>Driving Our Innovation</span>
              </h2>
              <p className="text-white/60 leading-relaxed mb-8 text-sm">
                Our R&D team is constantly pushing the boundaries of what BLDC technology can achieve.
              </p>
              <div className="space-y-3">
                {rdHighlights.map((h) => (
                  <div key={h} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5" style={{ background: 'rgba(0,119,204,0.2)' }}>
                      <Microscope size={11} style={{ color: '#0077CC' }} />
                    </div>
                    <span className="text-sm text-white/70">{h}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-6">
              {[
                { icon: Microscope, title: 'Lab-Grade Testing Equipment', desc: 'Power analyzers, thermal cameras, vibration meters and oscilloscopes for precision measurement.', color: '#0077CC' },
                { icon: Award, title: 'BEE Certified Development', desc: 'All new products are designed to meet BEE 5-Star energy efficiency requirements from day one.', color: '#22C55E' },
                { icon: Cpu, title: 'Firmware & IoT Integration', desc: 'Custom firmware for smart control, energy tracking, and app-based management.', color: '#7C3AED' },
              ].map((item) => {
                const Icon = item.icon
                return (
                  <div key={item.title} className="flex gap-5 p-6 rounded-2xl" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}>
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: `${item.color}18`, color: item.color }}>
                      <Icon size={22} />
                    </div>
                    <div>
                      <h4 className="font-bold font-poppins text-white mb-1">{item.title}</h4>
                      <p className="text-sm text-white/50">{item.desc}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16" style={{ backgroundColor: 'var(--muted, #F1F5F9)' }}>
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-2xl font-bold font-poppins mb-3" style={{ color: '#0F172A' }}>Interested in Custom BLDC Product Development?</h2>
          <p className="mb-6 text-sm" style={{ color: '#64748B' }}>We work with distributors, OEMs, and businesses to develop custom energy-efficient appliances under your brand.</p>
          <Link href="/contact" className="btn-primary px-8 py-3.5 text-base">
            Enquire About OEM / Custom Development
          </Link>
        </div>
      </section>

      <WhatsAppButton />
      <AIChatbot />
      <Footer />
    </main>
  )
}

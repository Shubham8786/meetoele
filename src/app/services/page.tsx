import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/BrandFooter'
import PageHero from '@/components/layout/PageHero'
import WhatsAppButton from '@/components/ui/WhatsAppButton'
import { HardHat, Settings, Cpu, Sun, Shield, CheckCircle, ArrowRight, Phone, MessageCircle } from 'lucide-react'
import Link from 'next/link'

const allServices = [
  {
    title: 'Electrical Installation',
    description: 'Specialized wiring, control panels, and infrastructure for industrial plants, commercial offices, and residential projects. Full compliance with IS/IEC safety standards.',
    icon: HardHat,
    color: '#0077CC',
    bg: 'rgba(0,119,204,0.08)',
    features: ['High-voltage industrial wiring', 'Control panels & switchgear', 'Earthing & bonding systems', 'Load balancing solutions', 'Substation setup work'],
  },
  {
    title: 'Maintenance & AMC',
    description: 'Annual Maintenance Contracts (AMC) with scheduled inspections, emergency response, and preventive care to ensure zero downtime on your electrical infrastructure.',
    icon: Settings,
    color: '#0EA5E9',
    bg: 'rgba(14,165,233,0.08)',
    features: ['Scheduled preventive maintenance', '24/7 emergency fault response', 'UPS & battery system care', 'Annual safety audits', 'Priority client support'],
  },
  {
    title: 'IoT Smart Automation',
    description: 'Transform your home or business with intelligent IoT-based monitoring, smart switching, and remote management — control your electrical systems from anywhere.',
    icon: Cpu,
    color: '#7C3AED',
    bg: 'rgba(124,58,237,0.08)',
    features: ['Real-time energy monitoring', 'Smart lighting automation', 'Remote access & control', 'Energy consumption analytics', 'Automated fault alerts'],
  },
  {
    title: 'Solar Installation',
    description: 'Complete solar solution from site survey to commissioning — solar panels, inverters, solar AC, and solar fans for residential, commercial, and industrial clients.',
    icon: Sun,
    color: '#22C55E',
    bg: 'rgba(34,197,94,0.08)',
    features: ['On-grid & off-grid systems', 'Solar AC and fan installation', 'Net metering registration', 'Government subsidy assistance', 'MNRE approved process'],
  },
]

const amcPlans = [
  {
    name: 'Basic AMC',
    price: '₹2,999/year',
    desc: 'For small homes & shops',
    features: ['2 service visits/year', 'Fault detection inspection', 'Email & phone support', 'Safety certificate'],
    color: '#0077CC',
  },
  {
    name: 'Standard AMC',
    price: '₹7,999/year',
    desc: 'For mid-size businesses',
    features: ['4 service visits/year', 'Priority fault response', 'UPS & inverter checkup', 'Load testing', 'Annual safety audit'],
    color: '#22C55E',
    popular: true,
  },
  {
    name: 'Premium AMC',
    price: '₹18,999/year',
    desc: 'For industries & large offices',
    features: ['12 service visits/year', '24/7 emergency support', 'Full panel maintenance', 'IoT monitoring included', 'Dedicated engineer', 'Compliance reports'],
    color: '#7C3AED',
  },
]

export default function ServicesPage() {
  return (
    <main className="flex min-h-screen flex-col">
      <Navbar />

      <PageHero
        title="Our Services"
        subtitle="From electrical installation to solar systems and IoT automation — comprehensive end-to-end solutions for homes, businesses, and industries across Maharashtra."
      />

      {/* Services Grid */}
      <section className="py-20" style={{ backgroundColor: 'var(--background, #FFFFFF)' }}>
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {allServices.map((service) => {
              const Icon = service.icon
              return (
                <div key={service.title} className="card bg-white p-8 group flex flex-col hover:border-[#0077CC]/20">
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110"
                    style={{ background: service.bg, color: service.color }}
                  >
                    <Icon size={30} />
                  </div>
                  <h3 className="text-2xl font-bold font-poppins mb-3" style={{ color: '#0F172A' }}>{service.title}</h3>
                  <p className="text-sm leading-relaxed mb-6 flex-1" style={{ color: '#64748B' }}>{service.description}</p>

                  <ul className="space-y-2.5 mb-8">
                    {service.features.map((f) => (
                      <li key={f} className="flex items-center gap-3 text-sm" style={{ color: '#374151' }}>
                        <CheckCircle size={15} style={{ color: service.color }} className="flex-shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>

                  <Link href="/contact"
                    className="flex items-center gap-2 text-sm font-bold transition-all"
                    style={{ color: service.color }}
                  >
                    Enquire Now <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* AMC Plans */}
      <section className="py-20" style={{ backgroundColor: 'var(--muted, #F1F5F9)' }}>
        <div className="container mx-auto px-6">
          <div className="text-center mb-14">
            <p className="section-label">Maintenance Plans</p>
            <h2 className="text-3xl font-bold font-poppins" style={{ color: '#0F172A' }}>
              Annual Maintenance Contract <span style={{ color: '#0077CC' }}>(AMC) Plans</span>
            </h2>
            <p className="mt-3 max-w-xl mx-auto text-sm" style={{ color: '#64748B' }}>
              Choose a plan that fits your scale — residential, commercial, or industrial. All plans include priority support.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {amcPlans.map((plan) => (
              <div
                key={plan.name}
                className={`card bg-white p-8 flex flex-col relative ${plan.popular ? 'border-2 shadow-xl' : ''}`}
                style={plan.popular ? { borderColor: plan.color } : {}}
              >
                {plan.popular && (
                  <div
                    className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-bold text-white"
                    style={{ background: plan.color }}
                  >
                    Most Popular
                  </div>
                )}
                <h3 className="font-bold font-poppins text-xl mb-1" style={{ color: '#0F172A' }}>{plan.name}</h3>
                <p className="text-xs mb-4" style={{ color: '#94A3B8' }}>{plan.desc}</p>
                <div className="text-3xl font-bold font-poppins mb-6" style={{ color: plan.color }}>{plan.price}</div>

                <ul className="space-y-3 mb-8 flex-1">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-3 text-sm" style={{ color: '#374151' }}>
                      <CheckCircle size={14} style={{ color: plan.color }} />
                      {f}
                    </li>
                  ))}
                </ul>

                <Link href="/contact" className="btn-outline text-center justify-center" style={{ color: plan.color, borderColor: plan.color }}>
                  Get This Plan
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Quote */}
      <section className="py-20" style={{ background: '#060F1E' }}>
        <div className="container mx-auto px-6 text-center">
          <Shield className="text-[#0077CC] w-12 h-12 mx-auto mb-6 animate-pulse" />
          <h2 className="text-3xl font-bold font-poppins mb-4 text-white">
            Uncompromising <span style={{ color: '#0077CC' }}>Safety & Quality</span>
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto leading-relaxed mb-8">
            &ldquo;Every project at Meeto Electric is executed with the highest safety benchmarks. Our certified engineers ensure that innovation never compromises reliability — and your investment is protected with our AMC warranty.&rdquo;
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:8788090789" className="btn-primary px-8 py-3.5">
              <Phone size={18} /> Call Us: 8788090789
            </a>
            <a href="https://wa.me/918055630056" target="_blank" rel="noopener noreferrer" className="btn-secondary px-8 py-3.5">
              <MessageCircle size={18} /> WhatsApp Us
            </a>
          </div>
        </div>
      </section>

      <WhatsAppButton />
      <Footer />
    </main>
  )
}

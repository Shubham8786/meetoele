import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/BrandFooter'
import PageHero from '@/components/layout/PageHero'
import WhatsAppButton from '@/components/ui/WhatsAppButton'
import { Target, Eye, Shield, Award, Leaf, Cpu, Users, Zap } from 'lucide-react'

const coreValues = [
  {
    title: 'Safety First',
    description: 'Every installation follows IS/IEC international safety standards executed by certified engineers.',
    icon: Shield,
    color: '#0077CC',
    bg: 'rgba(0,119,204,0.08)',
  },
  {
    title: 'Innovation',
    description: 'Constant R&D into BLDC technology, solar power, and IoT automation for future-ready solutions.',
    icon: Cpu,
    color: '#7C3AED',
    bg: 'rgba(124,58,237,0.08)',
  },
  {
    title: 'Sustainability',
    description: 'We champion green energy — helping India reduce dependence on fossil fuels, one installation at a time.',
    icon: Leaf,
    color: '#22C55E',
    bg: 'rgba(34,197,94,0.08)',
  },
  {
    title: 'Customer Trust',
    description: 'Transparent pricing, honest consultation, and genuine after-sales support — always.',
    icon: Award,
    color: '#F59E0B',
    bg: 'rgba(245,158,11,0.08)',
  },
]

const certifications = [
  'BEE (Bureau of Energy Efficiency) Partner',
  'MNRE Approved Solar Installer',
  'IS/IEC Electrical Safety Compliant',
  'BIS Certified Products',
  'CIN: U27501PN2026PTC251189',
]

const milestones = [
  { year: '2026', event: 'Meeto Electric Solution Pvt. Ltd. incorporated in Maharashtra' },
  { year: '2026', event: 'First BLDC fan installation in Nanded — 60% energy saving achieved' },
  { year: '2026', event: 'Launched Solar AC product line for residential clients' },
  { year: '2026', event: 'Completed first commercial IoT Smart Automation project' },
]

export default function AboutPage() {
  return (
    <main className="flex min-h-screen flex-col">
      <Navbar />

      <PageHero
        title="Our Story"
        subtitle="Built in Nanded, built for India — Meeto Electric Solution is on a mission to make smart, energy-efficient technology accessible to every home and business."
      />

      {/* Intro */}
      <section className="py-20" style={{ backgroundColor: 'var(--background, #FFFFFF)' }}>
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold font-poppins mb-8" style={{ color: '#0F172A' }}>
              Powering Progress Since{' '}
              <span style={{ color: '#0077CC' }}>2026</span>
            </h2>
            <div className="space-y-5 text-lg leading-relaxed" style={{ color: '#475569' }}>
              <p>
                Meeto Electric Solution Private Limited (CIN: U27501PN2026PTC251189) was founded with a singular vision: to make clean, energy-efficient electrical solutions mainstream across India. Headquartered in Nanded, Maharashtra, we are at the forefront of the BLDC appliance and solar technology revolution.
              </p>
              <p>
                From BLDC fans that slash electricity bills by 65%, to solar air conditioners that run entirely on sunlight, to intelligent IoT systems that let you monitor and manage energy from your smartphone — we offer end-to-end solutions for homeowners, commercial clients, and industries.
              </p>
            </div>

            {/* Company info box */}
            <div className="mt-10 p-6 rounded-2xl border text-left inline-block" style={{ borderColor: '#DBEAFE', background: '#EFF6FF' }}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                {[
                  { label: 'Company Name', value: 'Meeto Electric Solution Pvt. Ltd.' },
                  { label: 'CIN', value: 'U27501PN2026PTC251189' },
                  { label: 'Incorporated', value: '2026, Maharashtra' },
                  { label: 'Headquarters', value: 'Nanded, Maharashtra, India' },
                  { label: 'Business Type', value: 'BLDC, Solar & IoT Electrical Solutions' },
                  { label: 'Contact', value: '8788090789 / 8055630056' },
                ].map((item) => (
                  <div key={item.label}>
                    <div className="text-xs font-bold uppercase tracking-wider mb-0.5" style={{ color: '#0077CC' }}>{item.label}</div>
                    <div className="font-semibold" style={{ color: '#0F172A' }}>{item.value}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20" style={{ backgroundColor: 'var(--muted, #F1F5F9)' }}>
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="card bg-white p-10 group hover:border-[#0077CC]/20 relative overflow-hidden">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6" style={{ background: 'rgba(0,119,204,0.1)', color: '#0077CC' }}>
                <Target size={28} />
              </div>
              <h3 className="text-2xl font-bold font-poppins mb-4 pb-3 border-b-2 w-fit" style={{ color: '#0F172A', borderColor: '#0077CC' }}>Our Mission</h3>
              <p className="leading-relaxed" style={{ color: '#475569' }}>
                To deliver innovative, energy-efficient, and high-performance BLDC appliances, solar systems, and smart electrical solutions that empower Indian homes and businesses to reduce costs, conserve energy, and embrace a sustainable future.
              </p>
            </div>

            <div className="card bg-white p-10 group hover:border-[#22C55E]/20 relative overflow-hidden">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6" style={{ background: 'rgba(34,197,94,0.1)', color: '#22C55E' }}>
                <Eye size={28} />
              </div>
              <h3 className="text-2xl font-bold font-poppins mb-4 pb-3 border-b-2 w-fit" style={{ color: '#0F172A', borderColor: '#22C55E' }}>Our Vision</h3>
              <p className="leading-relaxed" style={{ color: '#475569' }}>
                To be India&apos;s most trusted smart electrical brand — where every home runs on clean energy, every business manages power intelligently, and every installation contributes to a carbon-neutral tomorrow.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20" style={{ backgroundColor: 'var(--background, #FFFFFF)' }}>
        <div className="container mx-auto px-6">
          <div className="text-center mb-14">
            <p className="section-label">Core Values</p>
            <h2 className="text-3xl font-bold font-poppins" style={{ color: '#0F172A' }}>The Foundation of Our Trust</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {coreValues.map((v) => {
              const Icon = v.icon
              return (
                <div key={v.title} className="card bg-white p-7 text-center group hover:-translate-y-2">
                  <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-5 transition-transform group-hover:scale-110" style={{ background: v.bg, color: v.color }}>
                    <Icon size={28} />
                  </div>
                  <h3 className="text-lg font-bold font-poppins mb-2" style={{ color: '#0F172A' }}>{v.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: '#64748B' }}>{v.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Certifications & Milestones */}
      <section className="py-20" style={{ backgroundColor: 'var(--muted, #F1F5F9)' }}>
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Certifications */}
            <div>
              <p className="section-label">Credentials</p>
              <h2 className="text-2xl font-bold font-poppins mb-8" style={{ color: '#0F172A' }}>Certifications &amp; Compliance</h2>
              <div className="space-y-4">
                {certifications.map((cert) => (
                  <div key={cert} className="flex items-center gap-4 card bg-white p-4">
                    <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(0,119,204,0.1)', color: '#0077CC' }}>
                      <Award size={18} />
                    </div>
                    <span className="font-semibold text-sm" style={{ color: '#374151' }}>{cert}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Timeline */}
            <div>
              <p className="section-label">Our Journey</p>
              <h2 className="text-2xl font-bold font-poppins mb-8" style={{ color: '#0F172A' }}>Key Milestones</h2>
              <div className="relative pl-6 border-l-2" style={{ borderColor: '#DBEAFE' }}>
                {milestones.map((m, i) => (
                  <div key={i} className="mb-8 relative">
                    <div className="absolute -left-[29px] w-4 h-4 rounded-full border-2 border-[#0077CC] bg-white" />
                    <div className="text-xs font-bold mb-1" style={{ color: '#0077CC' }}>{m.year}</div>
                    <p className="text-sm leading-relaxed" style={{ color: '#475569' }}>{m.event}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <WhatsAppButton />
      <Footer />
    </main>
  )
}

import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/BrandFooter'
import WhatsAppButton from '@/components/ui/WhatsAppButton'
import AIChatbot from '@/components/ui/AIChatbot'
import { Quote, Lightbulb, Target, Award, Users, Droplets, Cpu, Zap, ArrowRight } from 'lucide-react'
import Link from 'next/link'

const expertise = [
  { area: 'Electrical Systems & Power Engineering', icon: Zap, color: '#0077CC' },
  { area: 'BLDC Motor Technology & Design', icon: Cpu, color: '#7C3AED' },
  { area: 'Water Purification Systems', icon: Droplets, color: '#0EA5E9' },
  { area: 'Solar Energy & Renewable Systems', icon: Award, color: '#22C55E' },
  { area: 'IoT Smart Technology', icon: Lightbulb, color: '#F59E0B' },
  { area: 'Business Development & Strategy', icon: Users, color: '#EC4899' },
]

const timeline = [
  { period: 'Early Career', title: 'Electrical Engineering Foundation', desc: 'Gained deep knowledge in electrical systems, power management, and energy-efficient motor technologies.' },
  { period: 'Mid Career', title: 'Water Purification & Smart Tech', desc: 'Expanded expertise into water purification systems and smart technology solutions.' },
  { period: 'Innovation Phase', title: 'BLDC Technology Research', desc: 'Intensively researched BLDC motor technology and its potential to revolutionize everyday appliances in India.' },
  { period: '2026', title: 'Founded Meeto Electric Solution Pvt. Ltd.', desc: 'Incorporated Meeto Electric with CIN: U27501PN2026PTC251189 — turning vision into reality to deliver affordable, energy-efficient solutions.' },
]

const values = [
  { title: 'Customer First', desc: 'Every product and service decision is driven by genuine customer benefit — not just revenue.', icon: Users },
  { title: 'Innovation Always', desc: 'Continuous R&D and product improvement is non-negotiable. We never stop improving.', icon: Lightbulb },
  { title: 'Affordable Impact', desc: 'Premium quality and advanced technology must be accessible to the common Indian consumer.', icon: Target },
]

export default function DirectorPage() {
  return (
    <main className="flex min-h-screen flex-col">
      <Navbar />

      {/* Hero */}
      <section
        className="pt-40 pb-20 relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #060F1E 0%, #0F1E33 100%)' }}
      >
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full opacity-10 blur-[100px]" style={{ background: '#0077CC' }} />
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] rounded-full opacity-10 blur-[80px]" style={{ background: '#22C55E' }} />

        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

            {/* Photo placeholder */}
            <div className="flex justify-center lg:justify-start">
              <div className="relative">
                <div
                  className="w-72 h-80 rounded-3xl flex flex-col items-center justify-center text-center overflow-hidden"
                  style={{ background: 'linear-gradient(135deg, #0F1E33, #1E3A5F)', border: '2px solid rgba(0,119,204,0.3)' }}
                >
                  <div className="w-28 h-28 rounded-full mb-6 flex items-center justify-center text-4xl font-bold font-poppins text-white" style={{ background: 'linear-gradient(135deg, #0077CC, #22C55E)' }}>
                    ME
                  </div>
                  <div className="text-white font-bold font-poppins text-xl">Director</div>
                  <div className="text-white/50 text-sm mt-1">Meeto Electric Solution Pvt. Ltd.</div>
                  <div className="mt-4 px-4 py-1.5 rounded-full text-xs font-bold" style={{ background: 'rgba(0,119,204,0.2)', color: '#0EA5E9' }}>
                    Vision-Driven Entrepreneur
                  </div>
                </div>
                <div className="absolute -bottom-4 -right-4 bg-[#22C55E] text-white rounded-2xl px-4 py-2 text-xs font-bold shadow-lg">
                  🇮🇳 Make in India Champion
                </div>
              </div>
            </div>

            {/* Message */}
            <div>
              <p className="section-label mb-4" style={{ color: '#0EA5E9' }}>Director&apos;s Message</p>
              <h1 className="text-3xl md:text-4xl font-bold font-poppins mb-8 text-white leading-tight">
                Building India&apos;s Energy-Efficient Future —{' '}
                <span style={{ color: '#0077CC' }}>One Innovation at a Time</span>
              </h1>

              <div className="relative pl-6 mb-8 border-l-2 border-[#0077CC]/40">
                <Quote size={28} className="text-[#0077CC] mb-4 opacity-60" />
                <p className="text-white/70 leading-relaxed italic text-lg">
                  &ldquo;When I look at Indian homes and businesses paying unnecessarily high electricity bills for outdated appliances, I see an enormous opportunity. Meeto Electric was born from the conviction that energy-efficient, smart, and affordable technology is not a luxury — it is every Indian&apos;s right.&rdquo;
                </p>
              </div>

              <div className="mb-8">
                <div
                  className="text-3xl font-bold italic"
                  style={{ fontFamily: 'Georgia, serif', background: 'linear-gradient(135deg, #0077CC, #22C55E)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}
                >
                  Director, Meeto Electric
                </div>
                <div className="text-white/40 text-sm mt-1">Meeto Electric Solution Pvt. Ltd.</div>
              </div>

              <div className="flex gap-3">
                <Link href="/contact" className="btn-primary px-6 py-3">Connect With Us <ArrowRight size={16} /></Link>
                <Link href="/manufacturing" className="btn-outline px-6 py-3" style={{ borderColor: 'rgba(255,255,255,0.2)', color: 'rgba(255,255,255,0.7)' }}>Our Manufacturing</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20" style={{ backgroundColor: 'var(--muted, #F1F5F9)' }}>
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {values.map((v) => {
              const Icon = v.icon
              return (
                <div key={v.title} className="card bg-white p-8 text-center group">
                  <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-5 transition-transform group-hover:scale-110" style={{ background: 'rgba(0,119,204,0.08)', color: '#0077CC' }}>
                    <Icon size={28} />
                  </div>
                  <h3 className="font-bold font-poppins text-lg mb-3" style={{ color: '#0F172A' }}>{v.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: '#64748B' }}>{v.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Expertise */}
      <section className="py-20" style={{ backgroundColor: 'var(--background, #FFFFFF)' }}>
        <div className="container mx-auto px-6 max-w-3xl">
          <div className="text-center mb-12">
            <p className="section-label">Domain Expertise</p>
            <h2 className="text-3xl font-bold font-poppins" style={{ color: '#0F172A' }}>A Multi-Domain <span className="text-gradient">Technology Leader</span></h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {expertise.map((e) => {
              const Icon = e.icon
              return (
                <div key={e.area} className="flex items-center gap-4 card bg-white p-5">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: `${e.color}12`, color: e.color }}>
                    <Icon size={18} />
                  </div>
                  <span className="font-semibold text-sm" style={{ color: '#374151' }}>{e.area}</span>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20" style={{ backgroundColor: 'var(--muted, #F1F5F9)' }}>
        <div className="container mx-auto px-6 max-w-3xl">
          <div className="text-center mb-12">
            <p className="section-label">Entrepreneurial Journey</p>
            <h2 className="text-3xl font-bold font-poppins" style={{ color: '#0F172A' }}>The Road to <span className="text-gradient">Meeto Electric</span></h2>
          </div>
          <div className="relative pl-8 border-l-2" style={{ borderColor: '#DBEAFE' }}>
            {timeline.map((t, i) => (
              <div key={i} className="mb-10 relative">
                <div className="absolute -left-[33px] w-5 h-5 rounded-full border-2 border-[#0077CC] bg-white" />
                <div className="card bg-white p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="badge badge-blue">{t.period}</span>
                  </div>
                  <h3 className="font-bold font-poppins mb-2" style={{ color: '#0F172A' }}>{t.title}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: '#64748B' }}>{t.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16" style={{ background: 'linear-gradient(135deg, #0077CC, #22C55E)' }}>
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-2xl font-bold font-poppins mb-4 text-white">A Personal Commitment to Every Customer</h2>
          <p className="text-white/80 max-w-2xl mx-auto mb-8 text-sm leading-relaxed">
            &ldquo;We stand behind every product we manufacture and every service we deliver. If you are not fully satisfied, we are not done.&rdquo;
          </p>
          <Link href="/contact" className="inline-flex items-center gap-2 bg-white text-[#0077CC] font-bold px-8 py-3.5 rounded-xl hover:bg-blue-50 transition-colors">
            Reach Out Directly <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <WhatsAppButton />
      <AIChatbot />
      <Footer />
    </main>
  )
}

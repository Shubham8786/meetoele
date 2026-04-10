import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/BrandFooter'
import PageHero from '@/components/layout/PageHero'
import WhatsAppButton from '@/components/ui/WhatsAppButton'
import { HardHat, Settings, Cpu, Leaf, Zap, Shield, Cable, Building2 } from 'lucide-react'

const allServices = [
  {
    title: 'Electrical Installation',
    description: 'Specialized wiring and setup for industrial plants, offices, and large-scale residential complexes.',
    icon: HardHat,
    features: ['High-voltage systems', 'Industrial wiring', 'Control panels', 'Earthing solutions'],
  },
  {
    title: 'Maintenance & Repair',
    description: 'Regular inspections and emergency response to ensure your electrical infrastructure stays stable.',
    icon: Settings,
    features: ['Preventive maintenance', 'Fault detection', 'UPS & Battery care', 'Annual audits'],
  },
  {
    title: 'Smart Electrical Systems',
    description: 'IoT-based monitoring and automation for smarter energy management and safety.',
    icon: Cpu,
    features: ['Real-time monitoring', 'Smart lighting', 'Automated switches', 'Remote access'],
  },
  {
    title: 'Energy Efficient Solutions',
    description: 'Cutting-edge energy audits and hardware upgrades to optimize consumption and costs.',
    icon: Leaf,
    features: ['Energy audits', 'Solar integration', 'LED transitions', 'Efficiency consulting'],
  },
  {
    title: 'Industrial Projects',
    description: 'Large-scale infrastructure work including substation setup and heavy machinery wiring.',
    icon: Building2,
    features: ['Substation work', 'Heavy-duty wiring', 'Plant automation', 'Load balancing'],
  },
  {
    title: 'Domestic Connections',
    description: 'Safe and aesthetic electrical solutions for modern homes and luxury apartments.',
    icon: Zap,
    features: ['Home automation', 'Modern fixtures', 'Safety grounding', 'Modular wiring'],
  },
]

export default function ServicesPage() {
  return (
    <main className="flex min-h-screen flex-col">
      <Navbar />
      
      <PageHero 
        title="Our Services" 
        subtitle="Comprehensive electrical engineering solutions tailored for the demands of the modern world."
      />

      <section className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {allServices.map((service) => (
              <div 
                key={service.title}
                className="group p-8 rounded-2xl glass border-white/5 hover:border-primary/50 transition-all duration-500 flex flex-col"
              >
                <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-background transition-all duration-500 shadow-neon">
                  <service.icon size={32} />
                </div>
                <h3 className="text-2xl font-bold mb-4 font-poppins">{service.title}</h3>
                <p className="text-foreground/60 text-sm leading-relaxed mb-8 flex-grow">
                  {service.description}
                </p>
                <ul className="space-y-3 mb-8">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center text-xs font-semibold uppercase tracking-wider text-foreground/40 group-hover:text-primary transition-colors">
                      <Zap size={12} className="mr-2 fill-current" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <button className="w-full py-4 glass border-white/10 rounded-lg text-sm font-bold uppercase tracking-widest hover:bg-primary hover:text-background transition-all duration-300">
                  Enquire Now
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Quote Section */}
      <section className="py-24 bg-[#0A0A0A] border-y border-white/5">
        <div className="container mx-auto px-6 text-center">
          <div className="max-w-3xl mx-auto">
            <Shield className="text-primary w-12 h-12 mx-auto mb-8 animate-pulse" />
            <h2 className="text-3xl md:text-4xl font-bold font-poppins mb-6">Uncompromising Standards of <span className="text-primary">Safety & Quality</span></h2>
            <p className="text-foreground/60 leading-relaxed italic">
              "Every project at Meeto Electric is executed with the highest safety benchmarks. Our team of certified professionals ensures that innovation never comes at the cost of reliability."
            </p>
          </div>
        </div>
      </section>

      <WhatsAppButton />
      <Footer />
    </main>
  )
}

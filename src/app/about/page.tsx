import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/BrandFooter'
import PageHero from '@/components/layout/PageHero'
import WhatsAppButton from '@/components/ui/WhatsAppButton'
import Image from 'next/image'
import { Target, Eye, Shield, Award, Users, Lightbulb } from 'lucide-react'

const coreValues = [
  {
    title: 'Safety First',
    description: 'We prioritize the safety of our personnel and clients in every project we undertake.',
    icon: Shield,
  },
  {
    title: 'Innovation',
    description: 'Constant research into smart technology to provide future-proof solutions.',
    icon: Lightbulb,
  },
  {
    title: 'Integrity',
    description: 'Building trust through transparency and honest engineering practices.',
    icon: Award,
  },
  {
    title: 'Collaboration',
    description: 'Working closely with our clients to achieve their specific energy goals.',
    icon: Users,
  },
]

const team = [
  {
    name: 'Robert Meeto',
    role: 'Managing Director',
    image: '/images/team-1.png',
  },
  {
    name: 'Sarah Wilson',
    role: 'Project Manager',
    image: '/images/team-2.png',
  },
  {
    name: 'David Chen',
    role: 'Chief Engineer',
    image: '/images/team-1.png', // Reusing placeholder
  },
]

export default function AboutPage() {
  return (
    <main className="flex min-h-screen flex-col">
      <Navbar />
      
      <PageHero 
        title="Our Story" 
        subtitle="Bridging the gap between traditional electrical engineering and the smart digital future."
      />

      {/* Intro Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-5xl font-bold font-poppins mb-10">Powering Progress Since 2011</h2>
            <div className="space-y-6 text-foreground/70 leading-relaxed text-lg">
              <p>
                Meeto Electric Solution Private Limited started with a simple vision: to bring reliable and high-quality electrical engineering to the industrial heartlands. Over the last 15 years, we have evolved from a small maintenance team into a full-scale solution provider.
              </p>
              <p>
                Today, we lead the industry in integrating IoT monitoring and smart energy management with heavy-duty electrical infrastructure. Our commitment to safety and innovation has made us a trusted partner for fortune 500 companies and modern home builders alike.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-[#0F0F0F]">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="p-10 rounded-3xl glass border-primary/20 relative overflow-hidden group hover:border-primary/50 transition-colors">
              <Target className="text-primary w-12 h-12 mb-6" />
              <h3 className="text-3xl font-bold mb-6 font-poppins underline decoration-primary decoration-4 underline-offset-8">Our Mission</h3>
              <p className="text-foreground/60 leading-relaxed">
                To deliver innovative and high-performance electrical solutions that exceed client expectations through technical excellence, safety-first procedures, and sustainable engineering practices.
              </p>
              <div className="absolute top-0 right-0 p-8 text-primary/10 opacity-20 group-hover:scale-110 transition-transform">
                <Target size={120} />
              </div>
            </div>

            <div className="p-10 rounded-3xl glass border-accent/20 relative overflow-hidden group hover:border-accent/50 transition-colors">
              <Eye className="text-accent w-12 h-12 mb-6" />
              <h3 className="text-3xl font-bold mb-6 font-poppins underline decoration-accent decoration-4 underline-offset-8">Our Vision</h3>
              <p className="text-foreground/60 leading-relaxed">
                To be the global benchmark for smart electrical infrastructure, where every home and business operates at peak efficiency with zero technical downtime and maximum safety.
              </p>
              <div className="absolute top-0 right-0 p-8 text-accent/10 opacity-20 group-hover:scale-110 transition-transform">
                <Eye size={120} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-sm font-bold text-primary uppercase tracking-[0.3em] mb-4">Core Values</h2>
            <h3 className="text-4xl font-bold font-poppins">The Foundation of Our Trust</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {coreValues.map((value) => (
              <div key={value.title} className="text-center p-6 hover:-translate-y-2 transition-transform duration-300">
                <div className="w-20 h-20 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-6 shadow-neon">
                  <value.icon size={32} />
                </div>
                <h4 className="text-xl font-bold mb-3 font-poppins">{value.title}</h4>
                <p className="text-sm text-foreground/60 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 bg-[#0A0A0A] border-y border-white/5">
        <div className="container mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-sm font-bold text-primary uppercase tracking-[0.3em] mb-4">Leadership</h2>
            <h3 className="text-4xl font-bold font-poppins">Meet the Experts</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-5xl mx-auto">
            {team.map((member) => (
              <div key={member.name} className="group flex flex-col items-center">
                <div className="relative w-64 h-64 mb-6 rounded-2xl overflow-hidden border border-white/10 group-hover:border-primary transition-all duration-500">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>
                <h4 className="text-xl font-bold font-poppins">{member.name}</h4>
                <p className="text-sm text-primary font-bold uppercase tracking-widest">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <WhatsAppButton />
      <Footer />
    </main>
  )
}

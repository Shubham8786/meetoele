import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/BrandFooter'
import WhatsAppButton from '@/components/ui/WhatsAppButton'
import Hero from '@/components/home/Hero'
import ServicesOverview from '@/components/home/ServicesOverview'
import AboutPreview from '@/components/home/AboutPreview'
import WhyChooseUs from '@/components/home/WhyChooseUs'

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col">
      <Navbar />
      
      <div className="flex-grow">
        <Hero />
        <ServicesOverview />
        <AboutPreview />
        <WhyChooseUs />
      </div>

      <WhatsAppButton />
      <Footer />
    </main>
  )
}

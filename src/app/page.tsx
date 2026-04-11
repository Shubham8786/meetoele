import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/BrandFooter'
import WhatsAppButton from '@/components/ui/WhatsAppButton'
import AIChatbot from '@/components/ui/AIChatbot'
import Hero from '@/components/home/Hero'
import StatsBar from '@/components/home/StatsBar'
import ProductHighlights from '@/components/home/ProductHighlights'
import ServicesOverview from '@/components/home/ServicesOverview'
import WhyChooseUs from '@/components/home/WhyChooseUs'
import Testimonials from '@/components/home/Testimonials'
import ManufacturingPreview from '@/components/home/ManufacturingPreview'

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col">
      <Navbar />
      <div className="flex-grow">
        <Hero />
        <StatsBar />
        <ProductHighlights />
        <ServicesOverview />
        <WhyChooseUs />
        <Testimonials />
        <ManufacturingPreview />
      </div>
      <WhatsAppButton />
      <AIChatbot />
      <Footer />
    </main>
  )
}

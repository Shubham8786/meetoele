'use client'

import { useState } from 'react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/BrandFooter'
import PageHero from '@/components/layout/PageHero'
import WhatsAppButton from '@/components/ui/WhatsAppButton'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { ExternalLink, Search } from 'lucide-react'

const categories = ['All', 'Industrial', 'Smart System', 'Residential']

const projects = [
  {
    title: 'Alpha Substation Project',
    category: 'Industrial',
    description: 'Complete setup and commissioning of a 33KV substation for a major industrial hub.',
    image: '/images/project-1.png',
  },
  {
    title: 'Future Workspace IoT',
    category: 'Smart System',
    description: 'Integration of intelligent lighting and energy monitoring for a 50,000 sq ft office.',
    image: '/images/project-2.png',
  },
  {
    title: 'Lumina Luxury Suites',
    category: 'Residential',
    description: 'Smart home automation and high-end electrical fixtures for prime real estate.',
    image: '/images/project-2.png', // Reusing placeholder
  },
  {
    title: 'Cyber City Data Center',
    category: 'Industrial',
    description: 'High-availability power backup and electrical infrastructure for a Tier 3 data center.',
    image: '/images/project-1.png',
  },
  {
    title: 'Eco-Smart Manufacturing',
    category: 'Smart System',
    description: 'Automated load balancing and predictive maintenance systems using IoT sensors.',
    image: '/images/project-2.png',
  },
  {
    title: 'Green Energy Audits',
    category: 'All',
    description: 'Comprehensive energy auditing resulting in 30% cost reduction for hospitality chains.',
    image: '/images/project-1.png',
  },
]

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState('All')

  const filteredProjects = projects.filter(project => 
    activeCategory === 'All' || project.category === activeCategory
  )

  return (
    <main className="flex min-h-screen flex-col">
      <Navbar />
      
      <PageHero 
        title="Our Portfolio" 
        subtitle="A snapshot of our commitment to engineering excellence across diverse sectors."
      />

      {/* Filter Section */}
      <section className="py-12 bg-background border-b border-white/5 sticky top-[72px] z-30 glass">
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2 rounded-full text-sm font-bold uppercase tracking-widest transition-all duration-300 ${
                  activeCategory === cat 
                    ? 'bg-primary text-background shadow-neon' 
                    : 'glass text-foreground/60 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence mode='popLayout'>
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.title}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  className="group relative aspect-[4/3] rounded-3xl overflow-hidden border border-white/10"
                >
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  <div className="absolute inset-0 p-8 flex flex-col justify-end translate-y-8 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                    <div className="text-xs font-bold text-primary uppercase tracking-widest mb-2">{project.category}</div>
                    <h3 className="text-2xl font-bold font-poppins mb-3">{project.title}</h3>
                    <p className="text-sm text-foreground/70 mb-6 max-w-sm">
                      {project.description}
                    </p>
                    <button className="flex items-center space-x-2 text-sm font-bold text-white uppercase tracking-widest group/btn">
                      <span>View Details</span>
                      <ExternalLink size={16} className="group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                    </button>
                  </div>

                  {/* Search Icon Hint */}
                  <div className="absolute top-6 right-6 w-10 h-10 glass rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <Search size={18} className="text-primary" />
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <WhatsAppButton />
      <Footer />
    </main>
  )
}

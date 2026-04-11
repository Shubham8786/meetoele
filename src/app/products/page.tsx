'use client'

import { useState } from 'react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/BrandFooter'
import PageHero from '@/components/layout/PageHero'
import WhatsAppButton from '@/components/ui/WhatsAppButton'
import { motion, AnimatePresence } from 'framer-motion'
import { Wind, Sun, CheckCircle, Zap, MessageCircle, ArrowRight, X, Phone } from 'lucide-react'

type Product = {
  id: string
  name: string
  category: string
  tagline: string
  features: string[]
  energySaving: string
  price?: string
  badge: string
  badgeType: 'blue' | 'green' | 'yellow'
  color: string
  icon: React.ElementType
}

const products: Product[] = [
  // BLDC
  {
    id: 'bldc-fan',
    name: 'BLDC Ceiling Fan',
    category: 'bldc',
    tagline: 'Whisper-quiet, energy-smart comfort',
    features: ['BLDC motor — 28W only', 'Remote + app control', 'BEE 5-Star rated', 'Maintenance-free brushless motor', '5-speed settings'],
    energySaving: 'Save up to 65% vs conventional fans',
    price: 'Starting ₹3,500',
    badge: 'BEE 5-Star',
    badgeType: 'blue',
    color: '#0077CC',
    icon: Wind,
  },
  {
    id: 'bldc-cooler',
    name: 'BLDC Air Cooler',
    category: 'bldc',
    tagline: 'Powerful cooling, minimal electricity',
    features: ['BLDC inverter motor', 'Humidity control feature', 'Large water tank (55L)', 'Auto-fill option', 'Remote controlled'],
    energySaving: '60% lower power consumption',
    price: 'Starting ₹8,000',
    badge: 'Energy Saver',
    badgeType: 'blue',
    color: '#0077CC',
    icon: Wind,
  },
  {
    id: 'bldc-mixer',
    name: 'BLDC Mixer Grinder',
    category: 'bldc',
    tagline: 'High-power, low-energy kitchen companion',
    features: ['BLDC 500W motor', '3 stainless steel jars', 'Overload protection', 'Low noise operation', '5-year motor warranty'],
    energySaving: '50% less electricity than conventional',
    price: 'Starting ₹2,800',
    badge: 'Low Noise',
    badgeType: 'yellow',
    color: '#0EA5E9',
    icon: Zap,
  },
  // Solar
  {
    id: 'solar-ac-indoor',
    name: 'Solar AC — Indoor Unit',
    category: 'solar',
    tagline: 'Stay cool with zero fuel cost',
    features: ['DC-powered compressor', 'Hybrid: solar + grid fallback', '1 Ton & 1.5 Ton available', 'Auto-switch to grid at night', 'MNRE approved'],
    energySaving: '80% electricity savings vs standard AC',
    price: 'Starting ₹45,000',
    badge: 'MNRE Approved',
    badgeType: 'green',
    color: '#22C55E',
    icon: Sun,
  },
  {
    id: 'solar-ac-outdoor',
    name: 'Solar AC — Outdoor Unit',
    category: 'solar',
    tagline: 'Industrial-grade solar compressor',
    features: ['High-efficiency solar panels', 'Compatible with indoor units', 'Weather-resistant casing', 'Low maintenance', 'Covers 600–900 sq ft'],
    energySaving: 'Zero grid usage on sunny days',
    price: 'Starting ₹18,000',
    badge: 'Zero Grid',
    badgeType: 'green',
    color: '#22C55E',
    icon: Sun,
  },
  {
    id: 'solar-fan',
    name: 'Solar Fan',
    category: 'solar',
    tagline: 'Run entirely on sunlight',
    features: ['DC solar fan (separate panel)', 'Works without battery', '24W panel included', 'Variable speed controller', 'Off-grid capable'],
    energySaving: '100% solar powered — ₹0 electricity',
    price: 'Starting ₹2,200',
    badge: '100% Solar',
    badgeType: 'green',
    color: '#22C55E',
    icon: Sun,
  },
  {
    id: 'solar-inverter',
    name: 'Solar Inverter',
    category: 'solar',
    tagline: 'Clean power for your entire home',
    features: ['Grid-tie & off-grid modes', '1kW – 10kW range', 'Battery backup compatible', 'Wi-Fi monitoring app', 'MNRE & BIS certified'],
    energySaving: 'Reduce grid bill by up to 90%',
    price: 'Starting ₹12,000',
    badge: 'BIS Certified',
    badgeType: 'green',
    color: '#22C55E',
    icon: Sun,
  },
]

const tabs = [
  { id: 'all', label: 'All Products' },
  { id: 'bldc', label: 'BLDC Appliances' },
  { id: 'solar', label: 'Solar Products' },
]

function EnquiryModal({ product, onClose }: { product: Product; onClose: () => void }) {
  const Icon = product.icon
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" style={{ background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(4px)' }}>
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden"
      >
        <div className="p-6 border-b flex items-center justify-between" style={{ borderColor: '#E2E8F0' }}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${product.color}15`, color: product.color }}>
              <Icon size={20} />
            </div>
            <div>
              <h3 className="font-bold font-poppins" style={{ color: '#0F172A' }}>Enquire: {product.name}</h3>
              <p className="text-xs" style={{ color: '#94A3B8' }}>We'll contact you within 2 hours</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
            <X size={18} style={{ color: '#64748B' }} />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-bold uppercase tracking-widest mb-1.5" style={{ color: '#94A3B8' }}>Full Name</label>
            <input
              className="w-full border rounded-xl px-4 py-3 text-sm outline-none transition-all focus:border-[#0077CC]"
              style={{ borderColor: '#E2E8F0', color: '#0F172A' }}
              placeholder="Your Name"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase tracking-widest mb-1.5" style={{ color: '#94A3B8' }}>Phone Number</label>
            <input
              className="w-full border rounded-xl px-4 py-3 text-sm outline-none transition-all focus:border-[#0077CC]"
              style={{ borderColor: '#E2E8F0', color: '#0F172A' }}
              placeholder="+91 XXXXX XXXXX"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase tracking-widest mb-1.5" style={{ color: '#94A3B8' }}>Product</label>
            <input
              className="w-full border rounded-xl px-4 py-3 text-sm outline-none bg-gray-50"
              style={{ borderColor: '#E2E8F0', color: '#0F172A' }}
              defaultValue={product.name}
              readOnly
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase tracking-widest mb-1.5" style={{ color: '#94A3B8' }}>Message (optional)</label>
            <textarea
              rows={3}
              className="w-full border rounded-xl px-4 py-3 text-sm outline-none resize-none focus:border-[#0077CC] transition-all"
              style={{ borderColor: '#E2E8F0', color: '#0F172A' }}
              placeholder="Tell us your requirement..."
            />
          </div>

          <div className="flex gap-3 pt-2">
            <button className="btn-primary flex-1 justify-center">
              Submit Enquiry <ArrowRight size={16} />
            </button>
            <a
              href={`https://wa.me/918055630056?text=Hi, I'm interested in ${encodeURIComponent(product.name)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-sm transition-all"
              style={{ background: '#25D36615', color: '#16A34A', border: '1px solid #25D36630' }}
            >
              <MessageCircle size={16} /> WhatsApp
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

function ProductCard({ product, onEnquire }: { product: Product; onEnquire: (p: Product) => void }) {
  const Icon = product.icon
  const badgeClass = `badge badge-${product.badgeType}`

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="card bg-white group flex flex-col overflow-hidden"
    >
      {/* Image area */}
      <div
        className="h-44 flex items-center justify-center relative overflow-hidden"
        style={{ background: `linear-gradient(135deg, ${product.color}08, ${product.color}18)` }}
      >
        <Icon size={72} style={{ color: product.color, opacity: 0.25 }} className="absolute" />
        <div className="w-20 h-20 rounded-2xl flex items-center justify-center z-10" style={{ background: `${product.color}18`, color: product.color }}>
          <Icon size={40} />
        </div>
        <div className="absolute top-4 right-4">
          <span className={badgeClass}>{product.badge}</span>
        </div>
      </div>

      <div className="p-6 flex flex-col flex-1">
        <h3 className="font-bold font-poppins text-lg mb-1" style={{ color: '#0F172A' }}>{product.name}</h3>
        <p className="text-xs mb-4" style={{ color: '#94A3B8' }}>{product.tagline}</p>

        {/* Energy saving highlight */}
        <div
          className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold mb-4"
          style={{ background: `${product.color}10`, color: product.color }}
        >
          <Zap size={12} className="fill-current" />
          {product.energySaving}
        </div>

        <ul className="space-y-2 mb-5 flex-1">
          {product.features.slice(0, 4).map((f) => (
            <li key={f} className="flex items-center gap-2 text-xs" style={{ color: '#475569' }}>
              <CheckCircle size={13} style={{ color: product.color }} className="flex-shrink-0" />
              {f}
            </li>
          ))}
        </ul>

        {product.price && (
          <p className="text-sm font-bold mb-4" style={{ color: '#0F172A' }}>{product.price}</p>
        )}

        <div className="flex gap-2">
          <button
            onClick={() => onEnquire(product)}
            className="btn-primary flex-1 justify-center text-sm px-4 py-2.5"
          >
            Enquire Now
          </button>
          <a
            href={`https://wa.me/918055630056?text=Hi, interested in ${encodeURIComponent(product.name)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center w-10 h-10 rounded-xl transition-colors"
            style={{ background: '#25D36615', color: '#16A34A', border: '1px solid #25D36630' }}
          >
            <MessageCircle size={18} />
          </a>
        </div>
      </div>
    </motion.div>
  )
}

export default function ProductsPage() {
  const [activeTab, setActiveTab] = useState('all')
  const [enquiryProduct, setEnquiryProduct] = useState<Product | null>(null)

  const filtered = activeTab === 'all' ? products : products.filter(p => p.category === activeTab)

  return (
    <main className="flex min-h-screen flex-col">
      <Navbar />

      <PageHero
        title="Our Product Range"
        subtitle="BEE-rated BLDC appliances and MNRE-approved solar products — engineered for maximum energy savings and zero compromise on performance."
      />

      <section className="py-16" style={{ backgroundColor: 'var(--muted, #F1F5F9)' }}>
        <div className="container mx-auto px-6">
          {/* Tabs */}
          <div className="flex flex-wrap gap-3 mb-12">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className="px-6 py-2.5 rounded-full text-sm font-bold transition-all"
                style={
                  activeTab === tab.id
                    ? { background: '#0077CC', color: '#FFF', boxShadow: '0 2px 12px rgba(0,119,204,0.35)' }
                    : { background: '#FFFFFF', color: '#64748B', border: '1px solid #E2E8F0' }
                }
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            <AnimatePresence mode="popLayout">
              {filtered.map((p) => (
                <ProductCard key={p.id} product={p} onEnquire={setEnquiryProduct} />
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-2xl font-bold font-poppins mb-3" style={{ color: '#0F172A' }}>
            Need Help Choosing the Right Product?
          </h2>
          <p className="mb-8" style={{ color: '#64748B' }}>
            Call our experts or WhatsApp us — we'll guide you to the best energy-saving solution.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="tel:8788090789" className="btn-primary px-8 py-3.5">
              <Phone size={18} /> Call 8788090789
            </a>
            <a
              href="https://wa.me/918055630056"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary px-8 py-3.5"
            >
              <MessageCircle size={18} /> WhatsApp Us
            </a>
          </div>
        </div>
      </section>

      {/* Enquiry Modal */}
      <AnimatePresence>
        {enquiryProduct && (
          <EnquiryModal product={enquiryProduct} onClose={() => setEnquiryProduct(null)} />
        )}
      </AnimatePresence>

      <WhatsAppButton />
      <Footer />
    </main>
  )
}

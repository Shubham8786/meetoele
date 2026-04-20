'use client'

import { useState, useEffect, createElement } from 'react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/BrandFooter'
import PageHero from '@/components/layout/PageHero'
import WhatsAppButton from '@/components/ui/WhatsAppButton'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle, Zap, MessageCircle, ArrowRight, X, Phone, ShoppingBag, Loader2 } from 'lucide-react'
import { getIcon } from '@/lib/icons'
import { db } from '@/lib/firebase'
import { collection, addDoc, serverTimestamp, getDocs } from 'firebase/firestore'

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
  iconName: string
}

// Removed hardcoded products. Will fetch from Firestore.

const tabs = [
  { id: 'all', label: 'All Collection' },
  { id: 'bldc', label: 'BLDC Range' },
  { id: 'solar', label: 'Solar Power' },
]

function DynamicProductIcon({ name, size, className }: { name: string; size?: number; className?: string }) {
  const icon = getIcon(name)
  return createElement(icon, { size, className })
}

function EnquiryModal({ product, onClose }: { product: Product; onClose: () => void }) {
  const [formData, setFormData] = useState({ name: '', phone: '', message: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.name || !formData.phone) return alert('Please provide name and contact number.')
    
    setIsSubmitting(true)
    try {
      await addDoc(collection(db, 'enquiries'), {
        ...formData,
        productName: product.name,
        productId: product.id,
        status: 'new',
        createdAt: serverTimestamp(),
        source: 'product_modal'
      })
      setIsSuccess(true)
      setTimeout(() => onClose(), 2000)
    } catch (error) {
      console.error('Submission error:', error)
      alert('Something went wrong. Please try again or WhatsApp us.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 1 }} 
        exit={{ opacity: 0 }} 
        onClick={onClose}
        className="absolute inset-0 bg-background/80 backdrop-blur-xl" 
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="glass-premium rounded-[2.5rem] shadow-2xl w-full max-w-lg overflow-hidden relative z-10 border border-border/50"
      >
        <div className="p-8 border-b border-border/50 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center bg-primary/10 text-primary shadow-inner">
              <DynamicProductIcon name={product.iconName} size={24} />
            </div>
            <div>
              <h3 className="font-black font-poppins text-xl tracking-tight">Enquire Model</h3>
              <p className="text-xs font-bold uppercase tracking-widest opacity-40">{product.name}</p>
            </div>
          </div>
          <button onClick={onClose} className="w-12 h-12 rounded-full hover:bg-muted flex items-center justify-center transition-colors">
            <X size={20} />
          </button>
        </div>

        <div className="p-8">
          {isSuccess ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="py-12 text-center"
            >
              <div className="w-20 h-20 rounded-full bg-secondary/10 text-secondary flex items-center justify-center mx-auto mb-6">
                <CheckCircle size={40} />
              </div>
              <h4 className="text-2xl font-black font-poppins mb-2">Enquiry Sent!</h4>
              <p className="text-muted-foreground font-medium italic">Our experts will contact you shortly.</p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] opacity-40">Your Name</label>
                  <input 
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full bg-muted/30 border border-border/50 rounded-2xl px-5 py-4 text-sm outline-none focus:border-primary/50 transition-all font-medium" 
                    placeholder="Full Name" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] opacity-40">Contact Number</label>
                  <input 
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    className="w-full bg-muted/30 border border-border/50 rounded-2xl px-5 py-4 text-sm outline-none focus:border-primary/50 transition-all font-medium" 
                    placeholder="+91" 
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-[0.2em] opacity-40">Requirement Notes</label>
                <textarea 
                  rows={3} 
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className="w-full bg-muted/30 border border-border/50 rounded-2xl px-5 py-4 text-sm outline-none resize-none focus:border-primary/50 transition-all font-medium" 
                  placeholder="Tell us about your requirement..." 
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <button 
                  disabled={isSubmitting}
                  className="btn-nextgen-primary flex-1 py-4 text-base disabled:opacity-50"
                >
                  {isSubmitting ? 'Sending...' : 'Send Enquiry'} <ArrowRight size={18} />
                </button>
                <a
                  href={`https://wa.me/918055630056?text=Hi, I'm interested in ${encodeURIComponent(product.name)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-16 h-16 rounded-[1.5rem] bg-[#25D366]/10 text-[#25D366] border border-[#25D366]/20 hover:scale-105 active:scale-95 transition-all flex-shrink-0"
                >
                  <MessageCircle size={24} />
                </a>
              </div>
            </form>
          )}
        </div>
      </motion.div>
    </div>
  )
}

function ProductCard({ product, onEnquire }: { product: Product; onEnquire: (p: Product) => void }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="glass-card group flex flex-col overflow-hidden"
    >
      {/* Visual Area */}
      <div className="h-64 flex items-center justify-center relative overflow-hidden bg-muted/30">
        <div className="absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 blur-[80px] rounded-full" style={{ background: product.color }} />
        </div>
        
        <motion.div 
          whileHover={{ rotate: 12, scale: 1.1 }}
          transition={{ type: "spring", stiffness: 300 }}
          className="w-32 h-32 rounded-[2.5rem] flex items-center justify-center z-10 bg-background shadow-2xl border border-border relative"
        >
          <DynamicProductIcon name={product.iconName} size={48} className="text-primary" />
        </motion.div>

        <div className="absolute top-6 right-6">
          <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg ${
            product.badgeType === 'green' ? 'bg-secondary/10 text-secondary' : 'bg-primary/10 text-primary'
          }`}>
            {product.badge}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-8 flex flex-col flex-1 relative">
        <div className="mb-6">
          <h3 className="text-2xl font-black font-poppins tracking-tighter mb-2">{product.name}</h3>
          <p className="text-sm font-medium text-muted-foreground line-clamp-2">{product.tagline}</p>
        </div>

        {/* Energy saving highlight */}
        <div className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-primary/5 text-primary text-xs font-black uppercase tracking-widest mb-8 border border-primary/10 shadow-inner">
          <Zap size={14} className="fill-current" />
          {product.energySaving}
        </div>

        <div className="space-y-4 mb-10 flex-1">
          {product.features.slice(0, 4).map((f) => (
            <div key={f} className="flex items-center gap-3 text-sm font-medium opacity-70">
              <CheckCircle size={16} className="text-primary flex-shrink-0" />
              {f}
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between gap-4">
          <div className="text-xl font-black">{product.price}</div>
          <button
            onClick={() => onEnquire(product)}
            className="btn-nextgen-primary px-8 py-3 text-sm"
          >
            Enquire Now
          </button>
        </div>
      </div>
    </motion.div>
  )
}

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('all')
  const [enquiryProduct, setEnquiryProduct] = useState<Product | null>(null)

  useEffect(() => {
    async function fetchProducts() {
      try {
        const querySnapshot = await getDocs(collection(db, 'products'))
        const data = querySnapshot.docs.map(doc => ({
          ...doc.data()
        })) as Product[]
        setProducts(data)
      } catch (error) {
        console.error('Error fetching products:', error)
      } finally {
        setLoading(false)
      }
    }
    fetchProducts()
  }, [])

  const filtered = activeTab === 'all' ? products : products.filter(p => p.category === activeTab)

  return (
    <main className="flex min-h-screen flex-col bg-background">
      <Navbar />

      <PageHero
        title="Future of Energy"
        subtitle="Explore our range of BEE-rated BLDC appliances and MNRE-approved solar solutions. Engineered for zero compromise in performance and maximum energy savings."
      />

      <section className="py-24 relative">
        <div className="container mx-auto px-6">
          {/* Tabs */}
          <div className="flex flex-wrap gap-4 mb-20 justify-center">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-10 py-4 rounded-full text-xs font-black uppercase tracking-[0.2em] transition-all border ${
                  activeTab === tab.id
                    ? 'bg-primary text-white border-primary shadow-xl shadow-primary/20 scale-105'
                    : 'bg-background border-border text-muted-foreground hover:border-primary/50'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Grid */}
          {loading ? (
             <div className="flex flex-col items-center justify-center py-20">
                <Loader2 size={48} className="animate-spin text-primary mb-4" />
                <p className="text-muted-foreground font-medium italic">Loading innovative solutions...</p>
             </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <AnimatePresence mode="popLayout">
                {filtered.map((p) => (
                  <ProductCard key={p.id} product={p} onEnquire={setEnquiryProduct} />
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>
      </section>

      {/* Modern CTA */}
      <section className="py-32 bg-muted/30">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="glass-premium rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden border border-border/50">
             <div className="absolute top-0 right-0 w-80 h-80 bg-primary/10 blur-[100px] rounded-full translate-x-1/2 -translate-y-1/2" />
             
             <div className="relative z-10">
                <div className="w-20 h-20 rounded-3xl bg-primary/10 text-primary flex items-center justify-center mx-auto mb-10">
                  <ShoppingBag size={40} />
                </div>
                <h2 className="text-4xl md:text-5xl font-black font-poppins tracking-tighter mb-6">
                  Ready to upgrade to <span className="text-gradient">Smart Energy?</span>
                </h2>
                <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto font-medium">
                  Connect with our specialists for a personalized consultant on the best appliances for your home or industry.
                </p>
                <div className="flex flex-col sm:flex-row gap-6 justify-center">
                  <a href="tel:8788090789" className="btn-nextgen-primary px-12 py-5 text-lg">
                    <Phone size={20} /> Call Specialist
                  </a>
                  <a href="https://wa.me/918055630056" target="_blank" rel="noopener noreferrer" className="btn-nextgen-outline px-12 py-5 text-lg">
                    <MessageCircle size={20} /> Chat on WhatsApp
                  </a>
                </div>
             </div>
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

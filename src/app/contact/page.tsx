'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/BrandFooter'
import PageHero from '@/components/layout/PageHero'
import WhatsAppButton from '@/components/ui/WhatsAppButton'
import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Send, CheckCircle2, Loader2, MessageCircle, Clock } from 'lucide-react'
import { cn } from '@/lib/utils'

const formSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  email: z.string().email({ message: 'Please enter a valid email address.' }),
  phone: z.string().min(10, { message: 'Please enter a valid phone number.' }),
  interest: z.string().optional(),
  message: z.string().min(10, { message: 'Message must be at least 10 characters.' }),
})

type FormData = z.infer<typeof formSchema>

const interests = [
  'BLDC Fans', 'BLDC Coolers', 'BLDC Mixer Grinder',
  'Solar AC', 'Solar Fan/Inverter', 'Electrical Installation',
  'Maintenance & AMC', 'IoT Automation', 'Other',
]

import { db } from '@/lib/firebase'
import { collection, addDoc, serverTimestamp } from 'firebase/firestore'

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({ resolver: zodResolver(formSchema) })

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true)
    try {
      await addDoc(collection(db, 'enquiries'), {
        ...data,
        status: 'new',
        createdAt: serverTimestamp(),
        source: 'contact_page'
      })
      setIsSuccess(true)
      reset()
    } catch (error) {
      console.error('Submission error:', error)
      alert('Something went wrong. Please call us directly at 8788090789.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const inputClass = (hasError: boolean) => cn(
    'w-full border rounded-xl px-4 py-3 text-sm outline-none transition-all',
    hasError
      ? 'border-red-400 bg-red-50'
      : 'border-[#E2E8F0] focus:border-[#0077CC] bg-white'
  )

  return (
    <main className="flex min-h-screen flex-col">
      <Navbar />

      <PageHero
        title="Get in Touch"
        subtitle="Book a free site survey, request a quote, or simply ask us anything — our team responds within 2 hours."
      />

      <section className="py-20" style={{ backgroundColor: 'var(--muted, #F1F5F9)' }}>
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-10">

            {/* Form */}
            <div className="w-full lg:w-2/3">
              <div className="card bg-white p-8 md:p-12">
                {isSuccess ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-12 text-center"
                  >
                    <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6" style={{ background: 'rgba(34,197,94,0.1)', color: '#22C55E' }}>
                      <CheckCircle2 size={40} />
                    </div>
                    <h3 className="text-2xl font-bold font-poppins mb-3" style={{ color: '#0F172A' }}>Message Sent!</h3>
                    <p className="mb-8 max-w-md mx-auto" style={{ color: '#64748B' }}>
                      Thank you! Our experts will review your enquiry and get back to you within 2 hours. You can also WhatsApp us for faster response.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3 justify-center">
                      <button
                        onClick={() => setIsSuccess(false)}
                        className="btn-outline px-6 py-2.5"
                      >
                        Send Another Message
                      </button>
                      <a href="https://wa.me/918055630056" target="_blank" rel="noopener noreferrer" className="btn-secondary px-6 py-2.5">
                        <MessageCircle size={16} /> WhatsApp Us
                      </a>
                    </div>
                  </motion.div>
                ) : (
                  <>
                    <h3 className="text-2xl font-bold font-poppins mb-8" style={{ color: '#0F172A' }}>Send us a Message</h3>
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-xs font-bold uppercase tracking-widest mb-1.5" style={{ color: '#94A3B8' }}>Full Name</label>
                          <input {...register('name')} className={inputClass(!!errors.name)} placeholder="Ramesh Kulkarni" style={{ color: '#0F172A' }} />
                          {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name.message}</p>}
                        </div>
                        <div>
                          <label className="block text-xs font-bold uppercase tracking-widest mb-1.5" style={{ color: '#94A3B8' }}>Email Address</label>
                          <input {...register('email')} className={inputClass(!!errors.email)} placeholder="you@example.com" style={{ color: '#0F172A' }} />
                          {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-xs font-bold uppercase tracking-widest mb-1.5" style={{ color: '#94A3B8' }}>Phone Number</label>
                          <input {...register('phone')} className={inputClass(!!errors.phone)} placeholder="+91 80556 30056" style={{ color: '#0F172A' }} />
                          {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone.message}</p>}
                        </div>
                        <div>
                          <label className="block text-xs font-bold uppercase tracking-widest mb-1.5" style={{ color: '#94A3B8' }}>I&apos;m Interested In</label>
                          <select {...register('interest')} className={inputClass(false)} style={{ color: '#0F172A' }}>
                            <option value="">Select a product or service...</option>
                            {interests.map((i) => <option key={i} value={i}>{i}</option>)}
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold uppercase tracking-widest mb-1.5" style={{ color: '#94A3B8' }}>Your Message</label>
                        <textarea
                          {...register('message')}
                          rows={5}
                          className={inputClass(!!errors.message)}
                          placeholder="Describe your requirement — product, quantity, installation site..."
                          style={{ color: '#0F172A', resize: 'none' }}
                        />
                        {errors.message && <p className="text-xs text-red-500 mt-1">{errors.message.message}</p>}
                      </div>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full btn-primary py-4 text-base"
                      >
                        {isSubmitting ? (
                          <Loader2 className="animate-spin" size={20} />
                        ) : (
                          <><span>Send Message</span><Send size={18} /></>
                        )}
                      </button>
                    </form>
                  </>
                )}
              </div>
            </div>

            {/* Info Column */}
            <div className="w-full lg:w-1/3 flex flex-col gap-6">
              <div className="card bg-white p-8">
                <h3 className="text-xl font-bold font-poppins mb-8" style={{ color: '#0F172A' }}>Contact Details</h3>
                <div className="space-y-7">
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(0,119,204,0.1)', color: '#0077CC' }}>
                      <MapPin size={20} />
                    </div>
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider mb-1" style={{ color: '#94A3B8' }}>Location</div>
                      <p className="text-sm leading-relaxed font-medium" style={{ color: '#374151' }}>
                        1, Nanded Balaji Nagar, Near Hanuman Mandir,<br />
                        Taroda BK, Nanded, Maharashtra 431605
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(0,119,204,0.1)', color: '#0077CC' }}>
                      <Phone size={20} />
                    </div>
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider mb-1" style={{ color: '#94A3B8' }}>Phone</div>
                      <a href="tel:8788090789" className="text-sm font-bold block hover:text-[#0077CC] transition-colors" style={{ color: '#0F172A' }}>+91 87880 90789</a>
                      <a href="tel:8055630056" className="text-sm font-bold block hover:text-[#0077CC] transition-colors mt-0.5" style={{ color: '#0F172A' }}>+91 80556 30056</a>
                      <div className="flex items-center gap-1 mt-1">
                        <Clock size={10} style={{ color: '#94A3B8' }} />
                        <span className="text-xs" style={{ color: '#94A3B8' }}>Mon–Sat: 9am – 7pm</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(0,119,204,0.1)', color: '#0077CC' }}>
                      <Mail size={20} />
                    </div>
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider mb-1" style={{ color: '#94A3B8' }}>Email</div>
                      <a href="mailto:meetoelectricsolution@gmail.com" className="text-sm font-bold break-all hover:text-[#0077CC] transition-colors" style={{ color: '#0F172A' }}>
                        meetoelectricsolution@gmail.com
                      </a>
                      <div className="text-xs mt-1" style={{ color: '#94A3B8' }}>Response within 2 hours</div>
                    </div>
                  </div>
                </div>

                {/* WhatsApp CTA */}
                <a
                  href="https://wa.me/918055630056"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 w-full flex items-center justify-center gap-3 py-3.5 rounded-xl font-bold text-sm transition-all"
                  style={{ background: 'rgba(37,211,102,0.1)', color: '#16A34A', border: '1px solid rgba(37,211,102,0.3)' }}
                >
                  <MessageCircle size={18} />
                  Chat on WhatsApp
                </a>
              </div>

              {/* Map placeholder */}
              <div
                className="card rounded-2xl overflow-hidden flex flex-col items-center justify-center p-8 text-center min-h-[220px]"
                style={{ background: 'linear-gradient(135deg, #EFF6FF, #F0FDF4)', border: '1px solid #DBEAFE' }}
              >
                <MapPin className="mb-3" size={32} style={{ color: '#0077CC' }} />
                <h4 className="font-bold font-poppins mb-1" style={{ color: '#0F172A' }}>Nanded, Maharashtra</h4>
                <p className="text-xs" style={{ color: '#94A3B8' }}>
                  Taroda BK, Nanded 431605<br />
                  <a
                    href="https://maps.google.com/?q=Nanded+Balaji+Nagar+Taroda+Nanded+Maharashtra"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-[#0077CC] hover:underline mt-2 block"
                  >
                    Open in Google Maps →
                  </a>
                </p>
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

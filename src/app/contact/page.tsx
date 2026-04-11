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
import { Phone, Mail, MapPin, Send, CheckCircle2, Loader2, Zap } from 'lucide-react'
import { cn } from '@/lib/utils'

const formSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  email: z.string().email({ message: 'Please enter a valid email address.' }),
  phone: z.string().min(10, { message: 'Please enter a valid phone number.' }),
  message: z.string().min(10, { message: 'Message must be at least 10 characters.' }),
})

type FormData = z.infer<typeof formSchema>

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
  })

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true)
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      if (response.ok) {
        setIsSuccess(true)
        reset()
      } else {
        throw new Error('Failed to send message')
      }
    } catch (error) {
      console.error('Error submitting form:', error)
      alert("Something went wrong. Please try again or use WhatsApp.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="flex min-h-screen flex-col">
      <Navbar />
      
      <PageHero 
        title="Get in Touch" 
        subtitle="Ready to power up your next project? Reach out to our team of experts for a free consultation and quote."
      />

      <section className="py-20 bg-background">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row gap-16">
            {/* Form Column */}
            <div className="w-full lg:w-2/3">
              <div className="glass p-8 md:p-12 rounded-3xl border-white/5 relative overflow-hidden">
                {isSuccess ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="py-12 text-center"
                  >
                    <div className="w-20 h-20 bg-primary/20 text-primary rounded-full flex items-center justify-center mx-auto mb-6 shadow-neon">
                      <CheckCircle2 size={40} />
                    </div>
                    <h3 className="text-3xl font-bold mb-4 font-poppins">Message Sent!</h3>
                    <p className="text-foreground/60 mb-8 max-w-md mx-auto">
                      Thank you for reaching out to Meeto Electric. Our experts will review your inquiry and get back to you within 24 hours.
                    </p>
                    <button
                      onClick={() => setIsSuccess(false)}
                      className="px-8 py-3 bg-white/5 hover:bg-white/10 text-white rounded-lg transition-colors font-bold uppercase tracking-widest text-xs"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                ) : (
                  <>
                    <h3 className="text-2xl font-bold mb-8 font-poppins">Send us a Message</h3>
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-xs font-bold uppercase tracking-widest text-foreground/40 px-1">Full Name</label>
                          <input
                            {...register('name')}
                            className={cn(
                              "w-full bg-white/5 border rounded-xl px-4 py-3 outline-none transition-all focus:bg-white/[0.08]",
                              errors.name ? "border-red-500/50" : "border-white/10 focus:border-primary/50"
                            )}
                            placeholder="John Doe"
                          />
                          {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name.message}</p>}
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs font-bold uppercase tracking-widest text-foreground/40 px-1">Email Address</label>
                          <input
                            {...register('email')}
                            className={cn(
                              "w-full bg-white/5 border rounded-xl px-4 py-3 outline-none transition-all focus:bg-white/[0.08]",
                              errors.email ? "border-red-500/50" : "border-white/10 focus:border-primary/50"
                            )}
                            placeholder="john@example.com"
                          />
                          {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-widest text-foreground/40 px-1">Phone Number</label>
                        <input
                          {...register('phone')}
                          className={cn(
                            "w-full bg-white/5 border rounded-xl px-4 py-3 outline-none transition-all focus:bg-white/[0.08]",
                            errors.phone ? "border-red-500/50" : "border-white/10 focus:border-primary/50"
                          )}
                          placeholder="+91 80556 30056"
                        />
                        {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone.message}</p>}
                      </div>

                      <div className="space-y-2">
                        <label className="text-xs font-bold uppercase tracking-widest text-foreground/40 px-1">Your Message</label>
                        <textarea
                          {...register('message')}
                          rows={5}
                          className={cn(
                            "w-full bg-white/5 border rounded-xl px-4 py-3 outline-none transition-all focus:bg-white/[0.08] resize-none",
                            errors.message ? "border-red-500/50" : "border-white/10 focus:border-primary/50"
                          )}
                          placeholder="Tell us about your project requirements..."
                        />
                        {errors.message && <p className="text-xs text-red-500 mt-1">{errors.message.message}</p>}
                      </div>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full py-4 bg-primary text-background font-bold rounded-xl shadow-neon hover:shadow-neon-strong transition-all duration-300 flex items-center justify-center space-x-3 group"
                      >
                        {isSubmitting ? (
                          <Loader2 className="animate-spin" size={20} />
                        ) : (
                          <>
                            <span>Send Message</span>
                            <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                          </>
                        )}
                      </button>
                    </form>
                  </>
                )}
              </div>
            </div>

            {/* Info Column */}
            <div className="w-full lg:w-1/3 flex flex-col gap-8">
              <div className="glass p-8 rounded-3xl border-white/5">
                <h3 className="text-xl font-bold mb-8 font-poppins">Our Office</h3>
                <div className="space-y-8">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center flex-shrink-0">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <div className="text-xs font-bold uppercase tracking-widest text-foreground/40 mb-1">Location</div>
                      <p className="text-foreground/80 leading-relaxed">
                        1, Nanded Balaji Nagar, Near Hanuman Mandir,<br />
                        Taroda BK, Nanded, Maharashtra 431605
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center flex-shrink-0">
                      <Phone size={24} />
                    </div>
                    <div>
                      <div className="text-xs font-bold uppercase tracking-widest text-foreground/40 mb-1">Phone</div>
                      <p className="text-foreground/80 font-bold">+91 80556 30056</p>
                      <p className="text-xs text-foreground/40">Mon-Sat: 9am - 7pm</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center flex-shrink-0">
                      <Mail size={24} />
                    </div>
                    <div>
                      <div className="text-xs font-bold uppercase tracking-widest text-foreground/40 mb-1">Email</div>
                      <p className="text-foreground/80 font-bold">info@meeto-electric.com</p>
                      <p className="text-xs text-foreground/40">Response within 24hrs</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="glass aspect-square rounded-3xl border-white/5 overflow-hidden relative group">
                <div className="absolute inset-0 bg-[#1A1A1A] flex flex-col items-center justify-center p-8 text-center">
                  <Zap className="text-primary w-12 h-12 mb-4 animate-pulse" />
                  <h4 className="text-lg font-bold font-poppins mb-2">Google Maps</h4>
                  <p className="text-xs text-foreground/40">Interaction disabled in preview mode. In production, this will display our verified location.</p>
                </div>
                <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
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

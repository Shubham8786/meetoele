'use client'

import React, { useState, useEffect } from 'react'
import AdminSidebar from '@/components/admin/AdminSidebar'
import AdminHeader from '@/components/admin/AdminHeader'
import { motion, AnimatePresence } from 'framer-motion'
import { Lock, ArrowRight } from 'lucide-react'

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [isAuthorized, setIsAuthorized] = useState<boolean | null>(null)
  const [passkey, setPasskey] = useState('')
  const [error, setError] = useState(false)

  useEffect(() => {
    // Check if previously authorized
    const auth = localStorage.getItem('meeto_admin_auth')
    if (auth === 'true') {
      setIsAuthorized(true)
    } else {
      setIsAuthorized(false)
    }
  }, [])

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    // In a real app, this would be a Firebase Auth login or API check
    // For this shell, we use a shared secret key: "meeto2024"
    if (passkey === 'meeto2024') {
      localStorage.setItem('meeto_admin_auth', 'true')
      setIsAuthorized(true)
      setError(false)
    } else {
      setError(true)
      setPasskey('')
    }
  }

  if (isAuthorized === null) return null // Initial check

  if (!isAuthorized) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-6 relative overflow-hidden">
        {/* Decorative Background */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/10 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary/10 blur-[120px] rounded-full translate-y-1/2 -translate-x-1/2" />
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-card w-full max-w-md p-10 text-center relative z-10 border-white/10"
        >
          <div className="w-20 h-20 bg-primary/10 rounded-3xl flex items-center justify-center mx-auto mb-8">
            <Lock className="text-primary" size={32} />
          </div>
          <h1 className="text-3xl font-black font-poppins tracking-tighter mb-4 italic">
            Admin <span className="text-primary italic">Access</span>
          </h1>
          <p className="text-sm text-muted-foreground mb-10 font-medium">
            Authorized personnel only. Please enter the secure passkey to proceed to the Meeto Dashboard.
          </p>
          
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="relative group">
              <input
                type="password"
                placeholder="Enter Secure Passkey"
                value={passkey}
                onChange={(e) => setPasskey(e.target.value)}
                className={`w-full bg-muted/50 border ${error ? 'border-destructive' : 'border-border'} rounded-2xl px-6 py-4 text-center focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-bold placeholder:opacity-30`}
              />
              {error && (
                <p className="text-[10px] font-black text-destructive uppercase tracking-widest mt-3">Invalid Access Key</p>
              )}
            </div>
            <button 
              type="submit"
              className="btn-nextgen-primary w-full py-4 flex items-center justify-center gap-3"
            >
              Enter Dashboard <ArrowRight size={18} />
            </button>
          </form>
          
          <div className="mt-8 pt-8 border-t border-white/5">
            <p className="text-[10px] font-black text-muted-foreground/40 uppercase tracking-[0.2em]">
              Controlled Area • IP Tracked
            </p>
          </div>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <AdminSidebar />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        <AdminHeader />
        <main className="flex-1 overflow-y-auto p-6 md:p-10 relative z-10">
          <AnimatePresence mode="wait">
            <motion.div
              key="admin-content"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>
        
        {/* Ambient background for admin */}
        <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-0">
          <div className="absolute top-0 left-0 w-full h-full" style={{ backgroundImage: 'radial-gradient(circle, var(--primary) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
        </div>
      </div>
    </div>
  )
}

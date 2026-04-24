'use client'

import React, { useState, useEffect } from 'react'
import { db } from '@/lib/firebase'
import { collection, getDocs, query, orderBy, deleteDoc, doc } from 'firebase/firestore'
import EnquiryTable from '@/components/admin/EnquiryTable'
import { Inbox, RefreshCw, Search, Filter } from 'lucide-react'

interface Enquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  createdAt: {
    seconds: number;
    nanoseconds: number;
  };
}

export default function EnquiriesPage() {
  const [leads, setLeads] = useState<Enquiry[]>([])
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)

  const fetchLeads = async () => {
    setRefreshing(true)
    try {
      const q = query(collection(db, 'enquiries'), orderBy('createdAt', 'desc'))
      const snapshot = await getDocs(q)
      const data = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      } as Enquiry))
      setLeads(data)
    } catch (err) {
      console.error('Error fetching leads:', err)
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }

  useEffect(() => {
    fetchLeads()
  }, [])

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this enquiry? This action cannot be undone.')) return
    
    try {
      await deleteDoc(doc(db, 'enquiries', id))
      setLeads(prev => prev.filter(l => l.id !== id))
    } catch (err) {
      console.error('Error deleting lead:', err)
      alert('Failed to delete lead. Please check your permissions.')
    }
  }

  return (
    <div className="space-y-8 pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
           <div className="flex items-center gap-3 mb-2">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                    <Inbox size={18} />
                </div>
                <h1 className="text-3xl font-black font-poppins tracking-tighter italic">Leads <span className="text-primary italic">Manager</span></h1>
           </div>
           <p className="text-sm text-muted-foreground font-medium">Manage and track all business enquiries from your website visitors.</p>
        </div>

        <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center bg-muted/30 border border-border px-4 py-2 rounded-xl focus-within:ring-2 focus-within:ring-primary/20 transition-all">
                <Search size={16} className="opacity-30" />
                <input 
                    type="text" 
                    placeholder="Search by name or email..." 
                    className="bg-transparent border-none outline-none px-3 text-xs font-bold w-48"
                />
            </div>
            <button className="btn-nextgen-outline h-12 w-12 flex items-center justify-center p-0">
                <Filter size={18} />
            </button>
            <button 
                onClick={fetchLeads}
                disabled={refreshing}
                className="btn-nextgen-primary h-12 px-6 flex items-center gap-2 text-xs"
            >
                <RefreshCw size={16} className={refreshing ? 'animate-spin' : ''} />
                Refresh
            </button>
        </div>
      </div>

      {loading ? (
        <div className="glass-card p-20 flex flex-col items-center justify-center text-center">
            <RefreshCw size={40} className="text-primary animate-spin mb-4" />
            <p className="text-sm font-black uppercase tracking-widest opacity-40">Connecting to Firestore...</p>
        </div>
      ) : leads.length > 0 ? (
        <EnquiryTable leads={leads} onDelete={handleDelete} />
      ) : (
        <div className="glass-card p-32 flex flex-col items-center justify-center text-center">
            <div className="w-20 h-20 rounded-3xl bg-muted/50 flex items-center justify-center mb-8 border border-white/5 opacity-40">
                <Inbox size={40} />
            </div>
            <h3 className="text-xl font-black font-poppins tracking-tight mb-2">No Leads Found</h3>
            <p className="text-sm text-muted-foreground max-w-xs mx-auto font-medium">When visitors fill out your contact forms, they will appear here in real-time.</p>
        </div>
      )}

      {/* Summary info at bottom */}
      <div className="flex justify-between items-center px-2 py-4">
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/50">
              Showing {leads.length} entries • Powered by Meeto Cloud
          </p>
      </div>
    </div>
  )
}

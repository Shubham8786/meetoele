'use client'

import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { db } from '@/lib/firebase'
import { collection, getDocs, query, orderBy, limit } from 'firebase/firestore'
import { 
  Users, 
  ArrowUpRight, 
  Zap, 
  Calendar,
  Clock,
  ArrowRight
} from 'lucide-react'
import Link from 'next/link'
import { cn } from '@/lib/utils'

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

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalLeads: 0,
    newToday: 0,
    conversion: 12.5,
  })
  const [recentLeads, setRecentLeads] = useState<Enquiry[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchData() {
      try {
        const q = query(collection(db, 'enquiries'), orderBy('createdAt', 'desc'), limit(5))
        const snapshot = await getDocs(q)
        
        const totalQ = await getDocs(collection(db, 'enquiries'))
        
        setStats(prev => ({
          ...prev,
          totalLeads: totalQ.size,
          newToday: Math.floor(totalQ.size * 0.1), // Mock logic for "today"
        }))

        const leads = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        } as Enquiry))
        setRecentLeads(leads)
      } catch (err) {
        console.error('Error fetching admin stats:', err)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  return (
    <div className="space-y-10">
      {/* Welcome Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-3xl md:text-4xl font-black font-poppins tracking-tighter italic">
            Dashboard <span className="text-primary italic">Overview</span>
          </h1>
          <p className="text-muted-foreground font-medium mt-1">Welcome back, Administrator. Here&apos;s what&apos;s happening with Meeto today.</p>
        </div>
        
        <div className="flex gap-3">
          <button className="btn-nextgen-outline h-12 px-6 flex items-center gap-2 text-xs">
            <Calendar size={16} /> Export Report
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Leads" 
          value={stats.totalLeads} 
          trend="+14%" 
          up={true} 
          icon={Users} 
          color="#0077CC"
          delay={0}
        />
        <StatCard 
          title="Conversion" 
          value={`${stats.conversion}%`} 
          trend="-2%" 
          up={false} 
          icon={Zap} 
          color="#22C55E"
          delay={0.1}
        />
        <StatCard 
          title="Avg. Response" 
          value="4.2h" 
          trend="Optimized" 
          up={true} 
          icon={Clock} 
          color="#7C3AED"
          delay={0.2}
        />
        <StatCard 
          title="New Today" 
          value={stats.newToday} 
          trend="New" 
          up={true} 
          icon={ArrowUpRight} 
          color="#F59E0B"
          delay={0.3}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Activity */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-black font-poppins tracking-tight italic">Recent <span className="text-primary">Enquiries</span></h2>
            <Link href="/admin/enquiries" className="text-xs font-black uppercase tracking-widest text-primary hover:underline flex items-center gap-1">
                View All <ArrowRight size={14} />
            </Link>
          </div>
          
          <div className="glass-card overflow-hidden border-white/5 divide-y divide-white/5">
            {loading ? (
                Array(3).fill(0).map((_, i) => (
                    <div key={i} className="p-6 animate-pulse flex items-center gap-4">
                        <div className="w-12 h-12 rounded-full bg-white/5" />
                        <div className="flex-1 space-y-2">
                            <div className="h-4 w-32 bg-white/5 rounded" />
                            <div className="h-3 w-48 bg-white/5 rounded" />
                        </div>
                    </div>
                ))
            ) : recentLeads.length > 0 ? (
                recentLeads.map((lead, i) => (
                    <motion.div 
                        key={lead.id}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.05 }}
                        className="p-6 hover:bg-white/[0.02] transition-colors flex items-center justify-between group"
                    >
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center font-black text-primary group-hover:scale-110 transition-transform">
                                {lead.name.charAt(0).toUpperCase()}
                            </div>
                            <div>
                                <h4 className="font-bold tracking-tight text-foreground">{lead.name}</h4>
                                <p className="text-xs text-muted-foreground">{lead.email} • {lead.phone}</p>
                            </div>
                        </div>
                        <div className="text-right hidden sm:block">
                            <div className="text-[10px] font-black uppercase tracking-widest opacity-30 mb-1">Status</div>
                            <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-black uppercase tracking-widest">
                                New Lead
                            </span>
                        </div>
                    </motion.div>
                ))
            ) : (
                <div className="p-20 text-center text-muted-foreground font-medium italic">
                    No enquiries found yet.
                </div>
            )}
          </div>
        </div>

        {/* Quick Actions / Performance */}
        <div className="space-y-6">
          <h2 className="text-xl font-black font-poppins tracking-tight italic">Quick <span className="text-primary">Tools</span></h2>
          <div className="grid grid-cols-1 gap-4">
             <QuickAction name="Add Website Notice" icon={Zap} color="#0077CC" />
             <QuickAction name="View Live Site" icon={ArrowUpRight} color="#22C55E" />
             <QuickAction name="System Logs" icon={Clock} color="#7C3AED" />
          </div>
        </div>
      </div>
    </div>
  )
}

interface StatCardProps {
  title: string;
  value: string | number;
  trend: string;
  up: boolean;
  icon: React.ElementType;
  color: string;
  delay: number;
}

function StatCard({ title, value, trend, up, icon: Icon, color, delay }: StatCardProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay }}
      className="glass-card p-6 border-white/5 relative group overflow-hidden"
    >
      <div className="flex justify-between items-start mb-6">
        <div className="w-12 h-12 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110 shadow-lg" style={{ backgroundColor: `${color}15`, color }}>
           <Icon size={24} />
        </div>
        <div className={cn(
          "flex items-center gap-1 text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded-lg",
          up ? "text-emerald-500 bg-emerald-500/10" : "text-rose-500 bg-rose-500/10"
        )}>
          {trend}
        </div>
      </div>
      <div>
        <div className="text-[10px] font-black uppercase tracking-[0.2em] opacity-40 mb-1">{title}</div>
        <div className="text-3xl font-black font-poppins tracking-tighter">{value}</div>
      </div>
      
      {/* Decorative pulse glow */}
      <div className="absolute -bottom-10 -right-10 w-24 h-24 blur-[60px] opacity-20 rounded-full" style={{ backgroundColor: color }} />
    </motion.div>
  )
}

interface QuickActionProps {
    name: string;
    icon: React.ElementType;
    color: string;
}

function QuickAction({ name, icon: Icon, color }: QuickActionProps) {
    return (
        <button className="glass-card p-5 border-white/5 flex items-center gap-4 hover:bg-white/5 transition-all text-left w-full group">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform" style={{ background: `${color}15`, color }}>
                <Icon size={20} />
            </div>
            <span className="font-bold tracking-tight">{name}</span>
        </button>
    )
}


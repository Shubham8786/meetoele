'use client'

import React from 'react'
import { BarChart3, TrendingUp, ArrowUpRight } from 'lucide-react'

export default function AnalyticsPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                <BarChart3 size={18} />
            </div>
            <h1 className="text-3xl font-black font-poppins tracking-tighter italic">Performance <span className="text-primary italic">Analytics</span></h1>
      </div>
      
      <div className="glass-card p-32 flex flex-col items-center justify-center text-center">
            <div className="w-20 h-20 rounded-3xl bg-muted/50 flex items-center justify-center mb-8 border border-white/5 opacity-40">
                <TrendingUp size={40} />
            </div>
            <h3 className="text-xl font-black font-poppins tracking-tight mb-2 italic">Analytics Coming Soon</h3>
            <p className="text-sm text-muted-foreground max-w-xs mx-auto font-medium">We are integrating advanced audience tracking and conversion metrics.</p>
      </div>
    </div>
  )
}

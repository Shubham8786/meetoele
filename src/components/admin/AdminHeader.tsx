'use client'

import React from 'react'
import { usePathname } from 'next/navigation'
import { Bell, Search, Menu, ChevronRight } from 'lucide-react'

export default function AdminHeader() {
  const pathname = usePathname()
  
  // Simple breadcrumb logic
  const paths = pathname.split('/').filter(Boolean)
  const currentPage = paths[paths.length - 1] || 'Dashboard'

  return (
    <header className="h-20 border-b border-white/5 flex items-center justify-between px-6 md:px-10 bg-background/50 backdrop-blur-xl sticky top-0 z-30">
      <div className="flex items-center gap-4">
        {/* Mobile Toggle */}
        <button className="lg:hidden p-2 hover:bg-white/5 rounded-lg">
          <Menu size={24} />
        </button>

        <div className="hidden md:flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em]">
          <span className="opacity-40 hover:opacity-100 cursor-pointer transition-opacity">Meeto</span>
          <ChevronRight size={14} className="opacity-20" />
          <span className="text-primary italic">{currentPage.replace(/-/g, ' ')}</span>
        </div>
      </div>

      <div className="flex items-center gap-4">
        {/* Search Mock */}
        <div className="hidden sm:flex items-center bg-muted/50 border border-border px-4 py-2 rounded-xl focus-within:ring-2 focus-within:ring-primary/20 transition-all">
          <Search size={18} className="opacity-30" />
          <input 
            type="text" 
            placeholder="Search leads..." 
            className="bg-transparent border-none outline-none px-3 text-sm font-medium w-40"
          />
        </div>

        {/* Notifications */}
        <button className="relative p-2.5 bg-muted/50 border border-border rounded-xl hover:bg-white/10 transition-colors group">
          <Bell size={20} className="group-hover:rotate-12 transition-transform" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full ring-2 ring-background ring-offset-background" />
        </button>
      </div>
    </header>
  )
}

'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { 
  LayoutDashboard, 
  Inbox, 
  Settings, 
  LogOut, 
  Zap, 
  BarChart3,
  Users
} from 'lucide-react'
import { cn } from '@/lib/utils'

const navItems = [
  { name: 'Dashboard', icon: LayoutDashboard, href: '/admin' },
  { name: 'Enquiries', icon: Inbox, href: '/admin/enquiries' },
  { name: 'Users', icon: Users, href: '/admin/users' },
  { name: 'Analytics', icon: BarChart3, href: '/admin/analytics' },
  { name: 'Settings', icon: Settings, href: '/admin/settings' },
]

export default function AdminSidebar() {
  const pathname = usePathname()
  const router = useRouter()

  const handleLogout = () => {
    localStorage.removeItem('meeto_admin_auth')
    router.push('/')
    setTimeout(() => {
        window.location.reload()
    }, 100)
  }

  return (
    <aside className="w-72 hidden lg:flex flex-col h-full bg-muted/30 border-r border-white/5 relative z-20">
      {/* Brand Logo Area */}
      <div className="p-8 pb-12">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20 bg-gradient-to-br from-primary to-primary-foreground">
            <Zap className="text-white fill-white" size={24} />
          </div>
          <div>
            <div className="text-lg font-black font-poppins tracking-tighter italic">MEETO</div>
            <div className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">Admin Panel</div>
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 space-y-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href
          const Icon = item.icon
          
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-4 px-5 py-4 rounded-2xl transition-all duration-300 group font-bold tracking-tight",
                isActive 
                  ? "bg-primary text-white shadow-xl shadow-primary/20 scale-[1.02]" 
                  : "text-muted-foreground hover:bg-white/5 hover:text-foreground"
              )}
            >
              <Icon size={20} className={cn(
                "transition-transform group-hover:scale-110",
                isActive ? "text-white" : "text-primary/50 group-hover:text-primary"
              )} />
              <span>{item.name}</span>
              {isActive && (
                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-white shadow-glow" />
              )}
            </Link>
          )
        })}
      </nav>

      {/* Footer / Account */}
      <div className="p-6">
        <div className="glass-card p-4 mb-6 border-white/5 bg-white/5">
             <div className="flex items-center gap-3 mb-1">
                 <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-secondary to-primary" />
                 <div className="text-xs font-black uppercase tracking-tight">Super Admin</div>
             </div>
             <div className="text-[10px] opacity-40 font-medium">management@meeto.in</div>
        </div>
        
        <button 
          onClick={handleLogout}
          className="w-full flex items-center gap-4 px-5 py-4 rounded-2xl text-destructive hover:bg-destructive/10 transition-colors font-bold tracking-tight outline-none group"
        >
          <LogOut size={20} className="group-hover:-translate-x-1 transition-transform" />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  )
}

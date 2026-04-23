'use client'

import React from 'react'
import { Settings, Shield, Bell, User } from 'lucide-react'

export default function SettingsPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center gap-3 mb-2">
            <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                <Settings size={18} />
            </div>
            <h1 className="text-3xl font-black font-poppins tracking-tighter italic">Admin <span className="text-primary italic">Settings</span></h1>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="glass-card p-8 border-white/5 space-y-6">
              <div className="flex items-center gap-3">
                  <Shield className="text-primary" size={20} />
                  <h3 className="font-black uppercase tracking-widest text-xs">Security Settings</h3>
              </div>
              <p className="text-sm text-muted-foreground font-medium">Manage access keys and dashboard permissions.</p>
              <button className="btn-nextgen-outline py-3 px-6 text-[10px]">Change Access Key</button>
          </div>

          <div className="glass-card p-8 border-white/5 space-y-6">
              <div className="flex items-center gap-3">
                  <Bell className="text-primary" size={20} />
                  <h3 className="font-black uppercase tracking-widest text-xs">Notification Hub</h3>
              </div>
              <p className="text-sm text-muted-foreground font-medium">Configure email alerts for new leads.</p>
              <button className="btn-nextgen-outline py-3 px-6 text-[10px]">Configure Webhooks</button>
          </div>
      </div>
    </div>
  )
}

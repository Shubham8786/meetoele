'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  MoreHorizontal, 
  Mail, 
  Phone, 
  Copy, 
  Check, 
  Trash2, 
  Eye,
  ExternalLink,
  MessageSquare
} from 'lucide-react'
import { format } from 'date-fns'

interface Lead {
  id: string
  name: string
  email: string
  phone: string
  message: string
  createdAt: any
}

interface EnquiryTableProps {
  leads: Lead[]
  onDelete?: (id: string) => void
}

export default function EnquiryTable({ leads, onDelete }: EnquiryTableProps) {
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null)
  const [copiedId, setCopiedId] = useState<string | null>(null)

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text)
    setCopiedId(id)
    setTimeout(() => setCopiedId(null), 2000)
  }

  return (
    <div className="w-full">
      <div className="glass-card border-white/5 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-white/5 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">
                <th className="px-6 py-5">Date</th>
                <th className="px-6 py-5">Contact Details</th>
                <th className="px-6 py-5">Preview Message</th>
                <th className="px-6 py-5">Status</th>
                <th className="px-6 py-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {leads.map((lead) => (
                <motion.tr 
                  key={lead.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="group hover:bg-white/[0.02] transition-colors"
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-xs font-bold text-foreground">
                      {lead.createdAt?.seconds 
                        ? format(new Date(lead.createdAt.seconds * 1000), 'MMM dd, yyyy')
                        : 'Draft'}
                    </div>
                    <div className="text-[10px] text-muted-foreground mt-0.5">
                       {lead.createdAt?.seconds 
                        ? format(new Date(lead.createdAt.seconds * 1000), 'hh:mm a')
                        : 'Just now'}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="text-sm font-black tracking-tight text-foreground">{lead.name}</span>
                      <div className="flex items-center gap-3 mt-1 text-[11px] text-muted-foreground font-medium">
                         <span className="flex items-center gap-1 hover:text-primary transition-colors cursor-pointer" onClick={() => copyToClipboard(lead.email, lead.id + 'e')}>
                            <Mail size={12} /> {lead.email}
                         </span>
                         <span className="flex items-center gap-1 hover:text-primary transition-colors cursor-pointer" onClick={() => copyToClipboard(lead.phone, lead.id + 'p')}>
                            <Phone size={12} /> {lead.phone}
                         </span>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 max-w-xs overflow-hidden text-ellipsis whitespace-nowrap">
                    <p className="text-xs text-muted-foreground italic font-medium">
                        &quot;{lead.message.substring(0, 45)}...&quot;
                    </p>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-2.5 py-1 rounded-full bg-primary/10 text-primary text-[9px] font-black uppercase tracking-widest border border-primary/20">
                      New Lead
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button 
                         onClick={() => setSelectedLead(lead)}
                         className="p-2 hover:bg-primary/10 text-primary rounded-lg transition-colors border border-transparent hover:border-primary/20"
                         title="View Details"
                      >
                        <Eye size={16} />
                      </button>
                      <button 
                        onClick={() => onDelete?.(lead.id)}
                        className="p-2 hover:bg-destructive/10 text-destructive rounded-lg transition-colors border border-transparent hover:border-destructive/20"
                        title="Delete"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedLead && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedLead(null)}
              className="absolute inset-0 bg-background/80 backdrop-blur-md"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="glass-card w-full max-w-2xl p-10 relative z-10 border-white/10 overflow-hidden"
            >
              {/* Header */}
              <div className="flex justify-between items-start mb-10">
                <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center text-primary">
                        <MessageSquare size={28} />
                    </div>
                    <div>
                        <h2 className="text-2xl font-black font-poppins tracking-tighter">Lead <span className="text-primary italic">Details</span></h2>
                        <p className="text-xs text-muted-foreground uppercase font-black tracking-widest mt-1">Ref: {selectedLead.id.substring(0, 8)}</p>
                    </div>
                </div>
                <button onClick={() => setSelectedLead(null)} className="p-2 hover:bg-white/5 rounded-xl transition-colors">
                    <Check size={24} className="text-primary" />
                </button>
              </div>

              {/* Grid Info */}
              <div className="grid grid-cols-2 gap-8 mb-10">
                  <InfoItem label="Full Name" value={selectedLead.name} icon={Users} />
                  <InfoItem label="Date Received" value={selectedLead.createdAt?.seconds ? format(new Date(selectedLead.createdAt.seconds * 1000), 'PPP p') : 'Just now'} icon={Calendar} />
                  <InfoItem label="Email Address" value={selectedLead.email} icon={Mail} action={() => copyToClipboard(selectedLead.email, 'mdl_e')} />
                  <InfoItem label="Phone Number" value={selectedLead.phone} icon={Phone} action={() => copyToClipboard(selectedLead.phone, 'mdl_p')} />
              </div>

              {/* Message Box */}
              <div>
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground block mb-4">Message Body</label>
                  <div className="bg-muted/50 rounded-2xl p-6 border border-white/5 text-sm leading-relaxed font-medium text-foreground/80 min-h-[150px]">
                      {selectedLead.message}
                  </div>
              </div>

              {/* Footer Actions */}
              <div className="mt-10 pt-8 border-t border-white/5 flex gap-4">
                  <a 
                    href={`mailto:${selectedLead.email}`}
                    className="btn-nextgen-primary flex-1 py-4 flex items-center justify-center gap-2"
                  >
                      Send Email <ExternalLink size={16} />
                  </a>
                  <a 
                    href={`tel:${selectedLead.phone}`}
                    className="btn-nextgen-outline flex-1 py-4 flex items-center justify-center gap-2"
                  >
                      Call Lead <Phone size={16} />
                  </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Copy Notification Toast could be added here */}
    </div>
  )
}

function InfoItem({ label, value, icon: Icon, action }: any) {
    return (
        <div className="space-y-1.5">
            <label className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground flex items-center gap-2">
                <Icon size={12} /> {label}
            </label>
            <div className="flex items-center gap-2 group">
                <span className="text-sm font-bold truncate">{value}</span>
                {action && (
                    <button onClick={action} className="opacity-0 group-hover:opacity-100 p-1 hover:bg-primary/10 rounded transition-all">
                        <Copy size={12} className="text-primary" />
                    </button>
                )}
            </div>
        </div>
    )
}

import { cn } from '@/lib/utils'
import { Users, Calendar } from 'lucide-react'

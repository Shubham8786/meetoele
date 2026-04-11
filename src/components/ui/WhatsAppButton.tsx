'use client'

import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'

export default function WhatsAppButton() {
  const phoneNumber = '918055630056'
  const message = encodeURIComponent("Hi! I'm interested in Meeto Electric's BLDC/Solar products. Please share details.")
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      transition={{ delay: 1.5, duration: 0.4 }}
      className="fixed bottom-8 right-8 z-[60] w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-[0_4px_20px_rgba(37,211,102,0.5)] hover:shadow-[0_4px_30px_rgba(37,211,102,0.7)] transition-shadow group"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle size={28} className="fill-current" />

      {/* Tooltip */}
      <span className="absolute right-16 bg-white text-[#0F172A] border border-[#E2E8F0] rounded-lg px-3 py-1.5 text-xs font-bold whitespace-nowrap shadow-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
        💬 Chat with Us
      </span>

      {/* Ping ring */}
      <div className="absolute inset-0 rounded-full border-2 border-[#25D366] animate-ping opacity-30" />
    </motion.a>
  )
}

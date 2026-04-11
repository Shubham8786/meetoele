'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Bot, X, Send, Zap, MessageCircle, ChevronDown } from 'lucide-react'

type Message = {
  id: number
  from: 'bot' | 'user'
  text: string
  time: string
}

const quickReplies = [
  'Tell me about BLDC fans',
  'How much can I save on electricity?',
  'What is a Solar AC?',
  'I need electrical installation',
  'What are your AMC plans?',
  'How to contact you?',
]

const botResponses: Record<string, string> = {
  'tell me about bldc fans': 'Our BLDC Ceiling Fans use just 28W — that\'s up to 65% less electricity than conventional fans! They come with remote control, BEE 5-Star rating, and a maintenance-free brushless motor. Starting from ₹3,500. Would you like to enquire?',
  'how much can i save on electricity': '🔋 BLDC technology saves up to 65% on fan electricity, 60% on coolers, and 50% on mixer grinders compared to conventional motors. A typical household can save ₹2,000–₹5,000/year just by switching to our BLDC appliances!',
  'what is a solar ac': '☀️ A Solar AC runs on solar panels connected to a DC compressor — meaning it uses sunlight instead of grid electricity during the day. On sunny days, your AC runs at ₹0 cost! It auto-switches to grid at night. Our units are MNRE approved and start from ₹45,000.',
  'i need electrical installation': '⚡ We offer professional electrical installation for homes, offices, and industries. Our certified engineers handle wiring, control panels, earthing, and more. We also offer Annual Maintenance Contracts (AMC). Shall I connect you with our team?',
  'what are your amc plans': '🔧 We have 3 AMC plans:\n\n• Basic – ₹2,999/yr (2 visits, small homes)\n• Standard – ₹7,999/yr (4 visits, businesses) ⭐ Popular\n• Premium – ₹18,999/yr (12 visits, industries, 24/7 support)\n\nWould you like to know more?',
  'how to contact you': '📞 You can reach us at:\n\n• Phone: 8788090789 / 8055630056\n• Email: meetoelectricsolution@gmail.com\n• Location: Nanded, Maharashtra\n• Or just click the WhatsApp button below!',
}

function getTime() {
  return new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
}

const initMessages: Message[] = [
  {
    id: 1,
    from: 'bot',
    text: '👋 Hello! I\'m Meeto\'s Smart Assistant. I can help you with:\n\n• BLDC Fans, Coolers & Mixer Grinders\n• Solar ACs & Solar Fans\n• Electrical Installation & AMC\n• Pricing & Enquiries\n\nWhat would you like to know?',
    time: getTime(),
  },
]

export default function AIChatbot() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>(initMessages)
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (open) bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, open])

  function getBotReply(text: string): string {
    const key = text.toLowerCase().trim()
    for (const [k, v] of Object.entries(botResponses)) {
      if (key.includes(k) || k.includes(key)) return v
    }
    return "I'm not sure about that, but our team can help! 📞 Call us at **8788090789** or **8055630056**, or email **meetoelectricsolution@gmail.com**. You can also tap the WhatsApp button for instant chat!"
  }

  function sendMessage(text: string) {
    if (!text.trim()) return

    const userMsg: Message = { id: Date.now(), from: 'user', text, time: getTime() }
    setMessages((m) => [...m, userMsg])
    setInput('')
    setIsTyping(true)

    setTimeout(() => {
      const botMsg: Message = { id: Date.now() + 1, from: 'bot', text: getBotReply(text), time: getTime() }
      setMessages((m) => [...m, botMsg])
      setIsTyping(false)
    }, 900 + Math.random() * 600)
  }

  return (
    <>
      {/* Toggle button */}
      <motion.button
        onClick={() => setOpen(!open)}
        className="fixed bottom-28 right-8 z-[60] w-14 h-14 rounded-full flex items-center justify-center text-white shadow-lg"
        style={{ background: 'linear-gradient(135deg, #0077CC, #0EA5E9)' }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 2 }}
        aria-label="Open AI Chatbot"
      >
        {open ? <ChevronDown size={24} /> : <Bot size={24} />}
        {!open && (
          <span className="absolute top-0 right-0 w-3 h-3 rounded-full bg-[#22C55E] border-2 border-white animate-pulse" />
        )}
      </motion.button>

      {/* Chat window */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-48 right-8 z-[60] w-80 sm:w-96 rounded-2xl overflow-hidden shadow-2xl"
            style={{ border: '1px solid #E2E8F0' }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4" style={{ background: 'linear-gradient(135deg, #0077CC, #0EA5E9)' }}>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center">
                  <Bot size={20} className="text-white" />
                </div>
                <div>
                  <div className="text-white font-bold text-sm font-poppins">Meeto AI Assistant</div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#22C55E] animate-pulse" />
                    <span className="text-white/80 text-xs">Online — replies instantly</span>
                  </div>
                </div>
              </div>
              <button onClick={() => setOpen(false)} className="text-white/80 hover:text-white transition-colors">
                <X size={18} />
              </button>
            </div>

            {/* Messages */}
            <div className="h-72 overflow-y-auto p-4 space-y-3 bg-white" style={{ background: '#F8FAFC' }}>
              {messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.from === 'user' ? 'justify-end' : 'justify-start'}`}>
                  {msg.from === 'bot' && (
                    <div className="w-7 h-7 rounded-full flex items-center justify-center mr-2 flex-shrink-0 mt-1" style={{ background: 'rgba(0,119,204,0.1)' }}>
                      <Zap size={13} style={{ color: '#0077CC' }} />
                    </div>
                  )}
                  <div className={`max-w-[82%]`}>
                    <div
                      className="px-4 py-2.5 rounded-2xl text-sm whitespace-pre-line leading-relaxed"
                      style={msg.from === 'user'
                        ? { background: '#0077CC', color: '#FFF', borderBottomRightRadius: 4 }
                        : { background: '#FFFFFF', color: '#374151', border: '1px solid #E2E8F0', borderBottomLeftRadius: 4 }
                      }
                    >
                      {msg.text}
                    </div>
                    <div className="text-[10px] mt-1 px-1" style={{ color: '#CBD5E1', textAlign: msg.from === 'user' ? 'right' : 'left' }}>
                      {msg.time}
                    </div>
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full flex items-center justify-center" style={{ background: 'rgba(0,119,204,0.1)' }}>
                    <Zap size={13} style={{ color: '#0077CC' }} />
                  </div>
                  <div className="px-4 py-3 rounded-2xl bg-white border flex gap-1" style={{ borderColor: '#E2E8F0' }}>
                    {[0, 1, 2].map((i) => (
                      <motion.div
                        key={i}
                        className="w-2 h-2 rounded-full"
                        style={{ background: '#94A3B8' }}
                        animate={{ y: [-2, 2, -2] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
                      />
                    ))}
                  </div>
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* Quick Replies */}
            <div className="px-3 py-2 flex gap-2 overflow-x-auto bg-white border-t" style={{ borderColor: '#F1F5F9' }}>
              {quickReplies.slice(0, 3).map((q) => (
                <button
                  key={q}
                  onClick={() => sendMessage(q)}
                  className="flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold transition-all hover:opacity-80"
                  style={{ background: 'rgba(0,119,204,0.08)', color: '#0077CC', border: '1px solid rgba(0,119,204,0.15)' }}
                >
                  {q}
                </button>
              ))}
            </div>

            {/* Input */}
            <div className="flex items-center gap-2 px-4 py-3 bg-white border-t" style={{ borderColor: '#E2E8F0' }}>
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && sendMessage(input)}
                placeholder="Ask about our products..."
                className="flex-1 text-sm outline-none bg-transparent"
                style={{ color: '#0F172A' }}
              />
              <button
                onClick={() => sendMessage(input)}
                disabled={!input.trim()}
                className="w-9 h-9 rounded-xl flex items-center justify-center transition-all disabled:opacity-40"
                style={{ background: input.trim() ? '#0077CC' : '#E2E8F0' }}
              >
                <Send size={16} className={input.trim() ? 'text-white' : ''} style={{ color: input.trim() ? '#fff' : '#94A3B8' }} />
              </button>
            </div>

            {/* WhatsApp footer */}
            <a
              href="https://wa.me/918055630056"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 py-2.5 text-xs font-bold transition-colors"
              style={{ background: 'rgba(37,211,102,0.08)', color: '#16A34A', borderTop: '1px solid rgba(37,211,102,0.15)' }}
            >
              <MessageCircle size={13} /> Continue on WhatsApp instead
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

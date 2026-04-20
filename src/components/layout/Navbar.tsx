'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Sun, Moon } from 'lucide-react'
import { cn } from '@/lib/utils'
import Logo from './Logo'

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'Products', href: '/products' },
  { name: 'Manufacturing', href: '/manufacturing' },
  { name: 'Services', href: '/services' },
  { name: 'About', href: '/about' },
  { name: 'Director', href: '/director' },
  { name: 'Contact', href: '/contact' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [dark, setDark] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Persist theme preference
  useEffect(() => {
    const saved = localStorage.getItem('meeto-theme')
    if (saved === 'dark') {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setDark(true)
      document.documentElement.setAttribute('data-theme', 'dark')
    }
  }, [])

  const toggleTheme = () => {
    const next = !dark
    setDark(next)
    document.documentElement.setAttribute('data-theme', next ? 'dark' : 'light')
    localStorage.setItem('meeto-theme', next ? 'dark' : 'light')
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center py-6 px-4 pointer-events-none">
      {/* Floating Main Nav */}
      <nav
        className={cn(
          'transition-all duration-500 rounded-[2.5rem] pointer-events-auto',
          scrolled
            ? 'glass shadow-2xl border-white/10 py-3 px-8 w-full max-w-5xl'
            : 'bg-transparent py-4 px-6 w-full max-w-6xl'
        )}
      >
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/">
            <Logo className="scale-110 origin-left" />
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={cn(
                  'text-[13px] font-bold uppercase tracking-wider transition-all hover:text-primary relative py-1',
                  pathname === link.href ? 'text-primary' : 'text-foreground/70'
                )}
              >
                {link.name}
                {pathname === link.href && (
                  <motion.div
                    layoutId="nav-underline"
                    className="absolute -bottom-1 left-0 right-0 h-[3px] bg-primary rounded-full shadow-[0_0_10px_rgba(0,119,204,0.5)]"
                  />
                )}
              </Link>
            ))}
          </div>

          {/* Actions */}
          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={toggleTheme}
              className="w-10 h-10 rounded-2xl border border-border flex items-center justify-center transition-all hover:bg-muted active:scale-90"
              style={{ color: 'var(--foreground)' }}
            >
              {dark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <Link
              href="/contact"
              className="btn-nextgen-primary text-xs py-2.5"
            >
              Get Free Quote
            </Link>
          </div>

          {/* Mobile Toggle */}
          <div className="md:hidden flex items-center gap-3">
            <button 
              onClick={toggleTheme} 
              className="w-9 h-9 flex items-center justify-center rounded-xl bg-muted/50" 
              style={{ color: 'var(--foreground)' }}
            >
              {dark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button
              className="w-9 h-9 flex items-center justify-center rounded-xl bg-primary text-white"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            className="fixed inset-x-4 top-24 z-40 md:hidden glass rounded-[2rem] p-6 shadow-2xl pointer-events-auto border-white/10"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    'text-lg font-black font-poppins text-center py-3 rounded-2xl transition-colors active:bg-primary/10',
                    pathname === link.href ? 'text-primary bg-primary/5' : 'text-foreground/80'
                  )}
                >
                  {link.name}
                </Link>
              ))}
              <div className="h-px bg-border my-2" />
              <Link
                href="/contact"
                onClick={() => setIsOpen(false)}
                className="btn-nextgen-primary py-4 text-center justify-center text-lg"
              >
                Get Free Quote
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

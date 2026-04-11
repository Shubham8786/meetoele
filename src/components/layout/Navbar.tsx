'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Zap, Sun, Moon, Phone } from 'lucide-react'
import { cn } from '@/lib/utils'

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
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Top Info Bar */}
      <div className="bg-[#0077CC] text-white text-xs py-1.5 px-6 hidden md:flex items-center justify-between">
        <span className="opacity-80">Meeto Electric Solution Pvt. Ltd. | CIN: U27501PN2026PTC251189</span>
        <div className="flex items-center gap-4">
          <a href="tel:8788090789" className="flex items-center gap-1 hover:opacity-80 transition-opacity">
            <Phone size={11} /> 8788090789
          </a>
          <span className="opacity-40">|</span>
          <a href="tel:8055630056" className="flex items-center gap-1 hover:opacity-80 transition-opacity">
            <Phone size={11} /> 8055630056
          </a>
        </div>
      </div>

      {/* Main Nav */}
      <nav
        className={cn(
          'transition-all duration-300 border-b',
          scrolled
            ? 'bg-white/95 dark:bg-[#060F1E]/95 backdrop-blur-md shadow-sm border-[#E2E8F0] dark:border-white/10 py-3'
            : 'bg-white dark:bg-[#060F1E] border-transparent py-4'
        )}
        style={{ backgroundColor: scrolled ? 'rgba(255,255,255,0.95)' : 'var(--background)' }}
      >
        <div className="container mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 bg-[#0077CC] rounded-lg flex items-center justify-center shadow-md group-hover:shadow-lg transition-shadow">
              <Zap className="text-white w-5 h-5 fill-current" />
            </div>
            <div>
              <span className="text-lg font-bold font-poppins tracking-tight leading-none block" style={{ color: 'var(--foreground)' }}>
                Meeto<span className="text-[#0077CC]">Electric</span>
              </span>
              <span className="text-[9px] font-semibold uppercase tracking-[0.15em]" style={{ color: 'var(--muted-foreground, #64748B)' }}>
                Solution Pvt. Ltd.
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={cn(
                  'text-sm font-semibold transition-colors hover:text-[#0077CC] relative py-1',
                  pathname === link.href ? 'text-[#0077CC]' : ''
                )}
                style={{ color: pathname === link.href ? '#0077CC' : 'var(--foreground)' }}
              >
                {link.name}
                {pathname === link.href && (
                  <motion.div
                    layoutId="nav-underline"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#0077CC] rounded-full"
                  />
                )}
              </Link>
            ))}
          </div>

          {/* Actions */}
          <div className="hidden md:flex items-center gap-3">
            {/* Theme toggle */}
            <button
              onClick={toggleTheme}
              className="w-9 h-9 rounded-lg border flex items-center justify-center transition-all hover:bg-[#F1F5F9]"
              style={{ borderColor: 'var(--border, #E2E8F0)', color: 'var(--foreground)' }}
              aria-label="Toggle theme"
            >
              {dark ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <Link
              href="/contact"
              className="btn-primary text-sm px-5 py-2.5"
            >
              Get Free Quote
            </Link>
          </div>

          {/* Mobile Toggle */}
          <div className="md:hidden flex items-center gap-2">
            <button onClick={toggleTheme} className="p-2 rounded-lg" style={{ color: 'var(--foreground)' }}>
              {dark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button
              className="p-2 rounded-lg"
              style={{ color: 'var(--foreground)' }}
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-b overflow-hidden shadow-lg"
            style={{ backgroundColor: 'var(--background)', borderColor: 'var(--border)' }}
          >
            <div className="flex flex-col p-5 gap-3">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    'text-base font-semibold py-2 transition-colors',
                    pathname === link.href ? 'text-[#0077CC]' : ''
                  )}
                  style={{ color: pathname === link.href ? '#0077CC' : 'var(--foreground)' }}
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-2 flex flex-col gap-2">
                <a href="tel:8788090789" className="flex items-center gap-2 text-sm font-semibold text-[#0077CC]">
                  <Phone size={14} /> 8788090789
                </a>
                <a href="tel:8055630056" className="flex items-center gap-2 text-sm font-semibold text-[#0077CC]">
                  <Phone size={14} /> 8055630056
                </a>
                <Link
                  href="/contact"
                  onClick={() => setIsOpen(false)}
                  className="btn-primary mt-2 text-center justify-center"
                >
                  Get Free Quote
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

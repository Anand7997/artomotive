'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import MagneticButton from '@/components/ui/MagneticButton'
import { useCart } from '@/context/CartContext'
import { gsap } from '@/lib/gsap'

const navLinks = [
  { label: 'Collection', href: '#collection' },
  { label: 'Custom', href: '/custom' },
  { label: 'Stories', href: '#stories' },
  { label: 'About', href: '#about' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const navRef = useRef<HTMLElement>(null)
  const { count, openCart } = useCart()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!navRef.current) return
    gsap.fromTo(navRef.current,
      { opacity: 0, y: -12 },
      { opacity: 1, y: 0, duration: 0.8, delay: 0.15, ease: 'power3.out' }
    )
  }, [])

  return (
    <>
      <nav
        ref={navRef}
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          opacity: 0,
          background: scrolled ? 'rgba(8,8,8,0.95)' : 'transparent',
          backdropFilter: scrolled ? 'blur(12px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(255,255,255,0.05)' : 'none',
        }}
      >
        <div className="max-w-screen-2xl mx-auto px-8 lg:px-12 h-16 flex items-center justify-between">
          <a href="/" style={{ fontSize: '10px', letterSpacing: '0.28em', color: '#F4F0EA', textTransform: 'uppercase', fontWeight: 300 }}
            className="hover:text-accent transition-colors duration-300">
            Artomotive
          </a>

          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map(link => (
              <a key={link.label} href={link.href}
                className="group relative transition-colors duration-300 hover:text-text-light"
                style={{ color: '#6A6A6A', fontSize: '9px', letterSpacing: '0.14em', textTransform: 'uppercase' }}>
                {link.label}
                <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-accent group-hover:w-full transition-all duration-300 ease-out" />
              </a>
            ))}
          </div>

          <div className="flex items-center gap-5">
            <button onClick={openCart} className="relative transition-colors duration-300 hover:text-accent"
              style={{ color: '#6A6A6A' }} aria-label="Open cart">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
                <line x1="3" y1="6" x2="21" y2="6"/>
                <path d="M16 10a4 4 0 01-8 0"/>
              </svg>
              {count > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-accent text-bg-dark font-bold rounded-full flex items-center justify-center"
                  style={{ fontSize: '8px' }}>
                  {count}
                </span>
              )}
            </button>

            <MagneticButton
              className="hidden lg:flex border border-accent/30 text-accent hover:bg-accent/10 transition-colors duration-300 px-5 py-2.5"
              style={{ fontSize: '9px', letterSpacing: '0.22em', textTransform: 'uppercase' } as React.CSSProperties}
              onClick={() => { window.location.href = '/custom' }}
            >
              Create Yours
            </MagneticButton>

            <button className="lg:hidden flex flex-col gap-1.5 p-1" onClick={() => setMobileOpen(!mobileOpen)}
              style={{ color: '#6A6A6A' }}>
              <span className={`block w-5 h-px bg-current transition-all duration-300 ${mobileOpen ? 'rotate-45 translate-y-2.5' : ''}`} />
              <span className={`block w-5 h-px bg-current transition-all duration-300 ${mobileOpen ? 'opacity-0' : ''}`} />
              <span className={`block w-5 h-px bg-current transition-all duration-300 ${mobileOpen ? '-rotate-45 -translate-y-2.5' : ''}`} />
            </button>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-bg-dark flex flex-col items-center justify-center"
          >
            <div className="flex flex-col items-center gap-8">
              {navLinks.map((link, i) => (
                <motion.a key={link.label} href={link.href}
                  initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07, duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
                  className="text-text-light hover:text-accent transition-colors"
                  style={{ fontSize: '28px', fontWeight: 200, letterSpacing: '0.04em' }}
                  onClick={() => setMobileOpen(false)}>
                  {link.label}
                </motion.a>
              ))}
              <motion.a href="/custom" initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="mt-4 border border-accent/40 text-accent"
                style={{ fontSize: '10px', letterSpacing: '0.22em', textTransform: 'uppercase', padding: '12px 32px' }}>
                Create Yours
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

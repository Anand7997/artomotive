'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import AutorqLogo from '@/components/brand/AutorqLogo'
import MagneticButton from '@/components/ui/MagneticButton'
import { useCart } from '@/context/CartContext'
import { gsap } from '@/lib/gsap'

const navLinks = [
  { label: 'Categories', href: '/#categories' },
  { label: 'Collection', href: '/collection' },
  { label: 'Custom', href: '/custom' },
  { label: 'Stories', href: '/#stories' },
  { label: 'About', href: '/#about' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [theme, setTheme] = useState<'light' | 'dark'>('light')
  const navRef = useRef<HTMLElement>(null)
  const { count, openCart } = useCart()
  const pathname = usePathname()
  const overDarkHero = theme === 'dark' && pathname === '/' && !scrolled
  const navInk = overDarkHero ? 'rgba(246,247,244,0.94)' : 'var(--ink)'
  const navMuted = overDarkHero ? 'rgba(246,247,244,0.66)' : 'rgba(var(--muted-rgb),0.78)'
  const navSoft = overDarkHero ? 'rgba(246,247,244,0.72)' : 'var(--ink-soft)'
  const navAccent = 'var(--autorq-red)'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const currentTheme = document.documentElement.classList.contains('dark') ? 'dark' : 'light'
      setTheme(currentTheme)
    })

    return () => window.cancelAnimationFrame(frame)
  }, [])

  useEffect(() => {
    if (!navRef.current) return
    gsap.fromTo(navRef.current,
      { opacity: 0, y: -12 },
      { opacity: 1, y: 0, duration: 0.8, delay: 0.15, ease: 'power3.out' }
    )
  }, [])

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark'
    const root = document.documentElement

    root.dataset.theme = nextTheme
    root.classList.toggle('dark', nextTheme === 'dark')
    window.localStorage.setItem('autorq-theme', nextTheme)
    setTheme(nextTheme)
  }

  return (
    <>
      <nav
        ref={navRef}
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          opacity: 0,
          background: scrolled ? 'var(--nav-surface)' : overDarkHero ? 'linear-gradient(180deg, rgba(2,4,4,0.64) 0%, rgba(2,4,4,0) 100%)' : 'transparent',
          backdropFilter: scrolled ? 'blur(12px)' : 'none',
          borderBottom: scrolled ? '1px solid var(--nav-border)' : overDarkHero ? '1px solid rgba(255,255,255,0.04)' : 'none',
        }}
      >
        <div className="max-w-screen-2xl mx-auto px-8 lg:px-12 h-16 flex items-center justify-between">
          <Link href="/" style={{ color: navInk }}
            className="hover:text-accent transition-colors duration-300">
            <AutorqLogo style={{ color: navInk, fontSize: '18px' }} />
          </Link>

          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map(link => (
              <a key={link.label} href={link.href}
                className="group relative transition-colors duration-300 hover:text-text-light"
                style={{ color: navMuted, fontSize: '11px', letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                {link.label}
                <span className="absolute -bottom-0.5 left-0 w-0 h-px group-hover:w-full transition-all duration-300 ease-out" style={{ background: navAccent }} />
              </a>
            ))}
          </div>

          <div className="flex items-center gap-5">
            <button
              type="button"
              className="theme-toggle"
              onClick={toggleTheme}
              style={{ color: navSoft, borderColor: overDarkHero ? 'rgba(246,247,244,0.22)' : 'var(--line)' }}
              aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
              suppressHydrationWarning
            >
              {theme === 'dark' ? (
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <circle cx="12" cy="12" r="3.4" />
                  <path d="M12 2.8v2.4M12 18.8v2.4M4.5 4.5l1.7 1.7M17.8 17.8l1.7 1.7M2.8 12h2.4M18.8 12h2.4M4.5 19.5l1.7-1.7M17.8 6.2l1.7-1.7" />
                </svg>
              ) : (
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <path d="M20.2 15.8A7.7 7.7 0 0 1 8.2 3.8 8.8 8.8 0 1 0 20.2 15.8Z" />
                </svg>
              )}
            </button>

            <button onClick={openCart} className="relative transition-colors duration-300 hover:text-accent"
              style={{ color: navSoft }} aria-label="Open cart">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
                <line x1="3" y1="6" x2="21" y2="6"/>
                <path d="M16 10a4 4 0 01-8 0"/>
              </svg>
              {count > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-accent font-bold rounded-full flex items-center justify-center"
                  style={{ fontSize: '10px', color: 'var(--ink)' }}>
                  {count}
                </span>
              )}
            </button>

            <MagneticButton
              className="hidden lg:flex border border-accent/30 text-accent hover:bg-accent/10 transition-colors duration-300 px-5 py-2.5"
              style={{ fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase', color: navAccent, borderColor: overDarkHero ? 'rgba(255,32,40,0.56)' : 'rgba(var(--accent-rgb),0.34)' } as React.CSSProperties}
              onClick={() => { window.location.href = '/custom' }}
            >
              Create Yours
            </MagneticButton>

            <button className="lg:hidden flex flex-col gap-1.5 p-1" onClick={() => setMobileOpen(!mobileOpen)}
              style={{ color: navSoft }} aria-label="Toggle navigation">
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
                style={{ fontSize: '12px', letterSpacing: '0.12em', textTransform: 'uppercase', padding: '12px 32px' }}>
                Create Yours
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

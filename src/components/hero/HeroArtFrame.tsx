'use client'

import { useEffect, useRef } from 'react'
import { gsap } from '@/lib/gsap'
import HeroSilhouette from './HeroSilhouette'

export default function HeroArtFrame() {
  const frameRef = useRef<HTMLDivElement>(null)
  const labelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!frameRef.current) return

    const tl = gsap.timeline({ delay: 1.2 })
    tl.fromTo(
      frameRef.current,
      { opacity: 0, scale: 0.97 },
      { opacity: 1, scale: 1, duration: 0.9, ease: 'power3.out' }
    )

    if (labelRef.current) {
      tl.fromTo(
        labelRef.current,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
        '-=0.3'
      )
    }

    return () => {
      tl.kill()
    }
  }, [])

  return (
    <div className="relative flex flex-col items-center">
      <div
        ref={frameRef}
        className="relative w-full p-6 lg:p-10"
        style={{
          opacity: 0,
          border: '1px solid var(--line-soft)',
        }}
      >
        <div className="absolute inset-0 pointer-events-none" style={{ border: '1px solid rgba(var(--accent-rgb),0.12)' }} />

        <div className="absolute top-0 left-0 w-3 h-3" style={{ borderTop: '1px solid rgba(var(--accent-rgb),0.48)', borderLeft: '1px solid rgba(var(--accent-rgb),0.48)' }} />
        <div className="absolute top-0 right-0 w-3 h-3" style={{ borderTop: '1px solid rgba(var(--accent-rgb),0.48)', borderRight: '1px solid rgba(var(--accent-rgb),0.48)' }} />
        <div className="absolute bottom-0 left-0 w-3 h-3" style={{ borderBottom: '1px solid rgba(var(--accent-rgb),0.48)', borderLeft: '1px solid rgba(var(--accent-rgb),0.48)' }} />
        <div className="absolute bottom-0 right-0 w-3 h-3" style={{ borderBottom: '1px solid rgba(var(--accent-rgb),0.48)', borderRight: '1px solid rgba(var(--accent-rgb),0.48)' }} />

        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 70% 60% at 50% 50%, rgba(var(--accent-rgb),0.09) 0%, transparent 70%)' }}
        />

        <HeroSilhouette />
      </div>

      <div
        ref={labelRef}
        className="mt-3"
        style={{
          opacity: 0,
          fontSize: '11px',
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          color: 'rgba(var(--muted-rgb),0.62)',
        }}
      >
        Scroll to dismantle the metalwork
      </div>
    </div>
  )
}

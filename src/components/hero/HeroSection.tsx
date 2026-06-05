'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import { gsap } from '@/lib/gsap'
import MagneticButton from '@/components/ui/MagneticButton'
import HeroArtFrame from './HeroArtFrame'

export default function HeroSection() {
  const eyebrowRef = useRef<HTMLDivElement>(null)
  const line1Ref = useRef<HTMLDivElement>(null)
  const line2Ref = useRef<HTMLDivElement>(null)
  const subRef = useRef<HTMLParagraphElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const ringsRef = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.2 })

    if (eyebrowRef.current) {
      tl.fromTo(eyebrowRef.current,
        { opacity: 0, x: -20 },
        { opacity: 1, x: 0, duration: 0.7, ease: 'power3.out' }
      )
    }

    const wordEls1 = line1Ref.current?.querySelectorAll('.word') || []
    const wordEls2 = line2Ref.current?.querySelectorAll('.word') || []

    tl.fromTo([...Array.from(wordEls1), ...Array.from(wordEls2)],
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, stagger: 0.07, duration: 1, ease: 'power3.out' },
      '-=0.3'
    )

    if (subRef.current) {
      tl.fromTo(subRef.current,
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out' },
        '-=0.5'
      )
    }

    if (ctaRef.current) {
      tl.fromTo(ctaRef.current,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
        '-=0.4'
      )
    }

    if (scrollRef.current) {
      tl.fromTo(scrollRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.5 },
        '-=0.2'
      )
    }

    if (ringsRef.current) {
      gsap.to(ringsRef.current, {
        rotation: 12,
        transformOrigin: 'center center',
        ease: 'none',
        scrollTrigger: {
          trigger: document.body,
          start: 'top top',
          end: '+=800',
          scrub: 2,
        },
      })
    }

    return () => { tl.kill() }
  }, [])

  return (
    <section className="relative min-h-svh bg-bg-dark flex flex-col overflow-hidden scanlines">
      {/* BG image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1920&q=80"
          alt="Luxury automotive"
          fill priority
          className="object-cover"
          style={{ opacity: 0.18 }}
          sizes="100vw"
        />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(90deg, #080808 40%, rgba(8,8,8,0.85) 70%, rgba(8,8,8,0.35) 100%)' }} />
      </div>

      {/* Geometric rings */}
      <svg ref={ringsRef} className="absolute pointer-events-none z-10"
        style={{ right: '-5%', top: '50%', transform: 'translateY(-50%)', width: '600px', height: '600px', opacity: 0.7 }}
        viewBox="0 0 600 600" fill="none">
        <circle cx="300" cy="300" r="280" stroke="rgba(201,169,110,0.04)" strokeWidth="1" />
        <circle cx="300" cy="300" r="230" stroke="rgba(201,169,110,0.05)" strokeWidth="1" />
        <circle cx="300" cy="300" r="180" stroke="rgba(201,169,110,0.04)" strokeWidth="1" />
        <circle cx="300" cy="300" r="130" stroke="rgba(201,169,110,0.03)" strokeWidth="1" />
        <circle cx="300" cy="300" r="80"  stroke="rgba(201,169,110,0.04)" strokeWidth="1" />
      </svg>

      {/* Left fade */}
      <div className="absolute left-0 top-0 bottom-0 w-1/2 pointer-events-none z-10"
        style={{ background: 'linear-gradient(90deg, #080808 40%, transparent 100%)' }} />

      {/* Content */}
      <div className="relative z-20 flex-1 flex items-end lg:items-center max-w-screen-2xl mx-auto w-full px-8 lg:px-12 pb-20 lg:pb-0">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 w-full items-end lg:items-center">

          {/* Text — bottom-left (Porsche) */}
          <div className="order-2 lg:order-1 flex flex-col justify-end lg:justify-center">
            <div ref={eyebrowRef} className="flex items-center gap-3 mb-6" style={{ opacity: 0 }}>
              <div className="w-6 h-px" style={{ background: 'rgba(201,169,110,0.4)' }} />
              <span style={{ fontSize: '8px', letterSpacing: '0.22em', textTransform: 'uppercase', color: 'rgba(201,169,110,0.6)' }}>
                Handcrafted · Laser-Precision
              </span>
            </div>

            <div className="mb-5">
              <div ref={line1Ref} className="flex flex-wrap gap-x-4 overflow-hidden">
                {['Your', 'Dream', 'Car.'].map((w, i) => (
                  <span key={i} className="word inline-block"
                    style={{ fontSize: 'clamp(36px, 6vw, 72px)', fontWeight: 100, color: '#F4F0EA', lineHeight: 1.05, letterSpacing: '-0.02em' }}>
                    {w}
                  </span>
                ))}
              </div>
              <div ref={line2Ref} className="flex flex-wrap gap-x-4 overflow-hidden mt-1">
                {['Turned', 'Into', 'Art.'].map((w, i) => (
                  <span key={i} className="word inline-block"
                    style={{
                      fontSize: 'clamp(36px, 6vw, 72px)',
                      fontWeight: i === 2 ? 800 : 100,
                      fontStyle: i === 2 ? 'italic' : 'normal',
                      color: '#ffffff',
                      lineHeight: 1.05,
                      letterSpacing: '-0.02em',
                    }}>
                    {w}
                  </span>
                ))}
              </div>
            </div>

            <p ref={subRef} className="mb-8 leading-relaxed"
              style={{ opacity: 0, fontSize: '13px', color: 'rgba(255,255,255,0.38)', letterSpacing: '0.06em', maxWidth: '280px' }}>
              Precision laser-cut metal silhouettes<br />crafted for enthusiasts.
            </p>

            <div ref={ctaRef} className="flex items-center gap-6" style={{ opacity: 0 }}>
              <MagneticButton
                className="border text-accent hover:bg-accent/15 transition-colors duration-300"
                style={{ borderColor: 'rgba(201,169,110,0.45)', fontSize: '9px', letterSpacing: '0.22em', textTransform: 'uppercase', padding: '14px 28px' } as React.CSSProperties}
              >
                Create Yours
              </MagneticButton>
              <a href="#collection"
                className="flex items-center gap-2 transition-colors duration-300 hover:text-accent"
                style={{ fontSize: '9px', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.3)' }}>
                View Collection <span>→</span>
              </a>
            </div>
          </div>

          {/* Art frame — editorial right (C) */}
          <div className="order-1 lg:order-2 pt-24 lg:pt-0">
            <HeroArtFrame />
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <div ref={scrollRef} className="absolute bottom-8 right-12 z-20 flex items-center gap-3" style={{ opacity: 0 }}>
        <div className="w-8 h-px" style={{ background: 'rgba(255,255,255,0.15)' }} />
        <span style={{ fontSize: '7.5px', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.2)' }}>Scroll</span>
      </div>
    </section>
  )
}

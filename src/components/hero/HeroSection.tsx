'use client'

import { useEffect, useRef } from 'react'
import { gsap } from '@/lib/gsap'
import MagneticButton from '@/components/ui/MagneticButton'
import HeroDisassemblyBackdrop from './HeroDisassemblyBackdrop'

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
      tl.fromTo(
        eyebrowRef.current,
        { opacity: 0, x: -20 },
        { opacity: 1, x: 0, duration: 0.7, ease: 'power3.out' }
      )
    }

    const wordEls1 = line1Ref.current?.querySelectorAll('.word') || []
    const wordEls2 = line2Ref.current?.querySelectorAll('.word') || []
    const wordEls = [...Array.from(wordEls1), ...Array.from(wordEls2)]

    if (wordEls.length) {
      gsap.set(wordEls, { opacity: 1, y: 0 })
    }

    if (subRef.current) {
      gsap.set(subRef.current, { y: 0 })
    }

    if (ctaRef.current) {
      gsap.set(ctaRef.current, { y: 0 })
    }

    if (scrollRef.current) {
      gsap.set(scrollRef.current, { y: 0 })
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

    return () => {
      tl.kill()
    }
  }, [])

  return (
    <section className="relative min-h-svh bg-bg-dark flex flex-col overflow-hidden scanlines">
      <HeroDisassemblyBackdrop />

      <svg
        ref={ringsRef}
        className="absolute pointer-events-none z-10"
        style={{ right: '-5%', top: '50%', transform: 'translateY(-50%)', width: '600px', height: '600px', opacity: 0.55 }}
        viewBox="0 0 600 600"
        fill="none"
      >
        <circle cx="300" cy="300" r="280" stroke="rgba(var(--ink-rgb),0.08)" strokeWidth="1" />
        <circle cx="300" cy="300" r="230" stroke="rgba(var(--ink-rgb),0.08)" strokeWidth="1" />
        <circle cx="300" cy="300" r="180" stroke="rgba(var(--accent-rgb),0.14)" strokeWidth="1" />
        <circle cx="300" cy="300" r="130" stroke="rgba(var(--ink-rgb),0.06)" strokeWidth="1" />
        <circle cx="300" cy="300" r="80" stroke="rgba(var(--ink-rgb),0.07)" strokeWidth="1" />
      </svg>

      <div className="relative z-20 flex-1 flex items-end lg:items-center max-w-screen-2xl mx-auto w-full px-8 lg:px-12 pb-20 lg:pb-0">
        <div className="w-full max-w-[560px]">
          <div className="flex flex-col justify-end lg:justify-center">
            <div ref={eyebrowRef} className="flex items-center gap-3 mb-6" style={{ opacity: 0 }}>
              <div className="w-6 h-px" style={{ background: 'rgba(var(--accent-rgb),0.68)' }} />
              <span style={{ fontSize: '10px', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'rgba(var(--accent-rgb),0.78)' }}>
                Custom Metalworks - Laser Precision
              </span>
            </div>

            <div className="mb-5">
              <div ref={line1Ref} className="flex flex-wrap gap-x-4">
                {['Anything', 'You', 'Love.'].map((word, index) => (
                  <span
                    key={word}
                    className="word inline-block text-[44px] sm:text-[60px] lg:text-[76px]"
                    style={{ fontWeight: 100, color: index === 2 ? 'var(--accent)' : 'var(--ink)', lineHeight: 1.05, letterSpacing: 0 }}
                  >
                    {word}
                  </span>
                ))}
              </div>
              <div ref={line2Ref} className="flex flex-wrap gap-x-4 mt-1">
                {['Built', 'In', 'Metal.'].map((word, index) => (
                  <span
                    key={word}
                    className="word inline-block text-[44px] sm:text-[60px] lg:text-[76px]"
                    style={{
                      fontWeight: index === 2 ? 800 : 100,
                      fontStyle: index === 2 ? 'italic' : 'normal',
                      color: index === 2 ? 'var(--accent)' : 'var(--ink)',
                      lineHeight: 1.05,
                      letterSpacing: 0,
                    }}
                  >
                    {word}
                  </span>
                ))}
              </div>
            </div>

            <p
              ref={subRef}
              className="mb-8 leading-relaxed"
              style={{ fontSize: '15px', lineHeight: 1.65, color: 'rgba(var(--muted-rgb),0.86)', letterSpacing: '0.02em', maxWidth: '430px' }}
            >
              Wall art, key stands, pen stands, clocks,<br />cycle docks, helmet stands, and custom builds.
            </p>

            <div ref={ctaRef} className="flex items-center gap-6">
              <MagneticButton
                className="border text-accent hover:bg-accent/15 transition-colors duration-300"
                style={{ borderColor: 'rgba(var(--accent-rgb),0.58)', fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase', padding: '15px 30px' } as React.CSSProperties}
                onClick={() => { window.location.href = '/custom' }}
              >
                Build Custom
              </MagneticButton>
              <a
                href="#collection"
                className="flex items-center gap-2 transition-colors duration-300 hover:text-accent"
                style={{ fontSize: '11px', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'rgba(var(--muted-rgb),0.72)' }}
              >
                View Collection <span>-&gt;</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div ref={scrollRef} className="absolute bottom-8 right-12 z-20 flex items-center gap-3">
        <div className="w-8 h-px" style={{ background: 'rgba(var(--ink-rgb),0.2)' }} />
        <span style={{ fontSize: '10px', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(var(--muted-rgb),0.58)' }}>Scroll</span>
      </div>
    </section>
  )
}

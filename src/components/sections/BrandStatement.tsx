'use client'

import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger } from '@/lib/gsap'

export default function BrandStatement() {
  const line1Ref = useRef<HTMLParagraphElement>(null)
  const line2Ref = useRef<HTMLParagraphElement>(null)
  const ruleRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const animate = (el: HTMLElement | null) => {
      if (!el) return
      const text = el.textContent || ''
      const chars = text.split('')
      el.innerHTML = chars
        .map(c => `<span class="inline-block" style="opacity:0">${c === ' ' ? '&nbsp;' : c}</span>`)
        .join('')

      gsap.to(el.querySelectorAll('span'), {
        opacity: 1,
        y: 0,
        stagger: 0.012,
        duration: 0.6,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 82%',
          once: true,
        },
      })
    }

    animate(line1Ref.current)
    animate(line2Ref.current)

    if (ruleRef.current) {
      gsap.fromTo(ruleRef.current,
        { opacity: 0, scaleX: 0 },
        {
          opacity: 1, scaleX: 1, duration: 1, ease: 'power3.out',
          scrollTrigger: { trigger: ruleRef.current, start: 'top 85%', once: true },
        }
      )
    }

    return () => ScrollTrigger.getAll().forEach(t => t.kill())
  }, [])

  return (
    <section className="bg-bg py-32 px-8 text-center overflow-hidden">
      <div className="max-w-4xl mx-auto">
        <p ref={line1Ref} className="font-thin text-text leading-tight mb-4"
          style={{ fontSize: 'clamp(22px, 4vw, 56px)' }}>
          "Not a print. Not a poster."
        </p>
        <p ref={line2Ref} className="font-light text-text-muted"
          style={{ fontSize: 'clamp(16px, 2.5vw, 32px)' }}>
          Precision engineering meets gallery art.
        </p>
        <div ref={ruleRef} className="mt-10 flex items-center justify-center gap-5" style={{ transformOrigin: 'center' }}>
          <div style={{ height: '1px', width: '64px', background: 'rgba(201,169,110,0.3)' }} />
          <span style={{ fontSize: '8px', letterSpacing: '0.22em', textTransform: 'uppercase', color: 'rgba(201,169,110,0.5)' }}>
            14 gauge steel · Laser precision
          </span>
          <div style={{ height: '1px', width: '64px', background: 'rgba(201,169,110,0.3)' }} />
        </div>
      </div>
    </section>
  )
}

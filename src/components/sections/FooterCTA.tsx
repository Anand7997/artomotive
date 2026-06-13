'use client'

import ScrollReveal from '@/components/ui/ScrollReveal'
import MagneticButton from '@/components/ui/MagneticButton'

export default function FooterCTA() {
  return (
    <section className="relative bg-bg-dark py-32 px-8 text-center overflow-hidden">
      <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 800 400" fill="none" style={{ opacity: 0.5 }}>
        <circle cx="400" cy="200" r="300" stroke="rgba(var(--ink-rgb),0.08)" strokeWidth="1" />
        <circle cx="400" cy="200" r="240" stroke="rgba(var(--accent-rgb),0.14)" strokeWidth="1" />
        <circle cx="400" cy="200" r="180" stroke="rgba(var(--ink-rgb),0.07)" strokeWidth="1" />
        <circle cx="400" cy="200" r="120" stroke="rgba(var(--accent-rgb),0.12)" strokeWidth="1" />
      </svg>

      <div className="relative z-10 mx-auto max-w-5xl">
        <ScrollReveal>
          <div style={{ fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(var(--accent-rgb),0.76)', marginBottom: '24px' }}>
            Start Your Build
          </div>
          <h2 className="font-thin text-text-light leading-tight mb-4" style={{ fontSize: 'clamp(32px, 6vw, 80px)' }}>
            Ready to build yours?
          </h2>
          <p className="mb-14" style={{ fontSize: '17px', lineHeight: 1.6, color: 'rgba(var(--muted-rgb),0.72)', letterSpacing: 0 }}>
            Share the product idea. We shape it into metal.
          </p>
          <MagneticButton
            className="transition-colors duration-300 hover:bg-accent/15"
            style={{
              border: '1px solid rgba(var(--accent-rgb),0.48)',
              color: 'var(--accent)',
              background: 'rgba(var(--accent-rgb),0.1)',
              fontSize: '11px',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              padding: '16px 40px',
            } as React.CSSProperties}
            onClick={() => window.location.href = '/custom'}
          >
            Start Custom Build
          </MagneticButton>
        </ScrollReveal>
      </div>
    </section>
  )
}

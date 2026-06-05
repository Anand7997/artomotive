'use client'

import ScrollReveal from '@/components/ui/ScrollReveal'
import MagneticButton from '@/components/ui/MagneticButton'

export default function FooterCTA() {
  return (
    <section className="relative bg-bg-dark py-36 px-8 text-center overflow-hidden">
      {/* Rings */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 800 400" fill="none" style={{ opacity: 0.5 }}>
        <circle cx="400" cy="200" r="300" stroke="rgba(201,169,110,0.04)" strokeWidth="1" />
        <circle cx="400" cy="200" r="240" stroke="rgba(201,169,110,0.05)" strokeWidth="1" />
        <circle cx="400" cy="200" r="180" stroke="rgba(201,169,110,0.04)" strokeWidth="1" />
        <circle cx="400" cy="200" r="120" stroke="rgba(201,169,110,0.03)" strokeWidth="1" />
      </svg>

      <div className="relative z-10">
        <ScrollReveal>
          <div style={{ fontSize: '8px', letterSpacing: '0.22em', textTransform: 'uppercase', color: 'rgba(201,169,110,0.5)', marginBottom: '24px' }}>
            — Start Your Order
          </div>
          <h2 className="font-thin text-text-light leading-tight mb-4"
            style={{ fontSize: 'clamp(32px, 6vw, 80px)' }}>
            Ready to create yours?
          </h2>
          <p className="mb-14" style={{ fontSize: '14px', color: 'rgba(255,255,255,0.3)', letterSpacing: '0.06em' }}>
            Upload your car. We handle the rest.
          </p>
          <MagneticButton
            className="transition-colors duration-300 hover:bg-accent/15"
            style={{
              border: '1px solid rgba(201,169,110,0.4)',
              color: '#C9A96E',
              fontSize: '9px',
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              padding: '16px 40px',
            } as React.CSSProperties}
            onClick={() => window.location.href = '/custom'}
          >
            Create Your Piece →
          </MagneticButton>
        </ScrollReveal>
      </div>
    </section>
  )
}

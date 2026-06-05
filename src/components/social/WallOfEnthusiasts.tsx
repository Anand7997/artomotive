'use client'

import { useState } from 'react'
import { testimonials } from '@/lib/mock-data'
import EnthusiastCell from './EnthusiastCell'
import ScrollReveal from '@/components/ui/ScrollReveal'

export default function WallOfEnthusiasts() {
  const [expandedId, setExpandedId] = useState<string | null>(null)

  return (
    <section className="bg-bg-dark py-24 px-8 lg:px-12" id="stories">
      <div className="max-w-screen-2xl mx-auto mb-12">
        <ScrollReveal>
          <div className="flex items-end justify-between flex-wrap gap-4">
            <div>
              <div style={{ fontSize: '7.5px', letterSpacing: '0.22em', textTransform: 'uppercase', color: 'rgba(201,169,110,0.5)', marginBottom: '12px' }}>
                — Wall of Enthusiasts
              </div>
              <h2 style={{ fontSize: 'clamp(28px, 5vw, 52px)', fontWeight: 100, color: '#F4F0EA' }}>
                Real Garages. Real Stories.
              </h2>
            </div>
            <a href="#" className="transition-colors duration-300 hover:text-accent"
              style={{ fontSize: '8px', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.25)' }}>
              View All 200+ →
            </a>
          </div>
        </ScrollReveal>
      </div>

      <div
        className="max-w-screen-2xl mx-auto"
        style={{ columns: '3 280px', columnGap: '8px' }}
      >
        {testimonials.map(t => (
          <EnthusiastCell
            key={t.id}
            testimonial={t}
            isExpanded={expandedId === t.id}
            onExpand={() => setExpandedId(prev => prev === t.id ? null : t.id)}
          />
        ))}
      </div>
    </section>
  )
}

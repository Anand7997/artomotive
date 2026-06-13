'use client'

import { testimonials } from '@/lib/mock-data'
import EnthusiastCell from './EnthusiastCell'
import ScrollReveal from '@/components/ui/ScrollReveal'

export default function WallOfEnthusiasts() {
  return (
    <section className="bg-bg-dark py-24 px-8 lg:px-12" id="stories">
      <div className="max-w-screen-2xl mx-auto mb-12">
        <ScrollReveal>
          <div className="flex items-end justify-between flex-wrap gap-4">
            <div>
              <div style={{ fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(var(--accent-rgb),0.76)', marginBottom: '12px' }}>
                Wall of Enthusiasts
              </div>
              <h2 style={{ fontSize: 'clamp(28px, 5vw, 52px)', fontWeight: 100, color: 'var(--ink)' }}>
                Real Garages. <span style={{ color: 'var(--accent)', fontWeight: 700 }}>Real Stories.</span>
              </h2>
            </div>
            <a
              href="#"
              className="transition-colors duration-300 hover:text-accent"
              style={{ fontSize: '11px', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'rgba(var(--muted-rgb),0.7)' }}
            >
              View All 200+
            </a>
          </div>
        </ScrollReveal>
      </div>

      <div className="max-w-screen-2xl mx-auto wall-enthusiasts-grid">
        {testimonials.map(testimonial => (
          <EnthusiastCell
            key={testimonial.id}
            testimonial={testimonial}
          />
        ))}
      </div>
    </section>
  )
}

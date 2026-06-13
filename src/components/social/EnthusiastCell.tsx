'use client'

import Image from 'next/image'
import { products, Testimonial } from '@/lib/mock-data'

interface Props {
  testimonial: Testimonial
}

export default function EnthusiastCell({ testimonial }: Props) {
  const productHref = `/products/${products.find(product => product.id === testimonial.productId)?.slug || testimonial.productId}`

  return (
    <div
      className="relative overflow-hidden group wall-enthusiast-cell"
      style={{
        breakInside: 'avoid',
        marginBottom: '10px',
        background: 'var(--surface-2)',
        border: '1px solid var(--line-soft)',
        boxShadow: '0 10px 24px rgba(var(--ink-rgb),0.08)',
        transition: 'border-color 0.3s, box-shadow 0.3s',
      }}
    >
      <div className="grid grid-cols-1 transition-all duration-500">
        <div className="relative overflow-hidden" style={{ minHeight: '180px', background: 'var(--surface-1)' }}>
          <Image
            src={testimonial.image}
            alt={`${testimonial.name} - ${testimonial.car}`}
            fill
            className="object-cover scale-105 group-hover:scale-100 transition-transform duration-700"
            style={{ opacity: 0.72 }}
            sizes="(max-width: 900px) 78vw, 33vw"
          />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, color-mix(in srgb, var(--surface-0) 84%, transparent) 0%, color-mix(in srgb, var(--surface-0) 18%, transparent) 58%, transparent 100%)' }} />

          <div
            className="absolute bottom-3 left-3 flex items-center justify-center"
            style={{
              width: '28px',
              height: '28px',
              background: 'color-mix(in srgb, var(--surface-2) 78%, transparent)',
              border: '1px solid rgba(var(--accent-rgb),0.28)',
              fontSize: '11px',
              color: 'var(--accent)',
              fontWeight: 500,
            }}
          >
            {testimonial.initials}
          </div>
        </div>

        <div
          className="flex flex-col justify-center p-6 slide-in-right"
          style={{ background: 'var(--surface-2)', borderTop: '1px solid var(--line-soft)' }}
        >
          <div className="mb-3" style={{ color: 'var(--accent)', fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            5.0 Customer Build
          </div>
          <blockquote
            className="italic leading-relaxed mb-4"
            style={{ fontSize: '15px', color: 'rgba(var(--muted-rgb),0.82)', borderLeft: '1px solid rgba(var(--accent-rgb),0.26)', paddingLeft: '12px' }}
          >
            &quot;{testimonial.quote}&quot;
          </blockquote>
          <div style={{ fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--ink)' }}>
            {testimonial.name}
          </div>
          <div style={{ fontSize: '12px', color: 'rgba(var(--muted-rgb),0.66)', marginTop: '5px', letterSpacing: 0 }}>
            {testimonial.car} / {testimonial.location}
          </div>
          <button
            className="self-start mt-5 transition-colors duration-300 hover:text-accent"
            style={{ fontSize: '11px', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--accent)', border: '1px solid rgba(var(--accent-rgb),0.28)', padding: '9px 16px' }}
            onClick={() => { window.location.href = productHref }}
          >
            Get the same piece
          </button>
        </div>
      </div>
    </div>
  )
}

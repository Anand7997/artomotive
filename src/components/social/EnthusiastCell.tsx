'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { Testimonial } from '@/lib/mock-data'

interface Props {
  testimonial: Testimonial
  isExpanded: boolean
  onExpand: () => void
}

export default function EnthusiastCell({ testimonial, isExpanded, onExpand }: Props) {
  return (
    <div
      className="relative overflow-hidden cursor-pointer group"
      style={{
        breakInside: 'avoid',
        marginBottom: '8px',
        background: '#111111',
        border: isExpanded ? '1px solid rgba(201,169,110,0.15)' : '1px solid rgba(255,255,255,0.04)',
        transition: 'border-color 0.3s',
      }}
      onClick={onExpand}
    >
      <div className={`grid transition-all duration-500 ${isExpanded ? 'grid-cols-2' : 'grid-cols-1'}`}>
        {/* Photo */}
        <div className="relative overflow-hidden" style={{ minHeight: isExpanded ? '220px' : '180px' }}>
          <Image
            src={testimonial.image}
            alt={`${testimonial.name} — ${testimonial.car}`}
            fill
            className="object-cover scale-105 group-hover:scale-100 transition-transform duration-700"
            style={{ opacity: isExpanded ? 0.5 : 0.38 }}
            sizes="(max-width: 768px) 100vw, 33vw"
          />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(8,8,8,0.95) 0%, rgba(8,8,8,0.3) 60%, transparent 100%)' }} />

          {!isExpanded && (
            <>
              <div className="absolute bottom-3 left-3 flex items-center justify-center"
                style={{ width: '28px', height: '28px', background: 'rgba(201,169,110,0.15)', border: '1px solid rgba(201,169,110,0.25)', fontSize: '9px', color: '#C9A96E', fontWeight: 500 }}>
                {testimonial.initials}
              </div>
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div style={{ border: '1px solid rgba(201,169,110,0.3)', fontSize: '7px', letterSpacing: '0.2em', textTransform: 'uppercase', padding: '8px 16px', background: 'rgba(8,8,8,0.8)', color: '#C9A96E' }}>
                  Read Story
                </div>
              </div>
            </>
          )}
        </div>

        {/* Story panel */}
        {isExpanded && (
          <div
            className="flex flex-col justify-center p-6 slide-in-right"
            style={{ background: '#0a0a0a', borderLeft: '1px solid rgba(255,255,255,0.05)' }}
          >
            <div className="mb-3" style={{ color: '#C9A96E', fontSize: '14px' }}>★★★★★</div>
            <blockquote className="italic leading-relaxed mb-4"
              style={{ fontSize: '11px', color: 'rgba(255,255,255,0.55)', borderLeft: '1px solid rgba(201,169,110,0.2)', paddingLeft: '12px' }}>
              "{testimonial.quote}"
            </blockquote>
            <div style={{ fontSize: '8px', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#C9A96E' }}>
              {testimonial.name}
            </div>
            <div style={{ fontSize: '7px', color: 'rgba(255,255,255,0.3)', marginTop: '4px', letterSpacing: '0.06em' }}>
              {testimonial.car} · {testimonial.location}
            </div>
            <button
              className="self-start mt-5 transition-colors duration-300 hover:text-accent"
              style={{ fontSize: '7.5px', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(201,169,110,0.5)', border: '1px solid rgba(201,169,110,0.18)', padding: '8px 16px' }}
              onClick={(e) => { e.stopPropagation(); window.location.href = `/products/${testimonial.productId}` }}>
              Get the same piece →
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

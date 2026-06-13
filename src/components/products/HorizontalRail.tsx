'use client'

import { UIEvent, WheelEvent, useState } from 'react'
import { products } from '@/lib/mock-data'
import { getLenis } from '@/lib/lenis'
import ProductCard from './ProductCard'
import ScrollReveal from '@/components/ui/ScrollReveal'

export default function HorizontalRail() {
  const [activeIndex, setActiveIndex] = useState(1)
  const [scrollProgress, setScrollProgress] = useState(0)
  const total = products.length

  const handleScroll = (event: UIEvent<HTMLDivElement>) => {
    const viewport = event.currentTarget
    const maxScroll = viewport.scrollWidth - viewport.clientWidth
    const progress = maxScroll > 0 ? viewport.scrollLeft / maxScroll : 0

    setScrollProgress(progress * 100)
    setActiveIndex(Math.min(Math.round(progress * (total - 1)) + 1, total))
  }

  const handleWheel = (event: WheelEvent<HTMLDivElement>) => {
    if (event.shiftKey) return

    const isMostlyVertical = Math.abs(event.deltaY) > Math.abs(event.deltaX)

    if (!isMostlyVertical) return

    event.preventDefault()
    const lenis = getLenis()

    if (lenis) {
      lenis.scrollTo(window.scrollY + event.deltaY)
      return
    }

    window.scrollBy({ top: event.deltaY, left: 0, behavior: 'auto' })
  }

  return (
    <section className="bg-bg-dark overflow-hidden" id="collection">
      <div className="max-w-screen-2xl mx-auto px-8 lg:px-12 pt-20 pb-4">
        <ScrollReveal>
          <div style={{ fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(var(--accent-rgb),0.78)', marginBottom: '12px' }}>
            The Collection
          </div>
          <div className="flex items-end justify-between mb-12">
            <h2 style={{ fontSize: 'clamp(28px, 5vw, 52px)', fontWeight: 100, color: 'var(--ink)' }}>
              Precision <span style={{ color: 'var(--accent)', fontWeight: 700 }}>Metal Art</span>
            </h2>
            <div className="flex items-center gap-3" style={{ fontSize: '11px', letterSpacing: '0.06em', textTransform: 'uppercase', color: 'rgba(var(--muted-rgb),0.66)' }}>
              <span>{String(activeIndex).padStart(2, '0')}</span>
              <span style={{ color: 'rgba(var(--ink-rgb),0.24)' }}>/</span>
              <span>{String(total).padStart(2, '0')}</span>
            </div>
          </div>
        </ScrollReveal>
      </div>

      <div
        className="horizontal-rail-viewport px-8 lg:px-12 pb-12"
        onScroll={handleScroll}
        onWheel={handleWheel}
        role="region"
        aria-label="Product collection"
        tabIndex={0}
      >
        <div className="horizontal-rail no-select" style={{ width: 'max-content' }}>
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>

      {/* Progress */}
      <div className="mx-8 lg:mx-12 mb-8" style={{ height: '1px', background: 'var(--line-soft)' }}>
        <div style={{ height: '1px', background: 'var(--accent)', width: `${scrollProgress}%`, transition: 'width 120ms ease-out' }} />
      </div>
    </section>
  )
}

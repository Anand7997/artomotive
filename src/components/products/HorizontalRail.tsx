'use client'

import { useEffect, useRef, useState } from 'react'
import { gsap, ScrollTrigger } from '@/lib/gsap'
import { products } from '@/lib/mock-data'
import ProductCard from './ProductCard'
import ScrollReveal from '@/components/ui/ScrollReveal'

export default function HorizontalRail() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const railRef = useRef<HTMLDivElement>(null)
  const progressRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(1)
  const total = products.length

  useEffect(() => {
    if (!sectionRef.current || !railRef.current) return
    const rail = railRef.current
    const cardWidth = 288 // 272 + 16 gap
    const totalScroll = cardWidth * (total - 3.5)

    const ctx = gsap.context(() => {
      gsap.to(rail, {
        x: -totalScroll,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          pin: true,
          scrub: 1.2,
          start: 'top top',
          end: `+=${totalScroll * 1.6}`,
          onUpdate: (self) => {
            const idx = Math.min(Math.round(self.progress * (total - 1)) + 1, total)
            setActiveIndex(idx)
            if (progressRef.current) {
              progressRef.current.style.width = `${self.progress * 100}%`
            }
          },
        },
      })
    }, sectionRef.current)

    return () => ctx.revert()
  }, [total])

  return (
    <section ref={sectionRef} className="bg-bg-dark overflow-hidden" id="collection">
      <div className="max-w-screen-2xl mx-auto px-8 lg:px-12 pt-20 pb-4">
        <ScrollReveal>
          <div style={{ fontSize: '7.5px', letterSpacing: '0.22em', textTransform: 'uppercase', color: 'rgba(201,169,110,0.5)', marginBottom: '12px' }}>
            — The Collection
          </div>
          <div className="flex items-end justify-between mb-12">
            <h2 style={{ fontSize: 'clamp(28px, 5vw, 52px)', fontWeight: 100, color: '#F4F0EA' }}>
              Precision Metal Art
            </h2>
            <div className="flex items-center gap-3" style={{ fontSize: '8px', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.2)' }}>
              <span>{String(activeIndex).padStart(2, '0')}</span>
              <span style={{ color: 'rgba(255,255,255,0.1)' }}>/</span>
              <span>{String(total).padStart(2, '0')}</span>
            </div>
          </div>
        </ScrollReveal>
      </div>

      <div className="px-8 lg:px-12 pb-12 overflow-hidden">
        <div ref={railRef} className="horizontal-rail no-select" style={{ width: 'max-content' }}>
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>

      {/* Progress */}
      <div className="mx-8 lg:mx-12 mb-8" style={{ height: '1px', background: 'rgba(255,255,255,0.05)' }}>
        <div ref={progressRef} style={{ height: '1px', background: '#C9A96E', width: '0%', transition: 'none' }} />
      </div>
    </section>
  )
}

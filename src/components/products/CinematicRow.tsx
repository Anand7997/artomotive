'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import { gsap } from '@/lib/gsap'
import { Product } from '@/lib/mock-data'
import MagneticButton from '@/components/ui/MagneticButton'
import { useCart } from '@/context/CartContext'

interface Props { product: Product; index: number }

export default function CinematicRow({ product, index }: Props) {
  const textRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)
  const ghostRef = useRef<HTMLDivElement>(null)
  const { addItem } = useCart()
  const isEven = index % 2 === 0
  const hoverImage = product.hoverImage || product.image
  const hasHoverImage = hoverImage !== product.image
  const displayCategory = product.category || product.brand

  useEffect(() => {
    const targets = [textRef.current, imageRef.current].filter(Boolean)
    if (!targets.length) return

    const ctx = gsap.context(() => {
      gsap.fromTo(imageRef.current,
        { x: isEven ? 60 : -60, opacity: 0 },
        {
          x: 0, opacity: 1, duration: 1.1, ease: 'power3.out',
          scrollTrigger: { trigger: imageRef.current, start: 'top 80%', once: true },
        }
      )
      gsap.fromTo(textRef.current,
        { y: 30, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.9, ease: 'power3.out',
          scrollTrigger: { trigger: textRef.current, start: 'top 80%', once: true },
          delay: 0.15,
        }
      )
      if (ghostRef.current) {
        gsap.fromTo(ghostRef.current,
          { opacity: 0 },
          {
            opacity: 1, duration: 1.2, ease: 'power2.out',
            scrollTrigger: { trigger: ghostRef.current, start: 'top 85%', once: true },
          }
        )
      }
    })

    return () => ctx.revert()
  }, [isEven])

  const textPanel = (
    <div
      ref={textRef}
      className={`cinematic-row__panel cinematic-row__text relative z-10 order-2 flex flex-col justify-center overflow-hidden px-10 py-20 lg:px-16 xl:px-20 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}
      style={{
        opacity: 0,
        background: product.darkBg ? 'var(--surface-1)' : 'var(--surface-0)',
      }}
    >
      <div ref={ghostRef} className="absolute z-0 pointer-events-none select-none font-black"
        style={{
          opacity: 0,
          color: 'rgba(var(--ink-rgb),0.08)',
          fontSize: 'clamp(80px, 18vw, 200px)',
          lineHeight: 1,
          top: '-5%',
          [isEven ? 'right' : 'left']: '-2%',
        }}>
        {String(index + 1).padStart(2, '0')}
      </div>

      <div className="relative z-10">
        <div style={{ fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '16px', color: 'var(--accent)' }}>
          {String(index + 1).padStart(2, '0')} - {displayCategory}
        </div>

        <h2 style={{ fontSize: 'clamp(28px, 4vw, 52px)', fontWeight: 100, lineHeight: 1.08, letterSpacing: 0, marginBottom: '8px', color: 'var(--ink)' }}>
          {product.name.split(' ').slice(0, -1).join(' ')}<br />
          <strong style={{ fontWeight: 700 }}>{product.name.split(' ').slice(-1)}</strong>
        </h2>

        <p style={{ fontSize: '15px', color: 'var(--muted)', marginBottom: '8px', letterSpacing: '0.02em' }}>
          {product.materials[0].name}
        </p>

        <p style={{ fontSize: '15px', lineHeight: 1.65, maxWidth: '360px', marginBottom: '28px', color: 'rgba(var(--muted-rgb),0.82)' }}>
          {product.tagline}
        </p>

        <div style={{ fontSize: '18px', fontWeight: 300, marginBottom: '24px', color: 'var(--ink)' }}>
          From ${product.basePrice}
        </div>

        <div className="flex items-center gap-4">
          <MagneticButton
            className="transition-colors duration-300"
            style={{
              fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase',
              padding: '12px 24px', border: '1px solid',
              borderColor: 'rgba(var(--accent-rgb),0.48)',
              color: 'var(--accent)',
            } as React.CSSProperties}
            onClick={() => window.location.href = `/products/${product.slug}`}
          >
            Explore
          </MagneticButton>
          <button
            onClick={() => addItem(product, product.materials[0], product.sizes[1])}
            className="transition-all duration-300"
            style={{
              fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase',
              padding: '12px 24px', border: '1px solid',
              borderColor: 'var(--line)',
              color: 'rgba(var(--muted-rgb),0.78)',
            }}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  )

  const imagePanel = (
    <div
      ref={imageRef}
      className={`cinematic-row__panel cinematic-row__image group relative z-10 order-1 flex items-center justify-center overflow-hidden ${isEven ? 'lg:order-2' : 'lg:order-1'}`}
      style={{
        opacity: 0,
        background: product.darkBg ? 'var(--surface-2)' : 'var(--surface-3)',
      }}
    >
      <div className="absolute inset-6 z-10 sm:inset-8 lg:inset-10">
        <Image
          src={product.image}
          alt={product.imageAlt || product.name}
          fill
          className={`object-contain transition-all duration-700 ease-out ${hasHoverImage ? 'group-hover:opacity-0' : ''}`}
          sizes="(max-width: 900px) 82vw, (max-width: 1024px) 100vw, 50vw"
        />
        {hasHoverImage && (
          <Image
            src={hoverImage}
            alt={product.hoverImageAlt || product.name}
            fill
            className="object-contain opacity-0 scale-[1.015] transition-all duration-700 ease-out group-hover:opacity-100 group-hover:scale-105"
            sizes="(max-width: 900px) 82vw, (max-width: 1024px) 100vw, 50vw"
          />
        )}
      </div>
    </div>
  )

  return (
    <div className="cinematic-row relative grid overflow-hidden lg:grid-cols-2">
      {imagePanel}
      {textPanel}
    </div>
  )
}

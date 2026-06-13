'use client'

import { useRef, MouseEvent } from 'react'
import Image from 'next/image'
import { Product } from '@/lib/mock-data'
import { useCart } from '@/context/CartContext'

interface Props { product: Product }

export default function ProductCard({ product }: Props) {
  const cardRef = useRef<HTMLDivElement>(null)
  const { addItem } = useCart()
  const hoverImage = product.hoverImage || product.image
  const hasHoverImage = hoverImage !== product.image
  const displayCategory = product.category || product.brand

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    cardRef.current.style.transform = `translateY(-6px) rotateY(${x * 6}deg) rotateX(${-y * 4}deg)`
    cardRef.current.style.transition = 'transform 0.1s ease-out'
  }

  const handleMouseLeave = () => {
    if (!cardRef.current) return
    cardRef.current.style.transform = 'translateY(0) rotateY(0) rotateX(0)'
    cardRef.current.style.transition = 'transform 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)'
  }

  return (
    <div
      ref={cardRef}
      className="group flex-shrink-0 overflow-hidden cursor-pointer no-select"
      style={{
        width: '272px',
        background: 'var(--surface-2)',
        border: '1px solid var(--line-soft)',
        boxShadow: '0 18px 38px rgba(var(--ink-rgb),0.12), 0 0 0 1px rgba(var(--ink-rgb),0.04)',
        transformStyle: 'preserve-3d',
        perspective: '800px',
        willChange: 'transform',
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Image area */}
      <div className="relative overflow-hidden" style={{ height: '190px', background: product.darkBg ? 'var(--surface-1)' : 'var(--surface-0)' }}>
        <Image
          src={product.image}
          alt={product.imageAlt || product.name}
          fill
          className={`object-contain transition-all duration-500 ease-out ${hasHoverImage ? 'group-hover:opacity-0 group-focus-within:opacity-0' : 'group-hover:scale-105'}`}
          sizes="272px"
        />
        {hasHoverImage && (
          <Image
            src={hoverImage}
            alt={product.hoverImageAlt || product.name}
            fill
            className="object-contain opacity-0 scale-[1.015] transition-all duration-500 ease-out group-hover:opacity-100 group-hover:scale-105 group-focus-within:opacity-100 group-focus-within:scale-105"
            sizes="272px"
          />
        )}
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, color-mix(in srgb, var(--surface-2) 82%, transparent) 0%, color-mix(in srgb, var(--surface-2) 18%, transparent) 48%, transparent 76%)' }} />

        {/* Badge */}
        {product.badge && (
          <div className="absolute top-3 left-3"
            style={{ fontSize: '10px', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--accent)', border: '1px solid rgba(var(--accent-rgb),0.3)', background: 'color-mix(in srgb, var(--surface-2) 86%, transparent)', padding: '5px 9px' }}>
            {product.badge}
          </div>
        )}

        {/* Hover add strip */}
        <button
          type="button"
          className="absolute bottom-0 left-0 right-0 flex items-center justify-center py-3 translate-y-full group-hover:translate-y-0 group-focus-within:translate-y-0 transition-transform duration-300 ease-out"
          style={{ background: 'rgba(var(--accent-rgb),0.94)' }}
          onClick={(e) => { e.stopPropagation(); addItem(product, product.materials[0], product.sizes[1]) }}
        >
          <span style={{ fontSize: '10px', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--ink)', fontWeight: 700 }}>Add to Cart</span>
        </button>
      </div>

      {/* Body */}
      <div className="p-4" onClick={() => window.location.href = `/products/${product.slug}`}>
        <div style={{ fontSize: '10px', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: '7px' }}>{displayCategory}</div>
        <div style={{ fontSize: '16px', fontWeight: 400, color: 'var(--ink)', lineHeight: 1.35, marginBottom: '5px' }}>
          {product.name.replace(product.brand + ' ', '')}
        </div>
        <div style={{ fontSize: '14px', color: 'rgba(var(--muted-rgb),0.78)' }}>From ${product.basePrice}</div>
      </div>
    </div>
  )
}

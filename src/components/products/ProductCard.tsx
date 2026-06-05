'use client'

import { useRef, MouseEvent } from 'react'
import Image from 'next/image'
import { Product } from '@/lib/mock-data'
import { carSVGs } from '@/lib/car-svgs'
import { useCart } from '@/context/CartContext'

interface Props { product: Product }

export default function ProductCard({ product }: Props) {
  const cardRef = useRef<HTMLDivElement>(null)
  const { addItem } = useCart()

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

  const paths = carSVGs[product.svgKey] || carSVGs.porsche911

  return (
    <div
      ref={cardRef}
      className="group flex-shrink-0 overflow-hidden cursor-pointer no-select"
      style={{
        width: '272px',
        background: '#111111',
        border: '1px solid rgba(255,255,255,0.05)',
        boxShadow: '0 16px 40px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.03)',
        transformStyle: 'preserve-3d',
        perspective: '800px',
        willChange: 'transform',
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Image area */}
      <div className="relative overflow-hidden" style={{ height: '172px', background: '#0a0a0a' }}>
        <Image
          src={product.image} alt={product.name} fill
          className="object-cover transition-opacity duration-500"
          style={{ opacity: 0.22 }}
          sizes="272px"
        />
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, #111 0%, transparent 60%)' }} />

        {/* SVG silhouette */}
        <div className="absolute inset-0 flex items-center justify-center p-5">
          <svg viewBox="0 0 530 210" fill="none" xmlns="http://www.w3.org/2000/svg"
            style={{ stroke: '#C9A96E', width: '100%', height: 'auto' }}
            dangerouslySetInnerHTML={{ __html: paths }}
          />
        </div>

        {/* Badge */}
        {product.badge && (
          <div className="absolute top-3 left-3"
            style={{ fontSize: '6px', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#C9A96E', border: '1px solid rgba(201,169,110,0.3)', background: 'rgba(8,8,8,0.8)', padding: '3px 8px' }}>
            {product.badge}
          </div>
        )}

        {/* Hover add strip */}
        <div className="absolute bottom-0 left-0 right-0 flex items-center justify-center py-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out"
          style={{ background: 'rgba(201,169,110,0.9)' }}
          onClick={(e) => { e.stopPropagation(); addItem(product, product.materials[0], product.sizes[1]) }}>
          <span style={{ fontSize: '8px', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#080808', fontWeight: 600 }}>Add to Cart</span>
        </div>
      </div>

      {/* Body */}
      <div className="p-4" onClick={() => window.location.href = `/products/${product.slug}`}>
        <div style={{ fontSize: '7px', letterSpacing: '0.2em', textTransform: 'uppercase', color: '#C9A96E', marginBottom: '6px' }}>{product.brand}</div>
        <div style={{ fontSize: '13px', fontWeight: 300, color: '#F4F0EA', lineHeight: 1.3, marginBottom: '4px' }}>
          {product.name.replace(product.brand + ' ', '')}
        </div>
        <div style={{ fontSize: '11px', color: 'rgba(106,106,106,0.7)' }}>From ${product.basePrice}</div>
      </div>
    </div>
  )
}

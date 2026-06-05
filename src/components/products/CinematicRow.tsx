'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import { gsap, ScrollTrigger } from '@/lib/gsap'
import { Product } from '@/lib/mock-data'
import { carSVGs } from '@/lib/car-svgs'
import MagneticButton from '@/components/ui/MagneticButton'
import { useCart } from '@/context/CartContext'

interface Props { product: Product; index: number }

export default function CinematicRow({ product, index }: Props) {
  const textRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)
  const ghostRef = useRef<HTMLDivElement>(null)
  const { addItem } = useCart()
  const isEven = index % 2 === 0
  const paths = carSVGs[product.svgKey] || carSVGs.porsche911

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
      className="relative z-10 flex flex-col justify-center px-10 lg:px-16 xl:px-20 py-20"
      style={{
        opacity: 0,
        background: product.darkBg ? '#0d0d0d' : '#F4F0EA',
        minHeight: '60vh',
      }}
    >
      <div ref={ghostRef} className="absolute pointer-events-none select-none font-black"
        style={{
          opacity: 0,
          color: product.darkBg ? 'rgba(201,169,110,0.04)' : 'rgba(0,0,0,0.04)',
          fontSize: 'clamp(80px, 18vw, 200px)',
          lineHeight: 1,
          top: '-5%',
          [isEven ? 'right' : 'left']: '-2%',
        }}>
        {String(index + 1).padStart(2, '0')}
      </div>

      <div style={{ fontSize: '8px', letterSpacing: '0.22em', textTransform: 'uppercase', marginBottom: '16px', color: product.darkBg ? 'rgba(201,169,110,0.6)' : 'rgba(201,169,110,0.8)' }}>
        {String(index + 1).padStart(2, '0')} — {product.brand}
      </div>

      <h2 style={{ fontSize: 'clamp(28px, 4vw, 52px)', fontWeight: 100, lineHeight: 1.08, letterSpacing: '-0.02em', marginBottom: '8px', color: product.darkBg ? '#F4F0EA' : '#111' }}>
        {product.name.split(' ').slice(0, -1).join(' ')}<br />
        <strong style={{ fontWeight: 700 }}>{product.name.split(' ').slice(-1)}</strong>
      </h2>

      <p style={{ fontSize: '12px', color: product.darkBg ? 'rgba(106,106,106,0.8)' : '#6A6A6A', marginBottom: '8px', letterSpacing: '0.06em' }}>
        {product.materials[0].name}
      </p>

      <p style={{ fontSize: '12px', lineHeight: 1.7, maxWidth: '280px', marginBottom: '28px', color: product.darkBg ? 'rgba(255,255,255,0.3)' : 'rgba(17,17,17,0.55)' }}>
        {product.tagline}
      </p>

      <div style={{ fontSize: '18px', fontWeight: 300, marginBottom: '24px', color: product.darkBg ? '#F4F0EA' : '#111' }}>
        From ${product.basePrice}
      </div>

      <div className="flex items-center gap-4">
        <MagneticButton
          className="transition-colors duration-300"
          style={{
            fontSize: '8.5px', letterSpacing: '0.2em', textTransform: 'uppercase',
            padding: '12px 24px', border: '1px solid',
            borderColor: product.darkBg ? 'rgba(201,169,110,0.4)' : 'rgba(17,17,17,0.3)',
            color: product.darkBg ? '#C9A96E' : '#111',
          } as React.CSSProperties}
          onClick={() => window.location.href = `/products/${product.slug}`}
        >
          Explore →
        </MagneticButton>
        <button
          onClick={() => addItem(product, product.materials[0], product.sizes[1])}
          className="transition-all duration-300"
          style={{
            fontSize: '8.5px', letterSpacing: '0.2em', textTransform: 'uppercase',
            padding: '12px 24px', border: '1px solid',
            borderColor: product.darkBg ? 'rgba(255,255,255,0.08)' : 'rgba(17,17,17,0.1)',
            color: product.darkBg ? 'rgba(255,255,255,0.35)' : 'rgba(17,17,17,0.45)',
          }}>
          Add to Cart
        </button>
      </div>
    </div>
  )

  const imagePanel = (
    <div
      ref={imageRef}
      className="relative flex items-center justify-center overflow-hidden"
      style={{
        opacity: 0,
        minHeight: '60vh',
        background: product.darkBg ? '#F4F0EA' : '#0d0d0d',
      }}
    >
      <div className="absolute inset-0">
        <Image
          src={product.image} alt={product.name} fill
          className="object-cover"
          style={{ opacity: product.darkBg ? 0.28 : 0.2 }}
          sizes="(max-width: 1024px) 100vw, 50vw"
        />
        <div className="absolute inset-0"
          style={{ background: product.darkBg
            ? 'linear-gradient(135deg, rgba(244,240,234,0.7) 0%, rgba(244,240,234,0.3) 100%)'
            : 'linear-gradient(135deg, rgba(13,13,13,0.8) 0%, rgba(13,13,13,0.4) 100%)' }} />
      </div>
      <div className="relative z-10 w-4/5 max-w-lg">
        <svg viewBox="0 0 530 210" fill="none" xmlns="http://www.w3.org/2000/svg"
          style={{ stroke: product.darkBg ? '#111' : '#C9A96E', width: '100%', height: 'auto' }}
          dangerouslySetInnerHTML={{ __html: paths }}
        />
      </div>
    </div>
  )

  return (
    <div className="grid lg:grid-cols-2 overflow-hidden">
      {isEven ? (
        <>{textPanel}{imagePanel}</>
      ) : (
        <>{imagePanel}{textPanel}</>
      )}
    </div>
  )
}

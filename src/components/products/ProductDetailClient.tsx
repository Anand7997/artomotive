'use client'

import { useMemo, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Product } from '@/lib/mock-data'
import { useCart } from '@/context/CartContext'
import ProductCard from '@/components/products/ProductCard'

export default function ProductDetailClient({
  product,
  relatedProducts,
}: {
  product: Product
  relatedProducts: Product[]
}) {
  const [selectedMaterialId, setSelectedMaterialId] = useState(product.materials[0].id)
  const [selectedSizeId, setSelectedSizeId] = useState(product.sizes[1]?.id || product.sizes[0].id)
  const [selectedImageIndex, setSelectedImageIndex] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const { addItem } = useCart()

  const galleryImages = useMemo(() => {
    const images = [
      {
        src: product.image,
        alt: product.imageAlt || product.name,
      },
    ]

    if (product.hoverImage && product.hoverImage !== product.image) {
      images.push({
        src: product.hoverImage,
        alt: product.hoverImageAlt || product.name,
      })
    }

    return images
  }, [product])

  const selectedImage = galleryImages[selectedImageIndex] || galleryImages[0]
  const selectedMaterial = product.materials.find(material => material.id === selectedMaterialId) || product.materials[0]
  const selectedSize = product.sizes.find(size => size.id === selectedSizeId) || product.sizes[0]
  const price = product.basePrice + selectedMaterial.priceModifier + selectedSize.priceModifier
  const displayCategory = product.category || product.brand

  const specs = useMemo(() => [
    ['Finish', selectedMaterial.name],
    ['Configuration', selectedSize.dimensions],
    ['Build', displayCategory],
    ['Lead time', '3-7 production days'],
  ], [displayCategory, selectedMaterial.name, selectedSize.dimensions])

  const handleAdd = () => {
    for (let i = 0; i < quantity; i += 1) {
      addItem(product, selectedMaterial, selectedSize)
    }
  }

  return (
    <div className="min-h-screen bg-bg-dark text-text-light pt-24">
      <section className="px-8 lg:px-12 pb-20">
        <div className="max-w-screen-2xl mx-auto grid lg:grid-cols-[1.08fr_0.92fr] gap-12 xl:gap-20 items-start">
          <div className="relative min-h-[520px] overflow-hidden" style={{ background: product.darkBg ? 'var(--surface-1)' : 'var(--surface-2)', border: '1px solid var(--line-soft)' }}>
            <Image
              src={selectedImage.src}
              alt={selectedImage.alt}
              fill
              priority
              className="object-contain p-4 sm:p-8 lg:p-10"
              sizes="(max-width: 1024px) 100vw, 58vw"
            />
            {galleryImages.length > 1 && (
              <div className="absolute left-5 top-5 flex gap-2">
                {galleryImages.map((image, index) => {
                  const active = selectedImageIndex === index

                  return (
                    <button
                      key={image.src}
                      type="button"
                      aria-label={`View ${product.name} style ${index + 1}`}
                      onClick={() => setSelectedImageIndex(index)}
                      className="relative overflow-hidden transition-colors duration-300"
                      style={{
                        width: '58px',
                        height: '44px',
                        border: active ? '1px solid rgba(var(--accent-rgb),0.76)' : '1px solid var(--line)',
                        background: 'var(--surface-0)',
                      }}
                    >
                      <Image src={image.src} alt="" fill className="object-contain p-1.5" sizes="58px" />
                    </button>
                  )
                })}
              </div>
            )}
            <div className="absolute inset-x-0 bottom-0 h-32 pointer-events-none" style={{ background: 'linear-gradient(to top, color-mix(in srgb, var(--surface-0) 82%, transparent), transparent)' }} />
            <div className="absolute left-6 bottom-6 right-6 flex items-center justify-between gap-4">
              <div style={{ fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(var(--accent-rgb),0.82)' }}>
                {displayCategory}
              </div>
              <div style={{ fontSize: '11px', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'rgba(var(--muted-rgb),0.72)' }}>
                {selectedMaterial.name} / {selectedSize.label}
              </div>
            </div>
          </div>

          <div className="lg:sticky lg:top-24">
            {product.badge && (
              <div style={{ display: 'inline-flex', border: '1px solid rgba(var(--accent-rgb),0.36)', color: 'var(--accent)', fontSize: '10px', letterSpacing: '0.1em', textTransform: 'uppercase', padding: '7px 11px', marginBottom: '18px', background: 'color-mix(in srgb, var(--surface-2) 56%, transparent)' }}>
                {product.badge}
              </div>
            )}
            <h1 style={{ fontSize: 'clamp(40px, 6vw, 76px)', fontWeight: 100, lineHeight: 0.95, marginBottom: '18px' }}>
              <span style={{ color: 'var(--accent)', fontWeight: 700 }}>{product.brand}</span>{' '}
              {product.name.replace(`${product.brand} `, '')}
            </h1>
            <p style={{ fontSize: '16px', lineHeight: 1.65, color: 'rgba(var(--muted-rgb),0.86)', maxWidth: '560px', marginBottom: '30px' }}>
              {product.description}
            </p>

            <OptionGroup
              label="Material"
              value={selectedMaterialId}
              options={product.materials.map(material => ({
                id: material.id,
                title: material.name,
                description: material.description,
                price: material.priceModifier,
              }))}
              onChange={setSelectedMaterialId}
            />

            <OptionGroup
              label="Size"
              value={selectedSizeId}
              options={product.sizes.map(size => ({
                id: size.id,
                title: size.label,
                description: size.dimensions,
                price: size.priceModifier,
              }))}
              onChange={setSelectedSizeId}
              compact
            />

            <div className="flex items-center justify-between gap-5 mt-8 pt-8" style={{ borderTop: '1px solid var(--line)' }}>
              <div>
                <div style={{ fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(var(--accent-rgb),0.76)', marginBottom: '6px' }}>Total</div>
                <div style={{ fontSize: '32px', fontWeight: 100 }}>${price * quantity}</div>
              </div>
              <div className="flex items-center" style={{ border: '1px solid var(--line)', background: 'color-mix(in srgb, var(--surface-2) 56%, transparent)' }}>
                <button onClick={() => setQuantity(current => Math.max(1, current - 1))} style={{ width: '38px', height: '38px', color: 'rgba(var(--muted-rgb),0.76)' }}>-</button>
                <span style={{ width: '34px', textAlign: 'center', fontSize: '14px' }}>{quantity}</span>
                <button onClick={() => setQuantity(current => current + 1)} style={{ width: '38px', height: '38px', color: 'rgba(var(--muted-rgb),0.76)' }}>+</button>
              </div>
            </div>

            <button
              onClick={handleAdd}
              className="w-full mt-6 transition-colors duration-300 hover:bg-accent/20"
              style={{ border: '1px solid rgba(var(--accent-rgb),0.52)', color: 'var(--accent)', padding: '17px 18px', fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', background: 'rgba(var(--accent-rgb),0.1)' }}
            >
              Add to Cart
            </button>

            <div className="grid grid-cols-2 gap-4 mt-8">
              {specs.map(([label, value]) => (
                <div key={label} style={{ borderTop: '1px solid var(--line)', paddingTop: '14px' }}>
                  <div style={{ fontSize: '10px', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'rgba(var(--accent-rgb),0.7)', marginBottom: '6px' }}>{label}</div>
                  <div style={{ fontSize: '14px', color: 'rgba(var(--muted-rgb),0.84)' }}>{value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-bg px-8 lg:px-12 py-24 text-text">
        <div className="max-w-screen-2xl mx-auto">
          <div className="flex items-end justify-between gap-8 mb-10">
            <div>
              <div style={{ fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(var(--accent-rgb),0.82)', marginBottom: '14px' }}>Related Pieces</div>
              <h2 style={{ fontSize: 'clamp(30px, 4vw, 52px)', fontWeight: 100 }}>
                More precision-built <span style={{ color: 'var(--accent)', fontWeight: 700 }}>metal.</span>
              </h2>
            </div>
            <Link href="/collection" style={{ fontSize: '11px', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'rgba(var(--muted-rgb),0.72)' }}>
              View collection
            </Link>
          </div>
          <div className="flex flex-wrap gap-5">
            {relatedProducts.map(related => (
              <ProductCard key={related.id} product={related} />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

function OptionGroup({
  label,
  options,
  value,
  onChange,
  compact = false,
}: {
  label: string
  options: Array<{ id: string; title: string; description: string; price: number }>
  value: string
  onChange: (value: string) => void
  compact?: boolean
}) {
  return (
    <div className="mb-7">
      <div style={{ fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(var(--accent-rgb),0.76)', marginBottom: '12px' }}>{label}</div>
      <div className={compact ? 'grid grid-cols-3 gap-2' : 'grid gap-2'}>
        {options.map(option => {
          const active = option.id === value

          return (
            <button
              key={option.id}
              onClick={() => onChange(option.id)}
              className="text-left transition-colors duration-300"
              style={{
                border: active ? '1px solid rgba(var(--accent-rgb),0.52)' : '1px solid var(--line)',
                background: active ? 'rgba(var(--accent-rgb),0.1)' : 'color-mix(in srgb, var(--surface-2) 50%, transparent)',
                padding: compact ? '12px' : '14px',
              }}
            >
              <span style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', fontSize: '14px', color: active ? 'var(--ink)' : 'rgba(var(--muted-rgb),0.82)' }}>
                <span>{option.title}</span>
                {option.price > 0 && <span>+${option.price}</span>}
              </span>
              {!compact && (
                <span style={{ display: 'block', marginTop: '6px', fontSize: '13px', lineHeight: 1.55, color: 'rgba(var(--muted-rgb),0.7)' }}>{option.description}</span>
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}

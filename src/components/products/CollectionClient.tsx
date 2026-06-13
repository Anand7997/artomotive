'use client'

import { useMemo, useState } from 'react'
import ProductCard from '@/components/products/ProductCard'
import { products } from '@/lib/mock-data'

const categories = ['All', ...Array.from(new Set(products.map(product => product.category || product.brand)))]
const priceBands = ['All', 'Under 100', '100-180', '180+']

export default function CollectionClient({ initialCategory }: { initialCategory?: string }) {
  const safeInitialCategory = initialCategory && categories.includes(initialCategory) ? initialCategory : 'All'
  const [category, setCategory] = useState(safeInitialCategory)
  const [priceBand, setPriceBand] = useState('All')

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const productCategory = product.category || product.brand
      const matchesCategory = category === 'All' || productCategory === category
      const matchesPrice =
        priceBand === 'All' ||
        (priceBand === 'Under 100' && product.basePrice < 100) ||
        (priceBand === '100-180' && product.basePrice >= 100 && product.basePrice <= 180) ||
        (priceBand === '180+' && product.basePrice > 180)

      return matchesCategory && matchesPrice
    })
  }, [category, priceBand])

  return (
    <div className="min-h-screen bg-bg-dark text-text-light pt-28">
      <section className="px-8 lg:px-12 pb-16">
        <div className="max-w-screen-2xl mx-auto">
          <div className="max-w-[980px]">
            <div style={{ fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(var(--accent-rgb),0.78)', marginBottom: '18px' }}>
              Metalworks Collection
            </div>
            <h1 style={{ fontSize: 'clamp(42px, 7vw, 92px)', fontWeight: 100, lineHeight: 0.95, color: 'var(--ink)', letterSpacing: 0 }}>
              <span style={{ color: 'var(--accent)', fontWeight: 700 }}>Metal products</span> for walls, desks, doors, bikes, helmets, and everything in between.
            </h1>
          </div>
        </div>
      </section>

      <section className="px-8 lg:px-12 pb-24">
        <div className="max-w-screen-2xl mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-10">
            <div className="space-y-5">
              <FilterGroup label="Category" options={categories} value={category} onChange={setCategory} />
              <FilterGroup label="Price" options={priceBands} value={priceBand} onChange={setPriceBand} />
            </div>
            <div style={{ fontSize: '11px', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'rgba(var(--muted-rgb),0.7)' }}>
              {String(filteredProducts.length).padStart(2, '0')} pieces shown
            </div>
          </div>

          <div className="flex flex-wrap gap-5">
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-bg px-8 lg:px-12 py-24 text-text">
        <div className="max-w-screen-2xl mx-auto grid lg:grid-cols-[0.8fr_1.2fr] gap-12">
          <div>
            <div style={{ fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(var(--accent-rgb),0.82)', marginBottom: '16px' }}>
              Materials
            </div>
            <h2 style={{ fontSize: 'clamp(32px, 5vw, 64px)', fontWeight: 100, lineHeight: 1 }}>
              Built for <span style={{ color: 'var(--accent)', fontWeight: 700 }}>daily use</span>, but finished like display art.
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-x-8 gap-y-10">
            {products[0].materials.map(material => (
              <div key={material.id} style={{ borderTop: '1px solid var(--line)', paddingTop: '18px' }}>
                <div style={{ fontSize: '16px', fontWeight: 500, color: 'var(--ink)', marginBottom: '8px' }}>{material.name}</div>
                <p style={{ fontSize: '15px', lineHeight: 1.65, color: 'rgba(var(--muted-rgb),0.76)' }}>{material.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

function FilterGroup({
  label,
  options,
  value,
  onChange,
}: {
  label: string
  options: string[]
  value: string
  onChange: (value: string) => void
}) {
  return (
    <div>
      <div style={{ fontSize: '10px', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(var(--accent-rgb),0.78)', marginBottom: '10px' }}>
        {label}
      </div>
      <div className="flex flex-wrap gap-2">
        {options.map(option => {
          const active = option === value

          return (
            <button
              key={option}
              onClick={() => onChange(option)}
              style={{
                fontSize: '11px',
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                padding: '9px 12px',
                border: active ? '1px solid rgba(var(--accent-rgb),0.62)' : '1px solid var(--line)',
                color: active ? 'var(--accent)' : 'rgba(var(--muted-rgb),0.72)',
                background: active ? 'rgba(var(--accent-rgb),0.12)' : 'color-mix(in srgb, var(--surface-2) 54%, transparent)',
              }}
            >
              {option}
            </button>
          )
        })}
      </div>
    </div>
  )
}

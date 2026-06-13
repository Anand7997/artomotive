'use client'

import { useMemo, useState } from 'react'
import Image from 'next/image'
import { products } from '@/lib/mock-data'

const previewProduct = products[0]

export default function CustomConfigurator() {
  const [brief, setBrief] = useState({ product: '', style: '', text: '' })
  const [materialId, setMaterialId] = useState(previewProduct.materials[0].id)
  const [sizeId, setSizeId] = useState(previewProduct.sizes[1].id)
  const [fileName, setFileName] = useState('')
  const [saved, setSaved] = useState(false)

  const selectedMaterial = previewProduct.materials.find(material => material.id === materialId) || previewProduct.materials[0]
  const selectedSize = previewProduct.sizes.find(size => size.id === sizeId) || previewProduct.sizes[0]
  const estimate = useMemo(() => 269 + selectedMaterial.priceModifier + selectedSize.priceModifier, [selectedMaterial.priceModifier, selectedSize.priceModifier])
  const briefName = [brief.product, brief.style].filter(Boolean).join(' - ') || 'Your metal idea'

  return (
    <div className="min-h-screen bg-bg-dark text-text-light pt-24">
      <section className="px-8 lg:px-12 pb-20">
        <div className="max-w-screen-2xl mx-auto grid xl:grid-cols-[0.95fr_1.05fr] gap-10 xl:gap-16">
          <div>
            <div style={{ fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(var(--accent-rgb),0.82)', marginBottom: '18px' }}>
              Custom Commission
            </div>
            <h1 style={{ fontSize: 'clamp(38px, 6vw, 78px)', fontWeight: 100, lineHeight: 0.95, marginBottom: '18px' }}>
              Build anything you can imagine in metal.
            </h1>
            <p style={{ fontSize: '16px', lineHeight: 1.65, color: 'rgba(var(--muted-rgb),0.86)', maxWidth: '620px' }}>
              Wall art, key stands, pen stands, clocks, cycle docks, helmet stands, nameplates, and custom utility pieces all start here.
            </p>
          </div>

          <div className="relative overflow-hidden min-h-[360px]" style={{ background: 'var(--surface-2)', border: '1px solid var(--line-soft)', boxShadow: '0 18px 42px rgba(var(--ink-rgb),0.1)' }}>
            <Image
              src={previewProduct.image}
              alt={previewProduct.name}
              fill
              className="object-contain p-5"
              sizes="(max-width: 1280px) 100vw, 50vw"
            />
            <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, color-mix(in srgb, var(--surface-0) 86%, transparent) 0%, color-mix(in srgb, var(--surface-0) 16%, transparent) 54%, transparent 78%)' }} />
            <div className="absolute left-6 bottom-6 right-6 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
              <div>
                <div style={{ fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(var(--accent-rgb),0.82)', marginBottom: '6px' }}>{briefName}</div>
                <div style={{ fontSize: '14px', color: 'rgba(var(--muted-rgb),0.72)' }}>{selectedMaterial.name} / {selectedSize.label}</div>
              </div>
              <div style={{ fontSize: '26px', fontWeight: 100 }}>${estimate}</div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-8 lg:px-12 pb-24">
        <div className="max-w-screen-2xl mx-auto grid lg:grid-cols-[1fr_0.75fr] gap-10">
          <div className="grid gap-8">
            <Panel title="Custom Brief">
              <div className="grid sm:grid-cols-3 gap-3">
                <TextField label="Product" value={brief.product} onChange={value => setBrief(current => ({ ...current, product: value }))} />
                <TextField label="Style" value={brief.style} onChange={value => setBrief(current => ({ ...current, style: value }))} />
                <TextField label="Text" value={brief.text} onChange={value => setBrief(current => ({ ...current, text: value }))} />
              </div>
            </Panel>

            <Panel title="Reference">
              <label className="block cursor-pointer transition-colors duration-300 hover:border-accent/50"
                style={{ border: '1px dashed rgba(var(--accent-rgb),0.34)', padding: '30px', background: 'color-mix(in srgb, var(--surface-2) 56%, transparent)' }}>
                <input
                  type="file"
                  className="sr-only"
                  accept="image/*,.zip,.pdf"
                  onChange={event => setFileName(event.target.files?.[0]?.name || '')}
                />
                <span style={{ display: 'block', fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: '10px' }}>
                  {fileName || 'Upload reference file'}
                </span>
                <span style={{ display: 'block', fontSize: '15px', lineHeight: 1.6, color: 'rgba(var(--muted-rgb),0.76)' }}>
                  Photos, sketches, or a compressed reference set.
                </span>
              </label>
            </Panel>

            <Panel title="Finish">
              <ChoiceGrid
                value={materialId}
                options={previewProduct.materials.map(material => ({
                  id: material.id,
                  title: material.name,
                  detail: material.description,
                  price: material.priceModifier,
                }))}
                onChange={setMaterialId}
              />
            </Panel>

            <Panel title="Size">
              <ChoiceGrid
                value={sizeId}
                options={previewProduct.sizes.map(size => ({
                  id: size.id,
                  title: size.label,
                  detail: size.dimensions,
                  price: size.priceModifier,
                }))}
                onChange={setSizeId}
                compact
              />
            </Panel>
          </div>

          <aside className="lg:sticky lg:top-24 self-start" style={{ border: '1px solid var(--line-soft)', background: 'var(--surface-2)', boxShadow: '0 18px 42px rgba(var(--ink-rgb),0.1)' }}>
            <div style={{ padding: '28px', borderBottom: '1px solid var(--line-soft)' }}>
              <div style={{ fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(var(--accent-rgb),0.76)', marginBottom: '12px' }}>Build Summary</div>
              <h2 style={{ fontSize: '28px', fontWeight: 100, lineHeight: 1.1 }}>{briefName}</h2>
            </div>
            <div style={{ padding: '28px' }} className="space-y-5">
              {[
                ['Material', selectedMaterial.name],
                ['Configuration', selectedSize.dimensions],
                ['Text', brief.text || 'None'],
                ['Reference', fileName || 'Pending'],
                ['Estimate', `$${estimate}`],
              ].map(([label, value]) => (
                <div key={label} className="flex justify-between gap-5" style={{ fontSize: '15px' }}>
                  <span style={{ color: 'rgba(var(--muted-rgb),0.7)' }}>{label}</span>
                  <span style={{ color: 'var(--ink)', textAlign: 'right' }}>{value}</span>
                </div>
              ))}

              <button
                onClick={() => setSaved(true)}
                className="w-full transition-colors duration-300 hover:bg-accent/20"
                style={{ marginTop: '28px', border: '1px solid rgba(var(--accent-rgb),0.52)', color: 'var(--accent)', padding: '17px 18px', fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', background: 'rgba(var(--accent-rgb),0.1)' }}
              >
                Save Custom Brief
              </button>
              {saved && (
                <p style={{ fontSize: '14px', lineHeight: 1.6, color: 'rgba(var(--accent-rgb),0.78)' }}>
                  Custom brief saved in the UI flow. Shopify export will be wired after final product setup.
                </p>
              )}
            </div>
          </aside>
        </div>
      </section>
    </div>
  )
}

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section style={{ borderTop: '1px solid var(--line)', paddingTop: '22px' }}>
      <h2 style={{ fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(var(--accent-rgb),0.72)', marginBottom: '16px' }}>{title}</h2>
      {children}
    </section>
  )
}

function TextField({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return (
    <label>
      <span style={{ display: 'block', fontSize: '10px', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'rgba(var(--muted-rgb),0.7)', marginBottom: '8px' }}>{label}</span>
      <input
        value={value}
        onChange={event => onChange(event.target.value)}
        style={{ width: '100%', border: '1px solid var(--line)', background: 'var(--surface-2)', color: 'var(--ink)', padding: '14px 12px', fontSize: '16px', outline: 'none' }}
      />
    </label>
  )
}

function ChoiceGrid({
  options,
  value,
  onChange,
  compact = false,
}: {
  options: Array<{ id: string; title: string; detail: string; price: number }>
  value: string
  onChange: (value: string) => void
  compact?: boolean
}) {
  return (
    <div className={compact ? 'grid sm:grid-cols-3 gap-3' : 'grid sm:grid-cols-2 gap-3'}>
      {options.map(option => {
        const active = option.id === value

        return (
          <button
            key={option.id}
            onClick={() => onChange(option.id)}
            className="text-left transition-colors duration-300"
            style={{
              border: active ? '1px solid rgba(var(--accent-rgb),0.52)' : '1px solid var(--line)',
              background: active ? 'rgba(var(--accent-rgb),0.1)' : 'var(--surface-2)',
              padding: '15px',
            }}
          >
            <span style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', fontSize: '15px', color: active ? 'var(--ink)' : 'rgba(var(--muted-rgb),0.82)' }}>
              <span>{option.title}</span>
              {option.price > 0 && <span>+${option.price}</span>}
            </span>
            {!compact && <span style={{ display: 'block', marginTop: '7px', fontSize: '13px', lineHeight: 1.55, color: 'rgba(var(--muted-rgb),0.7)' }}>{option.detail}</span>}
          </button>
        )
      })}
    </div>
  )
}

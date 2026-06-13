'use client'

import { useEffect, useRef } from 'react'
import { gsap } from '@/lib/gsap'

const COLUMNS = 6
const ROWS = 4
const IMAGE_URL = '/products/modello/mt-03-primary.jpg'

const JITTER = [
  { x: -28, y: -18, rotate: -5 },
  { x: 12, y: -30, rotate: 4 },
  { x: 32, y: -8, rotate: -3 },
  { x: -12, y: 22, rotate: 5 },
  { x: 24, y: 18, rotate: -4 },
  { x: -34, y: 8, rotate: 6 },
]

export default function HeroDisassemblyBackdrop() {
  const backdropRef = useRef<HTMLDivElement>(null)
  const tileRefs = useRef<HTMLDivElement[]>([])

  useEffect(() => {
    if (!backdropRef.current) return

    const backdrop = backdropRef.current
    const tiles = tileRefs.current.filter(Boolean)
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    gsap.set(tiles, { opacity: 0.9, scale: 1 })

    if (prefersReducedMotion) {
      return
    }

    const ctx = gsap.context(() => {
      gsap.to(tiles, {
        x: (_index, element) => Number((element as HTMLDivElement).dataset.x || 0),
        y: (_index, element) => Number((element as HTMLDivElement).dataset.y || 0),
        rotation: (_index, element) => Number((element as HTMLDivElement).dataset.rotate || 0),
        scale: 0.965,
        opacity: 0.78,
        transformOrigin: 'center center',
        ease: 'none',
        stagger: {
          each: 0.01,
          from: 'center',
        },
        scrollTrigger: {
          trigger: backdrop.closest('section') || backdrop,
          start: 'top top',
          end: '+=1050',
          scrub: 1.15,
        },
      })
    }, backdrop)

    return () => ctx.revert()
  }, [])

  return (
    <div ref={backdropRef} aria-hidden="true" className="absolute inset-0 z-0 overflow-hidden">
      <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, var(--surface-0) 0%, var(--surface-1) 58%, var(--surface-3) 100%)' }} />

      <div className="absolute left-1/2 top-[52%] aspect-square w-[min(112vw,760px)] -translate-x-1/2 -translate-y-1/2 sm:w-[min(86vw,860px)] lg:left-[68%] lg:top-1/2 lg:w-[min(58vw,840px)]">
        {Array.from({ length: COLUMNS * ROWS }).map((_, index) => {
          const column = index % COLUMNS
          const row = Math.floor(index / COLUMNS)
          const jitter = JITTER[index % JITTER.length]
          const centerX = (COLUMNS - 1) / 2
          const centerY = (ROWS - 1) / 2
          const x = (column - centerX) * 62 + jitter.x
          const y = (row - centerY) * 58 + jitter.y
          const rotate = jitter.rotate + (column - centerX) * 0.9

          return (
            <div
              key={index}
              ref={element => {
                if (element) tileRefs.current[index] = element
              }}
              data-x={x}
              data-y={y}
              data-rotate={rotate}
              className="absolute bg-no-repeat"
              style={{
                left: `${(column * 100) / COLUMNS}%`,
                top: `${(row * 100) / ROWS}%`,
                width: `${100 / COLUMNS + 0.12}%`,
                height: `${100 / ROWS + 0.12}%`,
                opacity: 0.9,
                backgroundImage: `url("${IMAGE_URL}")`,
                backgroundSize: `${COLUMNS * 100}% ${ROWS * 100}%`,
                backgroundPosition: `${(column * 100) / (COLUMNS - 1)}% ${(row * 100) / (ROWS - 1)}%`,
                filter: 'contrast(1.08) drop-shadow(0 24px 32px rgba(var(--ink-rgb),0.22))',
                willChange: 'transform, opacity',
              }}
            />
          )
        })}
      </div>

      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, var(--surface-0) 0%, color-mix(in srgb, var(--surface-0) 86%, transparent) 34%, color-mix(in srgb, var(--surface-0) 16%, transparent) 66%, color-mix(in srgb, var(--surface-1) 58%, transparent) 100%)',
        }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-1/3"
        style={{ background: 'linear-gradient(0deg, var(--surface-1) 0%, color-mix(in srgb, var(--surface-1) 0%, transparent) 100%)' }}
      />
    </div>
  )
}

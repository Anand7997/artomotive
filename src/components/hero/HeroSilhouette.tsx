'use client'

import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger } from '@/lib/gsap'

const COLUMNS = 4
const ROWS = 3

const TILE_MOTION = [
  { x: -72, y: -34, rotate: -6 },
  { x: -24, y: -58, rotate: 4 },
  { x: 32, y: -54, rotate: -3 },
  { x: 84, y: -22, rotate: 7 },
  { x: -88, y: 8, rotate: 5 },
  { x: -34, y: -10, rotate: -4 },
  { x: 34, y: 12, rotate: 4 },
  { x: 90, y: 4, rotate: -5 },
  { x: -62, y: 54, rotate: -7 },
  { x: -18, y: 72, rotate: 3 },
  { x: 28, y: 68, rotate: -4 },
  { x: 76, y: 50, rotate: 6 },
]

export default function HeroSilhouette() {
  const frameRef = useRef<HTMLDivElement>(null)
  const tileRefs = useRef<HTMLDivElement[]>([])

  useEffect(() => {
    if (!frameRef.current) return

    const frame = frameRef.current
    const tiles = tileRefs.current.filter(Boolean)

    const ctx = gsap.context(() => {
      gsap.fromTo(
        tiles,
        { opacity: 0, scale: 0.985 },
        { opacity: 1, scale: 1, duration: 0.9, stagger: 0.035, delay: 1.15, ease: 'power2.out' }
      )

      gsap.to(tiles, {
        x: (_index, element) => Number((element as HTMLDivElement).dataset.x || 0),
        y: (_index, element) => Number((element as HTMLDivElement).dataset.y || 0),
        rotation: (_index, element) => Number((element as HTMLDivElement).dataset.rotate || 0),
        scale: 0.96,
        transformOrigin: 'center center',
        ease: 'none',
        stagger: {
          each: 0.018,
          from: 'center',
        },
        scrollTrigger: {
          trigger: frame.closest('section') || frame,
          start: 'top top',
          end: '+=900',
          scrub: 1.2,
        },
      })
    }, frame)

    return () => {
      ctx.revert()
      ScrollTrigger.getAll().forEach(trigger => {
        if (trigger.vars.trigger === frame.closest('section') || trigger.vars.trigger === frame) {
          trigger.kill()
        }
      })
    }
  }, [])

  return (
    <div
      ref={frameRef}
      className="relative w-full overflow-visible"
      style={{
        aspectRatio: '778 / 370',
        filter: 'drop-shadow(0 26px 42px rgba(var(--ink-rgb),0.22))',
      }}
      aria-label="Automotive metal wall art"
    >
      {Array.from({ length: COLUMNS * ROWS }).map((_, index) => {
        const column = index % COLUMNS
        const row = Math.floor(index / COLUMNS)
        const motion = TILE_MOTION[index]

        return (
          <div
            key={index}
            ref={element => {
              if (element) tileRefs.current[index] = element
            }}
            data-x={motion.x}
            data-y={motion.y}
            data-rotate={motion.rotate}
            className="absolute bg-no-repeat"
            style={{
              left: `${(column * 100) / COLUMNS}%`,
              top: `${(row * 100) / ROWS}%`,
              width: `${100 / COLUMNS + 0.08}%`,
              height: `${100 / ROWS + 0.08}%`,
              opacity: 0,
              backgroundImage: 'url("/products/porsche-wall-art.png")',
              backgroundSize: `${COLUMNS * 100}% ${ROWS * 100}%`,
              backgroundPosition: `${(column * 100) / (COLUMNS - 1)}% ${(row * 100) / (ROWS - 1)}%`,
              willChange: 'transform, opacity',
            }}
          />
        )
      })}
    </div>
  )
}

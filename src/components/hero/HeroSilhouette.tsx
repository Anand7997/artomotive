'use client'

import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger } from '@/lib/gsap'

export default function HeroSilhouette() {
  const svgRef = useRef<SVGSVGElement>(null)

  useEffect(() => {
    if (!svgRef.current) return
    const paths = Array.from(svgRef.current.querySelectorAll('path, circle, line'))

    paths.forEach((el) => {
      const geo = el as SVGGeometryElement
      const length = geo.getTotalLength ? geo.getTotalLength() : 600
      gsap.set(el, { strokeDasharray: length, strokeDashoffset: length })
    })

    const tl = gsap.timeline({ delay: 1.4 })
    tl.to(paths, {
      strokeDashoffset: 0,
      duration: 2.2,
      stagger: 0.12,
      ease: 'power2.out',
    })

    return () => { tl.kill() }
  }, [])

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 530 210"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
      style={{ stroke: '#C9A96E' }}
    >
      <path d="M75 142 C75 142 95 110 115 95 C138 78 178 52 240 44 C292 37 352 40 392 57 C422 70 445 88 458 110 L470 142 L470 158 C470 163 465 167 460 167 L80 167 C75 167 70 163 70 158 Z" strokeWidth="1.8" fill="rgba(201,169,110,0.04)" />
      <path d="M160 95 C172 72 212 54 258 50 C295 47 335 50 365 62 L375 95 Z" fill="rgba(0,0,0,0.4)" strokeWidth="0.8" />
      <circle cx="145" cy="167" r="32" strokeWidth="1.8" fill="rgba(0,0,0,0.5)" />
      <circle cx="145" cy="167" r="18" strokeWidth="1" fill="rgba(0,0,0,0.3)" />
      <circle cx="145" cy="167" r="6" strokeWidth="0" fill="rgba(201,169,110,0.3)" />
      <circle cx="385" cy="167" r="32" strokeWidth="1.8" fill="rgba(0,0,0,0.5)" />
      <circle cx="385" cy="167" r="18" strokeWidth="1" fill="rgba(0,0,0,0.3)" />
      <circle cx="385" cy="167" r="6" strokeWidth="0" fill="rgba(201,169,110,0.3)" />
      <line x1="40" y1="199" x2="490" y2="199" strokeWidth="0.5" stroke="rgba(201,169,110,0.15)" />
      <line x1="75" y1="180" x2="75" y2="195" strokeWidth="0.5" stroke="rgba(201,169,110,0.2)" />
      <line x1="470" y1="180" x2="470" y2="195" strokeWidth="0.5" stroke="rgba(201,169,110,0.2)" />
      <line x1="75" y1="192" x2="470" y2="192" strokeWidth="0.3" stroke="rgba(201,169,110,0.15)" strokeDasharray="4 4" />
    </svg>
  )
}

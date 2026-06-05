'use client'

import { useEffect } from 'react'
import { initLenis, destroyLenis } from '@/lib/lenis'
import { ScrollTrigger } from '@/lib/gsap'

export default function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const lenis = initLenis()

    function onScroll() {
      ScrollTrigger.update()
    }
    lenis.on('scroll', onScroll)

    let rafId: number
    function raf(time: number) {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    return () => {
      lenis.off('scroll', onScroll)
      cancelAnimationFrame(rafId)
      destroyLenis()
    }
  }, [])

  return <>{children}</>
}

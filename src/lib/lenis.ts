import Lenis from 'lenis'

let lenisInstance: Lenis | null = null

export function getLenis(): Lenis | null {
  return lenisInstance
}

export function initLenis(): Lenis {
  if (lenisInstance) return lenisInstance
  lenisInstance = new Lenis({
    lerp: 0.1,
    smoothWheel: true,
  })
  return lenisInstance
}

export function destroyLenis() {
  if (lenisInstance) {
    lenisInstance.destroy()
    lenisInstance = null
  }
}

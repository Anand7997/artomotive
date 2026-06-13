import type { CSSProperties } from 'react'

interface AutorqLogoProps {
  className?: string
  style?: CSSProperties
}

export default function AutorqLogo({ className = '', style }: AutorqLogoProps) {
  return (
    <span className={`autorq-logo ${className}`} style={style} aria-label="AUTORQ">
      <span>AU</span>
      <span className="autorq-logo__accent">TO</span>
      <span>RQ</span>
    </span>
  )
}

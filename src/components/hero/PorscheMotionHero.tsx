'use client'

import { useEffect, useRef } from 'react'
import MagneticButton from '@/components/ui/MagneticButton'

export default function PorscheMotionHero() {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const playVideo = () => {
      video.muted = true
      video.play().catch(() => {
        // Muted autoplay can still be paused by strict browser settings.
      })
    }

    if (video.readyState > 0) {
      playVideo()
      return
    }

    video.addEventListener('loadeddata', playVideo, { once: true })

    return () => {
      video.removeEventListener('loadeddata', playVideo)
    }
  }, [])

  return (
    <section className="porsche-video-only-hero" aria-labelledby="porsche-motion-title">
      <video
        ref={videoRef}
        className="porsche-video-only-media"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      >
        <source src="/videos/porsche-main-hero.mp4" type="video/mp4" />
      </video>

      <div className="porsche-video-only-overlay" aria-hidden="true" />

      <div className="porsche-video-only-content">
        <div className="porsche-video-only-copy">
          <div className="porsche-video-only-kicker">
            <div />
            <span>Neon Night Sequence</span>
          </div>

          <h1 id="porsche-motion-title" className="porsche-video-only-title">
            911 GT3 RS.<br />
            <span>Forged In Neon.</span>
          </h1>

          <p>
            A motorsport silhouette cut for collectors, garages, studios, and rooms built around speed.
          </p>

          <div className="porsche-video-only-actions">
            <MagneticButton
              className="porsche-video-only-primary"
              onClick={() => { window.location.href = '/custom' }}
            >
              Build Custom
            </MagneticButton>
            <a href="#featured" className="porsche-video-only-link">
              Shop Wall Art -&gt;
            </a>
          </div>
        </div>
      </div>

      <div className="porsche-video-only-scroll" aria-hidden="true">
        <div />
        <span>Scroll</span>
      </div>
    </section>
  )
}

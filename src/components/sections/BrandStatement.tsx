'use client'

import AutorqLogo from '@/components/brand/AutorqLogo'

export default function BrandStatement() {
  return (
    <section id="about" className="about-autorq bg-bg py-32 px-8 text-center overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <div className="about-autorq__eyebrow">About</div>
        <h2 className="about-autorq__logo-heading" aria-label="About Autorq">
          <AutorqLogo />
        </h2>
        <h2 className="about-autorq__headline">
          Built for <span>bike and car enthusiasts.</span>
        </h2>
        <p className="about-autorq__body">
          AUTORQ is an automotive lifestyle brand built for bike and car enthusiasts who demand that their space look as powerful and refined as the machines they ride.
        </p>
        <p className="about-autorq__body about-autorq__body--secondary">
          Our vision is clear: to become the world&apos;s leading automotive lifestyle brand, creating spaces that reflect the passion, pride, and identity of every enthusiast. We design premium metal products, including riding stations, wall mounts, and organizers, that elevate a normal room into a clean, aesthetic, and emotionally resonant garage setup.
        </p>
        <div className="about-autorq__rule" style={{ transformOrigin: 'center' }}>
          <div className="about-autorq__line" />
          <span>
            14 gauge steel / Laser precision
          </span>
          <div className="about-autorq__line" />
        </div>
      </div>
    </section>
  )
}

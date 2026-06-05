import HeroSection from '@/components/hero/HeroSection'
import CinematicRow from '@/components/products/CinematicRow'
import HorizontalRail from '@/components/products/HorizontalRail'
import BrandStatement from '@/components/sections/BrandStatement'
import WallOfEnthusiasts from '@/components/social/WallOfEnthusiasts'
import FooterCTA from '@/components/sections/FooterCTA'
import Footer from '@/components/footer/Footer'
import { products } from '@/lib/mock-data'

export default function HomePage() {
  const featured = products.filter(p => p.featured)

  return (
    <>
      <HeroSection />

      <section id="featured">
        {featured.map((product, i) => (
          <CinematicRow key={product.id} product={product} index={i} />
        ))}
      </section>

      <HorizontalRail />

      <BrandStatement />

      <WallOfEnthusiasts />

      <FooterCTA />

      <Footer />
    </>
  )
}

import HeroSection from '@/components/hero/HeroSection'
import PorscheMotionHero from '@/components/hero/PorscheMotionHero'
import CategoryShowcase from '@/components/products/CategoryShowcase'
import CinematicRow from '@/components/products/CinematicRow'
import HorizontalRail from '@/components/products/HorizontalRail'
import BrandStatement from '@/components/sections/BrandStatement'
import WallOfEnthusiasts from '@/components/social/WallOfEnthusiasts'
import Footer from '@/components/footer/Footer'
import { products } from '@/lib/mock-data'

export default function HomePage() {
  const featured = products.filter(p => p.featured)

  return (
    <>
      <PorscheMotionHero />

      <CategoryShowcase />

      <HeroSection />

      <section id="featured" className="featured-rows">
        {featured.map((product, i) => (
          <CinematicRow key={product.id} product={product} index={i} />
        ))}
      </section>

      <HorizontalRail />

      <BrandStatement />

      <WallOfEnthusiasts />

      <Footer />
    </>
  )
}

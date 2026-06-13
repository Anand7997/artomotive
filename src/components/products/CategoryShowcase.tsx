import Image from 'next/image'
import Link from 'next/link'
import ScrollReveal from '@/components/ui/ScrollReveal'
import { productCategories } from '@/lib/mock-data'

export default function CategoryShowcase() {
  return (
    <section id="categories" className="category-showcase" aria-labelledby="category-showcase-title">
      <div className="category-showcase__inner">
        <ScrollReveal>
          <div className="category-showcase__heading">
            <div>
              <div className="category-showcase__eyebrow">Find your piece</div>
              <h2 id="category-showcase-title">
                Your <span style={{ color: 'var(--accent)', fontWeight: 700 }}>metal journey</span> starts now.
              </h2>
            </div>
            <p>
              Explore wall art and functional metal products shaped around cars, bikes, racing, machines, gear, and daily-use storage.
            </p>
          </div>
        </ScrollReveal>

        <div className="category-showcase__grid">
          {productCategories.map((category, index) => {
            const pieceLabel = `${category.productIds.length} ${category.productIds.length === 1 ? 'piece' : 'pieces'}`

            return (
              <ScrollReveal key={category.id} delay={index * 0.035} y={24}>
                <Link
                  href={`/collection?category=${encodeURIComponent(category.label)}`}
                  className="category-card"
                >
                  <div className="category-card__media">
                    <Image
                      src={category.image}
                      alt={category.imageAlt}
                      fill
                      className="category-card__image"
                      sizes="(max-width: 640px) 25vw, (max-width: 768px) 50vw, (max-width: 1280px) 50vw, 25vw"
                    />
                    <div className="category-card__number">{String(index + 1).padStart(2, '0')}</div>
                  </div>
                  <div className="category-card__body">
                    <div className="category-card__label">{category.label}</div>
                    <h3>{category.title}</h3>
                    <p>{category.description}</p>
                    <div className="category-card__footer">
                      <span>{pieceLabel}</span>
                      <span>Explore -&gt;</span>
                    </div>
                  </div>
                </Link>
              </ScrollReveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

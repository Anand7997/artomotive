import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Footer from '@/components/footer/Footer'
import ProductDetailClient from '@/components/products/ProductDetailClient'
import { products } from '@/lib/mock-data'

export function generateStaticParams() {
  return products.map(product => ({ slug: product.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const product = products.find(item => item.slug === slug)

  if (!product) {
    return {
      title: 'Product | AUTORQ',
    }
  }

  return {
    title: `${product.name} | AUTORQ`,
    description: product.tagline,
    openGraph: {
      title: `${product.name} | AUTORQ`,
      description: product.tagline,
      images: [product.image],
    },
  }
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const product = products.find(item => item.slug === slug)

  if (!product) notFound()

  const relatedProducts = products
    .filter(item => item.id !== product.id)
    .slice(0, 3)

  return (
    <>
      <ProductDetailClient product={product} relatedProducts={relatedProducts} />
      <Footer />
    </>
  )
}

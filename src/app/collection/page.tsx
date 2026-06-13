import type { Metadata } from 'next'
import CollectionClient from '@/components/products/CollectionClient'
import Footer from '@/components/footer/Footer'

export const metadata: Metadata = {
  title: 'Collection | AUTORQ',
  description: 'Browse AUTORQ laser-cut metal wall art, stands, clocks, docks, and custom products.',
}

export default async function CollectionPage({
  searchParams,
}: {
  searchParams?: Promise<{ category?: string | string[] }>
}) {
  const params = searchParams ? await searchParams : {}
  const category = Array.isArray(params.category) ? params.category[0] : params.category

  return (
    <>
      <CollectionClient initialCategory={category} />
      <Footer />
    </>
  )
}

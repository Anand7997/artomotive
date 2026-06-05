export interface Material {
  id: string
  name: string
  priceModifier: number
  description: string
}

export interface Size {
  id: string
  label: string
  dimensions: string
  priceModifier: number
}

export interface Product {
  id: string
  slug: string
  name: string
  brand: string
  tagline: string
  svgKey: string
  materials: Material[]
  sizes: Size[]
  basePrice: number
  badge?: string
  featured: boolean
  image: string
  darkBg: boolean
}

export interface Testimonial {
  id: string
  name: string
  initials: string
  location: string
  car: string
  productId: string
  quote: string
  image: string
}

const MATERIALS: Material[] = [
  { id: 'brushed-steel', name: 'Brushed Steel', priceModifier: 0, description: 'Silky matte finish, directional grain' },
  { id: 'raw-steel', name: 'Raw Steel', priceModifier: 20, description: 'Natural oxidation edges, each piece unique' },
  { id: 'blackened-steel', name: 'Blackened Steel', priceModifier: 35, description: 'Heat-treated matte black, ultra-stealth' },
  { id: 'copper', name: 'Copper Patina', priceModifier: 60, description: 'Living finish, deepens over time' },
]

const SIZES: Size[] = [
  { id: 'sm', label: '18×9"', dimensions: '18" × 9"', priceModifier: 0 },
  { id: 'md', label: '24×12"', dimensions: '24" × 12"', priceModifier: 40 },
  { id: 'lg', label: '36×18"', dimensions: '36" × 18"', priceModifier: 100 },
]

export const products: Product[] = [
  {
    id: 'p1', slug: 'porsche-911-carrera-s', name: 'Porsche 911 Carrera S', brand: 'Porsche',
    tagline: 'Seventy years of perfection. Now on your wall.',
    svgKey: 'porsche911', materials: MATERIALS, sizes: SIZES, basePrice: 189,
    badge: 'Bestseller', featured: true, darkBg: true,
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1400&q=85',
  },
  {
    id: 'p2', slug: 'ferrari-488-gtb', name: 'Ferrari 488 GTB', brand: 'Ferrari',
    tagline: 'Pure aggression, laser-cut in steel.',
    svgKey: 'ferrari488', materials: MATERIALS, sizes: SIZES, basePrice: 219,
    badge: 'New', featured: true, darkBg: false,
    image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=1400&q=85',
  },
  {
    id: 'p3', slug: 'lamborghini-huracan', name: 'Lamborghini Huracán', brand: 'Lamborghini',
    tagline: 'Every angle a weapon. Every edge a statement.',
    svgKey: 'lamborghini', materials: MATERIALS, sizes: SIZES, basePrice: 239,
    featured: true, darkBg: true,
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1400&q=85',
  },
  {
    id: 'p4', slug: 'mclaren-720s', name: 'McLaren 720S', brand: 'McLaren',
    tagline: 'Speed made permanent.',
    svgKey: 'mclaren720s', materials: MATERIALS, sizes: SIZES, basePrice: 249,
    featured: false, darkBg: false,
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 'p5', slug: 'bmw-m3-competition', name: 'BMW M3 Competition', brand: 'BMW',
    tagline: 'The perfect daily driver. In steel.',
    svgKey: 'bmwm3', materials: MATERIALS, sizes: SIZES, basePrice: 189,
    badge: 'Popular', featured: false, darkBg: true,
    image: 'https://images.unsplash.com/photo-1617469767824-9ef64aca06a3?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 'p6', slug: 'aston-martin-db11', name: 'Aston Martin DB11', brand: 'Aston Martin',
    tagline: 'British elegance, cut in metal.',
    svgKey: 'astonmartin', materials: MATERIALS, sizes: SIZES, basePrice: 229,
    featured: false, darkBg: false,
    image: 'https://images.unsplash.com/photo-1616788494672-ec7ca25abe81?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 'p7', slug: 'nissan-gtr', name: 'Nissan GT-R', brand: 'Nissan',
    tagline: 'Godzilla. Wall edition.',
    svgKey: 'nissangtr', materials: MATERIALS, sizes: SIZES, basePrice: 179,
    badge: 'Fan Fav', featured: false, darkBg: true,
    image: 'https://images.unsplash.com/photo-1632245889029-e406faaa34cd?auto=format&fit=crop&w=900&q=85',
  },
  {
    id: 'p8', slug: 'ford-gt', name: 'Ford GT', brand: 'Ford',
    tagline: 'Le Mans heritage on your garage wall.',
    svgKey: 'fordgt', materials: MATERIALS, sizes: SIZES, basePrice: 249,
    badge: 'Limited', featured: false, darkBg: false,
    image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=900&q=85',
  },
]

export const testimonials: Testimonial[] = [
  {
    id: 't1', name: 'Marcus Reinhardt', initials: 'MR', location: 'Stuttgart, Germany',
    car: 'Porsche 911 GT3', productId: 'p1',
    quote: "Hung it the day it arrived. Every guest in my garage asks about it first. It's the centrepiece of the entire space.",
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 't2', name: 'James Thornton', initials: 'JT', location: 'London, UK',
    car: 'Ferrari 488 GTB', productId: 'p2',
    quote: "Quality is extraordinary. The brushed steel catches light differently throughout the day. Absolutely stunning.",
    image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 't3', name: 'Sven Müller', initials: 'SM', location: 'Monaco',
    car: 'Lamborghini Huracán', productId: 'p3',
    quote: "Ordered the 36×18 in blackened steel. It's a piece of industrial art. Guests think it's from a gallery.",
    image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 't4', name: 'Kai Bergman', initials: 'KB', location: 'Dubai, UAE',
    car: 'McLaren 720S', productId: 'p4',
    quote: "Second piece I've ordered. The raw steel version is unreal — the oxidation edges make it feel alive.",
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 't5', name: 'Alex Vasquez', initials: 'AV', location: 'New York, USA',
    car: 'BMW M3 Competition', productId: 'p5',
    quote: "Ships faster than expected, packaged like a luxury product. The silhouette is perfectly accurate.",
    image: 'https://images.unsplash.com/photo-1617469767824-9ef64aca06a3?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 't6', name: 'Charlotte Beaumont', initials: 'CB', location: 'Paris, France',
    car: 'Aston Martin DB11', productId: 'p6',
    quote: "Gifted this to my husband for his birthday. He cried. Enough said.",
    image: 'https://images.unsplash.com/photo-1616788494672-ec7ca25abe81?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 't7', name: 'Takashi Mori', initials: 'TM', location: 'Tokyo, Japan',
    car: 'Nissan GT-R', productId: 'p7',
    quote: "The copper patina version is breathtaking. Worth every penny. Already ordering again for my second garage.",
    image: 'https://images.unsplash.com/photo-1632245889029-e406faaa34cd?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 't8', name: 'Tyler Hammond', initials: 'TH', location: 'Miami, USA',
    car: 'Ford GT', productId: 'p8',
    quote: "Commissioned a custom piece for my track car. The team nailed the silhouette from a single photo.",
    image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=600&q=80',
  },
]

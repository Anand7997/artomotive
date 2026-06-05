import type { Metadata } from 'next'
import './globals.css'
import SmoothScrollProvider from '@/providers/SmoothScrollProvider'
import { CartProvider } from '@/context/CartContext'
import Navbar from '@/components/nav/Navbar'
import CartDrawer from '@/components/cart/CartDrawer'

export const metadata: Metadata = {
  title: 'Artomotive — Precision Metal Wall Art',
  description: 'Luxury laser-cut metal automotive silhouettes. Porsche, Ferrari, Lamborghini and more.',
  openGraph: {
    title: 'Artomotive — Precision Metal Wall Art',
    description: 'Your dream car. Turned into art.',
    images: ['https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200&q=80'],
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="noise-overlay">
        <CartProvider>
          <SmoothScrollProvider>
            <Navbar />
            <CartDrawer />
            <main>{children}</main>
          </SmoothScrollProvider>
        </CartProvider>
      </body>
    </html>
  )
}

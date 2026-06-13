import type { Metadata } from 'next'
import Script from 'next/script'
import './globals.css'
import SmoothScrollProvider from '@/providers/SmoothScrollProvider'
import { CartProvider } from '@/context/CartContext'
import Navbar from '@/components/nav/Navbar'
import CartDrawer from '@/components/cart/CartDrawer'

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: 'AUTORQ - Custom Precision Metalworks',
  description: 'Laser-cut metal wall art, key stands, pen stands, clocks, cycle docks, helmet stands, and custom products.',
  openGraph: {
    title: 'AUTORQ - Custom Precision Metalworks',
    description: 'Anything you love, built in metal.',
    images: ['/products/porsche-wall-art.png'],
  },
}

const themeScript = `
(() => {
  try {
    const savedTheme = localStorage.getItem('autorq-theme');
    const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const theme = savedTheme === 'light' || savedTheme === 'dark' ? savedTheme : (systemDark ? 'dark' : 'light');
    document.documentElement.dataset.theme = theme;
    document.documentElement.classList.toggle('dark', theme === 'dark');
  } catch {
    document.documentElement.dataset.theme = 'light';
    document.documentElement.classList.remove('dark');
  }
})();
`

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <Script
          id="autorq-theme-init"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: themeScript }}
        />
      </head>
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

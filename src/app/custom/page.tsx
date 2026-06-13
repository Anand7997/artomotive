import type { Metadata } from 'next'
import CustomConfigurator from '@/components/custom/CustomConfigurator'
import Footer from '@/components/footer/Footer'

export const metadata: Metadata = {
  title: 'Custom Commission | AUTORQ',
  description: 'Configure a custom metal product, wall piece, stand, clock, dock, or nameplate.',
}

export default function CustomPage() {
  return (
    <>
      <CustomConfigurator />
      <Footer />
    </>
  )
}

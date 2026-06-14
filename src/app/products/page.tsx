import type { Metadata } from 'next'
import ProductsHeroSection from '@/components/products/ProductsHeroSection'
import ProductGridSection from '@/components/products/ProductGridSection'
import CTAStripSection from '@/components/about/CTAStripSection'

export const metadata: Metadata = {
  title: 'Products — Butler AI, PMS Lite, SOYL Hub & AI Desk',
  description:
    'Explore the SOYL AI ecosystem: Butler AI (the AI concierge for hotels), PMS Lite, the in-room SOYL Hub, and AI Desk — built on one belief, that technology should adapt to people.',
  alternates: { canonical: '/products' },
}

export default function ProductsPage() {
  return (
    <main className="min-h-screen bg-obsidian pt-16 flex flex-col">
      <ProductsHeroSection />
      
      <ProductGridSection />

      {/* Reusing the CTA created during the About phase */}
      <CTAStripSection />
    </main>
  )
}

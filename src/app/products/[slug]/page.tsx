import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { PRODUCTS } from '@/lib/products'
import { SITE } from '@/lib/seo'
import JsonLd from '@/components/seo/JsonLd'
import ProductDetailHero from '@/components/products/ProductDetailHero'
import ProductOverviewSection from '@/components/products/ProductOverviewSection'
import ProductFeaturesSection from '@/components/products/ProductFeaturesSection'
import ProductHowItWorksSection from '@/components/products/ProductHowItWorksSection'
import RelatedProductsSection from '@/components/products/RelatedProductsSection'
import CTAStripSection from '@/components/about/CTAStripSection'
import ButlerFlagship from '@/components/products/butler-flagship/ButlerFlagship'
import SoylHubFlagship from '@/components/products/soyl-hub/SoylHubFlagship'
import AiDeskFlagship from '@/components/products/ai-desk/AiDeskFlagship'
import PmsLiteFlagship from '@/components/products/pms-lite/PmsLiteFlagship'

export async function generateStaticParams() {
  return PRODUCTS.map((product) => ({ slug: product.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const product = PRODUCTS.find((p) => p.slug === slug)
  if (!product) return { title: 'Product Not Found' }
  const title = `${product.name} — ${product.tagline}`
  const url = `/products/${product.slug}`
  return {
    title,
    description: product.description,
    keywords: [product.name, ...product.tags, 'SOYL AI'],
    alternates: { canonical: url },
    openGraph: { title: `${title} | SOYL AI`, description: product.description, url, type: 'website' },
    twitter: { card: 'summary_large_image', title: `${title} | SOYL AI`, description: product.description },
  }
}

// Lowest published monthly price per product (per room for Butler).
const PRICE: Record<string, string> = { 'butler-ai': '199', 'pms-lite': '9999' }

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const product = PRODUCTS.find((p) => p.slug === slug)
  if (!product) return notFound()

  const offer = PRICE[product.slug]
  const productJsonLd: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: product.name,
    ...(product.slug === 'butler-ai' ? { alternateName: 'SOYL Concierge' } : {}),
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    description: product.description,
    url: `${SITE.url}/products/${product.slug}`,
    brand: { '@type': 'Brand', name: SITE.name },
    publisher: { '@type': 'Organization', name: SITE.legalName },
    ...(offer
      ? { offers: { '@type': 'Offer', price: offer, priceCurrency: 'INR', availability: 'https://schema.org/InStock', url: `${SITE.url}/pricing` } }
      : {}),
  }

  // Butler AI, PMS Lite, SOYL Hub and AI Desk get bespoke flagship experiences;
  // anything else falls back to the shared product-detail layout.
  const content =
    product.slug === 'butler-ai' ? <ButlerFlagship /> :
    product.slug === 'soyl-hub' ? <SoylHubFlagship /> :
    product.slug === 'ai-desk' ? <AiDeskFlagship /> :
    product.slug === 'pms-lite' ? <PmsLiteFlagship /> : (
      <main className="min-h-screen bg-obsidian pt-16 flex flex-col">
        <ProductDetailHero product={product} />
        <ProductOverviewSection product={product} />
        <ProductFeaturesSection product={product} />
        <ProductHowItWorksSection product={product} />
        <CTAStripSection />
      </main>
    )

  return (
    <>
      <JsonLd data={productJsonLd} />
      {content}
      <RelatedProductsSection currentSlug={product.slug} />
    </>
  )
}

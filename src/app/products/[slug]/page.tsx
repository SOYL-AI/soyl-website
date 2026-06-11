import { notFound } from 'next/navigation'
import { PRODUCTS } from '@/lib/products'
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
  return PRODUCTS.map((product) => ({
    slug: product.slug,
  }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const product = PRODUCTS.find((p) => p.slug === slug)
  if (!product) return { title: 'Product Not Found' }
  return { title: `${product.name} - SOYL AI` }
}

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const product = PRODUCTS.find((p) => p.slug === slug)
  
  if (!product) return notFound()

  // Butler AI gets a bespoke flagship experience; other products use the
  // shared product-detail layout.
  if (product.slug === 'butler-ai') {
    return (
      <>
        <ButlerFlagship />
        <RelatedProductsSection currentSlug={product.slug} />
      </>
    )
  }

  if (product.slug === 'soyl-hub') {
    return (
      <>
        <SoylHubFlagship />
        <RelatedProductsSection currentSlug={product.slug} />
      </>
    )
  }

  if (product.slug === 'ai-desk') {
    return (
      <>
        <AiDeskFlagship />
        <RelatedProductsSection currentSlug={product.slug} />
      </>
    )
  }

  if (product.slug === 'pms-lite') {
    return (
      <>
        <PmsLiteFlagship />
        <RelatedProductsSection currentSlug={product.slug} />
      </>
    )
  }

  return (
    <main className="min-h-screen bg-obsidian pt-16 flex flex-col">
      <ProductDetailHero product={product} />
      <ProductOverviewSection product={product} />

      <ProductFeaturesSection product={product} />
      <ProductHowItWorksSection product={product} />

      <RelatedProductsSection currentSlug={product.slug} />
      <CTAStripSection />
    </main>
  )
}

import HeroSection      from '@/components/sections/HeroSection'
import SplineHeroSection from '@/components/sections/SplineHeroSection'
import VisionSection    from '@/components/sections/VisionSection'
import AboutSection     from '@/components/sections/AboutSection'
import ProductsSection  from '@/components/sections/ProductsSection'
import HowWeWorkSection from '@/components/sections/HowWeWorkSection'
import LibrarySection   from '@/components/sections/LibrarySection'
import SectionDivider   from '@/components/ui/SectionDivider'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <SplineHeroSection />
      <VisionSection />
      <SectionDivider />
      <AboutSection />
      <SectionDivider />
      <ProductsSection />
      <SectionDivider />
      <HowWeWorkSection />
      <SectionDivider />
      <LibrarySection />
    </>
  )
}

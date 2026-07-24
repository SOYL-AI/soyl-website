'use client'
import { Link } from 'next-view-transitions'
import SectionLabel from '@/components/ui/SectionLabel'
import Button from '@/components/ui/Button'
import { motion, useReducedMotion } from 'framer-motion'
import StaggerContainer from '@/components/motion/StaggerContainer'
import FadeInUp from '@/components/motion/FadeInUp'
import { PRODUCTS } from '@/lib/products'

export default function ProductsSection() {
  const prefersReduced = useReducedMotion()
  return (
    <section className="bg-obsidian py-16 md:py-24">
      <div className="max-w-content mx-auto px-6 lg:px-16">
        <StaggerContainer>
          <FadeInUp><SectionLabel>OUR PRODUCTS</SectionLabel></FadeInUp>
          <FadeInUp>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-soyl-white mb-4">
              One belief. A growing ecosystem.
            </h2>
          </FadeInUp>
          <FadeInUp>
            <p className="text-graphite max-w-3xl mb-12">
              It starts with Butler AI — the guest layer running in real hotels today. Underneath it, PMS Lite runs the property; SOYL Hub brings the intelligence into the room; and AI Desk carries the same philosophy into personal life. Technology that adapts to people.
            </p>
          </FadeInUp>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {PRODUCTS.map(product => (
              <FadeInUp key={product.slug} className="h-full">
                <motion.div
                  whileHover={prefersReduced ? {} : { y: -6, borderColor: 'rgba(175,208,204,0.4)' }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  className="group relative bg-gradient-to-br from-card-bg via-[#0b1316] to-[#06090b] border border-mint/10 rounded-[24px] p-8 flex flex-col gap-6 h-full overflow-hidden shadow-[0_20px_45px_rgba(2,6,8,0.28)]"
                >
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(175,208,204,0.12),transparent_45%)] opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                  <div className="relative z-10 flex flex-col gap-6 h-full">
                    <div className="flex flex-col gap-2">
                      <span className="text-mint/60 font-mono text-[10px] tracking-widest uppercase mb-1">
                        {product.tagline.toUpperCase()}
                      </span>
                      <h3 className="font-heading font-bold text-xl text-soyl-white">{product.name}</h3>
                    </div>
                    <p className="text-graphite text-sm leading-relaxed flex-1">{product.description}</p>
                    <Link href={`/products/${product.slug}`} className="text-mint text-sm inline-flex items-center gap-1 hover:gap-2 transition-all duration-200">
                      Explore {product.shortName} →
                    </Link>
                  </div>
                </motion.div>
              </FadeInUp>
            ))}
          </div>

          <FadeInUp>
            <div className="text-center">
              <Button href="/products">View All Products →</Button>
            </div>
          </FadeInUp>
        </StaggerContainer>
      </div>
    </section>
  )
}

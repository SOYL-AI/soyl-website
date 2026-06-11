import Image from 'next/image'
import { Link } from 'next-view-transitions'
import FadeInUp from '@/components/motion/FadeInUp'
import ScrollHighlightText from '@/components/motion/ScrollHighlightText'
import SoylHubHero from './SoylHubHero'
import SoylHubExplodedSection from './SoylHubExplodedSection'
import { ICON_MAP } from '@/lib/icons'
import { PRODUCTS } from '@/lib/products'

const product = PRODUCTS.find((p) => p.slug === 'soyl-hub')!

// Real product renders (see docs/soyl-hub-image-prompts.md).
const GALLERY = [
  { src: '/images/soyl-hub/hero.png', cap: 'Designed to belong', fit: 'object-cover' },
  { src: '/images/soyl-hub/exploded.png', cap: 'Six considered parts', fit: 'object-contain' },
  { src: '/images/soyl-hub/sensor.png', cap: 'The sensing ring', fit: 'object-cover' },
]

export default function SoylHubFlagship() {
  return (
    <main className="bg-[#F1F4F3] text-obsidian">
      <SoylHubHero subtitle={product.description} />

      {/* Statement — scroll-highlighted, left-aligned */}
      <section className="py-24 md:py-32">
        <div className="max-w-4xl mx-auto px-6 lg:px-16">
          <FadeInUp>
            <p className="text-[#3f6b64] text-xs tracking-[0.24em] uppercase mb-6">The physical layer</p>
          </FadeInUp>
          <ScrollHighlightText
            text="The physical layer of Butler AI. One quiet device that listens, senses the room, and connects guests to everything — voice, service, safety. No app. On-property, so it stays fast and private."
            className="font-heading font-medium text-2xl md:text-4xl leading-snug"
            dim="#AEB6B3"
            bright="#0a1216"
          />
        </div>
      </section>

      {/* Signature moment — scroll-driven exploded view */}
      <SoylHubExplodedSection />

      {/* Features */}
      <section className="py-20 bg-[#FBFCFB] border-y border-obsidian/5">
        <div className="max-w-content mx-auto px-6 lg:px-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {product.features.map((f, i) => {
              const Icon = ICON_MAP[f.icon] ?? ICON_MAP['Sparkles']
              return (
                <FadeInUp key={f.title} delay={i * 0.08}>
                  <div className="h-full bg-white border border-obsidian/8 rounded-3xl p-8 hover:border-[#3f6b64]/30 transition-colors">
                    <div className="w-12 h-12 rounded-xl bg-[#3f6b64]/8 border border-[#3f6b64]/20 flex items-center justify-center text-[#3f6b64] mb-6">
                      <Icon size={22} />
                    </div>
                    <h3 className="font-heading font-bold text-xl text-obsidian mb-2">{f.title}</h3>
                    <p className="text-[#55605c] text-sm leading-relaxed">{f.description}</p>
                  </div>
                </FadeInUp>
              )
            })}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-24 md:py-32">
        <div className="max-w-content mx-auto px-6 lg:px-16">
          <FadeInUp>
            <p className="text-[#3f6b64] text-xs tracking-[0.24em] uppercase mb-3">How it works</p>
            <h2 className="font-heading font-bold text-3xl md:text-5xl text-obsidian mb-14 max-w-2xl leading-tight">
              Place it. Speak to it. The room responds.
            </h2>
          </FadeInUp>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {product.steps.map((s, i) => (
              <FadeInUp key={s.title} delay={i * 0.08}>
                <div className="relative">
                  <span className="font-display font-bold text-[#3f6b64]/25 text-6xl">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="font-heading font-bold text-xl text-obsidian mt-3 mb-2">{s.title}</h3>
                  <p className="text-[#55605c] text-sm leading-relaxed">{s.desc}</p>
                </div>
              </FadeInUp>
            ))}
          </div>
        </div>
      </section>

      {/* Designed as an object — real product photography */}
      <section className="py-20 bg-[#E9EEEC]">
        <div className="max-w-content mx-auto px-6 lg:px-16">
          <FadeInUp>
            <p className="text-[#3f6b64] text-xs tracking-[0.24em] uppercase mb-3">Designed as an object</p>
            <h2 className="font-heading font-bold text-2xl md:text-4xl text-obsidian mb-10 max-w-2xl leading-tight">
              Quiet on the surface. Considered underneath.
            </h2>
          </FadeInUp>

          {/* In-room banner */}
          <FadeInUp>
            <figure className="relative aspect-[16/9] rounded-2xl overflow-hidden border border-obsidian/8 mb-5">
              <Image
                src="/images/soyl-hub/room.png"
                alt="SOYL Hub on a nightstand in a boutique hotel suite at dusk"
                fill
                className="object-cover"
                sizes="(max-width: 1200px) 100vw, 1200px"
              />
            </figure>
          </FadeInUp>

          {/* Product trio */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {GALLERY.map((g, i) => (
              <FadeInUp key={g.src} delay={i * 0.06}>
                <figure>
                  <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-obsidian/8 bg-[#ECEFEE]">
                    <Image src={g.src} alt={g.cap} fill className={g.fit} sizes="(max-width: 768px) 100vw, 33vw" />
                  </div>
                  <figcaption className="text-[#55605c] text-xs mt-3 text-center">{g.cap}</figcaption>
                </figure>
              </FadeInUp>
            ))}
          </div>
        </div>
      </section>

      {/* CTA — dark close */}
      <section className="bg-obsidian py-24 md:py-32">
        <div className="max-w-content mx-auto px-6 lg:px-16 text-center">
          <FadeInUp>
            <h2 className="font-display font-bold text-soyl-white leading-tight mb-6" style={{ fontSize: 'clamp(32px, 4.5vw, 60px)' }}>
              Put intelligence in every room.
            </h2>
            <p className="text-graphite text-lg max-w-xl mx-auto mb-10">
              SOYL Hub is in development. Talk to us about a pilot and shape what the room becomes.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/contact?product=soyl-hub" className="inline-flex items-center gap-2 px-7 py-3.5 rounded text-sm tracking-wide bg-mint text-obsidian font-semibold hover:bg-mint/90 transition-all duration-200">
                Talk to us →
              </Link>
              <Link href="/products/butler-ai" className="inline-flex items-center gap-2 px-7 py-3.5 rounded text-sm tracking-wide border border-graphite text-soyl-white hover:border-mint hover:text-mint transition-all duration-200">
                See Butler AI →
              </Link>
            </div>
          </FadeInUp>
        </div>
      </section>
    </main>
  )
}

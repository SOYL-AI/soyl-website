import { Link } from 'next-view-transitions'
import FadeInUp from '@/components/motion/FadeInUp'
import ScrollHighlightText from '@/components/motion/ScrollHighlightText'
import SectionLabel from '@/components/ui/SectionLabel'
import { ConsoleShot } from '@/components/products/butler-flagship/Screenshots'
import { ICON_MAP } from '@/lib/icons'
import { PRODUCTS } from '@/lib/products'
import { PMS_LITE } from '@/lib/pricing'

const product = PRODUCTS.find((p) => p.slug === 'pms-lite')!

export default function PmsLiteFlagship() {
  return (
    <main className="bg-obsidian">
      {/* Hero */}
      <section className="pt-32 pb-16 hero-grid-overlay relative">
        <div className="max-w-content mx-auto px-6 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <FadeInUp>
              <SectionLabel>PMS Lite · The property backbone</SectionLabel>
              <h1 className="font-display font-bold text-soyl-white leading-[1.04] mt-2 mb-6" style={{ fontSize: 'clamp(40px, 6vw, 84px)' }}>
                The property system, reimagined.
              </h1>
              <p className="text-graphite text-lg max-w-xl leading-relaxed mb-9">{product.description}</p>
              <div className="flex flex-wrap gap-4">
                <Link href="/contact?product=pms-lite" className="inline-flex items-center gap-2 px-7 py-3.5 rounded text-sm tracking-wide bg-mint text-obsidian font-semibold hover:bg-mint/90 transition-all duration-200">
                  Book a demo →
                </Link>
                <Link href="/pricing" className="inline-flex items-center gap-2 px-7 py-3.5 rounded text-sm tracking-wide border border-graphite text-soyl-white hover:border-mint hover:text-mint transition-all duration-200">
                  See pricing →
                </Link>
              </div>
            </FadeInUp>
            <FadeInUp delay={0.15}>
              <ConsoleShot src="/images/butler/ops-rooms.png" alt="PMS Lite room map — occupancy, vacancy, and cleaning status by floor" label="PMS Lite · Room map" priority />
            </FadeInUp>
          </div>
        </div>
      </section>

      {/* Statement — scroll-highlighted, left-aligned */}
      <section className="py-24 md:py-32 border-y border-mint/5">
        <div className="max-w-4xl mx-auto px-6 lg:px-16">
          <ScrollHighlightText
            text="The operational foundation underneath a great stay. Front desk, folios, revenue, night audit — one fast, clean system any hotel runs from day one. A flat fee, no per-seat surprises, and it speaks Butler natively."
            className="font-heading font-medium text-2xl md:text-4xl leading-snug"
            dim="#5b625f"
            bright="#F8FCFD"
          />
        </div>
      </section>

      {/* Screenshot showcase */}
      <section className="py-20">
        <div className="max-w-content mx-auto px-6 lg:px-16 flex flex-col gap-6">
          <FadeInUp>
            <ConsoleShot src="/images/butler/ops-tasks-dark.png" alt="PMS Lite operations — tasks routed and tracked across departments" label="PMS Lite · Operations" />
          </FadeInUp>
          <FadeInUp delay={0.08}>
            <ConsoleShot src="/images/butler/ops-tasks-created.png" alt="Requests and tasks created and assigned to the right team" label="PMS Lite · Tasks & assignment" />
          </FadeInUp>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-elevated border-y border-mint/5">
        <div className="max-w-content mx-auto px-6 lg:px-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {product.features.map((f, i) => {
              const Icon = ICON_MAP[f.icon] ?? ICON_MAP['Zap']
              return (
                <FadeInUp key={f.title} delay={i * 0.08}>
                  <div className="h-full bg-obsidian/40 border border-mint/10 rounded-2xl p-8 hover:border-mint/30 transition-colors">
                    <div className="w-11 h-11 rounded-lg bg-mint/5 border border-mint/20 flex items-center justify-center text-mint mb-5">
                      <Icon size={20} />
                    </div>
                    <h3 className="font-heading font-bold text-lg text-soyl-white mb-2">{f.title}</h3>
                    <p className="text-graphite text-sm leading-relaxed">{f.description}</p>
                  </div>
                </FadeInUp>
              )
            })}
          </div>
        </div>
      </section>

      {/* Pairs with Butler */}
      <section className="py-24 md:py-32">
        <div className="max-w-3xl mx-auto px-6 lg:px-16 text-center">
          <FadeInUp>
            <p className="text-mint text-xs tracking-[0.24em] uppercase mb-5">One stack</p>
            <h2 className="font-display font-bold text-soyl-white leading-tight mb-6" style={{ fontSize: 'clamp(30px, 4.5vw, 56px)' }}>
              It speaks Butler natively.
            </h2>
            <p className="text-graphite text-lg leading-relaxed mb-8">
              The guest layer and the operations layer finally share one source of truth. Requests Butler takes become tasks in PMS Lite; charges land on the right folio — no double entry, no glue code.
            </p>
            <Link href="/products/butler-ai" className="text-mint text-sm inline-flex items-center gap-1 hover:gap-2 transition-all link-underline">
              See Butler AI →
            </Link>
          </FadeInUp>
        </div>
      </section>

      {/* Pricing teaser + CTA */}
      <section className="bg-elevated py-24 md:py-32 border-t border-mint/5">
        <div className="max-w-content mx-auto px-6 lg:px-16 text-center">
          <FadeInUp>
            <div className="flex items-baseline justify-center gap-2 mb-4">
              <span className="font-display font-bold text-5xl md:text-6xl text-soyl-white">{PMS_LITE.price}</span>
              <span className="text-graphite">{PMS_LITE.unit}</span>
            </div>
            <p className="text-graphite mb-10 max-w-lg mx-auto">A flat fee for any size of hotel. Run the desk today — no migration project, no per-seat surprises.</p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/pricing" className="inline-flex items-center gap-2 px-7 py-3.5 rounded text-sm tracking-wide bg-mint text-obsidian font-semibold hover:bg-mint/90 transition-all duration-200">
                See full pricing →
              </Link>
              <Link href="/contact?product=pms-lite" className="inline-flex items-center gap-2 px-7 py-3.5 rounded text-sm tracking-wide border border-graphite text-soyl-white hover:border-mint hover:text-mint transition-all duration-200">
                Book a demo →
              </Link>
            </div>
          </FadeInUp>
        </div>
      </section>
    </main>
  )
}

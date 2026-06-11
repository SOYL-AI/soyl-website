'use client'
import { motion, useReducedMotion } from 'framer-motion'
import { Link } from 'next-view-transitions'
import FadeInUp from '@/components/motion/FadeInUp'
import ScrollHighlightText from '@/components/motion/ScrollHighlightText'
import AiDeskGraphSection from './AiDeskGraphSection'
import { ICON_MAP } from '@/lib/icons'
import { PRODUCTS } from '@/lib/products'

const product = PRODUCTS.find((p) => p.slug === 'ai-desk')!

const RENDER_SLOTS = [
  { label: 'The appliance', note: 'A quiet device on a desk' },
  { label: 'On your desk', note: 'Warm home-office scene' },
  { label: 'Private by design', note: 'Closed, owned, local' },
]

export default function AiDeskFlagship() {
  const prefersReduced = useReducedMotion()
  const initial = { opacity: prefersReduced ? 1 : 0, y: prefersReduced ? 0 : 24 }
  const animate = { opacity: 1, y: 0 }

  return (
    <main className="bg-obsidian">
      {/* Hero — type-forward, confident, minimal */}
      <section className="pt-36 pb-20 md:pt-44 md:pb-28">
        <div className="max-w-content mx-auto px-6 lg:px-16">
          <motion.p initial={initial} animate={animate} transition={{ duration: 0.5 }} className="text-mint text-xs tracking-[0.26em] uppercase mb-8">
            AI Desk · The future
          </motion.p>
          <motion.h1
            initial={initial}
            animate={animate}
            transition={{ delay: prefersReduced ? 0 : 0.12, duration: 0.6 }}
            className="font-display font-bold text-soyl-white leading-[1.02] max-w-4xl"
            style={{ fontSize: 'clamp(44px, 8vw, 120px)' }}
          >
            Your life, understood.
          </motion.h1>
          <motion.p initial={initial} animate={animate} transition={{ delay: prefersReduced ? 0 : 0.28, duration: 0.5 }} className="text-graphite text-lg md:text-xl max-w-2xl leading-relaxed mt-8">
            {product.description}
          </motion.p>
          <motion.div initial={initial} animate={animate} transition={{ delay: prefersReduced ? 0 : 0.42, duration: 0.5 }} className="flex flex-wrap gap-4 mt-10">
            <Link href="/contact?product=ai-desk" className="inline-flex items-center gap-2 px-7 py-3.5 rounded text-sm tracking-wide bg-mint text-obsidian font-semibold hover:bg-mint/90 transition-all duration-200">
              Join early access →
            </Link>
            <Link href="/about" className="inline-flex items-center gap-2 px-7 py-3.5 rounded text-sm tracking-wide border border-graphite text-soyl-white hover:border-mint hover:text-mint transition-all duration-200">
              The philosophy →
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Living knowledge graph — the centerpiece */}
      <AiDeskGraphSection />

      {/* Statement — scroll-highlighted, left-aligned */}
      <section className="py-24 md:py-32">
        <div className="max-w-4xl mx-auto px-6 lg:px-16">
          <ScrollHighlightText
            text="The SOYL philosophy, made personal — intelligence that adapts to you. It weaves your files, conversations, and context into a living memory on hardware you own, and reasons over it like someone who truly knows you."
            className="font-heading font-medium text-2xl md:text-4xl leading-snug"
            dim="#5b625f"
            bright="#F8FCFD"
          />
        </div>
      </section>

      {/* Principles */}
      <section className="py-20 border-y border-mint/5 bg-elevated">
        <div className="max-w-content mx-auto px-6 lg:px-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {product.features.map((f, i) => {
              const Icon = ICON_MAP[f.icon] ?? ICON_MAP['Brain']
              return (
                <FadeInUp key={f.title} delay={i * 0.08}>
                  <div className="h-full bg-mint/[0.02] border border-mint/10 rounded-2xl p-8 hover:border-mint/30 transition-colors">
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

      {/* Privacy line */}
      <section className="py-24 md:py-32">
        <div className="max-w-3xl mx-auto px-6 lg:px-16 text-center">
          <FadeInUp>
            <p className="text-mint text-xs tracking-[0.26em] uppercase mb-5">Yours, privately</p>
            <h2 className="font-display font-bold text-soyl-white leading-tight mb-6" style={{ fontSize: 'clamp(30px, 4.5vw, 60px)' }}>
              It runs on hardware you own.
            </h2>
            <p className="text-graphite text-lg leading-relaxed">
              No cloud account holding your life hostage. AI Desk indexes and reasons over your context locally — the more it understands, the more it disappears into the background of your day.
            </p>
          </FadeInUp>

          {/* Render slots (see docs/ai-desk-image-prompts.md) */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mt-14">
            {RENDER_SLOTS.map((slot, i) => (
              <FadeInUp key={slot.label} delay={i * 0.06}>
                <div className="aspect-[4/3] rounded-2xl bg-card-bg border border-mint/10 flex flex-col items-center justify-center text-center p-6 relative">
                  <div className="w-10 h-10 rounded-lg bg-mint/8 border border-mint/20 mb-3" />
                  <span className="font-heading font-semibold text-soyl-white text-sm">{slot.label}</span>
                  <span className="text-graphite text-xs mt-1">{slot.note}</span>
                  <span className="absolute top-3 right-3 text-[9px] font-mono uppercase tracking-widest text-mint/60 border border-mint/20 rounded-full px-2 py-0.5">render</span>
                </div>
              </FadeInUp>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-obsidian pb-32">
        <div className="max-w-content mx-auto px-6 lg:px-16 text-center">
          <FadeInUp>
            <h2 className="font-display font-bold text-soyl-white leading-tight mb-6" style={{ fontSize: 'clamp(30px, 4.5vw, 56px)' }}>
              Be first to live with it.
            </h2>
            <p className="text-graphite text-lg max-w-xl mx-auto mb-10">
              AI Desk is in research. Join the early-access list and help shape personal intelligence you actually own.
            </p>
            <Link href="/contact?product=ai-desk" className="inline-flex items-center gap-2 px-7 py-3.5 rounded text-sm tracking-wide bg-mint text-obsidian font-semibold hover:bg-mint/90 transition-all duration-200">
              Join early access →
            </Link>
          </FadeInUp>
        </div>
      </section>
    </main>
  )
}

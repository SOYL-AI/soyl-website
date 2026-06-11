import type { Metadata } from 'next'
import { Link } from 'next-view-transitions'
import { Check, Minus } from 'lucide-react'
import SectionLabel from '@/components/ui/SectionLabel'
import FadeInUp from '@/components/motion/FadeInUp'
import Button from '@/components/ui/Button'
import { cn } from '@/lib/utils'
import {
  BUTLER_TIERS,
  BUTLER_FEATURES,
  BUTLER_EXAMPLES,
  PMS_LITE,
  BUNDLES,
  FUTURE_PRICING,
  PRICING_TERMS,
} from '@/lib/pricing'

export const metadata: Metadata = {
  title: 'Pricing',
  description: 'Transparent pricing for the SOYL AI ecosystem — Butler AI per room, PMS Lite flat fee, and bundle examples.',
}

// Renders a matrix cell: yes → check, no → dash, otherwise the text label.
function Cell({ value }: { value: string }) {
  if (value === 'yes') return <Check size={16} className="text-mint mx-auto" />
  if (value === 'no') return <Minus size={16} className="text-graphite/40 mx-auto" />
  return <span className="text-graphite text-xs">{value}</span>
}

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-obsidian pt-32 pb-28">
      <div className="max-w-content mx-auto px-6 lg:px-16">
        {/* Hero */}
        <FadeInUp>
          <SectionLabel>Pricing</SectionLabel>
          <h1 className="font-display font-bold text-soyl-white leading-[1.05] mt-2 mb-6" style={{ fontSize: 'clamp(40px, 6vw, 84px)' }}>
            Priced for real hotels.
          </h1>
          <p className="text-graphite text-lg max-w-2xl leading-relaxed">
            Two independent subscriptions. Take Butler AI on its own, PMS Lite on its own, or both together. Every hotel starts with a month free.
          </p>
        </FadeInUp>

        {/* Butler AI tiers */}
        <section className="mt-20">
          <FadeInUp>
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-soyl-white mb-1">Butler AI</h2>
            <p className="text-graphite mb-8">Priced per room, per month. 1 month free, then a 3-month prepaid plan.</p>
          </FadeInUp>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {BUTLER_TIERS.map((tier, i) => (
              <FadeInUp key={tier.name} delay={i * 0.06}>
                <div
                  className={cn(
                    'relative h-full rounded-3xl p-8 flex flex-col border',
                    tier.highlight ? 'bg-mint/[0.06] border-mint/40 shadow-[0_20px_60px_rgba(175,208,204,0.08)]' : 'bg-card-bg border-mint/12',
                  )}
                >
                  {tier.highlight && (
                    <span className="absolute -top-3 left-8 bg-mint text-obsidian text-[10px] font-mono uppercase tracking-widest px-3 py-1 rounded-full">
                      Most popular
                    </span>
                  )}
                  <h3 className="font-heading font-bold text-xl text-soyl-white mb-1">{tier.name}</h3>
                  <p className="text-graphite text-sm mb-6 min-h-[2.5rem]">{tier.best}</p>
                  <div className="flex items-baseline gap-1 mb-6">
                    <span className="font-display font-bold text-4xl text-soyl-white">{tier.price}</span>
                    <span className="text-graphite text-sm">/ room / month</span>
                  </div>
                  <Link
                    href="/contact?product=butler-ai"
                    className={cn(
                      'text-center text-sm tracking-wide rounded py-3 mt-auto transition-all duration-200',
                      tier.highlight ? 'bg-mint text-obsidian font-semibold hover:bg-mint/90' : 'border border-mint/40 text-mint hover:bg-mint hover:text-obsidian',
                    )}
                  >
                    Start free trial →
                  </Link>
                </div>
              </FadeInUp>
            ))}
          </div>
        </section>

        {/* Feature comparison */}
        <section className="mt-16">
          <FadeInUp>
            <div className="overflow-x-auto rounded-2xl border border-mint/10">
              <table className="w-full min-w-[640px] text-sm">
                <thead>
                  <tr className="border-b border-mint/10">
                    <th className="text-left font-heading font-semibold text-soyl-white px-5 py-4">Feature</th>
                    {BUTLER_TIERS.map((t) => (
                      <th key={t.name} className={cn('px-5 py-4 text-center font-heading font-semibold', t.highlight ? 'text-mint' : 'text-soyl-white')}>
                        {t.name}<span className="block text-graphite text-xs font-body font-normal">{t.price}</span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {BUTLER_FEATURES.map((row, i) => (
                    <tr key={row.feature} className={cn('border-b border-mint/8 last:border-0', i % 2 === 1 && 'bg-mint/[0.015]')}>
                      <td className="text-graphite px-5 py-3">{row.feature}</td>
                      {row.values.map((v, j) => (
                        <td key={j} className="px-5 py-3 text-center"><Cell value={v} /></td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </FadeInUp>
        </section>

        {/* Example monthly cost */}
        <section className="mt-10">
          <FadeInUp>
            <p className="text-graphite text-sm mb-3">Example monthly cost (Butler AI only):</p>
            <div className="overflow-x-auto rounded-2xl border border-mint/10">
              <table className="w-full min-w-[480px] text-sm">
                <thead>
                  <tr className="border-b border-mint/10 text-graphite">
                    <th className="text-left px-5 py-3 font-medium">Rooms</th>
                    <th className="text-left px-5 py-3 font-medium">Starter</th>
                    <th className="text-left px-5 py-3 font-medium">Core</th>
                    <th className="text-left px-5 py-3 font-medium text-mint">Butler</th>
                  </tr>
                </thead>
                <tbody>
                  {BUTLER_EXAMPLES.map((r) => (
                    <tr key={r.rooms} className="border-b border-mint/8 last:border-0">
                      <td className="px-5 py-3 text-soyl-white">{r.rooms}</td>
                      <td className="px-5 py-3 text-graphite font-mono">{r.starter}</td>
                      <td className="px-5 py-3 text-graphite font-mono">{r.core}</td>
                      <td className="px-5 py-3 text-mint font-mono">{r.butler}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </FadeInUp>
        </section>

        {/* PMS Lite */}
        <section className="mt-20">
          <FadeInUp>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center bg-elevated border border-mint/10 rounded-3xl p-8 md:p-10">
              <div>
                <h2 className="font-heading font-bold text-2xl md:text-3xl text-soyl-white mb-2">PMS Lite</h2>
                <div className="flex items-baseline gap-1 mb-3">
                  <span className="font-display font-bold text-5xl text-soyl-white">{PMS_LITE.price}</span>
                  <span className="text-graphite">{PMS_LITE.unit}</span>
                </div>
                <p className="text-graphite text-sm mb-6 max-w-md">{PMS_LITE.note}</p>
                <div className="inline-flex items-center gap-2 text-xs text-graphite border border-mint/15 rounded-full px-4 py-2">
                  <span className="text-mint">+</span> {PMS_LITE.addon.label} · <span className="text-soyl-white">{PMS_LITE.addon.price}</span>
                  <span className="text-graphite/50">({PMS_LITE.addon.note})</span>
                </div>
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
                {PMS_LITE.includes.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm">
                    <Check size={15} className="text-mint mt-0.5 shrink-0" />
                    <span className="text-graphite">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </FadeInUp>
        </section>

        {/* Bundles */}
        <section className="mt-16">
          <FadeInUp>
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-soyl-white mb-1">Butler + PMS Lite</h2>
            <p className="text-graphite mb-6">The complete stack — guest layer and property backbone, together.</p>
            <div className="overflow-x-auto rounded-2xl border border-mint/10">
              <table className="w-full min-w-[520px] text-sm">
                <thead>
                  <tr className="border-b border-mint/10 text-graphite">
                    <th className="text-left px-5 py-3 font-medium">Rooms</th>
                    <th className="text-left px-5 py-3 font-medium">Butler AI</th>
                    <th className="text-left px-5 py-3 font-medium">PMS Lite</th>
                    <th className="text-left px-5 py-3 font-medium text-mint">Total / month</th>
                  </tr>
                </thead>
                <tbody>
                  {BUNDLES.map((r) => (
                    <tr key={r.rooms} className="border-b border-mint/8 last:border-0">
                      <td className="px-5 py-3 text-soyl-white">{r.rooms}</td>
                      <td className="px-5 py-3 text-graphite font-mono">{r.butler}</td>
                      <td className="px-5 py-3 text-graphite font-mono">{r.pms}</td>
                      <td className="px-5 py-3 text-mint font-mono">{r.total}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </FadeInUp>
        </section>

        {/* Future products */}
        <section className="mt-20">
          <FadeInUp>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {FUTURE_PRICING.map((f) => (
                <div key={f.name} className="bg-card-bg border border-mint/10 rounded-2xl p-7">
                  <div className="flex items-baseline justify-between mb-2">
                    <h3 className="font-heading font-bold text-lg text-soyl-white">{f.name}</h3>
                    <span className="text-mint/70 text-[10px] font-mono uppercase tracking-widest">{f.tagline}</span>
                  </div>
                  <p className="text-graphite text-sm leading-relaxed">{f.note}</p>
                </div>
              ))}
            </div>
          </FadeInUp>
        </section>

        {/* Terms */}
        <section className="mt-16 border-t border-mint/10 pt-10">
          <FadeInUp>
            <h2 className="text-soyl-white text-xs font-bold tracking-widest uppercase mb-5">Terms &amp; notes</h2>
            <ul className="space-y-2.5 max-w-3xl">
              {PRICING_TERMS.map((t) => (
                <li key={t} className="flex items-start gap-3 text-graphite text-sm leading-relaxed">
                  <span className="text-mint/50 mt-1.5 w-1 h-1 rounded-full bg-mint/50 shrink-0" />
                  {t}
                </li>
              ))}
            </ul>
          </FadeInUp>
        </section>

        {/* CTA */}
        <FadeInUp>
          <div className="mt-16 text-center">
            <Button href="/contact?product=butler-ai">Book a demo →</Button>
          </div>
        </FadeInUp>
      </div>
    </main>
  )
}

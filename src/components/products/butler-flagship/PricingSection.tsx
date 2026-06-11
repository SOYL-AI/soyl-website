'use client'
import { motion, useReducedMotion } from 'framer-motion'
import { Link } from 'next-view-transitions'
import { cn } from '@/lib/utils'
import SectionLabel from '@/components/ui/SectionLabel'
import FadeInUp from '@/components/motion/FadeInUp'
import { BUTLER } from '@/lib/butler'

export default function PricingSection() {
  const prefersReduced = useReducedMotion()
  const { pricing } = BUTLER

  return (
    <section className="bg-obsidian py-24 md:py-32 border-b border-mint/5">
      <div className="max-w-content mx-auto px-6 lg:px-16">
        <FadeInUp>
          <div className="text-center flex flex-col items-center mb-14">
            <SectionLabel className="justify-center">{pricing.eyebrow}</SectionLabel>
            <h2 className="font-heading font-bold text-3xl md:text-5xl text-soyl-white mt-2">{pricing.title}</h2>
          </div>
        </FadeInUp>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {pricing.plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: prefersReduced ? 1 : 0, y: prefersReduced ? 0 : 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: prefersReduced ? 0 : i * 0.1, duration: 0.5 }}
              className={cn(
                'relative rounded-3xl p-8 flex flex-col border',
                plan.highlight
                  ? 'bg-mint/[0.06] border-mint/40 shadow-[0_20px_60px_rgba(175,208,204,0.08)]'
                  : 'bg-card-bg border-mint/12',
              )}
            >
              {plan.highlight && (
                <span className="absolute -top-3 left-8 bg-mint text-obsidian text-[10px] font-mono uppercase tracking-widest px-3 py-1 rounded-full">
                  Most popular
                </span>
              )}
              <h3 className="font-heading font-bold text-xl text-soyl-white mb-1">{plan.name}</h3>
              <p className="text-graphite text-sm mb-6 min-h-[2.5rem]">{plan.desc}</p>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="font-display font-bold text-4xl text-soyl-white">{plan.price}</span>
                <span className="text-graphite text-sm">{plan.unit}</span>
              </div>
              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm">
                    <span className="text-mint mt-0.5">✓</span>
                    <span className="text-graphite">{f}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/contact?product=butler-ai"
                className={cn(
                  'text-center text-sm tracking-wide rounded py-3 transition-all duration-200',
                  plan.highlight
                    ? 'bg-mint text-obsidian font-semibold hover:bg-mint/90'
                    : 'border border-mint/40 text-mint hover:bg-mint hover:text-obsidian',
                )}
              >
                Book a demo →
              </Link>
            </motion.div>
          ))}
        </div>

        <FadeInUp>
          <p className="text-center text-graphite text-sm mt-10">
            {pricing.pmsModule} <span className="text-soyl-white">{pricing.note}</span>
          </p>
        </FadeInUp>
      </div>
    </section>
  )
}

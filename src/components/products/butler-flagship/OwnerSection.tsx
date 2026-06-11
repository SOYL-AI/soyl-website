'use client'
import { motion, useReducedMotion } from 'framer-motion'
import SectionLabel from '@/components/ui/SectionLabel'
import FadeInUp from '@/components/motion/FadeInUp'
import { ICON_MAP } from '@/lib/icons'
import { BUTLER } from '@/lib/butler'

export default function OwnerSection() {
  const prefersReduced = useReducedMotion()
  const { owner } = BUTLER

  return (
    <section className="bg-obsidian py-24 md:py-32 border-b border-mint/5">
      <div className="max-w-content mx-auto px-6 lg:px-16">
        <FadeInUp>
          <SectionLabel>{owner.eyebrow}</SectionLabel>
          <h2 className="font-heading font-bold text-3xl md:text-5xl text-soyl-white mt-2 mb-4 max-w-3xl leading-tight">{owner.title}</h2>
          <p className="text-graphite max-w-2xl mb-14 text-lg">{owner.body}</p>
        </FadeInUp>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {owner.capabilities.map((c, i) => {
            const Icon = ICON_MAP[c.icon] ?? ICON_MAP['Globe']
            return (
              <motion.div
                key={c.title}
                initial={{ opacity: prefersReduced ? 1 : 0, y: prefersReduced ? 0 : 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ delay: prefersReduced ? 0 : (i % 4) * 0.07, duration: 0.45 }}
                className="group bg-mint/[0.02] border border-mint/10 rounded-2xl p-6 hover:border-mint/30 transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-lg bg-mint/5 border border-mint/20 flex items-center justify-center text-mint mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Icon size={18} />
                </div>
                <h3 className="font-heading font-semibold text-base text-soyl-white mb-1.5">{c.title}</h3>
                <p className="text-graphite text-xs leading-relaxed">{c.desc}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

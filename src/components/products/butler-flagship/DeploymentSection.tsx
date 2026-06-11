'use client'
import { motion, useReducedMotion } from 'framer-motion'
import SectionLabel from '@/components/ui/SectionLabel'
import FadeInUp from '@/components/motion/FadeInUp'
import { BUTLER } from '@/lib/butler'

export default function DeploymentSection() {
  const prefersReduced = useReducedMotion()
  const { deployment } = BUTLER

  return (
    <section className="bg-elevated py-24 md:py-32 border-b border-mint/5">
      <div className="max-w-content mx-auto px-6 lg:px-16">
        <FadeInUp>
          <SectionLabel>{deployment.eyebrow}</SectionLabel>
          <h2 className="font-heading font-bold text-3xl md:text-5xl text-soyl-white mt-2 mb-14 leading-tight">{deployment.title}</h2>
        </FadeInUp>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {deployment.modes.map((m, i) => (
            <motion.div
              key={m.name}
              initial={{ opacity: prefersReduced ? 1 : 0, y: prefersReduced ? 0 : 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: prefersReduced ? 0 : i * 0.1, duration: 0.5 }}
              className="relative bg-obsidian/40 border border-mint/12 rounded-2xl p-8 hover:border-mint/30 transition-all duration-300 flex flex-col"
            >
              <span className="font-display text-mint/30 text-5xl font-bold mb-6">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="font-heading font-bold text-xl text-soyl-white mb-1">{m.name}</h3>
              <span className="text-mint text-xs font-mono uppercase tracking-widest mb-4">{m.tagline}</span>
              <p className="text-graphite text-sm leading-relaxed">{m.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

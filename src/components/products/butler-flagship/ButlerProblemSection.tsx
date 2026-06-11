'use client'
import { motion, useReducedMotion } from 'framer-motion'
import SectionLabel from '@/components/ui/SectionLabel'
import FadeInUp from '@/components/motion/FadeInUp'
import { BUTLER } from '@/lib/butler'

export default function ButlerProblemSection() {
  const prefersReduced = useReducedMotion()
  const { problem } = BUTLER

  return (
    <section className="bg-obsidian py-24 md:py-32 border-b border-mint/5">
      <div className="max-w-content mx-auto px-6 lg:px-16">
        <FadeInUp>
          <SectionLabel>{problem.eyebrow}</SectionLabel>
          <h2 className="font-heading font-bold text-3xl md:text-5xl text-soyl-white mt-2 mb-14 max-w-3xl leading-tight">
            {problem.title}
          </h2>
        </FadeInUp>

        {/* Column headers */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px mb-px">
          <div className="px-6 py-3">
            <span className="text-graphite text-xs font-mono uppercase tracking-widest">Today</span>
          </div>
          <div className="px-6 py-3">
            <span className="text-mint text-xs font-mono uppercase tracking-widest">With Butler AI</span>
          </div>
        </div>

        <div className="rounded-2xl overflow-hidden border border-mint/10">
          {problem.rows.map((row, i) => (
            <motion.div
              key={i}
              initial={{ opacity: prefersReduced ? 1 : 0, y: prefersReduced ? 0 : 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: prefersReduced ? 0 : i * 0.06, duration: 0.5 }}
              className="grid grid-cols-1 md:grid-cols-2 border-b border-mint/8 last:border-b-0"
            >
              <div className="px-6 py-6 bg-graphite/[0.04] flex items-start gap-3 border-b md:border-b-0 md:border-r border-mint/8">
                <span className="text-graphite/50 mt-1 shrink-0">✕</span>
                <p className="text-graphite text-sm leading-relaxed">{row.before}</p>
              </div>
              <div className="px-6 py-6 bg-mint/[0.03] flex items-start gap-3">
                <span className="text-mint mt-1 shrink-0">✓</span>
                <p className="text-soyl-white text-sm leading-relaxed">{row.after}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

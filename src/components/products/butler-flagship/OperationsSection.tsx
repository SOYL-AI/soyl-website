'use client'
import { motion, useReducedMotion } from 'framer-motion'
import SectionLabel from '@/components/ui/SectionLabel'
import FadeInUp from '@/components/motion/FadeInUp'
import { ConsoleShot } from './Screenshots'
import { ICON_MAP } from '@/lib/icons'
import { BUTLER } from '@/lib/butler'

export default function OperationsSection() {
  const prefersReduced = useReducedMotion()
  const { ops } = BUTLER

  return (
    <section className="bg-obsidian py-24 md:py-32 border-b border-mint/5">
      <div className="max-w-content mx-auto px-6 lg:px-16">
        <FadeInUp>
          <SectionLabel>{ops.eyebrow}</SectionLabel>
          <h2 className="font-heading font-bold text-3xl md:text-5xl text-soyl-white mt-2 mb-4 max-w-3xl leading-tight">{ops.title}</h2>
          <p className="text-graphite max-w-2xl mb-12 text-lg">{ops.body}</p>
        </FadeInUp>

        {/* Real product — the operations console (Staff tasks) */}
        <FadeInUp>
          <ConsoleShot
            src="/images/butler/ops-tasks-dark.png"
            alt="Operations console — AI-routed staff tasks with live status, departments, and assignment"
            label="Operations console · Staff tasks"
          />
        </FadeInUp>

        {/* Supporting views */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          <FadeInUp>
            <ConsoleShot
              src="/images/butler/ops-rooms.png"
              alt="Live room map — occupancy, vacancy, and cleaning status by floor"
              label="Live room map"
            />
          </FadeInUp>
          <FadeInUp delay={0.08}>
            <ConsoleShot
              src="/images/butler/ops-tasks-created.png"
              alt="Guest requests arriving as tracked tasks, routed to housekeeping"
              label="Requests → tracked tasks"
            />
          </FadeInUp>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mt-12">
          {ops.capabilities.map((c, i) => {
            const Icon = ICON_MAP[c.icon] ?? ICON_MAP['Zap']
            return (
              <motion.div
                key={c.title}
                initial={{ opacity: prefersReduced ? 1 : 0, y: prefersReduced ? 0 : 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ delay: prefersReduced ? 0 : (i % 5) * 0.06, duration: 0.45 }}
                className="bg-mint/[0.02] border border-mint/10 rounded-2xl p-5 hover:border-mint/30 transition-all duration-300"
              >
                <span className="text-mint block mb-3"><Icon size={18} /></span>
                <h3 className="font-heading font-semibold text-sm text-soyl-white mb-1.5">{c.title}</h3>
                <p className="text-graphite text-xs leading-relaxed">{c.desc}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

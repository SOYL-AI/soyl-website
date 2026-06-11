'use client'
import { motion, useReducedMotion } from 'framer-motion'
import SectionLabel from '@/components/ui/SectionLabel'
import FadeInUp from '@/components/motion/FadeInUp'
import { BUTLER } from '@/lib/butler'

export default function PmsSection() {
  const prefersReduced = useReducedMotion()
  const { pms } = BUTLER

  return (
    <section className="bg-elevated py-24 md:py-32 border-b border-mint/5">
      <div className="max-w-content mx-auto px-6 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          <FadeInUp>
            <SectionLabel>{pms.eyebrow}</SectionLabel>
            <h2 className="font-heading font-bold text-3xl md:text-5xl text-soyl-white mt-2 mb-5 leading-tight">{pms.title}</h2>
            <p className="text-graphite text-lg mb-8 max-w-xl">{pms.body}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {pms.pillars.map((p) => (
                <div key={p.title} className="bg-obsidian/40 border border-mint/12 rounded-2xl p-5">
                  <h3 className="font-heading font-semibold text-mint text-base mb-1.5">{p.title}</h3>
                  <p className="text-graphite text-sm leading-relaxed">{p.desc}</p>
                </div>
              ))}
            </div>
          </FadeInUp>

          {/* Sync diagram */}
          <FadeInUp>
            <div className="bg-card-bg border border-mint/12 rounded-3xl p-8 shadow-[0_20px_60px_rgba(0,0,0,0.4)]">
              <div className="flex items-center justify-between mb-8">
                <div className="text-center flex-1">
                  <div className="font-display font-bold text-soyl-white text-lg">Butler AI</div>
                  <span className="text-graphite text-[10px] uppercase tracking-widest">Guest layer</span>
                </div>
                <div className="flex flex-col items-center px-4">
                  <span className="text-mint text-lg">⇄</span>
                  <span className="text-mint/60 text-[9px] font-mono uppercase tracking-widest mt-1">2-way</span>
                </div>
                <div className="text-center flex-1">
                  <div className="font-display font-bold text-soyl-white text-lg">MEWS</div>
                  <span className="text-graphite text-[10px] uppercase tracking-widest">Your PMS</span>
                </div>
              </div>
              <div className="space-y-2.5">
                {pms.points.map((pt, i) => (
                  <motion.div
                    key={pt}
                    initial={{ opacity: prefersReduced ? 1 : 0, x: prefersReduced ? 0 : -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: prefersReduced ? 0 : i * 0.08, duration: 0.4 }}
                    className="flex items-center gap-3 bg-mint/[0.03] border border-mint/10 rounded-xl px-4 py-3"
                  >
                    <span className="text-mint">✓</span>
                    <span className="text-soyl-white text-sm">{pt}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </FadeInUp>
        </div>
      </div>
    </section>
  )
}

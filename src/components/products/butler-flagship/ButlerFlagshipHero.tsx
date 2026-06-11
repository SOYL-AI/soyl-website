'use client'
import { motion, useReducedMotion } from 'framer-motion'
import { Link } from 'next-view-transitions'
import { PhoneShot } from './Screenshots'
import { BUTLER } from '@/lib/butler'

export default function ButlerFlagshipHero() {
  const prefersReduced = useReducedMotion()
  const initial = { opacity: prefersReduced ? 1 : 0, y: prefersReduced ? 0 : 24 }
  const animate = { opacity: 1, y: 0 }
  const { hero } = BUTLER

  return (
    <section className="relative bg-obsidian pt-32 pb-20 md:pb-28 overflow-hidden hero-grid-overlay">
      {/* Ambient mint glow */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.12]">
        <div className="absolute right-[8%] top-[10%] w-[34rem] h-[34rem] bg-mint/30 blur-[140px] rounded-full" />
      </div>

      <div className="max-w-content mx-auto px-6 lg:px-16 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          {/* Left — text */}
          <div>
            <motion.p initial={initial} animate={animate} transition={{ duration: 0.5 }} className="text-mint text-xs tracking-[0.24em] uppercase mb-6 flex items-center gap-3">
              {hero.eyebrow}
              <span className="w-10 h-px bg-mint opacity-40 inline-block" />
            </motion.p>
            <motion.h1
              initial={initial}
              animate={animate}
              transition={{ delay: prefersReduced ? 0 : 0.12, duration: 0.6 }}
              className="font-display font-bold text-soyl-white leading-[1.04] mb-6 whitespace-pre-line"
              style={{ fontSize: 'clamp(38px, 5.6vw, 76px)' }}
            >
              {hero.title}
            </motion.h1>
            <motion.p initial={initial} animate={animate} transition={{ delay: prefersReduced ? 0 : 0.28, duration: 0.5 }} className="text-graphite max-w-xl leading-relaxed mb-9 text-base md:text-lg">
              {hero.subtitle}
            </motion.p>
            <motion.div initial={initial} animate={animate} transition={{ delay: prefersReduced ? 0 : 0.42, duration: 0.5 }} className="flex flex-wrap gap-4">
              <Link href={hero.primaryCta.href} className="inline-flex items-center gap-2 px-7 py-3.5 rounded text-sm tracking-wide bg-mint text-obsidian font-semibold hover:bg-mint/90 transition-all duration-200">
                {hero.primaryCta.label} →
              </Link>
              <Link href={hero.secondaryCta.href} className="inline-flex items-center gap-2 px-7 py-3.5 rounded text-sm tracking-wide border border-graphite text-soyl-white hover:border-mint hover:text-mint transition-all duration-200">
                {hero.secondaryCta.label} →
              </Link>
            </motion.div>
          </div>

          {/* Right — phone + desk hint */}
          <motion.div
            initial={{ opacity: prefersReduced ? 1 : 0, scale: prefersReduced ? 1 : 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: prefersReduced ? 0 : 0.3, duration: 0.7 }}
            className="relative flex justify-center"
          >
            {/* Desk dashboard hint behind the phone */}
            <div className="hidden md:block absolute -left-2 top-10 w-56 bg-card-bg/90 border border-mint/12 rounded-2xl p-4 backdrop-blur-sm shadow-[0_20px_60px_rgba(0,0,0,0.5)] -rotate-6">
              <div className="flex items-center justify-between mb-3">
                <span className="text-mint text-[10px] font-mono uppercase tracking-widest">Front Desk</span>
                <span className="w-1.5 h-1.5 rounded-full bg-mint animate-pulse" />
              </div>
              <div className="space-y-2">
                {['Room 214 · Room service', 'Room 108 · Housekeeping', 'Room 305 · Late checkout'].map((t) => (
                  <div key={t} className="flex items-center gap-2 bg-mint/[0.04] border border-mint/10 rounded-lg px-2.5 py-1.5">
                    <span className="w-1 h-1 rounded-full bg-mint" />
                    <span className="text-graphite text-[10px]">{t}</span>
                  </div>
                ))}
              </div>
            </div>
            <PhoneShot src="/images/butler/guest-home.png" alt="SOYL Concierge guest app home — quick actions, room service, housekeeping" className="relative z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  )
}

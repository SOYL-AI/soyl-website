'use client'
import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import SectionLabel from '@/components/ui/SectionLabel'
import FadeInUp from '@/components/motion/FadeInUp'
import { ConsoleShot } from './Screenshots'
import { ICON_MAP } from '@/lib/icons'
import { BUTLER, BUTLER_CALL } from '@/lib/butler'

const BAR_COUNT = 48
// Deterministic base heights so SSR and client agree.
const BASE = Array.from({ length: BAR_COUNT }, (_, i) => 0.25 + (Math.sin(i * 1.7) * 0.5 + 0.5) * 0.75)

function Waveform({ active }: { active: boolean }) {
  const prefersReduced = useReducedMotion()
  return (
    <div className="flex items-center justify-center gap-[3px] h-28 w-full">
      {BASE.map((h, i) => (
        <motion.span
          key={i}
          className="w-[3px] md:w-1 rounded-full bg-mint block"
          style={{ height: `${h * 100}%`, originY: 0.5 }}
          animate={
            prefersReduced || !active
              ? { scaleY: 0.5, opacity: 0.4 }
              : { scaleY: [0.4, 1, 0.55, 0.9, 0.4], opacity: [0.5, 1, 0.7, 0.9, 0.5] }
          }
          transition={
            prefersReduced || !active
              ? { duration: 0.3 }
              : { duration: 1.4 + (i % 5) * 0.12, repeat: Infinity, ease: 'easeInOut', delay: i * 0.015 }
          }
        />
      ))}
    </div>
  )
}

export default function VoiceSection() {
  const prefersReduced = useReducedMotion()
  const [active, setActive] = useState(true)
  const { voice } = BUTLER

  return (
    <section className="bg-obsidian py-24 md:py-32 border-b border-mint/5 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none opacity-[0.1]">
        <div className="absolute left-1/2 -translate-x-1/2 top-1/4 w-[40rem] h-[40rem] bg-mint/30 blur-[150px] rounded-full" />
      </div>

      <div className="max-w-content mx-auto px-6 lg:px-16 relative z-10">
        <div className="text-center flex flex-col items-center mb-12">
          <FadeInUp>
            <SectionLabel className="justify-center">{voice.eyebrow}</SectionLabel>
            <h2 className="font-heading font-bold text-3xl md:text-5xl text-soyl-white mt-2 mb-4">{voice.title}</h2>
            <p className="text-graphite max-w-2xl mx-auto text-lg">{voice.body}</p>
          </FadeInUp>
        </div>

        {/* Waveform panel */}
        <FadeInUp>
          <div className="bg-card-bg border border-mint/12 rounded-3xl p-8 md:p-12 mb-14 max-w-3xl mx-auto">
            <Waveform active={active && !prefersReduced} />
            <div className="flex items-center justify-center gap-4 mt-6">
              <button
                onClick={() => setActive((v) => !v)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-mint/40 text-mint text-xs font-mono uppercase tracking-widest hover:bg-mint hover:text-obsidian transition-all duration-200"
              >
                {active ? '❚❚ Pause' : '► Play'} sample
              </button>
              <a
                href={BUTLER_CALL.tel}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-mint text-obsidian text-xs font-semibold uppercase tracking-widest hover:bg-mint/90 transition-all duration-200"
              >
                ☎ Call Butler · {BUTLER_CALL.display}
              </a>
            </div>
          </div>
        </FadeInUp>

        {/* Real product — the Butler AI Voice calls console */}
        <FadeInUp>
          <div className="max-w-4xl mx-auto mb-14">
            <ConsoleShot
              src="/images/butler/voice-calls.png"
              alt="Butler AI Voice console — schedule wake-up, pre-arrival, room-ready and taxi-arrived calls"
              label="Butler AI Voice · Calls console"
            />
            <p className="text-graphite text-sm text-center mt-4">
              Wake-up, pre-arrival, room-ready, and taxi-arrived calls — placed or scheduled, in the guest’s language.
            </p>
          </div>
        </FadeInUp>

        {/* Capabilities */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {voice.capabilities.map((c, i) => {
            const Icon = ICON_MAP[c.icon] ?? ICON_MAP['Sparkles']
            return (
              <motion.div
                key={c.title}
                initial={{ opacity: prefersReduced ? 1 : 0, y: prefersReduced ? 0 : 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ delay: prefersReduced ? 0 : (i % 3) * 0.07, duration: 0.45 }}
                className="bg-mint/[0.02] border border-mint/10 rounded-2xl p-6 hover:border-mint/30 transition-all duration-300"
              >
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-mint"><Icon size={18} /></span>
                  <h3 className="font-heading font-semibold text-base text-soyl-white">{c.title}</h3>
                </div>
                <p className="text-graphite text-sm leading-relaxed">{c.desc}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

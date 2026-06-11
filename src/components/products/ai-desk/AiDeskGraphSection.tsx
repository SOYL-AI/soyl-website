'use client'
import { useEffect, useRef } from 'react'
import dynamic from 'next/dynamic'
import {
  motion,
  useScroll,
  useTransform,
  useMotionValueEvent,
  useReducedMotion,
  type MotionValue,
} from 'framer-motion'

const AiDeskGraph = dynamic(() => import('./AiDeskGraph'), { ssr: false })

const c01 = (v: number) => Math.min(1, Math.max(0, v))

const PHASES = [
  { eyebrow: 'Context', line: 'Your life is scattered across apps.', sub: 'Files here, conversations there, tasks and memories nowhere in particular.' },
  { eyebrow: 'Connection', line: 'AI Desk weaves it together.', sub: 'Indexed privately, on hardware you own — connections form, patterns surface.' },
  { eyebrow: 'Understanding', line: 'Intelligence emerges from it.', sub: 'Not the generic internet — a mind that reasons over your world, as it knows you.' },
]

const DOMAINS = ['Files', 'Conversations', 'Tasks', 'Projects', 'Memories', 'Preferences', 'Context']

function PhaseText({ progress, index, total }: { progress: MotionValue<number>; index: number; total: number }) {
  const seg = 1 / total
  const a = c01(index * seg - 0.04)
  const b = c01(index * seg + 0.05)
  const cc = c01((index + 1) * seg - 0.05)
  const d = c01((index + 1) * seg + 0.04)
  const opacity = useTransform(progress, [a, b, cc, d], [0, 1, 1, 0])
  const y = useTransform(progress, [a, b], [24, 0])
  return (
    <motion.div style={{ opacity, y }} className="absolute inset-y-0 left-0 flex flex-col justify-center max-w-md lg:max-w-xl px-6 lg:pl-16 pointer-events-none">
      <p className="text-mint text-xs tracking-[0.28em] uppercase mb-4">{PHASES[index].eyebrow}</p>
      <h2 className="font-display font-bold text-soyl-white leading-[1.04]" style={{ fontSize: 'clamp(28px, 3.6vw, 52px)' }}>
        {PHASES[index].line}
      </h2>
      <p className="text-graphite max-w-md mt-5 text-base md:text-lg leading-relaxed">{PHASES[index].sub}</p>
    </motion.div>
  )
}

function DomainLegend({ progress }: { progress: MotionValue<number> }) {
  const opacity = useTransform(progress, [0.05, 0.2], [0, 1])
  return (
    <motion.div style={{ opacity }} className="absolute bottom-12 left-0 right-0 flex flex-wrap justify-center gap-2 px-6 pointer-events-none">
      {DOMAINS.map((d) => (
        <span key={d} className="text-[10px] md:text-xs font-mono uppercase tracking-widest border border-mint/25 text-mint/80 bg-mint/5 px-3 py-1.5 rounded-full">
          {d}
        </span>
      ))}
    </motion.div>
  )
}

export default function AiDeskGraphSection() {
  const prefersReduced = useReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)
  const scrollRef = useRef(0)
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] })
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    scrollRef.current = v
  })
  useEffect(() => {
    if (prefersReduced) scrollRef.current = 0.85
  }, [prefersReduced])

  if (prefersReduced) {
    return (
      <section className="bg-obsidian border-y border-mint/5">
        <div className="h-[60vh] min-h-[460px] relative">
          <AiDeskGraph scrollRef={scrollRef} />
        </div>
        <div className="max-w-content mx-auto px-6 lg:px-16 pb-16 text-center">
          <p className="text-mint text-xs tracking-[0.28em] uppercase mb-3">A living knowledge graph</p>
          <h2 className="font-display font-bold text-soyl-white leading-tight mb-6" style={{ fontSize: 'clamp(28px, 4vw, 48px)' }}>
            Intelligence emerges from your context.
          </h2>
          <div className="flex flex-wrap justify-center gap-2">
            {DOMAINS.map((d) => (
              <span key={d} className="text-xs font-mono uppercase tracking-widest border border-mint/30 text-mint px-3 py-1.5 rounded-full bg-mint/5">{d}</span>
            ))}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section ref={sectionRef} className="bg-obsidian relative border-y border-mint/5" style={{ height: '340vh' }}>
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <div className="absolute inset-0">
          <AiDeskGraph scrollRef={scrollRef} />
        </div>
        {/* Left scrim keeps the text column readable; graph stays clear on the right */}
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/85 to-transparent pointer-events-none" />
        {PHASES.map((_, i) => (
          <PhaseText key={i} progress={scrollYProgress} index={i} total={PHASES.length} />
        ))}
        <DomainLegend progress={scrollYProgress} />
      </div>
    </section>
  )
}

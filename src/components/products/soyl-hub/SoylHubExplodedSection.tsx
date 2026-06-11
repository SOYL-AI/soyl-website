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

const SoylHubExploded = dynamic(() => import('./SoylHubExploded'), { ssr: false })

const c01 = (v: number) => Math.min(1, Math.max(0, v))

const PHASES = [
  { eyebrow: 'One object', line: 'It looks like one quiet object.', sub: 'A soft ceramic form that belongs on a nightstand, not a server rack.' },
  { eyebrow: 'Taken apart', line: 'It’s six considered parts.', sub: 'Every component earns its place — sensing, sound, and on-device intelligence.' },
  { eyebrow: 'Back together', line: 'Engineered to disappear.', sub: 'Assembled, all of it vanishes into something a guest simply talks to.' },
]

const PARTS = [
  'Ceramic shell',
  'Mint sensing ring',
  'Speaker driver',
  'Edge-compute core',
  'Sensor board',
  'Base',
]

function PhaseText({ progress, index, total }: { progress: MotionValue<number>; index: number; total: number }) {
  const seg = 1 / total
  const a = c01(index * seg - 0.04)
  const b = c01(index * seg + 0.05)
  const cc = c01((index + 1) * seg - 0.05)
  const d = c01((index + 1) * seg + 0.04)
  const opacity = useTransform(progress, [a, b, cc, d], [0, 1, 1, 0])
  const y = useTransform(progress, [a, b], [22, 0])
  return (
    <motion.div style={{ opacity, y }} className="absolute left-0 right-0 top-[12%] flex flex-col items-center text-center px-6 pointer-events-none">
      <p className="text-[#3f6b64] text-xs tracking-[0.26em] uppercase mb-4">{PHASES[index].eyebrow}</p>
      <h2 className="font-display font-bold text-obsidian leading-[1.05] max-w-2xl" style={{ fontSize: 'clamp(28px, 4.4vw, 54px)' }}>
        {PHASES[index].line}
      </h2>
      <p className="text-[#55605c] max-w-md mt-4 text-sm md:text-base leading-relaxed">{PHASES[index].sub}</p>
    </motion.div>
  )
}

function PartsLegend({ progress }: { progress: MotionValue<number> }) {
  // Visible during the exploded hold (~0.3–0.72).
  const opacity = useTransform(progress, [0.22, 0.34, 0.66, 0.78], [0, 1, 1, 0])
  return (
    <motion.div style={{ opacity }} className="absolute left-6 lg:left-16 top-1/2 -translate-y-1/2 hidden md:flex flex-col gap-3 pointer-events-none">
      {PARTS.map((p) => (
        <div key={p} className="flex items-center gap-2.5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#3f6b64]" />
          <span className="text-obsidian/70 text-xs font-mono uppercase tracking-widest">{p}</span>
        </div>
      ))}
    </motion.div>
  )
}

export default function SoylHubExplodedSection() {
  const prefersReduced = useReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)
  const scrollRef = useRef(0)

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] })
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    scrollRef.current = v
  })

  useEffect(() => {
    if (prefersReduced) scrollRef.current = 0.4
  }, [prefersReduced])

  if (prefersReduced) {
    return (
      <section className="bg-[#F1F4F3]">
        <div className="h-[60vh] min-h-[460px] relative">
          <SoylHubExploded scrollRef={scrollRef} />
        </div>
        <div className="max-w-content mx-auto px-6 lg:px-16 pb-16 text-center">
          <p className="text-[#3f6b64] text-xs tracking-[0.26em] uppercase mb-3">Designed as an object</p>
          <h2 className="font-display font-bold text-obsidian leading-tight mb-6" style={{ fontSize: 'clamp(28px, 4vw, 48px)' }}>
            Six considered parts. One quiet object.
          </h2>
          <div className="flex flex-wrap justify-center gap-2">
            {PARTS.map((p) => (
              <span key={p} className="text-xs font-mono uppercase tracking-widest border border-[#3f6b64]/30 text-[#3f6b64] px-3 py-1.5 rounded-full">{p}</span>
            ))}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section ref={sectionRef} className="bg-[#F1F4F3] relative" style={{ height: '360vh' }}>
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <div className="absolute inset-0">
          <SoylHubExploded scrollRef={scrollRef} />
        </div>
        {PHASES.map((_, i) => (
          <PhaseText key={i} progress={scrollYProgress} index={i} total={PHASES.length} />
        ))}
        <PartsLegend progress={scrollYProgress} />
      </div>
    </section>
  )
}

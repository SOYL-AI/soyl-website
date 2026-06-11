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

const ButlerJourney = dynamic(() => import('./ButlerJourney'), { ssr: false })

const PHASES = [
  { eyebrow: 'In the room', line: 'It starts with a scan.', sub: 'A QR code on the nightstand. No app, no download — the butler opens in a tap.' },
  { eyebrow: 'The ask', line: 'The guest just asks.', sub: 'Room service, housekeeping, a question — spoken or typed, in any language.' },
  { eyebrow: 'The system', line: 'The request routes itself.', sub: 'Butler → Operations → Staff → PMS. Every hand-off tracked, nothing dropped.' },
  { eyebrow: 'Done', line: 'Confirmed, back to the guest.', sub: 'Completed, posted to the folio, and reflected live on the guest’s screen.' },
]

const STATIONS = ['Guest', 'Butler', 'Operations', 'Staff', 'PMS']

// Clamp to [0,1] — scroll-linked transforms become WAAPI keyframe offsets,
// which must stay within [0,1] and non-decreasing.
const c01 = (v: number) => Math.min(1, Math.max(0, v))

function PhaseText({ progress, index, total }: { progress: MotionValue<number>; index: number; total: number }) {
  const seg = 1 / total
  const a = c01(index * seg - 0.04)
  const b = c01(index * seg + 0.05)
  const cc = c01((index + 1) * seg - 0.05)
  const d = c01((index + 1) * seg + 0.04)
  const opacity = useTransform(progress, [a, b, cc, d], [0, 1, 1, 0])
  const y = useTransform(progress, [a, b], [24, 0])

  return (
    <motion.div style={{ opacity, y }} className="absolute left-0 right-0 top-[14%] flex flex-col items-center text-center px-6 pointer-events-none">
      <p className="text-mint text-xs tracking-[0.28em] uppercase mb-4">{PHASES[index].eyebrow}</p>
      <h2 className="font-display font-bold text-soyl-white leading-[1.05] max-w-2xl" style={{ fontSize: 'clamp(30px, 4.6vw, 56px)' }}>
        {PHASES[index].line}
      </h2>
      <p className="text-graphite max-w-md mt-4 text-sm md:text-base leading-relaxed">{PHASES[index].sub}</p>
    </motion.div>
  )
}

function StationChip({ progress, index }: { progress: MotionValue<number>; index: number }) {
  // Map travel window 0.5→0.86 across the 5 stations.
  const lit = useTransform(progress, [0.46 + index * 0.08, 0.5 + index * 0.08], [0, 1])
  const opacity = useTransform(lit, [0, 1], [0.35, 1])
  const borderColor = useTransform(lit, [0, 1], ['rgba(99,100,103,0.4)', 'rgba(175,208,204,0.7)'])
  const color = useTransform(lit, [0, 1], ['#636467', '#AFD0CC'])
  return (
    <motion.span
      style={{ opacity, borderColor, color }}
      className="text-[10px] md:text-xs font-mono uppercase tracking-widest border px-3 py-1.5 rounded-full bg-mint/5"
    >
      {STATIONS[index]}
    </motion.span>
  )
}

export default function ButlerJourneySection() {
  const prefersReduced = useReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)
  const scrollRef = useRef(0)

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] })
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    scrollRef.current = v
  })

  // Reduced motion: hold the scene at a representative frame.
  useEffect(() => {
    if (prefersReduced) scrollRef.current = 0.7
  }, [prefersReduced])

  if (prefersReduced) {
    return (
      <section className="bg-obsidian relative overflow-hidden border-y border-mint/5">
        <div className="h-[60vh] min-h-[460px] relative">
          <ButlerJourney scrollRef={scrollRef} />
        </div>
        <div className="max-w-content mx-auto px-6 lg:px-16 py-12 text-center">
          <p className="text-mint text-xs tracking-[0.28em] uppercase mb-4">How Butler works</p>
          <h2 className="font-display font-bold text-soyl-white leading-tight mb-4" style={{ fontSize: 'clamp(28px, 4vw, 48px)' }}>
            Scan, ask, and it’s handled.
          </h2>
          <div className="flex flex-wrap justify-center gap-2 mt-6">
            {STATIONS.map((s) => (
              <span key={s} className="text-xs font-mono uppercase tracking-widest border border-mint/40 text-mint px-3 py-1.5 rounded-full bg-mint/5">{s}</span>
            ))}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section ref={sectionRef} className="bg-obsidian relative border-y border-mint/5" style={{ height: '360vh' }}>
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <div className="absolute inset-0">
          <ButlerJourney scrollRef={scrollRef} />
        </div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(3,7,9,0.6)_92%)] pointer-events-none" />

        {PHASES.map((_, i) => (
          <PhaseText key={i} progress={scrollYProgress} index={i} total={PHASES.length} />
        ))}

        {/* Station legend */}
        <div className="absolute bottom-12 left-0 right-0 flex flex-wrap justify-center items-center gap-2 px-6 pointer-events-none">
          {STATIONS.map((_, i) => (
            <div key={i} className="flex items-center gap-2">
              <StationChip progress={scrollYProgress} index={i} />
              {i < STATIONS.length - 1 && <span className="text-graphite/40 text-xs">→</span>}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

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

// WebGL strictly client-side to avoid R3F hydration mismatch.
const LifeConstellation = dynamic(() => import('./LifeConstellation'), { ssr: false })

const PHASES = [
  {
    eyebrow: 'The belief',
    line: 'Every life is made of moments.',
    sub: 'Messages. Preferences. Conversations. Services. Each one a fragment of context.',
  },
  {
    eyebrow: 'The pattern',
    line: 'Intelligence is what connects them.',
    sub: 'When context accumulates and continuity holds, software stops guessing — and starts understanding.',
  },
  {
    eyebrow: 'The first chapter',
    line: 'One pathway becomes Butler AI.',
    sub: 'The same philosophy, made real in the place people are served most: the hotel.',
  },
]

// Clamp to [0,1] — scroll-linked transforms become WAAPI keyframe offsets,
// which must stay within [0,1] and non-decreasing.
const c01 = (v: number) => Math.min(1, Math.max(0, v))

function PhaseText({
  progress,
  index,
  total,
}: {
  progress: MotionValue<number>
  index: number
  total: number
}) {
  const seg = 1 / total
  // Four in-range, strictly-increasing offsets: fade-in, hold start, hold end, fade-out.
  const a = c01(index * seg - 0.04)
  const b = c01(index * seg + 0.05)
  const cc = c01((index + 1) * seg - 0.05)
  const d = c01((index + 1) * seg + 0.04)
  const opacity = useTransform(progress, [a, b, cc, d], [0, 1, 1, 0])
  const y = useTransform(progress, [a, b], [28, 0])

  return (
    <motion.div
      style={{ opacity, y }}
      className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 pointer-events-none"
    >
      <p className="text-mint text-xs tracking-[0.28em] uppercase mb-5">{PHASES[index].eyebrow}</p>
      <h2 className="font-display font-bold text-soyl-white leading-[1.05] max-w-3xl" style={{ fontSize: 'clamp(34px, 5.2vw, 68px)' }}>
        {PHASES[index].line}
      </h2>
      <p className="text-graphite max-w-xl mt-6 text-base md:text-lg leading-relaxed">
        {PHASES[index].sub}
      </p>
    </motion.div>
  )
}

export default function VisionSection() {
  const prefersReduced = useReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)
  const scrollRef = useRef(0)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  })

  // Feed scroll progress into the WebGL scene via a mutable ref (no re-render).
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    scrollRef.current = v
  })

  // Reduced motion: hold the scene at a calm, established frame.
  useEffect(() => {
    if (prefersReduced) scrollRef.current = 0.6
  }, [prefersReduced])

  // Reduced motion: a single calm, static frame — no scroll choreography.
  if (prefersReduced) {
    return (
      <section className="bg-obsidian relative overflow-hidden py-24 md:py-32 border-b border-mint/5">
        <div className="absolute inset-0 opacity-70">
          <LifeConstellation scrollRef={scrollRef} />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
          <p className="text-mint text-xs tracking-[0.28em] uppercase mb-5">The belief</p>
          <h2 className="font-display font-bold text-soyl-white leading-[1.05]" style={{ fontSize: 'clamp(34px, 5vw, 64px)' }}>
            Intelligence that becomes part of the story.
          </h2>
          <p className="text-graphite max-w-xl mx-auto mt-6 text-lg leading-relaxed">
            SOYL AI builds personalized intelligence that understands context and remembers — and Butler AI is its first chapter.
          </p>
        </div>
      </section>
    )
  }

  return (
    <section ref={sectionRef} className="bg-obsidian relative" style={{ height: '320vh' }}>
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* WebGL constellation */}
        <div className="absolute inset-0">
          <LifeConstellation scrollRef={scrollRef} />
        </div>
        {/* Radial vignette to seat the text */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgba(3,7,9,0.78)_85%)] pointer-events-none" />
        {/* Crossfading narrative */}
        {PHASES.map((_, i) => (
          <PhaseText key={i} progress={scrollYProgress} index={i} total={PHASES.length} />
        ))}
      </div>
    </section>
  )
}

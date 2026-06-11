'use client'
import { motion, useReducedMotion } from 'framer-motion'
import { Link } from 'next-view-transitions'
import dynamic from 'next/dynamic'

const SoylHubDevice = dynamic(() => import('./SoylHubDevice'), { ssr: false })

export default function SoylHubHero({ subtitle }: { subtitle: string }) {
  const prefersReduced = useReducedMotion()
  const initial = { opacity: prefersReduced ? 1 : 0, y: prefersReduced ? 0 : 24 }
  const animate = { opacity: 1, y: 0 }

  return (
    <section className="relative pt-28 pb-12 overflow-hidden">
      <div className="max-w-content mx-auto px-6 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          {/* Left — text */}
          <div>
            <motion.p initial={initial} animate={animate} transition={{ duration: 0.5 }} className="text-[#3f6b64] text-xs tracking-[0.24em] uppercase mb-6 flex items-center gap-3">
              SOYL Hub · In-room intelligence
              <span className="w-10 h-px bg-[#3f6b64]/40 inline-block" />
            </motion.p>
            <motion.h1
              initial={initial}
              animate={animate}
              transition={{ delay: prefersReduced ? 0 : 0.12, duration: 0.6 }}
              className="font-display font-bold text-obsidian leading-[1.03] mb-6"
              style={{ fontSize: 'clamp(40px, 6vw, 84px)' }}
            >
              Intelligence,<br />in the room.
            </motion.h1>
            <motion.p initial={initial} animate={animate} transition={{ delay: prefersReduced ? 0 : 0.28, duration: 0.5 }} className="text-[#55605c] text-lg max-w-lg leading-relaxed mb-9">
              {subtitle}
            </motion.p>
            <motion.div initial={initial} animate={animate} transition={{ delay: prefersReduced ? 0 : 0.42, duration: 0.5 }} className="flex flex-wrap gap-4">
              <Link href="/contact?product=soyl-hub" className="inline-flex items-center gap-2 px-7 py-3.5 rounded text-sm tracking-wide bg-obsidian text-soyl-white font-semibold hover:bg-obsidian/90 transition-all duration-200">
                Book a demo →
              </Link>
              <Link href="/pricing" className="inline-flex items-center gap-2 px-7 py-3.5 rounded text-sm tracking-wide border border-obsidian/25 text-obsidian hover:border-obsidian hover:bg-obsidian hover:text-soyl-white transition-all duration-200">
                See pricing →
              </Link>
            </motion.div>
          </div>

          {/* Right — 3D device */}
          <motion.div
            initial={{ opacity: prefersReduced ? 1 : 0, scale: prefersReduced ? 1 : 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: prefersReduced ? 0 : 0.3, duration: 0.8 }}
            className="relative h-[420px] md:h-[560px]"
          >
            <SoylHubDevice />
          </motion.div>
        </div>
      </div>
    </section>
  )
}

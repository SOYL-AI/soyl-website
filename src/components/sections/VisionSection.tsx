'use client'

import dynamic from 'next/dynamic'
import { motion, useReducedMotion } from 'framer-motion'
import Link from 'next/link'

const LifeConstellation = dynamic(() => import('./LifeConstellation'), {
  ssr: false,
})

const FEATURES = [
  {
    title: 'Contextual Memory',
    desc: 'Remembers preferences and prior interactions so every experience feels familiar and effortless.',
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M12 2v8"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M6.5 11a5.5 5.5 0 0011 0"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: 'Voice-first Experience',
    desc: 'Natural voice interactions that reduce friction for guests and staff alike.',
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M12 1v11"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M8 21h8"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: 'Privacy-first Design',
    desc: 'On-property intelligence that respects data ownership and keeps private information local.',
    icon: (
      <svg
        width="28"
        height="28"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect
          x="3"
          y="7"
          width="18"
          height="11"
          rx="2"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path
          d="M8 7V5a4 4 0 018 0v2"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
]

export default function VisionSection() {
  const prefersReduced = useReducedMotion()

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-obsidian/60 via-obsidian to-true-black">
      {/* Animated Background */}
      <div className="absolute inset-0 pointer-events-none opacity-60">
        <LifeConstellation />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-content px-6 py-24 md:py-36 lg:px-16">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left */}
          <div className="lg:col-span-7">
            <p className="mb-4 text-xs uppercase tracking-[0.28em] text-mint">
              The belief
            </p>

            <motion.h2
              initial={
                prefersReduced
                  ? false
                  : {
                      opacity: 0,
                      y: 18,
                    }
              }
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-6 font-display font-bold leading-[1.02] text-soyl-white"
              style={{
                fontSize: 'clamp(40px,6.8vw,84px)',
              }}
            >
              Intelligence,
              <br />
              designed to feel human.
            </motion.h2>

            <p className="mb-8 max-w-2xl text-lg leading-relaxed text-graphite md:text-xl">
              SOYL AI weaves memory, voice, and privacy into products that feel
              natural to use—from the guest&apos;s request to staff workflows.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                href="/products/butler-ai#try-butler"
                className="inline-flex items-center gap-2 rounded-full border border-mint/70 bg-mint/10 px-7 py-3 text-sm font-medium uppercase tracking-[0.12em] text-mint transition-all duration-300 hover:bg-mint hover:text-obsidian"
              >
                Try Butler →
              </Link>

              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-7 py-3 text-sm font-medium uppercase tracking-[0.12em] text-soyl-white transition-all duration-300 hover:border-mint/70 hover:text-mint"
              >
                Explore Products →
              </Link>
            </div>
          </div>

          {/* Right */}
          <div className="lg:col-span-5">
            <div className="grid gap-4">
              {FEATURES.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={
                    prefersReduced
                      ? false
                      : {
                          opacity: 0,
                          x: 24,
                        }
                  }
                  whileInView={{
                    opacity: 1,
                    x: 0,
                  }}
                  viewport={{ once: true }}
                  transition={{
                    delay: index * 0.1,
                    duration: 0.45,
                  }}
                  className="flex items-start gap-4 rounded-2xl bg-white/5 p-6 backdrop-blur-sm"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-mint/10 text-mint">
                    {feature.icon}
                  </div>

                  <div>
                    <h4 className="mb-1 text-lg font-semibold text-soyl-white">
                      {feature.title}
                    </h4>

                    <p className="text-sm leading-relaxed text-graphite">
                      {feature.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent to-true-black/30" />
    </section>
  )
}
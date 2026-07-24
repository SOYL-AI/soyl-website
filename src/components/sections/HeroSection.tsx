'use client'
import { motion, useReducedMotion } from 'framer-motion'
import type { HTMLAttributes } from 'react'
import { Link } from 'next-view-transitions'
import Script from 'next/script'

declare global {
  namespace JSX {
    interface IntrinsicElements {
      'spline-viewer': HTMLAttributes<HTMLElement> & {
        url?: string
      }
    }
  }
}

export default function HeroSection() {
  const prefersReduced = useReducedMotion()
  
  const initialY = prefersReduced ? 0 : 24
  const animateState = { opacity: 1, y: 0 }
  const initialState = { opacity: prefersReduced ? 1 : 0, y: initialY }

  return (
    <section className="min-h-screen bg-obsidian flex items-center pt-16 hero-grid-overlay relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(175,208,204,0.14),transparent_45%)] pointer-events-none" />
      <div className="max-w-content mx-auto px-6 lg:px-16 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-stretch">
          {/* Left — Text */}
          <div className="lg:col-span-3 flex flex-col justify-center py-8 lg:py-16 flex-shrink-0">
            <motion.p initial={initialState} animate={animateState} transition={{ delay: prefersReduced ? 0 : 0.1, duration: 0.5 }} className="text-mint text-xs tracking-[0.22em] uppercase mb-4 flex items-center gap-3 flex-shrink-0">
              DEEP-TECH AI · BUILT IN INDIA · BENGALURU
              <span className="w-10 h-px bg-mint opacity-40 inline-block flex-shrink-0" />
            </motion.p>
            <motion.h1 initial={initialState} animate={animateState} transition={{ delay: prefersReduced ? 0 : 0.25, duration: 0.6 }} className="font-display font-bold text-soyl-white leading-[1.1] mb-2 flex-shrink-0 break-words" style={{ fontSize: 'clamp(52px, 7vw, 96px)' }}>
              SOYL AI
            </motion.h1>
            <motion.h1 initial={initialState} animate={animateState} transition={{ delay: prefersReduced ? 0 : 0.4, duration: 0.6 }} className="font-display font-bold text-soyl-white leading-[1.1] mb-3 flex-shrink-0 break-words" style={{ fontSize: 'clamp(52px, 7vw, 96px)' }}>
              PRIVATE LIMITED
            </motion.h1>
            <motion.p initial={initialState} animate={animateState} transition={{ delay: prefersReduced ? 0 : 0.55, duration: 0.5 }} className="font-display text-mint text-lg md:text-xl mb-6 flex-shrink-0">
              STORY OF YOUR LIFE
            </motion.p>
            <motion.p initial={initialState} animate={animateState} transition={{ delay: prefersReduced ? 0 : 0.7, duration: 0.5 }} className="text-graphite max-w-[540px] mb-8 leading-relaxed flex-shrink-0">
              Every life is a story. Every story deserves intelligence that listens. SOYL AI builds voice AI for hospitality, private intelligence for the home, and apps for the small moments that shape a day — all engineered in Bengaluru, all built to ship.
            </motion.p>
            <motion.div initial={initialState} animate={animateState} transition={{ delay: prefersReduced ? 0 : 0.85, duration: 0.5 }} className="flex flex-wrap gap-4 flex-shrink-0">
              <Link href="/products/butler-ai#try-butler" className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium tracking-[0.16em] uppercase border border-mint/70 bg-mint/10 text-mint hover:bg-mint hover:text-obsidian transition-all duration-300 ease-out shadow-[0_10px_30px_rgba(2,6,8,0.25)] hover:-translate-y-0.5 flex-shrink-0">
                Try Butler →
              </Link>
              <Link href="/products" className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium tracking-[0.16em] uppercase border border-white/15 bg-white/[0.03] text-soyl-white hover:border-mint/70 hover:text-mint transition-all duration-300 ease-out shadow-[0_10px_30px_rgba(2,6,8,0.25)] hover:-translate-y-0.5 flex-shrink-0">
                Explore Products →
              </Link>
            </motion.div>
          </div>

          {/* Right — 3D visual */}
          <motion.div 
            initial={initialState} 
            animate={animateState} 
            transition={{ delay: prefersReduced ? 0 : 0.4, duration: 1 }}
            className="lg:col-span-2 relative w-full h-[60vh] lg:h-auto min-h-[420px]"
          >
            <div className="absolute inset-0 w-full h-full rounded-[2rem] border border-white/10 bg-[radial-gradient(circle_at_top,rgba(175,208,204,0.16),transparent_65%)] shadow-[0_30px_80px_rgba(2,6,8,0.35)] overflow-hidden backdrop-blur-sm">
              <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.06),transparent_45%,rgba(175,208,204,0.08))] pointer-events-none" />
              <Script
                src="https://unpkg.com/@splinetool/viewer@1.12.98/build/spline-viewer.js"
                strategy="afterInteractive"
                type="module"
              />
              <spline-viewer
                url="https://prod.spline.design/bl25U7yoEEn0orvn/scene.splinecode"
                className="block w-full h-full min-h-[420px]"
                style={{ width: '100%', height: '100%', display: 'block' }}
              />
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <div className="flex justify-center mt-12">
          <span className="text-graphite/40 text-2xl animate-bounce-y">↓</span>
        </div>
      </div>
    </section>
  )
}

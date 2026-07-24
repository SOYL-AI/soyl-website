'use client'
import { motion, useReducedMotion } from 'framer-motion'
import type { HTMLAttributes } from 'react'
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

export default function SplineHeroSection() {
  const prefersReduced = useReducedMotion()
  
  const initialY = prefersReduced ? 0 : 24
  const animateState = { opacity: 1, y: 0 }
  const initialState = { opacity: prefersReduced ? 1 : 0, y: initialY }

  return (
    <section className="w-full bg-obsidian relative overflow-hidden py-0">
      {/* Background gradient effects */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(175,208,204,0.08),transparent_70%)] pointer-events-none" />
      
      {/* Full-width 3D Spline Viewer */}
      <motion.div 
        initial={initialState} 
        animate={animateState} 
        transition={{ delay: prefersReduced ? 0 : 0.2, duration: 1 }}
        className="relative w-full h-screen min-h-[600px]"
      >
        <div className="absolute inset-0 w-full h-full overflow-hidden">
          <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.04),transparent_50%,rgba(175,208,204,0.05))] pointer-events-none z-10" />
          <Script
            src="https://unpkg.com/@splinetool/viewer@1.12.98/build/spline-viewer.js"
            strategy="afterInteractive"
            type="module"
          />
          <spline-viewer
            url="https://prod.spline.design/VwdnSjzQj8iW2-Jz/scene.splinecode"
            className="block w-full h-full"
            style={{ width: '100%', height: '100%', display: 'block' }}
          />
        </div>
      </motion.div>
    </section>
  )
}

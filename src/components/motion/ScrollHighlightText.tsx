'use client'
import { useRef } from 'react'
import { motion, useScroll, useTransform, useReducedMotion, type MotionValue } from 'framer-motion'
import { cn } from '@/lib/utils'

// A statement that reads itself: each word warms from dim to bright as the block
// scrolls through the viewport. Left-aligned for readability; calm, human pacing.

function Word({
  children,
  progress,
  start,
  end,
  dim,
  bright,
}: {
  children: string
  progress: MotionValue<number>
  start: number
  end: number
  dim: string
  bright: string
}) {
  const color = useTransform(progress, [start, end], [dim, bright])
  const opacity = useTransform(progress, [start, end], [0.35, 1])
  return (
    <motion.span style={{ color, opacity }}>
      {children}{' '}
    </motion.span>
  )
}

interface Props {
  text: string
  className?: string
  dim?: string
  bright?: string
}

export default function ScrollHighlightText({ text, className, dim = '#5b625f', bright = '#F8FCFD' }: Props) {
  const ref = useRef<HTMLParagraphElement>(null)
  const prefersReduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.82', 'end 0.55'] })
  const words = text.split(' ')

  if (prefersReduced) {
    return (
      <p className={className} style={{ color: bright }}>
        {text}
      </p>
    )
  }

  return (
    <p ref={ref} className={cn('text-balance', className)}>
      {words.map((w, i) => {
        const start = i / words.length
        const end = Math.min(start + 1 / words.length, 1)
        return (
          <Word key={i} progress={scrollYProgress} start={start} end={end} dim={dim} bright={bright}>
            {w}
          </Word>
        )
      })}
    </p>
  )
}

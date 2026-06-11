'use client'
import FadeInUp from '@/components/motion/FadeInUp'
import ScrollHighlightText from '@/components/motion/ScrollHighlightText'
import SectionLabel from '@/components/ui/SectionLabel'
import { Link } from 'next-view-transitions'
import { BUTLER } from '@/lib/butler'

export default function VisionReturnSection() {
  const { vision } = BUTLER
  return (
    <section className="bg-elevated py-28 md:py-36 border-b border-mint/5 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none opacity-[0.08]">
        <div className="absolute left-1/4 -translate-x-1/2 bottom-0 w-[44rem] h-[44rem] bg-mint/40 blur-[160px] rounded-full" />
      </div>
      <div className="max-w-4xl mx-auto px-6 lg:px-16 relative z-10">
        <FadeInUp>
          <SectionLabel>{vision.eyebrow}</SectionLabel>
          <h2 className="font-display font-bold text-soyl-white leading-[1.06] mt-4 mb-8" style={{ fontSize: 'clamp(34px, 5.4vw, 68px)' }}>
            {vision.title}
          </h2>
        </FadeInUp>
        <ScrollHighlightText
          text="SOYL AI is building an ecosystem of deeply personal AI systems. Butler is the first — intelligence that understands context, remembers, and becomes part of everyday life. The hotel is where it starts, not where it ends."
          className="text-xl md:text-2xl leading-relaxed mb-10"
          dim="#5b625f"
          bright="#F8FCFD"
        />
        <Link href="/about" className="text-mint text-sm inline-flex items-center gap-1 hover:gap-2 transition-all duration-200 link-underline">
          The story of SOYL AI →
        </Link>
      </div>
    </section>
  )
}

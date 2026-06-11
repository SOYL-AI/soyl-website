import type { Metadata } from 'next'
import { Link } from 'next-view-transitions'
import SectionLabel from '@/components/ui/SectionLabel'
import FadeInUp from '@/components/motion/FadeInUp'

export const metadata: Metadata = {
  title: 'Roadmap',
  description: 'How SOYL AI is shipping its vision in chapters — Butler AI, PMS Lite, SOYL Hub, and AI Desk.',
}

const PHASES = [
  {
    status: 'Live',
    accent: true,
    name: 'Butler AI',
    href: '/products/butler-ai',
    desc: 'The guest layer, running in a real hotel today. QR concierge, room service, housekeeping, voice, multilingual support, and operations — the proof the company can execute.',
  },
  {
    status: 'Available',
    accent: true,
    name: 'PMS Lite',
    href: '/products/pms-lite',
    desc: 'The property backbone — front desk, folios, revenue, night audit — built to pair natively with Butler so the guest and operations layers finally speak the same language.',
  },
  {
    status: 'In development',
    accent: false,
    name: 'SOYL Hub',
    href: '/products/soyl-hub',
    desc: 'The physical layer: an in-room device that gives every guest a voice-first concierge and gives the hotel a sensing, responsive room — privately, on-property.',
  },
  {
    status: 'Research',
    accent: false,
    name: 'AI Desk',
    href: '/products/ai-desk',
    desc: 'The horizon: a personal intelligence you own, weaving your files, conversations, and context into a living memory. The SOYL philosophy, carried into everyday life.',
  },
]

export default function RoadmapPage() {
  return (
    <main className="min-h-screen bg-obsidian pt-32 pb-28">
      <div className="max-w-content mx-auto px-6 lg:px-16">
        <FadeInUp>
          <SectionLabel>Roadmap</SectionLabel>
          <h1 className="font-display font-bold text-soyl-white leading-[1.05] mt-2 mb-6" style={{ fontSize: 'clamp(40px, 6vw, 84px)' }}>
            Vision, shipped<br />in chapters.
          </h1>
          <p className="text-graphite text-lg max-w-2xl leading-relaxed">
            One belief drives everything: technology should adapt to people. We’re building toward it one real product at a time — already in market, not just on a slide.
          </p>
        </FadeInUp>

        <div className="mt-20 relative max-w-3xl">
          {/* spine */}
          <div className="absolute left-[7px] top-2 bottom-2 w-px bg-mint/15" />
          <div className="flex flex-col gap-12">
            {PHASES.map((phase, i) => (
              <FadeInUp key={phase.name} delay={i * 0.06}>
                <div className="relative pl-10">
                  <span
                    className={
                      'absolute left-0 top-1.5 w-4 h-4 rounded-full border-2 ' +
                      (phase.accent ? 'bg-mint border-mint shadow-[0_0_14px_rgba(175,208,204,0.5)]' : 'bg-obsidian border-graphite')
                    }
                  />
                  <span className={'text-[10px] font-mono uppercase tracking-[0.2em] ' + (phase.accent ? 'text-mint' : 'text-graphite')}>
                    {phase.status}
                  </span>
                  <h2 className="font-heading font-bold text-2xl md:text-3xl text-soyl-white mt-2 mb-2">{phase.name}</h2>
                  <p className="text-graphite leading-relaxed mb-3 max-w-2xl">{phase.desc}</p>
                  <Link href={phase.href} className="text-mint text-sm inline-flex items-center gap-1 hover:gap-2 transition-all">
                    Explore {phase.name} →
                  </Link>
                </div>
              </FadeInUp>
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}

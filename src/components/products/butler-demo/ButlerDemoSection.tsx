import SectionLabel from '@/components/ui/SectionLabel'
import FadeInUp from '@/components/motion/FadeInUp'
import ButlerDemo from './ButlerDemo'
import PMSScreenshotsPanel from './PMSScreenshotsPanel'
import { BUTLER_CALL } from '@/lib/butler'

export default function ButlerDemoSection() {
  return (
    <section id="try-butler" className="bg-elevated border-y border-mint/5 py-24 md:py-32 scroll-mt-24">
      <div className="max-w-content mx-auto px-6 lg:px-16">
        <FadeInUp>
          <SectionLabel>Live Demo</SectionLabel>
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-soyl-white mt-2 mb-4">
            Try Butler now — no signup, no app, no friction.
          </h2>
          <p className="text-graphite max-w-2xl mb-6 leading-relaxed">
            Butler AI is live at a real hotel right now. Type or talk below — the same intelligence guests reach when they scan the QR code in their room. Or just call it and have a conversation.
          </p>

          {/* Call the live butler */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-12">
            <a
              href={BUTLER_CALL.tel}
              className="inline-flex items-center gap-2.5 px-5 py-3 rounded-full border border-mint/40 text-mint hover:bg-mint hover:text-obsidian transition-all duration-200 text-sm font-medium w-fit"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              Call Butler · {BUTLER_CALL.display}
            </a>
            <span className="text-graphite/60 text-xs">Dial in and speak to the AI butler directly — in your language.</span>
          </div>
        </FadeInUp>

        {/* Desktop: the 3 screenshots scroll on the left (3/5); the live demo
            pins on the right (2/5) and stays in view as you scroll past them.
            Mobile: chat first, screenshots below. */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12 items-start">
          <div className="order-2 lg:order-1 lg:col-span-3">
            <PMSScreenshotsPanel />
          </div>
          <div className="order-1 lg:order-2 lg:col-span-2 lg:sticky lg:top-24 lg:self-start">
            <ButlerDemo />
          </div>
        </div>
      </div>
    </section>
  )
}

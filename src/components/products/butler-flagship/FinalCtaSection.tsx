'use client'
import { Link } from 'next-view-transitions'
import FadeInUp from '@/components/motion/FadeInUp'
import { BUTLER } from '@/lib/butler'

const PRIMARY = 'inline-flex items-center gap-2 px-7 py-3.5 rounded text-sm tracking-wide bg-mint text-obsidian font-semibold hover:bg-mint/90 transition-all duration-200'
const GHOST = 'inline-flex items-center gap-2 px-7 py-3.5 rounded text-sm tracking-wide border border-graphite text-soyl-white hover:border-mint hover:text-mint transition-all duration-200'

export default function FinalCtaSection() {
  const { finalCta } = BUTLER
  return (
    <section className="bg-obsidian py-28 md:py-36">
      <div className="max-w-content mx-auto px-6 lg:px-16 text-center">
        <FadeInUp>
          <h2 className="font-display font-bold text-soyl-white leading-tight mb-6" style={{ fontSize: 'clamp(34px, 5vw, 64px)' }}>
            {finalCta.title}
          </h2>
          <p className="text-graphite text-lg max-w-xl mx-auto mb-10">{finalCta.body}</p>
          <div className="flex flex-wrap justify-center gap-4">
            {finalCta.actions.map((a) => {
              const cls = a.variant === 'primary' ? PRIMARY : GHOST
              // tel: and in-page anchors are plain <a>; internal routes use the
              // view-transition Link.
              const isExternal = a.href.startsWith('tel:') || a.href.startsWith('#')
              return isExternal ? (
                <a key={a.label} href={a.href} className={cls}>
                  {a.label} →
                </a>
              ) : (
                <Link key={a.label} href={a.href} className={cls}>
                  {a.label} →
                </Link>
              )
            })}
          </div>
        </FadeInUp>
      </div>
    </section>
  )
}

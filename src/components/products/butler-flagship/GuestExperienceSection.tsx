'use client'
import { motion, useReducedMotion } from 'framer-motion'
import SectionLabel from '@/components/ui/SectionLabel'
import FadeInUp from '@/components/motion/FadeInUp'
import { PhoneShot } from './Screenshots'
import { ICON_MAP } from '@/lib/icons'
import { BUTLER } from '@/lib/butler'

const GUEST_SHOTS = [
  { src: '/images/butler/guest-home.png', alt: 'Guest app home with quick actions and service tiles' },
  { src: '/images/butler/guest-concierge.png', alt: 'Conversational concierge handling an extra-towels request' },
  { src: '/images/butler/guest-sos.png', alt: 'Guest safety — emergency contacts and SOS' },
]

export default function GuestExperienceSection() {
  const prefersReduced = useReducedMotion()
  const { guest } = BUTLER

  return (
    <section className="bg-elevated py-24 md:py-32 border-b border-mint/5">
      <div className="max-w-content mx-auto px-6 lg:px-16">
        <FadeInUp>
          <SectionLabel>{guest.eyebrow}</SectionLabel>
          <h2 className="font-heading font-bold text-3xl md:text-5xl text-soyl-white mt-2 mb-4 max-w-3xl leading-tight">
            {guest.title}
          </h2>
          <p className="text-graphite max-w-2xl mb-14 text-lg">{guest.body}</p>
        </FadeInUp>

        {/* Phone showcase — real product screenshots */}
        <div className="flex flex-wrap justify-center gap-6 md:gap-10 mb-20">
          {GUEST_SHOTS.map((shot, i) => (
            <motion.div
              key={shot.src}
              initial={{ opacity: prefersReduced ? 1 : 0, y: prefersReduced ? 0 : 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: prefersReduced ? 0 : i * 0.12, duration: 0.6 }}
              className={i === 1 ? 'md:-translate-y-6' : ''}
            >
              <PhoneShot src={shot.src} alt={shot.alt} />
            </motion.div>
          ))}
        </div>

        {/* Feature grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {guest.features.map((f, i) => {
            const Icon = ICON_MAP[f.icon] ?? ICON_MAP['Sparkles']
            return (
              <motion.div
                key={f.title}
                initial={{ opacity: prefersReduced ? 1 : 0, y: prefersReduced ? 0 : 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ delay: prefersReduced ? 0 : (i % 4) * 0.06, duration: 0.45 }}
                className="group bg-obsidian/40 border border-mint/10 rounded-2xl p-6 hover:border-mint/30 hover:bg-mint/[0.03] transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-lg bg-mint/5 border border-mint/20 flex items-center justify-center text-mint mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Icon size={18} />
                </div>
                <h3 className="font-heading font-semibold text-base text-soyl-white mb-1.5">{f.title}</h3>
                <p className="text-graphite text-xs leading-relaxed">{f.desc}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

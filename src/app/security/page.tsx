import type { Metadata } from 'next'
import SectionLabel from '@/components/ui/SectionLabel'
import FadeInUp from '@/components/motion/FadeInUp'
import Button from '@/components/ui/Button'

export const metadata: Metadata = {
  title: 'Security & Trust',
  description: 'How SOYL AI protects guest data, grounds its AI in real hotel knowledge, and keeps sensitive processing private.',
}

const PRINCIPLES = [
  {
    title: 'Grounded, not guessing',
    desc: 'Butler answers from each hotel’s own knowledge base — menus, policies, prices, places — never the open internet. It will not invent a policy or a price.',
  },
  {
    title: 'Guest data minimization',
    desc: 'Sessions are room-linked with an optional PIN. We collect what a request needs and keep it only as long as the stay and the books require.',
  },
  {
    title: 'On-property & edge options',
    desc: 'SOYL Hub and edge inference keep sensitive voice and room processing local — fast and private, even when the internet flickers.',
  },
  {
    title: 'Encrypted end to end',
    desc: 'Data is encrypted in transit and at rest. Integrations move only what’s needed, when it’s needed.',
  },
  {
    title: 'Role-based access',
    desc: 'Owner, Manager, Front Desk, and Housekeeping each see only what their job requires. The right people, the right view.',
  },
  {
    title: 'PMS sync without exposure',
    desc: 'Two-way PMS sync posts charges and updates folios without spreading guest PII across systems that don’t need it.',
  },
]

export default function SecurityPage() {
  return (
    <main className="min-h-screen bg-obsidian pt-32 pb-28">
      <div className="max-w-content mx-auto px-6 lg:px-16">
        <FadeInUp>
          <SectionLabel>Security &amp; Trust</SectionLabel>
          <h1 className="font-display font-bold text-soyl-white leading-[1.05] mt-2 mb-6" style={{ fontSize: 'clamp(40px, 6vw, 84px)' }}>
            Privacy by architecture,<br />not by promise.
          </h1>
          <p className="text-graphite text-lg max-w-2xl leading-relaxed">
            Hotels trust us with their guests’ moments. We treat that as the product, not the fine print. Here is how SOYL AI keeps data safe and the AI honest.
          </p>
        </FadeInUp>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-16">
          {PRINCIPLES.map((p, i) => (
            <FadeInUp key={p.title} delay={i * 0.05}>
              <div className="h-full bg-mint/[0.02] border border-mint/10 rounded-2xl p-7 hover:border-mint/30 transition-colors">
                <h2 className="font-heading font-semibold text-lg text-soyl-white mb-2">{p.title}</h2>
                <p className="text-graphite text-sm leading-relaxed">{p.desc}</p>
              </div>
            </FadeInUp>
          ))}
        </div>

        <FadeInUp>
          <div className="mt-16 border-t border-mint/10 pt-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <p className="text-graphite text-sm max-w-xl leading-relaxed">
              We’re actively working toward formal certifications (such as SOC 2 and ISO 27001) as we scale. Have a security or data-processing question for a pilot? We’ll answer it directly.
            </p>
            <Button href="/contact?topic=security">Talk to us about security →</Button>
          </div>
        </FadeInUp>
      </div>
    </main>
  )
}

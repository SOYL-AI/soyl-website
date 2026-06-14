import type { Metadata } from 'next'
import AboutHeroSection from '@/components/about/AboutHeroSection'
import MissionVisionSection from '@/components/about/MissionVisionSection'
import TimelineSection from '@/components/about/TimelineSection'
import ValuesSection from '@/components/about/ValuesSection'
import TeamSection from '@/components/about/TeamSection'
import CTAStripSection from '@/components/about/CTAStripSection'

export const metadata: Metadata = {
  title: 'About SOYL AI',
  description:
    'SOYL AI — Story Of Your Life — is a deep-tech company in Bengaluru building Butler AI and an ecosystem of personalized AI. Meet the team and the belief that technology should adapt to people.',
  alternates: { canonical: '/about' },
}

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-obsidian pt-16 flex flex-col">
      <AboutHeroSection />
      
      <MissionVisionSection />
      
      <TimelineSection />
      
      <ValuesSection />
      <TeamSection />

      <CTAStripSection />
    </main>
  )
}

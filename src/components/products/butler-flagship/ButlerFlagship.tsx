import ButlerFlagshipHero from './ButlerFlagshipHero'
import ButlerJourneySection from '../butler-journey/ButlerJourneySection'
import ButlerProblemSection from './ButlerProblemSection'
import GuestExperienceSection from './GuestExperienceSection'
import VoiceSection from './VoiceSection'
import OperationsSection from './OperationsSection'
import PricingSection from './PricingSection'
import VisionReturnSection from './VisionReturnSection'
import FinalCtaSection from './FinalCtaSection'
import ButlerDemoSection from '../butler-demo/ButlerDemoSection'

// Tightened flagship narrative — Vision → Product → Experience → Voice → Proof
// → Operations → Pricing → Vision → CTA. The PMS-integration, multi-property,
// and deployment-mode detail now live with the PMS Lite product and the pricing
// page, keeping this page focused on the guest story and the live proof.
export default function ButlerFlagship() {
  return (
    <main className="bg-obsidian">
      <ButlerFlagshipHero />
      <ButlerJourneySection />
      <ButlerProblemSection />
      <GuestExperienceSection />
      <VoiceSection />
      <ButlerDemoSection />
      <OperationsSection />
      <PricingSection />
      <VisionReturnSection />
      <FinalCtaSection />
    </main>
  )
}

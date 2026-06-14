import type { Metadata } from 'next'
import ContactHeroSection from '@/components/contact/ContactHeroSection'
import ContactFormSection from '@/components/contact/ContactFormSection'
import ContactInfoSection from '@/components/contact/ContactInfoSection'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Talk to SOYL AI — pilot Butler AI at your hotel, ask about PMS Lite, SOYL Hub or AI Desk, or just say hi.',
  alternates: { canonical: '/contact' },
}

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-obsidian flex flex-col pt-16">
      
      {/* Task 1: Hero Render */}
      <ContactHeroSection />
      
      {/* Task 3 & 4: Stateful Interactive Form */}
      <div className="flex-1 w-full flex flex-col items-center justify-center">
        <ContactFormSection />
      </div>

      {/* Task 2: Company Metadata footer */}
      <ContactInfoSection />

    </main>
  )
}

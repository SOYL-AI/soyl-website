import type { Metadata, Viewport } from 'next'
import { ViewTransitions } from 'next-view-transitions'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import SiteChrome from '@/components/layout/SiteChrome'
import JsonLd from '@/components/seo/JsonLd'
import { SITE, SAME_AS } from '@/lib/seo'

const DEFAULT_TITLE = 'SOYL AI — Butler AI, the AI Concierge for Hotels'

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: DEFAULT_TITLE, template: '%s | SOYL AI' },
  description: SITE.description,
  applicationName: SITE.name,
  keywords: SITE.keywords,
  authors: [{ name: SITE.legalName, url: SITE.url }],
  creator: SITE.legalName,
  publisher: SITE.legalName,
  alternates: { canonical: '/' },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
  },
  openGraph: {
    type: 'website',
    siteName: SITE.name,
    title: DEFAULT_TITLE,
    description: SITE.description,
    url: SITE.url,
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: DEFAULT_TITLE,
    description: SITE.description,
  },
  category: 'technology',
}

// Brand knowledge-panel signals: who SOYL AI is and what the site is.
const ORG_JSONLD = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: SITE.legalName,
  alternateName: ['SOYL AI', 'SOYL', 'Story Of Your Life'],
  url: SITE.url,
  logo: `${SITE.url}/images/logo.png`,
  description: SITE.description,
  foundingDate: '2026',
  founders: [
    { '@type': 'Person', name: 'Ryan Gomez' },
    { '@type': 'Person', name: 'Siddharth Priyatam' },
  ],
  address: { '@type': 'PostalAddress', addressLocality: 'Bengaluru', addressRegion: 'Karnataka', addressCountry: 'IN' },
  ...(SAME_AS.length ? { sameAs: SAME_AS } : {}),
}

const WEBSITE_JSONLD = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: SITE.name,
  alternateName: 'SOYL AI Private Limited',
  url: SITE.url,
  publisher: { '@type': 'Organization', name: SITE.legalName },
}

// Tells the browser to use dark UA defaults (scrollbars, form controls, etc.)
// from frame zero. themeColor is what the mobile chrome bar reads.
export const viewport: Viewport = {
  themeColor: '#030709',
  colorScheme: 'dark',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  // Inline background on html + body paints obsidian before the CSS file loads,
  // killing the white-flash FOUC on reload.
  return (
    <ViewTransitions>
      <html lang="en" suppressHydrationWarning style={{ backgroundColor: '#030709' }}>
        <body style={{ backgroundColor: '#030709' }}>
          <JsonLd data={ORG_JSONLD} />
          <JsonLd data={WEBSITE_JSONLD} />
          <SiteChrome navbar={<Navbar />} footer={<Footer />}>
            {children}
          </SiteChrome>
        </body>
      </html>
    </ViewTransitions>
  )
}

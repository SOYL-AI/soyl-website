// Single source of truth for the dedicated /pricing page.
// Mirrors SOYL_Pricing.md. Butler AI is per room/month; PMS Lite is a flat fee.

export const BUTLER_TIERS = [
  { name: 'Starter', price: '₹199', best: 'Getting started with a digital concierge', highlight: false },
  { name: 'Core', price: '₹299', best: 'Payments, dashboards, and upsell', highlight: false },
  { name: 'Butler', price: '₹499', best: 'The full AI layer — voice included', highlight: true },
]

// Feature matrix. Values map to the three tiers in order [Starter, Core, Butler].
export const BUTLER_FEATURES: { feature: string; values: [string, string, string] }[] = [
  { feature: 'Chat concierge', values: ['yes', 'yes', 'yes'] },
  { feature: 'QR system', values: ['yes', 'yes', 'yes'] },
  { feature: 'Hotel services listing', values: ['yes', 'yes', 'yes'] },
  { feature: 'Guest service requests', values: ['yes', 'yes', 'yes'] },
  { feature: 'Guest feedback', values: ['Basic', 'Full', 'Full'] },
  { feature: 'Razorpay payments', values: ['no', 'yes', 'yes'] },
  { feature: 'Ops dashboard', values: ['no', 'yes', 'yes'] },
  { feature: 'Upsell engine', values: ['no', 'Rule-based', 'AI-driven'] },
  { feature: 'Voice AI (inbound + outbound)', values: ['no', 'no', 'yes'] },
  { feature: 'Pre check-in calls (multilingual)', values: ['no', 'no', 'yes'] },
  { feature: 'SOS / security', values: ['no', 'no', 'yes'] },
  { feature: 'Staff management', values: ['no', 'no', 'yes'] },
  { feature: 'Operations management', values: ['no', 'no', 'yes'] },
  { feature: 'Cab + tourist-guide support', values: ['no', 'no', 'yes'] },
  { feature: 'Included voice minutes', values: ['no', 'no', 'yes'] },
  { feature: 'Priority support', values: ['no', 'no', 'yes'] },
  { feature: 'Onboarding / setup', values: ['Standard', 'Standard', 'Free'] },
]

export const BUTLER_EXAMPLES = [
  { rooms: 30, starter: '₹5,970', core: '₹8,970', butler: '₹14,970' },
  { rooms: 50, starter: '₹9,950', core: '₹14,950', butler: '₹24,950' },
  { rooms: 100, starter: '₹19,900', core: '₹29,900', butler: '₹49,900' },
]

export const PMS_LITE = {
  price: '₹9,999',
  unit: '/ month',
  note: 'A flat fee for any size of hotel — priced without OTA integration.',
  includes: [
    'Front desk and room management',
    'Check-in and check-out',
    'Folio management',
    'Customer management',
    'Revenue management',
    'Inventory',
    'Night audit',
  ],
  addon: { label: 'OTA / channel-manager integration', price: '+₹2,999 / month', note: 'proposed' },
}

export const BUNDLES = [
  { rooms: 30, butler: '₹14,970', pms: '₹9,999', total: '₹24,969' },
  { rooms: 50, butler: '₹24,950', pms: '₹9,999', total: '₹34,949' },
  { rooms: 100, butler: '₹49,900', pms: '₹9,999', total: '₹59,899' },
]

// Products without published pricing yet.
export const FUTURE_PRICING = [
  { name: 'SOYL Hub', tagline: 'In-room hardware', note: 'Per-device pricing, paired with a Butler plan. In development — talk to us for pilot terms.' },
  { name: 'AI Desk', tagline: 'Personal AI you own', note: 'A future product. Join the early-access list to be first to know.' },
]

export const PRICING_TERMS = [
  'Free trial: 1 month free on entry, then a minimum 3-month prepaid commitment.',
  'Billing: quarterly, in advance.',
  'Target segment: small and mid-size hotels up to 100 rooms.',
  'Voice usage: Butler includes a monthly voice-minute bundle; overage is metered (≈ ₹8–₹12 / minute).',
  'Items marked “proposed” are suggested starting points and not yet finalised.',
]

// Flagship content for the Butler AI (SOYL Concierge) product page.
// Kept serializable — icons are referenced by string and resolved via ICON_MAP
// so this module can be imported by server components without pulling client code.

// Live Butler phone line — calling this number connects to the AI butler.
export const BUTLER_CALL = {
  number: '08047283160',
  display: '080 4728 3160',
  tel: 'tel:08047283160',
}

export const BUTLER = {
  hero: {
    eyebrow: 'SOYL Concierge · Butler AI',
    title: 'The Butler in Their Pocket.\nThe Butler on the Desk.',
    subtitle:
      'Butler AI is an AI butler every hotel guest summons by scanning a QR code in their room. It handles room service, housekeeping, concierge requests, hotel information, multilingual support, voice conversations, wake-up calls, and the operational workflows behind all of it.',
    primaryCta: { label: 'Book a Demo', href: '/contact?product=butler-ai' },
    secondaryCta: { label: 'Try the Live Butler', href: '#try-butler' },
  },

  // ACT 3 → opening transition under the journey
  transition: {
    eyebrow: 'Building the future today',
    title: 'Not a concept. A product running in a real hotel.',
    body:
      'SOYL AI believes technology should adapt to people — not the other way around. Butler AI is the first production system built on that belief: a personalized intelligence that understands a guest’s context, remembers their preferences, and turns a hotel into something that simply responds.',
  },

  // THE PROBLEM — comparison storytelling
  problem: {
    eyebrow: 'Why hotels need this',
    title: 'The front desk was never meant to scale.',
    rows: [
      {
        before: 'Guests wait on hold, call the desk three times, and still don’t know if their towels are coming.',
        after: 'Guests ask once, in their own language, and watch the request move from received to done.',
      },
      {
        before: 'Staff drown in repetitive questions — Wi-Fi password, pool hours, late checkout — instead of doing hospitality.',
        after: 'The AI answers the routine from the hotel’s own knowledge; staff get only what needs a human.',
      },
      {
        before: 'Language barriers turn simple requests into guesswork and apologies.',
        after: 'Every guest is understood natively — voice or text — in the language they think in.',
      },
      {
        before: 'Upsell moments — a late checkout, a spa slot, a bottle of wine — quietly slip away.',
        after: 'The butler offers the right thing at the right moment, and posts the charge to the folio.',
      },
    ],
  },

  // THE GUEST EXPERIENCE
  guest: {
    eyebrow: 'The guest experience',
    title: 'Everything a guest needs, behind one QR code.',
    body: 'No app to download. No account to create. Scan, ask, and it’s handled.',
    features: [
      { icon: 'Sparkles', title: 'QR-Summoned', desc: 'Scan the code in the room. The butler opens instantly in the browser, already linked to the room.' },
      { icon: 'Lock', title: 'Secure Room Sessions', desc: 'Optional PIN and room-linked ordering keep every request and charge tied to the right guest.' },
      { icon: 'Heart', title: 'Room Service', desc: 'Full menus with modifiers, live ordering, and charges posted straight to the folio.' },
      { icon: 'Share', title: 'Housekeeping', desc: 'Towels, amenities, cleaning, turndown — requested in a tap and routed to the floor.' },
      { icon: 'Brain', title: 'Conversational Concierge', desc: 'Hotel FAQs, local recommendations, and real actions — grounded in the hotel’s own knowledge.' },
      { icon: 'History', title: 'Live Tracking', desc: 'Every order and request shows its status in real time, from accepted to completed.' },
      { icon: 'Zap', title: 'Running Bill', desc: 'Guests see their charges and folio at any moment — no surprises at checkout.' },
      { icon: 'Globe', title: 'Multilingual', desc: 'Guests communicate naturally in their preferred language, every time.' },
    ],
  },

  // VOICE AI — flagship capability
  voice: {
    eyebrow: 'Talk naturally',
    title: 'A voice that listens, understands, and acts.',
    body: 'In the app or over a phone call, Butler AI holds a real conversation — interruptible, natural, and aware of who it’s talking to.',
    capabilities: [
      { icon: 'Sparkles', title: 'In-App Voice', desc: 'Real-time, interruptible conversation that feels like talking to a person, not a menu tree.' },
      { icon: 'Globe', title: 'Phone Voice', desc: 'Guests call a number and speak normally. No app, no prompts — just a request, handled.' },
      { icon: 'Brain', title: 'Caller Recognition', desc: 'Identifies the guest and personalizes the conversation from the first word.' },
      { icon: 'History', title: 'Automated Calls', desc: 'Wake-up calls, room-ready and taxi-ready notifications, and proactive guest updates.' },
      { icon: 'Heart', title: 'Emotion-Aware', desc: 'Reads the moment and matches tone — calm when it should be, quick when it must be.' },
    ],
  },

  // STAFF OPERATIONS
  ops: {
    eyebrow: 'The hotel side',
    title: 'Run the property from a single board.',
    body: 'Every guest request becomes a tracked task. Staff see what’s happening, who owns it, and whether it’s on time.',
    capabilities: [
      { icon: 'Globe', title: 'Live Room Map', desc: 'Occupancy, guest status, and per-room actions across the whole property at a glance.' },
      { icon: 'Share', title: 'Request Board', desc: 'Incoming tasks with clear status progression and completion tracking.' },
      { icon: 'Brain', title: 'Department Routing', desc: 'Housekeeping, maintenance, and front desk each get exactly what’s theirs.' },
      { icon: 'Lock', title: 'Staff Roles', desc: 'Owner, Manager, Front Desk, and Housekeeping — each with the right view and permissions.' },
      { icon: 'Zap', title: 'SLA Tracking', desc: 'Operational performance made visible, so nothing quietly runs late.' },
    ],
  },

  // PMS INTEGRATION
  pms: {
    eyebrow: 'Works with your stack',
    title: 'It fits the systems you already run.',
    body: 'Butler AI connects to your existing PMS — like MEWS — so there’s no double entry and no disruption.',
    points: [
      'Room synchronization',
      'Reservation synchronization',
      'Guest synchronization',
      'Charge posting',
      'Folio updates',
    ],
    pillars: [
      { title: 'No double entry', desc: 'Charges and updates flow both ways. Staff never re-key what the AI already captured.' },
      { title: 'No disruption', desc: 'Butler layers onto your operation. Your team keeps the tools they know.' },
    ],
  },

  // OWNER & MULTI-PROPERTY
  owner: {
    eyebrow: 'For owners & groups',
    title: 'One console for the whole portfolio.',
    body: 'A superadmin layer for multi-property operators — control features, watch usage and margin, and keep the AI grounded in each hotel’s truth.',
    capabilities: [
      { icon: 'Globe', title: 'Portfolio Management', desc: 'Every property in one place, with per-hotel feature controls.' },
      { icon: 'Zap', title: 'Usage & Margin', desc: 'Track consumption and margin across the group, property by property.' },
      { icon: 'Brain', title: 'Knowledge Base & Grounding', desc: 'The AI answers from each hotel’s knowledge — not generic internet knowledge.' },
      { icon: 'Heart', title: 'Reviews', desc: 'Surface and respond to guest sentiment where it happens.' },
    ],
  },

  // DEPLOYMENT MODES
  deployment: {
    eyebrow: 'How you launch',
    title: 'Three ways to go live.',
    modes: [
      { name: 'Standalone', tagline: 'Fastest launch', desc: 'No PMS required. Stand Butler up on its own and start serving guests today.' },
      { name: 'Integration', tagline: 'Works with your PMS', desc: 'Connect to your existing PMS, such as MEWS, for two-way sync and charge posting.' },
      { name: 'PMS Module', tagline: 'Inside the SOYL ecosystem', desc: 'Bundled as a module within the SOYL PMS for operators going all-in.' },
    ],
  },

  // PRICING — per room, per month
  pricing: {
    eyebrow: 'Pricing',
    title: 'Per room, per month — with a month on us.',
    note: 'Larger portfolios — let’s talk enterprise terms.',
    plans: [
      {
        name: 'Starter',
        price: '₹199',
        unit: '/room / month',
        desc: 'Getting started with a digital concierge.',
        features: ['Chat concierge', 'QR system', 'Hotel services listing', 'Guest service requests', 'Basic guest feedback'],
        highlight: false,
      },
      {
        name: 'Core',
        price: '₹299',
        unit: '/room / month',
        desc: 'Payments, dashboards, and upsell.',
        features: ['Everything in Starter', 'Razorpay payments', 'Operations dashboard', 'Rule-based upsell engine', 'Full guest feedback'],
        highlight: false,
      },
      {
        name: 'Butler',
        price: '₹499',
        unit: '/room / month',
        desc: 'The full AI layer — voice included.',
        features: ['Everything in Core', 'Voice AI (inbound + outbound)', 'Multilingual pre check-in calls', 'SOS / security & staff management', 'Cab + tourist-guide support', 'Free onboarding + priority support'],
        highlight: true,
      },
    ],
    pmsModule: 'Every hotel starts with a 1-month free trial, then a 3-month prepaid plan (billed quarterly). PMS Lite — the property backbone — is a flat ₹9,999/month, standalone or bundled.',
  },

  // ACT 6 — back to the vision
  vision: {
    eyebrow: 'Why SOYL AI',
    title: 'Butler AI is just the beginning.',
    body:
      'SOYL AI — Story Of Your Life — is building an ecosystem of deeply personalized AI systems. Butler AI is the first production implementation of that vision: intelligence that understands context, remembers, and becomes a natural extension of human life. The hotel is where it starts. It is not where it ends.',
  },

  finalCta: {
    title: 'Experience Butler AI yourself.',
    body: 'Call the live butler and just talk to it. Or scan, type, and watch a request resolve itself — then imagine it running your property.',
    actions: [
      { label: 'Book a Demo', href: '/contact?product=butler-ai', variant: 'primary' as const },
      { label: `Call Butler · ${BUTLER_CALL.display}`, href: BUTLER_CALL.tel, variant: 'ghost' as const },
      { label: 'Try the Live Butler', href: '#try-butler', variant: 'ghost' as const },
    ],
  },
}

export type ButlerContent = typeof BUTLER

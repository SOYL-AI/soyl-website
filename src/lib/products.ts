export type ProductCategory = 'Hospitality' | 'Future'

export interface Product {
  slug: string
  name: string
  shortName: string
  tagline: string
  category: ProductCategory
  description: string
  longDescription: string
  features: { icon: string; title: string; description: string }[]
  steps: { title: string; desc: string }[]
  tags: string[]
}

export const PRODUCTS: Product[] = [
  {
    slug: 'butler-ai',
    name: 'Butler AI',
    shortName: 'Butler AI',
    tagline: 'The AI Butler for Every Hotel Guest',
    category: 'Hospitality',
    description: 'An AI butler every guest summons by scanning a QR code — room service, housekeeping, concierge, voice, and multilingual support, with every request routed straight to staff.',
    longDescription: 'Butler AI (SOYL Concierge) is a guest-facing AI butler and a complete operations layer in one. Guests scan a QR code in their room — no app to download — and instantly order room service, request housekeeping, ask the concierge anything, place a voice call, or schedule a wake-up. Behind the glass, every request is routed to the right department, tracked to completion, and posted to the hotel’s PMS. The AI answers from the hotel’s own knowledge, not the open internet — so it never invents a policy, a price, or a place.',
    features: [
      { icon: 'Sparkles', title: 'Summoned by a QR Code', description: 'A guest scans the code in their room and the butler opens instantly. No app store, no download, no account — just service in seconds.' },
      { icon: 'Brain', title: 'Requests That Route Themselves', description: 'Room service, housekeeping, and concierge requests flow straight to the right staff queue, tracked from “received” to “done”.' },
      { icon: 'Globe', title: 'Speaks Their Language', description: 'Natural voice and chat in the guest’s own language — in-app or over a phone call — grounded in the hotel’s real information.' },
    ],
    steps: [
      { title: 'Scan & summon', desc: 'A guest scans the QR code in their room. Butler AI opens in their browser, already knowing which room they’re in — no app, no learning curve.' },
      { title: 'Ask or order', desc: 'Order room service, request housekeeping, ask the concierge, or just talk. Butler understands the intent and confirms in seconds, in any language.' },
      { title: 'Routed & tracked', desc: 'Each request lands in the right department’s queue, staff accept and complete it, and the guest watches progress live — with charges posted to the PMS automatically.' },
    ],
    tags: ['Hospitality', 'Concierge', 'Voice AI', 'PMS'],
  },
  {
    slug: 'pms-lite',
    name: 'PMS Lite',
    shortName: 'PMS Lite',
    tagline: 'The Property System, Reimagined',
    category: 'Hospitality',
    description: 'A modern, affordable property-management backbone — front desk, reservations, folios, and night audit — without the bloat or the per-seat sticker shock of legacy PMS.',
    longDescription: 'PMS Lite is the operational foundation underneath a great stay. Front desk, check-in and check-out, folios, guest profiles, revenue, inventory, and night audit — all in one fast, clean system any hotel can run from day one. A flat monthly fee, no per-seat surprises, and it pairs natively with Butler AI so the guest layer and the operations layer finally speak the same language.',
    features: [
      { icon: 'Globe', title: 'Front Desk & Rooms', description: 'Check-in, check-out, room and rate management in one fast workspace your team learns in an afternoon.' },
      { icon: 'Zap', title: 'Folios & Revenue', description: 'Folio management, charge posting, and revenue tracking — no spreadsheets, no double entry.' },
      { icon: 'Shield', title: 'Night Audit & Inventory', description: 'Automated night audit and live inventory keep the books honest while you sleep.' },
    ],
    steps: [
      { title: 'Set up your property', desc: 'Add rooms, rates, and your team. PMS Lite is running the same day — no migration project, no consultants.' },
      { title: 'Run the desk', desc: 'Reservations, check-ins, folios, and customer profiles flow through one clean workspace built for speed.' },
      { title: 'Close the day', desc: 'Automated night audit reconciles the day; revenue and inventory stay current without anyone re-keying a thing.' },
    ],
    tags: ['PMS', 'Operations', 'Hospitality'],
  },
  {
    slug: 'soyl-hub',
    name: 'SOYL Hub',
    shortName: 'SOYL Hub',
    tagline: 'Intelligence, In the Room',
    category: 'Hospitality',
    description: 'A beautifully engineered in-room device that gives every guest a voice-first concierge and gives the hotel a sensing, responsive room — privately, on-property.',
    longDescription: 'SOYL Hub is the physical layer of Butler AI. A single, quietly powerful device in the room that listens when spoken to, senses the space, and connects the guest to everything the hotel offers — voice concierge, room controls, service requests, and safety — without an app or a phone. On-property intelligence keeps it fast and private, even when the internet flickers.',
    features: [
      { icon: 'Sparkles', title: 'Voice-First Concierge', description: 'Speak naturally to the room — service, information, wake-ups, and help, entirely hands-free.' },
      { icon: 'Lock', title: 'On-Property & Private', description: 'Local processing keeps guest conversations fast and private — the room thinks for itself.' },
      { icon: 'Brain', title: 'A Room That Senses', description: 'Ambient sensing lets the room respond to presence, comfort, and safety — quietly, in the background.' },
    ],
    steps: [
      { title: 'Place the Hub', desc: 'One device per room, on the nightstand or desk. It pairs with Butler AI and the property in minutes.' },
      { title: 'The guest speaks', desc: 'No app, no remote. The guest just talks — for towels, room service, the pool hours, or a 6am wake-up.' },
      { title: 'The room responds', desc: 'Requests route to staff, the room adapts to presence and comfort, and safety is one word away.' },
    ],
    tags: ['Hardware', 'Voice', 'Edge AI', 'Hospitality'],
  },
  {
    slug: 'ai-desk',
    name: 'AI Desk',
    shortName: 'AI Desk',
    tagline: 'Your Life, Understood',
    category: 'Future',
    description: 'A personal intelligence that lives on hardware you own — remembering your files, conversations, and context, and turning them into understanding.',
    longDescription: 'AI Desk is the long-term expression of the SOYL AI philosophy: intelligence that adapts to you, not the other way around. It runs on a private device you own, weaving your files, conversations, tasks, and preferences into a living knowledge graph — then reasons over that context the way someone who truly knows you would. No data leaves your home. The more it understands, the more it quietly disappears into the background of your life.',
    features: [
      { icon: 'History', title: 'A Living Memory', description: 'Your files, notes, and conversations become a connected, queryable memory graph that grows with you.' },
      { icon: 'Lock', title: 'Yours, Privately', description: 'Runs on hardware you own. Your context is indexed and reasoned over locally — it never leaves home.' },
      { icon: 'Brain', title: 'Context Becomes Understanding', description: 'It reasons over what it knows about you — your world, your projects, your preferences — not the generic internet.' },
    ],
    steps: [
      { title: 'Connect your world', desc: 'Point AI Desk at your files, notes, calendar, and conversations. It indexes them locally into a private memory.' },
      { title: 'Context accumulates', desc: 'Every document, message, and task becomes a node in a living graph — connections form, patterns emerge.' },
      { title: 'Intelligence emerges', desc: 'Ask in plain language. AI Desk answers from your life’s context, anticipates, and acts — quietly, on your terms.' },
    ],
    tags: ['Edge AI', 'Privacy', 'Personal AI', 'Future'],
  },
]

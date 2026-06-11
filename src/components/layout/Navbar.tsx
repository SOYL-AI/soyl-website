'use client'
import { useState, useEffect } from 'react'
import { Link } from 'next-view-transitions'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils'
import { PRODUCTS } from '@/lib/products'
import { ICON_MAP } from '@/lib/icons'

const PRODUCT_ICON: Record<string, string> = {
  'butler-ai': 'Globe',
  'pms-lite': 'Zap',
  'soyl-hub': 'Sparkles',
  'ai-desk': 'Brain',
}

const RESOURCE_GROUPS = [
  {
    heading: 'Company',
    links: [
      { label: 'About', href: '/about', desc: 'Who we are and why' },
      { label: 'How We Work', href: '/how-we-work', desc: 'Our process and principles' },
      { label: 'Careers', href: '/careers', desc: 'Build the future with us' },
    ],
  },
  {
    heading: 'Resources',
    links: [
      { label: 'Library', href: '/library', desc: 'Writing & research' },
      { label: 'Roadmap', href: '/roadmap', desc: 'Where we’re headed' },
      { label: 'Security', href: '/security', desc: 'Trust & data privacy' },
    ],
  },
]

type MenuKey = 'products' | 'resources' | null

// Routes that render a light (pearl) background — the navbar adapts to stay
// legible at the top (before it gains its dark scrolled background).
const LIGHT_ROUTES = ['/products/soyl-hub']

function ProductsPanel() {
  const hospitality = PRODUCTS.filter((p) => p.category === 'Hospitality')
  const future = PRODUCTS.filter((p) => p.category === 'Future')

  const Item = ({ slug }: { slug: string }) => {
    const p = PRODUCTS.find((x) => x.slug === slug)!
    const Icon = ICON_MAP[PRODUCT_ICON[slug]] ?? ICON_MAP['Sparkles']
    return (
      <Link
        href={`/products/${p.slug}`}
        className="group flex items-start gap-3 rounded-xl p-3 hover:bg-mint/[0.06] transition-colors"
      >
        <span className="mt-0.5 w-9 h-9 rounded-lg bg-mint/8 border border-mint/20 flex items-center justify-center text-mint shrink-0 group-hover:bg-mint/15 transition-colors">
          <Icon size={16} />
        </span>
        <span className="min-w-0">
          <span className="block text-soyl-white text-sm font-medium group-hover:text-mint transition-colors">{p.name}</span>
          <span className="block text-graphite text-xs leading-snug mt-0.5 truncate">{p.tagline}</span>
        </span>
      </Link>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div>
        <p className="text-mint/70 text-[10px] font-mono uppercase tracking-[0.2em] px-3 mb-2">Hospitality</p>
        <div className="flex flex-col">
          {hospitality.map((p) => <Item key={p.slug} slug={p.slug} />)}
        </div>
      </div>
      <div className="md:border-l md:border-mint/10 md:pl-6">
        <p className="text-mint/70 text-[10px] font-mono uppercase tracking-[0.2em] px-3 mb-2">Future</p>
        <div className="flex flex-col">
          {future.map((p) => <Item key={p.slug} slug={p.slug} />)}
        </div>
        <div className="flex items-center gap-4 px-3 mt-3">
          <Link href="/products" className="inline-flex items-center gap-1 text-mint text-xs hover:gap-2 transition-all">
            View all products →
          </Link>
          <Link href="/pricing" className="inline-flex items-center gap-1 text-graphite text-xs hover:text-mint transition-colors">
            Pricing
          </Link>
        </div>
      </div>
    </div>
  )
}

function ResourcesPanel() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {RESOURCE_GROUPS.map((group, i) => (
        <div key={group.heading} className={i === 1 ? 'md:border-l md:border-mint/10 md:pl-6' : ''}>
          <p className="text-mint/70 text-[10px] font-mono uppercase tracking-[0.2em] px-3 mb-2">{group.heading}</p>
          <div className="flex flex-col">
            {group.links.map((l) => (
              <Link key={l.href} href={l.href} className="group rounded-xl p-3 hover:bg-mint/[0.06] transition-colors">
                <span className="block text-soyl-white text-sm font-medium group-hover:text-mint transition-colors">{l.label}</span>
                <span className="block text-graphite text-xs mt-0.5">{l.desc}</span>
              </Link>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [open, setOpen] = useState<MenuKey>(null)
  const [mobileSection, setMobileSection] = useState<MenuKey>(null)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close menus on route change. Deferred to satisfy react-hooks/set-state-in-effect.
  useEffect(() => {
    const t = setTimeout(() => {
      setOpen(null)
      setMenuOpen(false)
    }, 0)
    return () => clearTimeout(t)
  }, [pathname])

  // On a light page, while the bar is still transparent (not scrolled, no open
  // panel), use dark text so it stays legible against the pearl background.
  const onLight = LIGHT_ROUTES.includes(pathname) && !scrolled && !open

  const triggerCls = (active: boolean) =>
    cn(
      'inline-flex items-center gap-1 text-sm transition-colors duration-200',
      active ? 'text-mint' : onLight ? 'text-obsidian/70 hover:text-obsidian' : 'text-graphite hover:text-mint',
    )

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b',
        scrolled || open ? 'bg-obsidian/95 backdrop-blur-md border-mint/10' : 'bg-transparent border-transparent',
      )}
      onMouseLeave={() => setOpen(null)}
    >
      <div className="max-w-content mx-auto px-6 lg:px-16 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <Image src="/images/logo.png" alt="SOYL AI Logo" width={48} height={48} className="h-14 w-auto object-contain" priority />
          <span className={cn('font-display font-bold tracking-tight', onLight ? 'text-obsidian' : 'text-soyl-white')}>SOYL AI</span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          <div onMouseEnter={() => setOpen('products')}>
            <Link href="/products" className={triggerCls(open === 'products' || pathname.startsWith('/products'))}>
              Products <ChevronDown size={14} className={cn('transition-transform', open === 'products' && 'rotate-180')} />
            </Link>
          </div>
          <div onMouseEnter={() => setOpen('resources')}>
            <button className={triggerCls(open === 'resources')}>
              Resources <ChevronDown size={14} className={cn('transition-transform', open === 'resources' && 'rotate-180')} />
            </button>
          </div>
          <Link href="/pricing" onMouseEnter={() => setOpen(null)} className={triggerCls(pathname === '/pricing')}>
            Pricing
          </Link>
        </div>

        {/* Desktop CTA */}
        <Link
          href="/products/butler-ai#try-butler"
          className={cn(
            'hidden md:inline-flex items-center px-4 py-2 text-sm rounded transition-all duration-200',
            onLight
              ? 'border border-obsidian/30 text-obsidian hover:bg-obsidian hover:text-soyl-white'
              : 'border border-mint/40 text-mint hover:bg-mint hover:text-obsidian',
          )}
        >
          Try Butler →
        </Link>

        {/* Mobile toggle */}
        <button
          className={cn('md:hidden transition-colors', onLight ? 'text-obsidian' : 'text-graphite hover:text-mint')}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Desktop dropdown panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="hidden md:block absolute left-0 right-0 top-16"
            onMouseEnter={() => setOpen(open)}
          >
            <div className="max-w-content mx-auto px-6 lg:px-16">
              <div className="bg-obsidian/95 backdrop-blur-md border border-mint/10 rounded-2xl shadow-[0_30px_80px_rgba(0,0,0,0.5)] p-6 max-w-2xl">
                {open === 'products' ? <ProductsPanel /> : <ResourcesPanel />}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile dropdown */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="md:hidden overflow-hidden bg-obsidian border-t border-mint/10"
          >
            <div className="px-6 py-4 flex flex-col gap-1">
              {/* Products accordion */}
              <button
                className="flex items-center justify-between py-2 text-soyl-white text-sm"
                onClick={() => setMobileSection(mobileSection === 'products' ? null : 'products')}
              >
                Products <ChevronDown size={16} className={cn('transition-transform', mobileSection === 'products' && 'rotate-180')} />
              </button>
              {mobileSection === 'products' && (
                <div className="pl-3 flex flex-col gap-2 pb-2">
                  {PRODUCTS.map((p) => (
                    <Link key={p.slug} href={`/products/${p.slug}`} onClick={() => setMenuOpen(false)} className="text-graphite text-sm hover:text-mint transition-colors">
                      {p.name} <span className="text-graphite/50 text-xs">· {p.category}</span>
                    </Link>
                  ))}
                  <Link href="/products" onClick={() => setMenuOpen(false)} className="text-mint text-xs">View all products →</Link>
                  <Link href="/pricing" onClick={() => setMenuOpen(false)} className="text-graphite text-xs hover:text-mint transition-colors">Pricing</Link>
                </div>
              )}

              {/* Resources accordion */}
              <button
                className="flex items-center justify-between py-2 text-soyl-white text-sm"
                onClick={() => setMobileSection(mobileSection === 'resources' ? null : 'resources')}
              >
                Resources <ChevronDown size={16} className={cn('transition-transform', mobileSection === 'resources' && 'rotate-180')} />
              </button>
              {mobileSection === 'resources' && (
                <div className="pl-3 flex flex-col gap-2 pb-2">
                  {RESOURCE_GROUPS.flatMap((g) => g.links).map((l) => (
                    <Link key={l.href} href={l.href} onClick={() => setMenuOpen(false)} className="text-graphite text-sm hover:text-mint transition-colors">
                      {l.label}
                    </Link>
                  ))}
                </div>
              )}

              <Link
                href="/pricing"
                onClick={() => setMenuOpen(false)}
                className={cn('py-2 text-sm transition-colors', pathname === '/pricing' ? 'text-mint' : 'text-soyl-white hover:text-mint')}
              >
                Pricing
              </Link>

              <Link
                href="/products/butler-ai#try-butler"
                onClick={() => setMenuOpen(false)}
                className="mt-3 inline-flex items-center justify-center px-4 py-2.5 text-sm border border-mint/40 text-mint rounded hover:bg-mint hover:text-obsidian transition-all"
              >
                Try Butler →
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}

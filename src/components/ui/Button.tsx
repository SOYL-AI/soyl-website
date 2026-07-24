import { cn } from '@/lib/utils'
import { Link } from 'next-view-transitions'

interface Props {
  children: React.ReactNode
  variant?: 'primary' | 'ghost'
  href?: string
  className?: string
  onClick?: () => void
}

export default function Button({ children, variant = 'primary', href, className, onClick }: Props) {
  const base = 'inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-medium tracking-[0.16em] uppercase transition-all duration-300 ease-out cursor-pointer shadow-[0_10px_30px_rgba(2,6,8,0.25)] hover:-translate-y-0.5 active:translate-y-0'
  const styles = {
    primary: 'border border-mint/70 bg-mint/10 text-mint hover:bg-mint hover:text-obsidian',
    ghost:   'border border-white/15 bg-white/[0.03] text-soyl-white hover:border-mint/70 hover:text-mint',
  }
  const combined = cn(base, styles[variant], className)
  if (href) return <Link href={href} className={combined}>{children}</Link>
  return <button onClick={onClick} className={combined}>{children}</button>
}

import { cn } from '@/lib/utils'

export default function SectionLabel({ children, className }: { children: string; className?: string }) {
  return (
    <p className={cn('text-mint text-[11px] tracking-[0.3em] uppercase mb-3 flex items-center gap-3 font-medium', className)}>
      <span className="inline-flex h-2 w-2 rounded-full bg-mint/80" />
      {children}
      <span className="w-10 h-px bg-mint/60 inline-block" />
    </p>
  )
}

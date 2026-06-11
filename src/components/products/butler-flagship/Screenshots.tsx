import Image from 'next/image'
import { cn } from '@/lib/utils'

// Real product screenshots, framed as premium product imagery.
// Guest app shots are portrait (~9:20); console shots are wide (~2.21:1).

export function PhoneShot({
  src,
  alt,
  className,
}: {
  src: string
  alt: string
  className?: string
}) {
  return (
    <div className={cn('relative mx-auto w-[228px] shrink-0', className)}>
      <div className="rounded-[2rem] border border-mint/15 bg-[#05090b] p-2 shadow-[0_24px_70px_rgba(0,0,0,0.55)]">
        <div className="flex justify-center mb-1">
          <div className="w-16 h-1 rounded-full bg-mint/15" />
        </div>
        <div className="rounded-[1.5rem] overflow-hidden border border-mint/8 bg-white">
          <Image src={src} alt={alt} width={376} height={820} className="w-full h-auto" />
        </div>
      </div>
    </div>
  )
}

export function ConsoleShot({
  src,
  alt,
  label,
  className,
  priority = false,
}: {
  src: string
  alt: string
  label: string
  className?: string
  priority?: boolean
}) {
  return (
    <figure className={cn('rounded-2xl border border-mint/12 overflow-hidden bg-card-bg shadow-[0_24px_70px_rgba(0,0,0,0.5)]', className)}>
      <div className="flex items-center gap-2 px-4 py-3 border-b border-mint/10 bg-obsidian/60">
        <span className="w-2.5 h-2.5 rounded-full bg-mint/30" />
        <span className="w-2.5 h-2.5 rounded-full bg-mint/20" />
        <span className="w-2.5 h-2.5 rounded-full bg-mint/15" />
        <span className="text-graphite text-[10px] font-mono uppercase tracking-widest ml-2">{label}</span>
      </div>
      <Image src={src} alt={alt} width={1916} height={866} className="w-full h-auto" priority={priority} />
    </figure>
  )
}

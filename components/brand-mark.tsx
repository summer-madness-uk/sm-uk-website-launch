import Image from 'next/image'
import { LOGO_ALT } from '@/lib/links'

export function BrandMark({ priority = false }: { priority?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <Image
        src="/images/smuk-logo.jpg"
        alt={LOGO_ALT}
        width={54}
        height={54}
        priority={priority}
        className="size-12 shrink-0 rounded-md border border-brand-orange-border md:size-14"
      />
      <span className="flex flex-col leading-tight">
        <span className="font-heading text-2xl font-bold uppercase tracking-wide text-foreground">SM UK</span>
        <span className="text-xs font-bold uppercase tracking-widest text-foreground">Non Profit &amp; Social Enterprise</span>
      </span>
    </span>
  )
}

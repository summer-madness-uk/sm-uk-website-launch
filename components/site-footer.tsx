import Image from 'next/image'
import { LOGO_ALT, WEBSITE_URL } from '@/lib/links'

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div aria-hidden="true" className="brand-gradient h-1 w-full" />
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-5 px-5 py-8 sm:flex-row sm:items-center sm:justify-between md:px-8">
        <div className="flex items-center gap-4">
          <Image
            src="/images/smuk-logo.jpg"
            alt={LOGO_ALT}
            width={48}
            height={48}
            className="size-12 rounded-lg ring-1 ring-brand-orange/60"
          />
          <p className="font-heading text-lg font-bold">SM UK Social Enterprise</p>
        </div>
        <a href={WEBSITE_URL} className="font-semibold text-foreground underline underline-offset-4 hover:text-brand-orange-light">
          Visit our website
        </a>
      </div>
    </footer>
  )
}

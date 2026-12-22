import Image from 'next/image'
import { BROADCAST_URL, LOGO_ALT, WEBSITE_URL } from '@/lib/links'

export function SiteHeader() {
  return (
    <header className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-5 py-5 md:px-8">
      <a href={WEBSITE_URL} className="shrink-0">
        <Image
          src="/images/smuk-logo.jpg"
          alt={LOGO_ALT}
          width={56}
          height={56}
          priority
          className="size-12 rounded-lg ring-1 ring-brand-orange/60 md:size-14"
        />
      </a>
      <nav aria-label="Main">
        <ul className="flex items-center gap-5 text-sm font-medium md:gap-8 md:text-base">
          <li>
            <a href={WEBSITE_URL} className="text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline">
              Website
            </a>
          </li>
          <li>
            <a href={BROADCAST_URL} className="text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline">
              Broadcast board
            </a>
          </li>
        </ul>
      </nav>
    </header>
  )
}

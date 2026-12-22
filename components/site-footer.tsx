import Image from 'next/image'
import { LOGO_ALT, SERVICES, WEBSITE_URL, type ServiceTone } from '@/lib/links'

const toneText: Record<ServiceTone, string> = {
  biz: 'text-brand-orange-light',
  bda: 'text-brand-orange-light',
  ball: 'text-brand-blue-light',
  plain: 'text-muted-foreground',
}

export function SiteFooter() {
  return (
    <footer className="bg-background">
      <div aria-hidden="true" className="brand-bar h-1" />
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-5 py-10 md:flex-row md:items-start md:justify-between md:px-8">
        <div className="flex items-center gap-4">
          <Image
            src="/images/smuk-logo.jpg"
            alt={LOGO_ALT}
            width={54}
            height={54}
            className="size-14 shrink-0 rounded-md border border-brand-orange-border"
          />
          <div className="flex flex-col gap-1">
            <p className="font-heading text-xl font-bold tracking-wide">SM UK Non Profit &amp; Social Enterprise</p>
            <a href={WEBSITE_URL} className="text-foreground underline underline-offset-4 hover:text-brand-orange-light">
              Visit our website
            </a>
          </div>
        </div>
        <nav aria-label="SM UK services in footer" className="flex flex-col gap-2">
          <h2 className="font-heading text-xl font-bold uppercase tracking-wide">Services</h2>
          <ul className="flex flex-col gap-1.5">
            {SERVICES.map((service) => (
              <li key={service.label}>
                <a
                  href={service.href}
                  className={`underline underline-offset-4 hover:text-foreground ${toneText[service.tone]}`}
                >
                  {service.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  )
}

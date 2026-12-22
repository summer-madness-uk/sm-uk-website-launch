import { BrandMark } from '@/components/brand-mark'
import { ServicePills } from '@/components/service-pills'
import { WEBSITE_URL } from '@/lib/links'

export function SiteHeader() {
  return (
    <header className="bg-background">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-5 py-4 md:px-8">
        <a href={WEBSITE_URL} aria-label="SM UK Non Profit & Social Enterprise website" className="shrink-0 self-start">
          <BrandMark priority />
        </a>
        <ServicePills label="SM UK services" />
      </div>
      <div aria-hidden="true" className="brand-bar h-1" />
    </header>
  )
}

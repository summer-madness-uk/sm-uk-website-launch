import { ExploreCards } from '@/components/explore-cards'
import { LaunchHero } from '@/components/launch-hero'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'

export default function Page() {
  return (
    <div className="relative flex min-h-dvh flex-col overflow-hidden">
      <SiteHeader />
      <main className="flex-1">
        <LaunchHero />
        <ExploreCards />
      </main>
      <SiteFooter />
    </div>
  )
}

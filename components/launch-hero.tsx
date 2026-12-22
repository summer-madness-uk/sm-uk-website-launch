import { ArrowRight } from 'lucide-react'
import { BROADCAST_URL, WEBSITE_URL } from '@/lib/links'

export function LaunchHero() {
  return (
    <section aria-labelledby="launch-heading" className="mx-auto w-full max-w-6xl px-5 pb-16 pt-12 md:px-8 md:pb-24 md:pt-20">
      <div className="flex max-w-3xl flex-col items-start gap-6">
        <p className="animate-rise inline-flex items-center gap-2 rounded-full border border-brand-blue-border bg-card px-4 py-1.5 text-sm font-semibold tracking-wide text-foreground">
          <span aria-hidden="true" className="brand-gradient size-2 rounded-full" />
          Summer Madness UK · Website Launch
        </p>

        <h1
          id="launch-heading"
          className="animate-rise font-heading text-5xl font-extrabold leading-none tracking-tight text-balance [animation-delay:80ms] sm:text-6xl md:text-8xl"
        >
          Our new website is <span className="brand-gradient-text">live</span>
        </h1>

        <div aria-hidden="true" className="brand-gradient animate-rise h-2 w-40 rounded-full [animation-delay:140ms] md:h-3 md:w-64" />

        <p className="animate-rise max-w-xl text-lg leading-relaxed text-muted-foreground text-pretty [animation-delay:200ms] md:text-xl">
          Explore SM UK Social Enterprise online, discover what we do, and find the latest updates in one place.
        </p>

        <div className="animate-rise flex w-full flex-col gap-4 pt-2 [animation-delay:260ms] sm:w-auto sm:flex-row sm:items-center sm:gap-6">
          <a
            href={WEBSITE_URL}
            className="group inline-flex items-center justify-center gap-3 rounded-full bg-primary px-8 py-4 font-heading text-lg font-bold text-primary-foreground shadow-lg shadow-brand-orange/25 transition-all hover:-translate-y-0.5 hover:bg-brand-orange-light md:px-10 md:py-5 md:text-xl"
          >
            Visit our website
            <ArrowRight aria-hidden="true" className="size-5 transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href={BROADCAST_URL}
            className="inline-flex items-center justify-center gap-2 rounded-full border border-brand-blue bg-secondary px-6 py-3 text-base font-semibold text-secondary-foreground transition-colors hover:border-brand-orange hover:text-brand-orange-light"
          >
            Live broadcast board
          </a>
        </div>
      </div>
    </section>
  )
}

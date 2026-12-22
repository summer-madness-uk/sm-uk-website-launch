import { ArrowRight } from 'lucide-react'
import { BROADCAST_URL, WEBSITE_URL } from '@/lib/links'

export function LaunchHero() {
  return (
    <section aria-labelledby="launch-heading" className="mx-auto w-full max-w-6xl px-5 pb-16 pt-12 md:px-8 md:pb-24 md:pt-20">
      <div className="flex max-w-3xl flex-col items-start gap-6">
        <p className="animate-rise inline-flex items-center rounded-md bg-brand-orange px-3 py-1.5 text-sm font-bold uppercase tracking-widest text-primary-foreground">
          SM UK · Website Launch
        </p>

        <h1
          id="launch-heading"
          className="animate-rise font-heading text-6xl font-bold uppercase leading-none tracking-tight text-balance [animation-delay:80ms] sm:text-7xl md:text-8xl"
        >
          Our new website is <span className="text-brand-orange">live</span>
        </h1>

        <div aria-hidden="true" className="brand-bar animate-rise h-1.5 w-40 [animation-delay:140ms] md:w-64" />

        <p className="animate-rise max-w-xl text-lg leading-relaxed text-foreground text-pretty [animation-delay:200ms] md:text-xl">
          Explore SM UK Non Profit &amp; Social Enterprise online, discover what we do, and find the latest updates in one place.
        </p>

        <div className="animate-rise flex w-full flex-col gap-4 pt-2 [animation-delay:260ms] sm:w-auto sm:flex-row sm:items-center sm:gap-6">
          <a
            href={WEBSITE_URL}
            className="group inline-flex items-center justify-center gap-3 rounded-full bg-primary px-8 py-4 font-heading text-xl font-bold uppercase tracking-wide text-primary-foreground shadow-lg shadow-brand-orange/25 transition-all hover:-translate-y-0.5 hover:bg-brand-orange-light md:px-10 md:py-5 md:text-2xl"
          >
            Visit our website
            <ArrowRight aria-hidden="true" className="size-5 transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href={BROADCAST_URL}
            className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-brand-blue bg-brand-blue-soft px-6 py-3 text-base font-bold text-foreground transition-colors hover:bg-brand-blue hover:text-primary-foreground"
          >
            Live broadcast board
          </a>
        </div>
      </div>
    </section>
  )
}

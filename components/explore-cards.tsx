import { ArrowUpRight } from 'lucide-react'
import { BROADCAST_URL, WEBSITE_URL } from '@/lib/links'

const cards = [
  {
    title: 'Discover SM UK',
    body: 'Learn about SM UK Non Profit & Social Enterprise and the work we do.',
    href: WEBSITE_URL,
    accent: 'bg-brand-orange',
  },
  {
    title: 'See the latest updates',
    body: 'Find our newest updates together on the website.',
    href: WEBSITE_URL,
    accent: 'bg-brand-blue',
  },
  {
    title: 'Check the live broadcast board',
    body: 'Go straight to the live broadcast board on our website.',
    href: BROADCAST_URL,
    accent: 'bg-brand-blue',
  },
]

export function ExploreCards() {
  return (
    <section aria-labelledby="explore-heading" className="mx-auto w-full max-w-6xl px-5 pb-20 md:px-8 md:pb-28">
      <h2 id="explore-heading" className="sr-only">
        Explore the new website
      </h2>
      <ul className="grid gap-4 md:grid-cols-3 md:gap-6">
        {cards.map((card) => (
          <li key={card.title}>
            <a
              href={card.href}
              className="group flex h-full flex-col gap-3 overflow-hidden rounded-2xl border border-border bg-card p-6 transition-colors hover:border-brand-orange md:p-7"
            >
              <span aria-hidden="true" className={`h-1.5 w-10 rounded-full ${card.accent}`} />
              <span className="flex items-start justify-between gap-3">
                <span className="font-heading text-2xl font-bold uppercase tracking-wide text-card-foreground text-balance md:text-3xl">{card.title}</span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="mt-1 size-5 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground"
                />
              </span>
              <span className="leading-relaxed text-muted-foreground">{card.body}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}

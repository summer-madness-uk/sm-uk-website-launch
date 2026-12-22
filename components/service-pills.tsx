import { SERVICES, type ServiceTone } from '@/lib/links'

const toneClasses: Record<ServiceTone, string> = {
  biz: 'border-brand-orange bg-brand-orange text-primary-foreground hover:bg-brand-orange-light hover:border-brand-orange-light',
  bda: 'border-brand-orange bg-brand-orange-soft text-foreground hover:border-brand-orange-light',
  ball: 'border-brand-blue bg-brand-blue text-primary-foreground hover:bg-brand-blue-light hover:border-brand-blue-light',
  plain: 'border-border bg-card text-foreground hover:border-muted-foreground',
}

export function ServicePills({ label }: { label: string }) {
  return (
    <nav aria-label={label}>
      <ul className="flex flex-wrap gap-1.5">
        {SERVICES.map((service) => (
          <li key={service.label}>
            <a
              href={service.href}
              className={`inline-flex min-h-11 items-center rounded-full border px-3 py-2 text-sm font-bold transition-colors ${toneClasses[service.tone]}`}
            >
              {service.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

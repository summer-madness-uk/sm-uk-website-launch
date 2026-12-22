export const WEBSITE_URL =
  'https://smuk-social-enterprise.netlify.app/?utm_source=v0&utm_medium=website&utm_campaign=website-launch'

export const BROADCAST_URL = 'https://smuk-social-enterprise.netlify.app/#bda-sdr'

export const LOGO_ALT = 'SM UK brand logo'

export type ServiceTone = 'biz' | 'bda' | 'ball' | 'plain'

export const SERVICES: { label: string; href: string; tone: ServiceTone }[] = [
  { label: 'SM UK Business Development', href: WEBSITE_URL, tone: 'biz' },
  { label: 'BDA SDR', href: BROADCAST_URL, tone: 'bda' },
  { label: 'Balla4Life Network', href: WEBSITE_URL, tone: 'ball' },
  { label: 'Projects', href: WEBSITE_URL, tone: 'plain' },
  { label: 'Relaunch Event plans', href: WEBSITE_URL, tone: 'plain' },
  { label: 'Help Me Out App', href: WEBSITE_URL, tone: 'plain' },
  { label: 'Contact', href: WEBSITE_URL, tone: 'plain' },
]

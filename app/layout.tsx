import type { Metadata, Viewport } from 'next'
import { Barlow, Barlow_Condensed } from 'next/font/google'
import './globals.css'

const barlowCondensed = Barlow_Condensed({
  subsets: ['latin'],
  variable: '--font-barlow-condensed',
  weight: ['600', '700', '800'],
})
const barlow = Barlow({ subsets: ['latin'], variable: '--font-barlow', weight: ['400', '500', '600', '700'] })

export const metadata: Metadata = {
  title: 'Our new website is live | SM UK Non Profit & Social Enterprise',
  description:
    'Explore SM UK Non Profit & Social Enterprise online, discover what we do, and find the latest updates in one place.',
  icons: { icon: '/images/smuk-logo.jpg', apple: '/images/smuk-logo.jpg' },
}

export const viewport: Viewport = {
  themeColor: '#0b0b0b',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en-GB" className={`${barlowCondensed.variable} ${barlow.variable} bg-background`}>
      <body className="antialiased">{children}</body>
    </html>
  )
}

import type { Metadata, Viewport } from 'next'
import { Bricolage_Grotesque, DM_Sans } from 'next/font/google'
import './globals.css'

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-bricolage',
  weight: ['600', '700', '800'],
})
const dmSans = DM_Sans({ subsets: ['latin'], variable: '--font-dm-sans' })

export const metadata: Metadata = {
  title: 'Our new website is live | SM UK Social Enterprise',
  description:
    'Explore SM UK Social Enterprise online, discover what we do, and find the latest updates in one place.',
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
    <html lang="en-GB" className={`${bricolage.variable} ${dmSans.variable} bg-background`}>
      <body className="antialiased">{children}</body>
    </html>
  )
}

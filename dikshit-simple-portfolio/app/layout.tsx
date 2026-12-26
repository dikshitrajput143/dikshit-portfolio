import type { Metadata, Viewport } from 'next'
import { Fraunces, Instrument_Sans } from 'next/font/google'
import './globals.css'

const fraunces = Fraunces({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  variable: '--font-fraunces',
  display: 'swap',
})

const instrumentSans = Instrument_Sans({
  subsets: ['latin'],
  variable: '--font-instrument',
  display: 'swap',
})

const title = 'Dikshit Rajput — Photographer & Photo Editor'
const description =
  'Portfolio of Dikshit Rajput: photography, photo editing and retouching — turning everyday moments into frames worth keeping.'

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:3000')

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  icons: { icon: '/icon.svg' },
  openGraph: {
    title,
    description,
    type: 'website',
    locale: 'en_IN',
    images: [{ url: '/images/n8.jpeg', width: 1280, height: 960, alt: 'Golden evening clouds above silhouetted treetops' }],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
  },
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#0e0e10',
  initialScale: 1,
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${instrumentSans.variable} bg-background`}>
      <body className="font-sans">{children}</body>
    </html>
  )
}

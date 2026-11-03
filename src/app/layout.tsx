import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono, Instrument_Serif } from 'next/font/google'
import './globals.css'

const geistSans = Geist({
  subsets: ['latin'],
  variable: '--font-geist-sans',
  display: 'swap',
})

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
  display: 'swap',
})

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-instrument-serif',
  display: 'swap',
})

const siteUrl = 'https://portfolio-fawn-three-26.vercel.app'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Dev-Ashy — Software engineer & founder, Dev-Ashy Limited',
    template: '%s · Dev-Ashy',
  },
  description:
    'I build mobile apps, desktop apps, and AI systems that ship. Founder of Dev-Ashy Limited. Open to client work.',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: siteUrl,
    siteName: 'Dev-Ashy',
    title: 'Dev-Ashy — Software engineer & founder, Dev-Ashy Limited',
    description:
      'Mobile apps, desktop apps, and AI systems that ship. Founder of Dev-Ashy Limited.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dev-Ashy — Software engineer & founder, Dev-Ashy Limited',
    description:
      'Mobile apps, desktop apps, and AI systems that ship. Founder of Dev-Ashy Limited.',
  },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = {
  themeColor: '#0a0a0b',
  colorScheme: 'dark',
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`dark ${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable}`}
    >
      <body className="bg-ink text-paper antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-accent focus:px-5 focus:py-2.5 focus:text-sm focus:font-medium focus:text-ink"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  )
}

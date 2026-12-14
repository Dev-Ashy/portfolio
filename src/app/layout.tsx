import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono, Instrument_Serif } from 'next/font/google'
import { ViewModeProvider } from '@/lib/view-mode'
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

const siteUrl = 'https://dev-ashy-m.vercel.app'

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      name: 'Ashraf Abdurazak Bello',
      alternateName: 'Dev-Ashy',
      url: siteUrl,
      sameAs: [
        'https://github.com/Dev-Ashy',
        'https://www.youtube.com/channel/UCzZ1ZLLO6-oII5_9OsWIDHg',
        'https://wa.me/2349041059110',
      ],
      jobTitle: 'Founder, Software Engineer',
      worksFor: {
        '@type': 'Organization',
        name: 'Dev-Ashy Limited',
        url: 'https://dev-ashy-limited.vercel.app/',
      },
      knowsAbout: [
        'Mobile App Development',
        'Desktop App Development',
        'AI Systems',
        'Software Engineering',
        'React Native',
        'Expo',
        'Flutter',
        'Tauri',
        'Electron',
        'Python',
        'PyTorch',
      ],
    },
    {
      '@type': 'WebSite',
      url: siteUrl,
      name: 'Dev-Ashy Portfolio',
      publisher: {
        '@type': 'Person',
        name: 'Ashraf Abdurazak Bello',
      },
      potentialAction: {
        '@type': 'SearchAction',
        target: {
          '@type': 'EntryPoint',
          urlTemplate: `${siteUrl}/?s={search_term_string}`,
        },
        'query-input': 'required name=search_term_string',
      },
    },
    {
      '@type': 'ProfessionalService',
      name: 'Dev-Ashy Limited',
      url: 'https://dev-ashy-limited.vercel.app/',
      founder: {
        '@type': 'Person',
        name: 'Ashraf Abdurazak Bello',
      },
      areaServed: 'Worldwide',
      serviceType: [
        'Web Development',
        'Mobile App Development',
        'Desktop App Development',
        'AI Fine-tuning',
        'AI Automation',
        'System Design',
      ],
      priceRange: '$400–$1000+',
    },
  ],
}

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Dev-Ashy — Software Engineer & Founder | Dev-Ashy Limited',
    template: '%s · Dev-Ashy',
  },
  description:
    'Ashraf Abdurazak Bello (Dev-Ashy) — Founder of Dev-Ashy Limited. I build mobile apps, desktop apps, and AI systems that ship. Open for client work worldwide.',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: siteUrl,
    siteName: 'Dev-Ashy',
    title: 'Dev-Ashy — Software Engineer & Founder | Dev-Ashy Limited',
    description:
      'Ashraf Abdurazak Bello (Dev-Ashy) — Founder of Dev-Ashy Limited. Mobile apps, desktop apps, and AI systems that ship.',
    images: [
      {
        url: '/founder.png',
        width: 800,
        height: 800,
        alt: 'Ashraf Abdurazak Bello — Founder, Dev-Ashy Limited',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dev-Ashy — Software Engineer & Founder | Dev-Ashy Limited',
    description:
      'Ashraf Abdurazak Bello (Dev-Ashy) — Founder of Dev-Ashy Limited. Mobile apps, desktop apps, and AI systems that ship.',
    images: ['/founder.png'],
  },
  robots: { index: true, follow: true },
  other: {
    'script:ld+json': JSON.stringify(jsonLd),
  },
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
        <ViewModeProvider>
          {children}
        </ViewModeProvider>
      </body>
    </html>
  )
}

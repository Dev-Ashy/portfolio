import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
  title: 'Devashi | AI Software Engineer & Founder, Bashy Limited',
  description: 'I build mobile apps, desktop apps, AI systems, and scalable software. Founder of Bashy Limited. Open to client work.',
  metadataBase: new URL('https://devashi.vercel.app'),
  openGraph: {
    title: 'Devashi | AI Software Engineer & Founder, Bashy Limited',
    description: 'Building mobile apps, desktop apps, AI systems, and scalable software.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} bg-dark text-text antialiased`}>
        {children}
      </body>
    </html>
  )
}

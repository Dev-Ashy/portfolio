import type { Metadata } from 'next'
import './globals.css'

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
      <body className="bg-[#050507] text-[#e5e5e5] antialiased font-sans">
        {children}
      </body>
    </html>
  )
}

import type { Metadata } from 'next'
import { Inter, Space_Grotesk } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-space-grotesk',
})

const SITE = 'https://platolabs.co.uk'
const DESCRIPTION =
  'PL1 is a wearable sensor system that measures exercise movement in real time, giving clinics and patients objective feedback through recovery, training and performance.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: 'PlatoLabs',
  description: DESCRIPTION,
  applicationName: 'PlatoLabs',
  alternates: { canonical: '/' },
  icons: {
    icon: '/logo.png',
    apple: '/logo.png',
  },
  openGraph: {
    title: 'PlatoLabs',
    siteName: 'PlatoLabs',
    description: DESCRIPTION,
    url: SITE,
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'PlatoLabs',
    description: DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large' },
  },
}

/* Tells search engines the site's name outright, rather than leaving them to
   infer it from a title they may have cached long ago. */
const ORG_JSONLD = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'PlatoLabs',
  alternateName: 'PlatoLabs PL1',
  url: SITE,
  logo: `${SITE}/logo.png`,
  description: DESCRIPTION,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG_JSONLD) }}
        />
        {children}
      </body>
    </html>
  )
}

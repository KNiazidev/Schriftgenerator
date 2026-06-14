import '@/styles/globals.css'
import type { Metadata } from 'next'
import { Inter, Outfit } from 'next/font/google'
import ServiceWorkerRegister from '@/components/ServiceWorkerRegister'
import { buildPageMetadata, SITE_URL } from '@/lib/seo'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  ...buildPageMetadata({
    title: 'Schriftgenerator – 200+ Schriftarten kopieren',
    description:
      'Text in 200+ Unicode-Schriftarten umwandeln – fuer Instagram, TikTok und WhatsApp. Kostenlos, ohne Anmeldung, sofort kopieren und einfuegen.',
    path: '/',
  }),
  manifest: '/manifest.webmanifest',
  icons: {
    icon: '/icon.svg',
  },
  other: {
    'google-adsense-account': 'ca-pub-4223732842838090',
  },
}

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      name: 'SchriftenPro',
      url: SITE_URL,
      logo: `${SITE_URL}/icon.svg`,
    },
    {
      '@type': 'WebSite',
      name: 'SchriftenPro Schriftgenerator',
      url: SITE_URL,
      inLanguage: 'de-DE',
      description:
        'Kostenloser Online-Schriftgenerator mit 200+ Unicode-Schriftarten fuer Instagram, TikTok und WhatsApp.',
    },
  ],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="de" className={`dark ${inter.variable} ${outfit.variable}`}>
      <head>
        <script
          id="global-structured-data"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className="font-sans">
        <ServiceWorkerRegister />
        {children}
      </body>
    </html>
  )
}

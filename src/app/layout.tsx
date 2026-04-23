import '@/styles/globals.css'
import type { Metadata } from 'next'
import { Inter, Outfit } from 'next/font/google'
import ServiceWorkerRegister from '@/components/ServiceWorkerRegister'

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
  metadataBase: new URL('https://schriftenpro.de'),
  title: 'Schriftgenerator - 200+ Schriftarten kopieren | SchriftenPro',
  description:
    'Verwandle Text sofort in 200+ stylische Unicode-Schriftarten fuer Instagram, TikTok & WhatsApp. Kostenlos, ohne Anmeldung - einfach kopieren & einfuegen.',
  alternates: {
    canonical: '/',
  },
  manifest: '/manifest.json',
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
      '@type': 'SoftwareApplication',
      name: 'Schriftgenerator - SchriftenPro',
      url: 'https://schriftenpro.de',
      applicationCategory: 'UtilitiesApplication',
      operatingSystem: 'Web',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'EUR',
      },
      description:
        'Kostenloser Online-Schriftgenerator mit 200+ Unicode-Schriftarten fuer Instagram, TikTok und WhatsApp.',
    },
    {
      '@type': 'HowTo',
      name: 'So benutzt du den Instagram Schriftgenerator',
      description:
        'Mit diesen einfachen Schritten kannst du im Handumdrehen eine individuelle Schriftart erstellen.',
      step: [
        {
          '@type': 'HowToStep',
          name: 'Text eingeben',
          text: 'Gib deinen Text in das Eingabefeld ein, dessen Schriftstil du aendern moechtest.',
        },
        {
          '@type': 'HowToStep',
          name: 'Stile durchstoebern',
          text: 'Durchstoebere die Liste der Schriftarten, die unser Instagram Schriftgenerator fuer dich erzeugt hat.',
        },
        {
          '@type': 'HowToStep',
          name: 'Kopieren und einfuegen',
          text: 'Waehle deinen Lieblings-Schriftstil aus der Liste und kopiere und fuege ihn in dein gewuenschtes Feld ein.',
        },
      ],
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

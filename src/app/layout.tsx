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
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Was ist ein Instagram Schriftgenerator?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Ein Instagram Schriftgenerator ist ein Online-Tool, das normalen Text in stilvolle und ausgefallene Schriften umwandelt. Diese Schriften koennen kopiert und in deine Instagram-Bio, Bildunterschriften, Kommentare oder deinen Profilnamen eingefuegt werden, um dein Konto hervorzuheben.',
          },
        },
        {
          '@type': 'Question',
          name: 'Wie funktioniert ein Instagram Schriftgenerator?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Ein Instagram Schriftgenerator verwendet spezielle Unicode-Zeichen, um stilvolle Texte zu erstellen. Wenn du deinen Text in das Tool eingibst, wird er automatisch in verschiedene Schriftarten umgewandelt, die auf Instagram und anderen Plattformen funktionieren.',
          },
        },
        {
          '@type': 'Question',
          name: 'Ist der Instagram Schriftgenerator kostenlos?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Die meisten Instagram Schriftgeneratoren sind voellig kostenlos. Du kannst unbegrenzt stylische Texte erstellen, ohne zu bezahlen oder dich anzumelden.',
          },
        },
        {
          '@type': 'Question',
          name: 'Kann ich die generierten Schriften in meine Instagram-Bio einfuegen?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Ja, du kannst die generierte Schrift einfach kopieren und direkt in deine Instagram-Bio, Bildunterschriften, Kommentare oder deinen Profilnamen einfuegen.',
          },
        },
        {
          '@type': 'Question',
          name: 'Funktionieren Instagram-Schriften in Bildunterschriften und Kommentaren?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Ja, ausgefallene Instagram-Schriften funktionieren in Bios, Bildunterschriften, Kommentaren und sogar Direktnachrichten, solange die Plattform Unicode-Zeichen unterstuetzt.',
          },
        },
        {
          '@type': 'Question',
          name: 'Warum werden einige Instagram-Schriften nicht richtig angezeigt?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Einige Schriften werden moeglicherweise auf bestimmten Geraeten nicht korrekt angezeigt, da sie auf Unicode-Symbolen basieren. Aeltere Geraete oder Apps unterstuetzen moeglicherweise nicht alle Zeichen.',
          },
        },
        {
          '@type': 'Question',
          name: 'Ist die Nutzung eines Instagram Schriftgenerators sicher?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Ja, die Nutzung eines Instagram Schriftgenerators ist sicher. Er wandelt nur Text in Unicode-Zeichen um und erfordert kein Passwort oder persoenliche Informationen.',
          },
        },
        {
          '@type': 'Question',
          name: 'Kann ich Instagram-Schriften auf anderen Plattformen verwenden?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Ja, du kannst die generierten Schriften auf TikTok, Facebook, Twitter, WhatsApp und vielen anderen Social-Media-Plattformen verwenden, die Unicode-Text unterstuetzen.',
          },
        },
        {
          '@type': 'Question',
          name: 'Beeinflussen ausgefallene Instagram-Schriften die Reichweite?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Instagram-Schriften beeinflussen den Algorithmus nicht direkt. Stilvolle Texte koennen jedoch Aufmerksamkeit erregen, das Profilerscheinungsbild verbessern und das Engagement der Nutzer steigern.',
          },
        },
        {
          '@type': 'Question',
          name: 'Gibt es ein Zeichenlimit fuer Instagram-Bio-Schriften?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Ja, Instagram erlaubt bis zu 150 Zeichen in der Bio. Ausgefallene Schriften zaehlen als normale Zeichen, stelle also sicher, dass dein Text innerhalb des Limits bleibt.',
          },
        },
        {
          '@type': 'Question',
          name: 'Warum sehen Instagram-Schriften auf verschiedenen Geraeten unterschiedlich aus?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Verschiedene Geraete und Betriebssysteme zeigen Unicode-Zeichen unterschiedlich an. Deshalb koennen einige Schriften auf Android, iPhone oder Desktop leicht anders aussehen.',
          },
        },
        {
          '@type': 'Question',
          name: 'Muss ich eine App herunterladen, um Instagram-Schriften zu erstellen?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Nein, die meisten Instagram Schriftgeneratoren sind webbasierte Tools. Du kannst sie direkt in deinem Browser nutzen, ohne eine App herunterzuladen.',
          },
        },
      ],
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

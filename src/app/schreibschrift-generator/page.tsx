import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SchreibschriftGeneratorClient from '@/components/SchreibschriftGeneratorClient';
import SchreibschriftContent from '@/components/SchreibschriftContent';

export const metadata: Metadata = {
  title: 'Schreibschrift Generator – Kostenlos Kursivtext erstellen & kopieren',
  description:
    'Erstelle stilvollen Schreibschrift-Text kostenlos online. Nutze unseren Schreibschrift Generator für Instagram, TikTok, WhatsApp & Gaming. Einfach kopieren und einfügen – kein Download nötig.',
  keywords: [
    'Schreibschrift Generator',
    'Schreibschrift online',
    'Unicode Schreibschrift',
    'kursiv text generator',
    'Instagram schrift',
    'Schriftgenerator',
  ],
  alternates: {
    canonical: '/schreibschrift-generator',
  },
  openGraph: {
    title: 'Schreibschrift Generator – Kostenlos Kursivtext erstellen & kopieren',
    description:
      'Erstelle stilvollen Schreibschrift-Text kostenlos online. Nutze unseren Schreibschrift Generator für Instagram, TikTok, WhatsApp & Gaming. Einfach kopieren und einfügen – kein Download nötig.',
    type: 'website',
    locale: 'de_DE',
  },
};


const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Ist der Schreibschrift Generator kostenlos?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Ja, er ist komplett kostenlos und kann ohne Anmeldung genutzt werden.',
      },
    },
    {
      '@type': 'Question',
      name: 'Funktioniert er auf dem Handy?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Ja, er ist mobil-optimiert und funktioniert auf allen modernen Smartphones.',
      },
    },
    {
      '@type': 'Question',
      name: 'Kann ich ihn für Instagram verwenden?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Ja, du kannst die generierte Schrift in deiner Bio, in Captions oder Kommentaren einfügen.',
      },
    },
    {
      '@type': 'Question',
      name: 'Was ist Schreibschrift?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Schreibschrift ist ein dekorativer Textstil, der wie handgeschriebener Text aussieht und auf Unicode basiert.',
      },
    },
    {
      '@type': 'Question',
      name: 'Muss ich etwas installieren?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Nein, es ist keine Installation erforderlich. Alles läuft direkt im Browser.',
      },
    },
  ],
};

export default function SchreibschriftGeneratorPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-transparent pt-20 md:pt-24">
        <SchreibschriftGeneratorClient />
        <SchreibschriftContent />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'WebApplication',
              name: 'Schreibschrift Generator',
              description:
                'Online Tool zum Umwandeln von Text in elegante Schreibschrift für Social Media',
              applicationCategory: 'UtilitiesApplication',
              operatingSystem: 'All',
              offers: {
                '@type': 'Offer',
                price: '0',
                priceCurrency: 'EUR',
              },
              inLanguage: 'de',
              url: 'https://schriftenpro.de/schreibschrift-generator',
            }),
          }}
        />
      </main>
      <Footer />
    </>
  );
}

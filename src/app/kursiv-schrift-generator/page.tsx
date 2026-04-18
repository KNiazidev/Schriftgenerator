import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import KursivSchriftClient from '@/components/KursivSchriftClient';
import KursivContent from '@/components/KursivContent';

export const metadata: Metadata = {
  title: 'Kursiv Schreiben – Kostenloser Italic Text Generator',
  description:
    'Kursiv schreiben leicht gemacht. Erstelle kostenlosen italic Text für Instagram, WhatsApp, TikTok und mehr. Einfach kopieren und einfügen.',
  keywords: [
    'Kursiv Schreiben',
    'Kursiv Schrift Generator',
    'Italic Text Generator',
    'kursive Schrift',
    'Instagram kursiv schreiben',
    'WhatsApp kursiv schreiben',
    'TikTok kursiv schreiben',
    'Text kursiv machen',
    'Schriftgenerator',
  ],
  alternates: {
    canonical: '/kursiv-schrift-generator',
  },
  openGraph: {
    title: 'Kursiv Schreiben – Kostenloser Italic Text Generator',
    description:
      'Erstelle kursive und stylische Unicode-Texte in Echtzeit. Perfekt für Social Media, kostenlos und ohne Anmeldung.',
    type: 'website',
    locale: 'de_DE',
  },
};

export default function KursivSchriftGeneratorPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-transparent pt-20 md:pt-24">
        <KursivSchriftClient />
        <KursivContent />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'WebApplication',
              name: 'Kursiv Schrift Generator',
              description:
                'Unicode-Text Tool für kursive und stylische Schriften mit Copy-Funktion für Social Media',
              applicationCategory: 'UtilitiesApplication',
              operatingSystem: 'All',
              offers: {
                '@type': 'Offer',
                price: '0',
                priceCurrency: 'EUR',
              },
              inLanguage: 'de',
              url: 'https://schriftenpro.de/kursiv-schrift-generator',
            }),
          }}
        />
      </main>
      <Footer />
    </>
  );
}

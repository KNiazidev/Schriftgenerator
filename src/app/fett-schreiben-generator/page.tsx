import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FettSchreibenClient from '@/components/FettSchreibenClient';
import FettContent from '@/components/FettContent';

export const metadata: Metadata = {
  title: 'Fett Schreiben Generator – Bold Text Copy & Paste für Instagram & WhatsApp',
  description:
    'Erstelle sofort fetten Text mit unserem Fett Schreiben Generator ✓ Copy & Paste für Instagram, WhatsApp & mehr ✓ Kostenlos & mobilfreundlich ✓ Kein Login nötig',
  keywords: [
    'Fett Schreiben',
    'Fett Schreiben Generator',
    'Text fett machen',
    'fette Schrift',
    'Instagram fett schreiben',
    'Facebook fett schreiben',
    'WhatsApp fett schreiben',
    'Schriftgenerator',
  ],
  alternates: {
    canonical: '/fett-schreiben-generator',
  },
  openGraph: {
    title: 'Fett Schreiben Generator – Bold Text Copy & Paste für Instagram & WhatsApp',
    description:
      'Erstelle sofort fetten Text mit unserem Fett Schreiben Generator ✓ Copy & Paste für Instagram, WhatsApp & mehr ✓ Kostenlos & mobilfreundlich ✓ Kein Login nötig',
    type: 'website',
    locale: 'de_DE',
  },
};

export default function FettSchreibenGeneratorPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-transparent pt-20 md:pt-24">
        <FettSchreibenClient />
        <FettContent />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'WebApplication',
              name: 'Fett Schreiben Generator',
              description:
                'Unicode-Text Tool für fette und stylische Schriften mit Copy-Funktion für Social Media',
              applicationCategory: 'UtilitiesApplication',
              operatingSystem: 'All',
              offers: {
                '@type': 'Offer',
                price: '0',
                priceCurrency: 'EUR',
              },
              inLanguage: 'de',
              url: 'https://schriftenpro.de/fett-schreiben-generator',
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: [
                {
                  '@type': 'Question',
                  name: 'Was ist ein Fett Schreiben Generator?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'Ein Tool, das normalen Text mithilfe von Unicode-Zeichen in fette Schriftzeichen umwandelt. Diese bleiben auch beim Kopieren in Apps erhalten.',
                  },
                },
                {
                  '@type': 'Question',
                  name: 'Wie schreibe ich fett auf Instagram?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'Tippe deinen Text in unseren Generator ein, kopiere das Ergebnis und füge es einfach in deine Instagram-Bio oder als Caption ein.',
                  },
                },
                {
                  '@type': 'Question',
                  name: 'Funktioniert das auf allen Geräten?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'Ja, da es sich um Unicode-Standards handelt, wird die fette Schrift auf fast allen modernen Smartphones, Tablets und Computern korrekt angezeigt.',
                  },
                },
                {
                  '@type': 'Question',
                  name: 'Was ist Unicode Schrift?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'Unicode ist ein internationaler Standard für Schriftzeichen. Er ordnet jedem Zeichen (auch dicken Buchstaben) eine eigene ID zu, die von Browsern und Social-Media-Apps verstanden wird.',
                  },
                },
              ],
            }),
          }}
        />
      </main>
      <Footer />
    </>
  );
}

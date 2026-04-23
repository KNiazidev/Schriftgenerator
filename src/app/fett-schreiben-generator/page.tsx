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
                  name: 'Kann ich fetten Text auf Instagram nutzen?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'Ja. Kopiere den Text und füge ihn in Bio, Beiträge oder Kommentare ein.',
                  },
                },
                {
                  '@type': 'Question',
                  name: 'Funktioniert fetter Text auf WhatsApp?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'Ja. Du kannst Unicode-fetten Text problemlos verwenden.',
                  },
                },
                {
                  '@type': 'Question',
                  name: 'Warum funktioniert fetter Text überall?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'Weil er Unicode-Zeichen verwendet und keine echte Schriftformatierung ist.',
                  },
                },
                {
                  '@type': 'Question',
                  name: 'Ist der Fett Schreiben Generator kostenlos?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'Ja, er ist komplett kostenlos.',
                  },
                },
                {
                  '@type': 'Question',
                  name: 'Muss ich etwas installieren?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'Nein, alles funktioniert direkt im Browser.',
                  },
                },
                {
                  '@type': 'Question',
                  name: 'Funktioniert das Tool auf dem Handy?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'Ja, es ist vollständig mobiloptimiert.',
                  },
                },
                {
                  '@type': 'Question',
                  name: 'Funktioniert fetter Text überall?',
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: 'Er funktioniert auf den meisten Plattformen, aber nicht auf allen alten Geräten.',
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

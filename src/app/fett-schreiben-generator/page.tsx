import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FettSchreibenClient from '@/components/FettSchreibenClient';
import FettContent from '@/components/FettContent';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Fett Schreiben Generator – Bold Text kopieren',
  description:
    'Text fett machen fuer Instagram, WhatsApp und TikTok. Unicode-Bold per Copy and Paste – kostenlos, mobil und ohne Login.',
  path: '/fett-schreiben-generator',
  keywords: ['Fett Schreiben', 'Fett Schreiben Generator', 'Text fett machen'],
});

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

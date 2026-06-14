import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SchreibschriftGeneratorClient from '@/components/SchreibschriftGeneratorClient';
import SchreibschriftContent from '@/components/SchreibschriftContent';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Schreibschrift Generator – Kursivtext kopieren',
  description:
    'Schreibschrift online erstellen fuer Instagram, TikTok und WhatsApp. Kostenlos, ohne Download – Text eingeben, Stil waehlen, kopieren.',
  path: '/schreibschrift-generator',
  keywords: ['Schreibschrift Generator', 'Schreibschrift online', 'Unicode Schreibschrift'],
});


const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Ist der Schreibschrift Generator kostenlos?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Ja, er ist komplett kostenlos.',
      },
    },
    {
      '@type': 'Question',
      name: 'Funktioniert er auf dem Handy?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Ja, er funktioniert auf allen mobilen Geräten.',
      },
    },
    {
      '@type': 'Question',
      name: 'Kann ich ihn für Instagram verwenden?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Ja, für Bios, Kommentare und Captions.',
      },
    },
    {
      '@type': 'Question',
      name: 'Warum sieht mein Text unterschiedlich aus?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Nicht alle Plattformen unterstützen Unicode vollständig.',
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
      </main>
      <Footer />
    </>
  );
}

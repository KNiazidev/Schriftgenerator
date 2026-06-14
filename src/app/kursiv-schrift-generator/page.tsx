import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import KursivSchriftClient from '@/components/KursivSchriftClient';
import KursivContent from '@/components/KursivContent';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Kursiv Schreiben – Italic Text Generator',
  description:
    'Kursiven Text fuer Instagram, WhatsApp und TikTok erstellen. Unicode-Kursiv per Copy and Paste – kostenlos und ohne Anmeldung.',
  path: '/kursiv-schrift-generator',
  keywords: ['Kursiv Schreiben', 'Kursiv Schrift Generator', 'Italic Text Generator'],
});

const kursivFaqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Wie schreibe ich kursiv?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Gib deinen Text in den Generator ein, kopiere ihn und füge ihn überall ein.',
      },
    },
    {
      '@type': 'Question',
      name: 'Kann ich kursiven Text auf Instagram nutzen?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Ja, über einen Generator kannst du ihn einfügen.',
      },
    },
    {
      '@type': 'Question',
      name: 'Was bedeutet kursiv schreiben?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Es bedeutet, Text schräg darzustellen.',
      },
    },
    {
      '@type': 'Question',
      name: 'Unterstützt WhatsApp kursiven Text?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Ja, mit _Text_ kannst du Text kursiv machen.',
      },
    },
    {
      '@type': 'Question',
      name: 'Kann ich kursiven Text überall einfügen?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Ja, auf den meisten Plattformen wie Instagram, WhatsApp und Discord.',
      },
    },
    {
      '@type': 'Question',
      name: 'Warum funktioniert mein Text manchmal nicht?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Manche Geräte oder Apps unterstützen Unicode nicht vollständig.',
      },
    },
    {
      '@type': 'Question',
      name: 'Ist das Tool kostenlos?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Ja, du kannst es kostenlos ohne Anmeldung nutzen.',
      },
    },
    {
      '@type': 'Question',
      name: 'Was ist der Unterschied zwischen kursiv und Schreibschrift?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Kursiv ist leicht schräg. Schreibschrift sieht wie Handschrift aus.',
      },
    },
  ],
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
          dangerouslySetInnerHTML={{ __html: JSON.stringify(kursivFaqSchema) }}
        />
      </main>
      <Footer />
    </>
  );
}

import type { Metadata } from 'next';
import AsciiGeneratorClient from '@/components/AsciiGeneratorClient';

export const metadata: Metadata = {
  title: 'ASCII Art Generator - Text & Bilder in ASCII umwandeln | SchriftenPro',
  description: 'Erstelle beeindruckende ASCII Art aus Text und Bildern. Moderner ASCII Generator mit Live-Vorschau, vielen Styles (Cyberpunk, Matrix, Retro) und Copy-Funktion für Discord, GitHub & mehr.',
  alternates: {
    canonical: 'https://schriftenpro.de/tools/ascii-art-generator',
  },
  openGraph: {
    title: 'ASCII Art Generator - Text & Bilder in ASCII umwandeln',
    description: 'Erstelle beeindruckende ASCII Art aus Text und Bildern mit unserem kostenlosen, modernen Generator.',
    url: 'https://schriftenpro.de/tools/ascii-art-generator',
    type: 'website',
  },
};

export default function AsciiArtGeneratorPage() {
  return <AsciiGeneratorClient />;
}

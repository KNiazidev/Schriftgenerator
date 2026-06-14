import type { Metadata } from 'next';
import AsciiGeneratorClient from '@/components/AsciiGeneratorClient';

import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'ASCII Art Generator – Text in ASCII',
  description:
    'ASCII Art aus Text und Bildern erstellen. Live-Vorschau, Styles wie Matrix und Retro, Copy fuer Discord und GitHub – kostenlos.',
  path: '/tools/ascii-art-generator',
});

export default function AsciiArtGeneratorPage() {
  return <AsciiGeneratorClient />;
}

import type { Metadata } from 'next';
import GraffitiGeneratorClient from '@/components/GraffitiGeneratorClient';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Graffiti Schrift Generator – Text als Graffiti erstellen & downloaden | SchriftenPro',
  description: 'Graffiti Schrift Generator kostenlos: Bubble Letters, Wildstyle, Block Style & mehr. Text eingeben → als PNG downloaden oder für Discord & Instagram kopieren. Kein Login.',
  path: '/tools/graffiti-schrift-generator',
  keywords: [
    'graffiti schrift generator',
    'graffiti schrift erstellen',
    'graffiti buchstaben generator',
    'graffiti text kopieren',
    'graffiti name generator',
    'bubble letters generator',
    'wildstyle generator',
    'graffiti schrift online'
  ]
});

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Startseite", "item": "https://schriftenpro.de/" },
    { "@type": "ListItem", "position": 2, "name": "Tools", "item": "https://schriftenpro.de/tools" },
    { "@type": "ListItem", "position": 3, "name": "Graffiti Schrift Generator", "item": "https://schriftenpro.de/tools/graffiti-schrift-generator" }
  ]
};

const softwareSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "Graffiti Schrift Generator",
  "url": "https://schriftenpro.de/tools/graffiti-schrift-generator",
  "applicationCategory": "DesignApplication",
  "operatingSystem": "Web",
  "offers": { "@type": "Offer", "price": "0", "priceCurrency": "EUR" },
  "description": "Kostenloser Online-Generator für Graffiti-Schrift. Bubble Letters, Wildstyle, Block Style und mehr — als PNG/SVG downloaden oder als Unicode-Text kopieren.",
  "featureList": ["PNG Export", "SVG Export", "Unicode Copy-Paste", "6 Graffiti Stile", "Farbauswahl", "Hintergrundauswahl", "Keine Registrierung"]
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Was ist ein Graffiti Schrift Generator?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Ein Graffiti Schrift Generator ist ein kostenloses Online-Tool, das normalen Text in Graffiti-Stile wie Bubble Letters, Wildstyle oder Block Style umwandelt. Der SchriftenPro Generator bietet sowohl Unicode-Textausgabe zum Kopieren als auch Bild-Export als PNG oder SVG."
      }
    },
    {
      "@type": "Question",
      "name": "Welche Graffiti-Stile gibt es?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Unser Generator bietet sechs authentische Stile: Bubble Letters (runde aufgeblasene Buchstaben), Wildstyle (komplex und ineinandergreifend), Block Style (eckig und fett), Tag Style (handschriftliche Signatur), Chrome (metallischer Effekt) und Throwup (schnelle zweifarbige Form)."
      }
    },
    {
      "@type": "Question",
      "name": "Kann ich das Graffiti als PNG herunterladen?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Ja, vollständig kostenlos und ohne Wasserzeichen. Klicke auf PNG herunterladen, um dein Graffiti-Design direkt auf deinem Gerät zu speichern. SVG-Download ist ebenfalls verfügbar."
      }
    },
    {
      "@type": "Question",
      "name": "Funktionieren Graffiti-Schriften auf Instagram?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Ja. Die Unicode-Ausgabe unseres Generators funktioniert auf Instagram, Discord, TikTok und WhatsApp — einfach kopieren und einfügen, keine App nötig."
      }
    },
    {
      "@type": "Question",
      "name": "Kann ich die Graffiti-Schrift als Tattoo-Vorlage nutzen?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Ja, als Referenz und Inspiration. Lade das SVG herunter und zeige es deinem Tätowierer. Für das finale Design empfehlen wir immer eine gemeinsame Überarbeitung mit dem Tätowierkünstler."
      }
    },
    {
      "@type": "Question",
      "name": "Unterstützt der Generator deutsche Sonderzeichen wie Ä, Ö, Ü?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Ja. Für die Unicode-Textausgabe werden alle lateinischen Buchstaben inklusive Ä, Ö, Ü und ß vollständig unterstützt. Auch die Canvas-Bild-Ausgabe unterstützt den kompletten deutschen Zeichensatz."
      }
    }
  ]
};

export default function GraffitiSchriftGeneratorPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-[#F2F0EB] text-[#1A1A1A] pt-24 md:pt-32">
        {/* Preload/Load Google Fonts for the Graffiti styles */}
        <link 
          href="https://fonts.googleapis.com/css2?family=Permanent+Marker&family=Boogaloo&family=Rubik+Doodle+Shadow&family=Black+Han+Sans&family=Russo+One&family=Lilita+One&display=swap" 
          rel="stylesheet" 
        />
        
        <GraffitiGeneratorClient />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      </main>
      <Footer />
    </>
  );
}

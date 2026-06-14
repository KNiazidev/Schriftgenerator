import type { Metadata } from 'next';
import GlitchGeneratorClient from '@/components/GlitchGeneratorClient';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Glitch Text Generator – Glitch Schrift kopieren | SchriftenPro',
  description: 'Glitch Text Generator kostenlos: Erstelle Zalgo, Cursed und Glitch Schrift online. Intensität einstellen, 5 Stile wählen, sofort kopieren – kein Login.',
  path: '/tools/glitch-text-generator',
  keywords: ['glitch text generator', 'glitch schrift', 'zalgo text deutsch', 'cursed text generator', 'glitch text kopieren', 'glitch schrift erstellen']
});

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Startseite", "item": "https://schriftenpro.de/" },
    { "@type": "ListItem", "position": 2, "name": "Tools", "item": "https://schriftenpro.de/tools" },
    { "@type": "ListItem", "position": 3, "name": "Glitch Text Generator", "item": "https://schriftenpro.de/tools/glitch-text-generator" }
  ]
};

const softwareSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "Glitch Text Generator",
  "url": "https://schriftenpro.de/tools/glitch-text-generator",
  "applicationCategory": "UtilitiesApplication",
  "operatingSystem": "Web",
  "offers": { "@type": "Offer", "price": "0", "priceCurrency": "EUR" },
  "description": "Kostenloser Online-Generator für Glitch-Schrift, Zalgo-Text und Cursed Text. Intensität einstellen, sofort kopieren – für Discord, Instagram und TikTok."
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Was ist Glitch Text?",
      "acceptedAnswer": { 
        "@type": "Answer", 
        "text": "Glitch Text ist normaler Text, dem Unicode Combining Diacritical Marks hinzugefügt wurden. Diese stapeln sich über, unter und durch die Buchstaben und erzeugen den charakteristischen verzerrten Effekt, auch bekannt als Zalgo-Text oder Cursed Text." 
      }
    },
    {
      "@type": "Question",
      "name": "Ist der Glitch Text Generator kostenlos?",
      "acceptedAnswer": { 
        "@type": "Answer", 
        "text": "Ja, vollständig kostenlos. Kein Konto, kein Abo, keine versteckten Kosten. Unbegrenzte Nutzung ohne Registrierung." 
      }
    },
    {
      "@type": "Question",
      "name": "Funktioniert Glitch-Schrift auf Instagram?",
      "acceptedAnswer": { 
        "@type": "Answer", 
        "text": "Ja. Instagram unterstützt Unicode vollständig, sowohl in der Bio als auch in Posts und Kommentaren. Einfach den Text aus dem Generator kopieren und direkt in Instagram einfügen." 
      }
    },
    {
      "@type": "Question",
      "name": "Was ist der Unterschied zwischen Zalgo Text und Glitch Text?",
      "acceptedAnswer": { 
        "@type": "Answer", 
        "text": "Zalgo Text ist die älteste Form von Glitch-Text und geht auf ein Internet-Meme zurück. Glitch Text ist der allgemeinere Begriff für alle Texte mit Unicode-basierter Verzerrung. Beide werden mit Combining Diacritical Marks erzeugt." 
      }
    },
    {
      "@type": "Question",
      "name": "Kann ich Glitch Text für meine Webseite verwenden?",
      "acceptedAnswer": { 
        "@type": "Answer", 
        "text": "Für rein dekorative Zwecke ja. Für SEO-relevante Inhalte wie Seitentitel oder Fließtext nein — Suchmaschinen können Zalgo-Text nicht zuverlässig indexieren." 
      }
    },
    {
      "@type": "Question",
      "name": "Warum sieht Glitch Text auf verschiedenen Geräten unterschiedlich aus?",
      "acceptedAnswer": { 
        "@type": "Answer", 
        "text": "Verschiedene Betriebssysteme und Browser rendern Unicode Combining Diacritical Marks mit leicht unterschiedlicher Darstellung. Die Zeichen selbst sind identisch — nur der visuelle Eindruck variiert. Eine niedrigere Intensitätsstufe verbessert die Konsistenz." 
      }
    }
  ]
};

export default function GlitchTextGeneratorPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-[#F8F7F4] text-[#1A1A1A] pt-24 md:pt-32">
        {/* Load Google Fonts specifically for this tool page (Space Grotesk & JetBrains Mono) */}
        <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@400&display=swap" rel="stylesheet" />
        
        <GlitchGeneratorClient />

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

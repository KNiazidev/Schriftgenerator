'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FontCard from '@/components/FontCard';
import Toast from '@/components/Toast';
import { fontSections } from '@/lib/fontSections';
import LazySection from '@/components/LazySection';
import FontSizeSlider from '@/components/FontSizeSlider';
import ContentSection from '@/components/ContentSection';
import StatsStrip from '@/components/StatsStrip';

const EXAMPLE_TEXT = 'Hallo Welt';
const homeFaqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Was ist ein Instagram Schriftgenerator?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Ein Instagram Schriftgenerator ist ein Online-Tool, das normalen Text in stilvolle und ausgefallene Schriften umwandelt. Diese Schriften können kopiert und in deine Instagram-Bio, Bildunterschriften, Kommentare oder deinen Profilnamen eingefügt werden, um dein Konto hervorzuheben.',
      },
    },
    {
      '@type': 'Question',
      name: 'Wie funktioniert ein Instagram Schriftgenerator?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Ein Instagram Schriftgenerator verwendet spezielle Unicode-Zeichen, um stilvolle Texte zu erstellen. Wenn du deinen Text in das Tool eingibst, wird er automatisch in verschiedene Schriftarten umgewandelt, die auf Instagram und anderen Plattformen funktionieren.',
      },
    },
    {
      '@type': 'Question',
      name: 'Ist der Instagram Schriftgenerator kostenlos?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Die meisten Instagram Schriftgeneratoren sind völlig kostenlos. Du kannst unbegrenzt stylische Texte erstellen, ohne zu bezahlen oder dich anzumelden.',
      },
    },
    {
      '@type': 'Question',
      name: 'Kann ich die generierten Schriften in meine Instagram-Bio einfügen?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Ja, du kannst die generierte Schrift einfach kopieren und direkt in deine Instagram-Bio, Bildunterschriften, Kommentare oder deinen Profilnamen einfügen.',
      },
    },
    {
      '@type': 'Question',
      name: 'Funktionieren Instagram-Schriften in Bildunterschriften und Kommentaren?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Ja, ausgefallene Instagram-Schriften funktionieren in Bios, Bildunterschriften, Kommentaren und sogar Direktnachrichten, solange die Plattform Unicode-Zeichen unterstützt.',
      },
    },
    {
      '@type': 'Question',
      name: 'Warum werden einige Instagram-Schriften nicht richtig angezeigt?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Einige Schriften werden möglicherweise auf bestimmten Geräten nicht korrekt angezeigt, da sie auf Unicode-Symbolen basieren. Ältere Geräte oder Apps unterstützen möglicherweise nicht alle Zeichen.',
      },
    },
    {
      '@type': 'Question',
      name: 'Ist die Nutzung eines Instagram Schriftgenerators sicher?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Ja, die Nutzung eines Instagram Schriftgenerators ist sicher. Er wandelt nur Text in Unicode-Zeichen um und erfordert kein Passwort oder persönliche Informationen.',
      },
    },
    {
      '@type': 'Question',
      name: 'Kann ich Instagram-Schriften auf anderen Plattformen verwenden?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Ja, du kannst die generierten Schriften auf TikTok, Facebook, Twitter, WhatsApp und vielen anderen Social-Media-Plattformen verwenden, die Unicode-Text unterstützen.',
      },
    },
    {
      '@type': 'Question',
      name: 'Beeinflussen ausgefallene Instagram-Schriften die Reichweite?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Instagram-Schriften beeinflussen den Algorithmus nicht direkt. Stilvolle Texte können jedoch Aufmerksamkeit erregen, das Profilerscheinungsbild verbessern und das Engagement der Nutzer steigern.',
      },
    },
    {
      '@type': 'Question',
      name: 'Gibt es ein Zeichenlimit für Instagram-Bio-Schriften?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Ja, Instagram erlaubt bis zu 150 Zeichen in der Bio. Ausgefallene Schriften zählen als normale Zeichen, stelle also sicher, dass dein Text innerhalb des Limits bleibt.',
      },
    },
    {
      '@type': 'Question',
      name: 'Warum sehen Instagram-Schriften auf verschiedenen Geräten unterschiedlich aus?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Verschiedene Geräte und Betriebssysteme zeigen Unicode-Zeichen unterschiedlich an. Deshalb können einige Schriften auf Android, iPhone oder Desktop leicht anders aussehen.',
      },
    },
    {
      '@type': 'Question',
      name: 'Muss ich eine App herunterladen, um Instagram-Schriften zu erstellen?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Nein, die meisten Instagram Schriftgeneratoren sind webbasierte Tools. Du kannst sie direkt in deinem Browser nutzen, ohne eine App herunterzuladen.',
      },
    },
  ],
};

export default function Home() {
  const [inputText, setInputText] = useState('');
  const [debouncedText, setDebouncedText] = useState('');
  const [fontSize, setFontSize] = useState<number>(24);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const handleCopySuccess = () => {
    setShowToast(true);
  };

  // Debounce input text for performance
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedText(inputText);
    }, 300);
    return () => clearTimeout(timer);
  }, [inputText]);

  // Monitor scroll for sticky header compression
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const displayText = debouncedText || EXAMPLE_TEXT;

  return (
    <>
      <Header />

      <main className="min-h-screen bg-transparent">
        {/* Hero Section */}
        <section className="relative pt-24 md:pt-32 pb-10 md:pb-16 overflow-hidden bg-gradient-to-b from-white to-slate-50/80 dark:from-slate-950 dark:to-slate-900/50">
          <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-200/30 dark:bg-emerald-900/10 rounded-full blur-3xl -z-10" />
          <div className="absolute bottom-0 left-0 w-72 h-72 bg-teal-200/20 dark:bg-teal-900/10 rounded-full blur-3xl -z-10" />

          <div className="container mx-auto px-4 md:px-5 text-center">
            <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 dark:text-white mb-3 leading-tight">
              Schriftgenerator – <span className="text-emerald-600 dark:text-emerald-400">Texte online umwandeln</span> sofort
            </h1>
            <p className="text-slate-600 dark:text-slate-400 max-w-lg mx-auto mb-6 text-sm md:text-base animate-fade-in">
              Erstelle sofort stilvolle, ausgefallene und coole Schriftarten mit über 200 Unicode-Schriften
            </p>

            <div className="max-w-2xl mx-auto relative">
              <div className="relative bg-white dark:bg-slate-900 rounded-2xl shadow-xl shadow-slate-200/50 dark:shadow-none border border-slate-200 dark:border-slate-700 p-1">
                <textarea
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value.slice(0, 500))}
                  placeholder="Text hier eingeben..."
                  className="w-full px-5 py-6 md:py-7 text-lg md:text-2xl font-semibold text-slate-800 dark:text-slate-100 bg-transparent border-0 focus:outline-none focus:ring-0 resize-none min-h-[100px] text-center placeholder:text-slate-400"
                  rows={1}
                />
                {inputText && (
                  <button
                    onClick={() => setInputText('')}
                    className="absolute top-3 right-3 p-2 text-slate-400 hover:text-red-500 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                )}
                <div className="absolute bottom-3 left-0 right-0 flex justify-center text-[10px] font-medium tracking-wider text-slate-400">
                  {inputText.length} / 500
                </div>
              </div>
            </div>

            <FontSizeSlider value={fontSize} onChange={setFontSize} />
            <StatsStrip />
          </div>
        </section>

        {/* Font Sections */}
        <div className="space-y-10 md:space-y-14 py-8">
          {fontSections.map((section, idx) => (
            <LazySection key={section.id} offset={idx < 2 ? '500px' : '200px'}>
              <section id={`${section.id}-tool`} className="scroll-mt-32">
                <div className="container mx-auto px-[16px] md:px-[20px]">
                  <div className="max-w-7xl mx-auto mb-4 pb-1">
                    <h2 className="text-xl md:text-3xl font-bold text-gray-900 dark:text-white flex items-center justify-center md:justify-start gap-3">
                      <span className="w-1 h-6 md:h-8 bg-emerald-500 rounded-full" />
                      {section.href ? (
                        <Link href={section.href} className="hover:text-emerald-500 transition-colors">
                          {section.title}
                        </Link>
                      ) : (
                        section.title
                      )}
                    </h2>
                  </div>

                  {/* Render sub-categories if present */}
                  {section.subCategories && section.subCategories.length > 0 ? (
                    <div className="max-w-7xl mx-auto">
                      {/* Horizontal Scroll Tabs - Optimized for touch */}
                      <div className="mb-6 overflow-x-auto no-scrollbar">
                        <div className="flex gap-3 pb-2">
                          {section.subCategories.map((subCat) => (
                            <button
                              key={subCat.id}
                              onClick={() => {
                                const element = document.getElementById(`${section.id}-${subCat.id}`);
                                if (element) {
                                  const offset = 140;
                                  const bodyRect = document.body.getBoundingClientRect().top;
                                  const elementRect = element.getBoundingClientRect().top;
                                  const elementPosition = elementRect - bodyRect;
                                  const offsetPosition = elementPosition - offset;
                                  window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
                                }
                              }}
                              className="whitespace-nowrap px-5 py-3 rounded-xl text-sm font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-emerald-500 hover:text-white hover:border-emerald-500 transition-all min-h-[44px]"
                            >
                              {subCat.title}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Sub-category sections */}
                      {section.subCategories.map((subCat) => (
                        <div key={subCat.id} id={`${section.id}-${subCat.id}`} className="mb-6">
                          <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200 mb-3">
                            {subCat.href ? (
                              <Link href={subCat.href} className="hover:text-emerald-500 transition-colors">
                                {subCat.title}
                              </Link>
                            ) : (
                              subCat.title
                            )}
                          </h3>
                          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-4">
                            {subCat.items.map((font) => (
                              <FontCard
                                key={font.id}
                                fontId={font.id}
                                name={font.name}
                                text={displayText}
                                generatedText={font.generator(displayText)}
                                size={fontSize}
                                onCopy={handleCopySuccess}
                              />
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    /* Render regular items if no sub-categories */
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-4 max-w-7xl mx-auto">
                      {section.items.map((font) => (
                        <FontCard
                          key={font.id}
                          fontId={font.id}
                          name={font.name}
                          text={displayText}
                          generatedText={font.generator(displayText)}
                          size={fontSize}
                          onCopy={handleCopySuccess}
                        />
                      ))}
                    </div>
                  )}
                </div>
              </section>
            </LazySection>
          ))}
        </div>

        {/* SEO Content Section */}
        <ContentSection />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(homeFaqSchema) }}
        />
      </main>

      {/* Floating Back to Top */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-6 right-6 z-50 p-3.5 bg-emerald-600 text-white rounded-full shadow-lg shadow-emerald-500/30 hover:bg-emerald-700 hover:scale-105 active:scale-95 transition-all group"
      >
        <svg className="w-6 h-6 group-hover:-translate-y-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 10l7-7m0 0l7 7m-7-7v18" />
        </svg>
      </button>

      <Footer />

      <Toast
        message="Text kopiert!"
        isVisible={showToast}
        onClose={() => setShowToast(false)}
      />
    </>
  );
}

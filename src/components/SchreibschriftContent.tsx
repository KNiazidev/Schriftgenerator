'use client';

import React, { useState } from 'react';
import Link from 'next/link';

const SchreibschriftContent: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <article className="bg-slate-50 dark:bg-slate-950/40 py-12 md:py-28 relative overflow-hidden">
      {/* Decorative Blobs */}
      <div className="absolute top-20 right-0 -m-32 w-80 h-80 bg-blue-500/10 blur-[100px] rounded-full pointer-events-none animate-pulse-glow" />
      <div className="absolute bottom-1/4 left-0 -m-32 w-80 h-80 bg-indigo-500/10 blur-[100px] rounded-full pointer-events-none animate-pulse-glow" style={{ animationDelay: '2s' }} />

      <div className="container mx-auto px-4 sm:px-6 max-w-4xl relative z-10 text-slate-700 dark:text-slate-300">
        
        {/* Main H1 */}
        <div className="mb-12 md:mb-20">
          <h1 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white mb-6 md:mb-10 tracking-tight leading-tight">
            Schreibschrift Generator – Stilvollen Kursivtext online erstellen
          </h1>

          <div className="glass-premium rounded-[2.5rem] p-6 md:p-12 mb-8 border border-slate-200/50 dark:border-slate-800/50 shadow-xl shadow-slate-200/20 dark:shadow-none bg-white/60 dark:bg-slate-900/40 relative overflow-hidden backdrop-blur-md">
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
            
            <h2 className="text-xl md:text-2xl font-black text-slate-900 dark:text-white mb-4">Einleitung</h2>
            <p className="text-base md:text-xl leading-relaxed mb-6 font-medium">
              Normaler Text wirkt oft langweilig. Viele Nutzer wollen ihren Text einzigartig gestalten, wissen aber nicht wie.
              Ein Schreibschrift Generator löst genau dieses Problem und erstellt stilvollen Text in Sekunden.
            </p>

            <p className="text-base md:text-xl leading-relaxed font-medium">
              Aus Erfahrung mit <Link href="/" className="text-blue-500 font-bold hover:underline">schriftenpro.de</Link> zeigt sich: Nutzer wollen schnelle Ergebnisse, einfache Bedienung und sofort nutzbaren Text.
            </p>
          </div>
        </div>

        <hr className="border-slate-200 dark:border-slate-800/60 my-12 md:my-20" />

        {/* Section: Was ist... */}
        <section className="mb-12 md:mb-20">
          <h2 className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white mb-6 tracking-tight">Was ist ein Schreibschrift Generator?</h2>
          <p className="text-base md:text-lg mb-8 leading-relaxed font-medium">
            Ein Schreibschrift Generator ist ein Tool, das normalen Text in stilvollen Kursivtext umwandelt.
          </p>
          
          <div className="grid md:grid-cols-2 gap-6 md:gap-8">
            <div className="p-6 md:p-8 bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm transition-transform hover:-translate-y-1">
              <h3 className="text-lg md:text-xl font-bold text-slate-900 dark:text-white mb-3 md:mb-4">Wie funktioniert das?</h3>
              <p className="text-sm md:text-base font-medium opacity-80">Es verwendet Unicode-Zeichen, die wie Schreibschrift aussehen. Jeder Buchstabe wird ersetzt.</p>
            </div>
            <div className="p-6 md:p-8 bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm transition-transform hover:-translate-y-1">
              <h3 className="text-lg md:text-xl font-bold text-slate-900 dark:text-white mb-3 md:mb-4">Schriftarten vs Unicode</h3>
              <p className="text-sm md:text-base font-medium opacity-80">Unicode funktioniert ohne Installation und läuft in den meisten Apps.</p>
            </div>
          </div>
        </section>

        {/* Section: Difference */}
        <section className="mb-12 md:mb-20 glass-card backdrop-blur rounded-[2.5rem] p-6 md:p-12 border border-slate-200/50 dark:border-slate-800/50 shadow-xl shadow-slate-200/20 dark:shadow-none">
          <h2 className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white mb-8 md:mb-10 tracking-tight">Unterschied zwischen Schreibschrift, Druckschrift und Kursiv</h2>
          
          <div className="grid md:grid-cols-2 gap-8 md:gap-12">
            <div className="relative pl-6 border-l-4 border-blue-500">
              <h3 className="text-lg md:text-xl font-bold text-slate-900 dark:text-white mb-3">Schreibschrift vs Druckschrift</h3>
              <p className="text-sm md:text-base font-medium">Schreibschrift ist verbunden, Druckschrift ist getrennt.</p>
            </div>
            <div className="relative pl-6 border-l-4 border-indigo-500">
              <h3 className="text-lg md:text-xl font-bold text-slate-900 dark:text-white mb-3">Schreibschrift vs Kursiv</h3>
              <p className="text-sm md:text-base font-medium">Schreibschrift ist dekorativer, Kursiv ist nur geneigt.</p>
            </div>
          </div>
        </section>

        {/* Section: Use Cases */}
        <section className="mb-12 md:mb-20">
          <h2 className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white mb-8 tracking-tight">Wo kann man Schreibschrift verwenden?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { title: 'Instagram & TikTok', desc: 'Bios und Captions verbessern.' },
              { title: 'WhatsApp', desc: 'Kreative Nachrichten senden.' },
              { title: 'Gaming', desc: 'Einzigartige Namen erstellen.' },
              { title: 'Tattoos', desc: 'Schriftideen testen.' }
            ].map((item, i) => (
              <div key={i} className="group p-6 bg-white dark:bg-slate-900/50 rounded-2xl border border-slate-100 dark:border-slate-800 hover:border-blue-300 dark:hover:border-blue-700 transition-all duration-300 hover:shadow-lg active:scale-95">
                <h3 className="font-bold text-slate-900 dark:text-white mb-2 group-hover:text-blue-500 transition-colors">{item.title}</h3>
                <p className="text-xs md:text-sm font-medium opacity-70">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Section: How to */}
        <section className="mb-12 md:mb-20 bg-slate-900 text-white p-8 md:p-14 rounded-[2.5rem] shadow-2xl relative overflow-hidden group text-center">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700 pointer-events-none" />
          <h2 className="text-2xl md:text-3xl font-black text-white mb-10 tracking-tight relative z-10">Schreibschrift kopieren und einfügen</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 relative z-10">
            {['Text eingeben', 'Stil auswählen', 'Kopieren', 'Einfügen'].map((step, i) => (
              <div key={i} className="flex flex-col items-center gap-4 group/step">
                <div className="w-12 h-12 md:w-16 md:h-16 bg-white/10 rounded-2xl flex items-center justify-center font-black text-xl md:text-2xl backdrop-blur-md border border-white/20 group-hover/step:bg-blue-500 group-hover/step:border-blue-400 transition-all duration-300">
                  {i + 1}
                </div>
                <span className="font-bold text-[10px] md:text-xs tracking-widest uppercase opacity-70 group-hover/step:opacity-100 transition-opacity">{step}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Section: Problems */}
        <section className="mb-12 md:mb-20">
          <h2 className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white mb-6 tracking-tight">Häufige Probleme</h2>
          <div className="space-y-6">
            <p className="text-base md:text-lg font-medium">Einige Apps unterstützen nicht alle Zeichen. Das ist normal.</p>
            <div className="flex items-start gap-4 p-6 bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 rounded-r-2xl">
              <span className="text-xl shrink-0">💡</span>
              <p className="text-sm md:text-base font-bold text-slate-800 dark:text-slate-200">
                Stelle sicher, dass du den Text korrekt kopierst und die App kompatibel ist.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="mb-12">
          <h2 className="text-2xl md:text-4xl font-black text-slate-900 dark:text-white mb-10 text-center tracking-tight">Häufig gestellte Fragen</h2>
          <div className="space-y-3 md:space-y-4 max-w-3xl mx-auto">
            {[
              { q: "Ist der Schreibschrift Generator kostenlos?", a: "Ja, er ist komplett kostenlos." },
              { q: "Funktioniert er auf dem Handy?", a: "Ja, er funktioniert auf allen mobilen Geräten." },
              { q: "Kann ich ihn für Instagram verwenden?", a: "Ja, für Bios, Kommentare und Captions." },
              { q: "Warum sieht mein Text unterschiedlich aus?", a: "Nicht alle Plattformen unterstützen Unicode vollständig." },
              { q: "Muss ich etwas installieren?", a: "Nein, alles läuft im Browser." }
            ].map((item, index) => (
              <div key={index} className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 overflow-hidden shadow-sm hover:shadow-md transition-all duration-300">
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full flex items-center justify-between px-6 py-4 md:py-5 text-left group gap-4 outline-none"
                >
                  <h3 className="text-base md:text-lg font-bold text-slate-900 dark:text-white group-hover:text-blue-500 transition-colors m-0">
                    {item.q}
                  </h3>
                  <div className={`w-8 h-8 md:w-10 md:h-10 flex-shrink-0 rounded-full flex items-center justify-center transition-all duration-300 ${openFaq === index ? 'bg-blue-500 text-white rotate-180 shadow-lg shadow-blue-500/20' : 'bg-slate-100 dark:bg-slate-800 text-slate-500 group-hover:bg-blue-50 group-hover:text-blue-500'}`}>
                    <svg className="w-4 h-4 md:w-5 md:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" /></svg>
                  </div>
                </button>
                <div className={`transition-all duration-300 ease-in-out overflow-hidden ${openFaq === index ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}>
                  <div className="px-6 pb-6 pt-2 text-sm md:text-lg leading-relaxed font-medium text-slate-600 dark:text-slate-400 mx-6 border-t border-slate-50 dark:border-slate-800/50">
                    <p className="m-0 pt-4">{item.a}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

      </div>
    </article>
  );
};

export default SchreibschriftContent;

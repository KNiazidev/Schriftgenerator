'use client';

import React, { useState } from 'react';
import Link from 'next/link';

const KursivContent: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <article className="bg-slate-50 dark:bg-slate-950/40 py-16 md:py-28 relative overflow-hidden">
      {/* Decorative Blobs */}
      <div className="absolute top-20 right-0 -m-32 w-96 h-96 bg-emerald-500/10 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 -m-32 w-96 h-96 bg-teal-500/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 max-w-4xl relative z-10 text-slate-700 dark:text-slate-300">
        
        {/* Intro */}
        <div className="mb-16">
          <h1 className="text-4xl md:text-5xl font-black text-slate-900 dark:text-white mb-8 tracking-tight leading-tight">
            Kursiv Schreiben – Kostenloser Italic Text Generator
          </h1>

          <div className="glass-premium rounded-3xl p-8 md:p-12 mb-8 border border-slate-200/50 dark:border-slate-800/50 shadow-xl shadow-slate-200/20 dark:shadow-none bg-white/60 dark:bg-slate-900/40 relative overflow-hidden backdrop-blur-md">
            {/* abstract shape */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-emerald-500/20 rounded-full blur-3xl pointer-events-none" />
            
            <p className="text-lg md:text-xl leading-relaxed mb-6 font-medium">
              Du versuchst, Text kursiv auf Instagram oder WhatsApp zu schreiben, aber es funktioniert nicht. Du suchst nach Lösungen, probierst verschiedene Tricks, und am Ende bleibt der Text trotzdem normal. Das ist frustrierend, wenn dein Text einfach nur stylisch aussehen soll.
            </p>

            <p className="text-lg md:text-xl leading-relaxed mb-6 font-medium">
              Ich hatte das gleiche Problem, als ich Social-Media-Inhalte erstellt habe. Deshalb haben wir auf <Link href="/" className="text-emerald-500 font-bold hover:underline">schriftenpro.de</Link> ein einfaches Tool entwickelt, das dieses Problem schnell löst. Jetzt kannst du kursiven Text in Sekunden erstellen und überall nutzen – ohne Stress.
            </p>

            <div className="bg-emerald-50 dark:bg-emerald-500/10 border-l-4 border-emerald-500 p-6 rounded-r-2xl mt-8 shadow-sm">
              <p className="text-xl md:text-2xl font-black text-slate-900 dark:text-white leading-snug m-0">
                Gib deinen Text unten ein und kopiere stilvolle kursiv Schrift sofort. Funktioniert auf Instagram, WhatsApp, TikTok und mehr.
              </p>
            </div>
          </div>
        </div>

        <hr className="border-slate-200 dark:border-slate-800/60 my-16" />

        {/* Sections */}
        <section className="mb-16">
          <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-6 tracking-tight">Was bedeutet „kursiv schreiben“?</h2>
          <p className="text-lg mb-6 leading-relaxed font-medium">
            „Kursiv schreiben“ bedeutet, Text schräg darzustellen. Auf Englisch nennt man das <em className="text-emerald-600 dark:text-emerald-400 font-bold">italic text</em>.
          </p>
          <ul className="grid sm:grid-cols-2 gap-4 mb-8">
            {['Wörter hervorheben', 'Text stylischer machen', 'Beiträge auffälliger gestalten', 'Titel oder Namen zeigen'].map((item, i) => (
              <li key={i} className="flex items-center gap-3 p-4 bg-white/80 dark:bg-slate-900/80 rounded-xl border border-slate-100 dark:border-slate-800 shadow-sm transition-transform hover:-translate-y-1">
                <span className="w-2.5 h-2.5 bg-gradient-to-tr from-emerald-400 to-teal-500 rounded-full flex-shrink-0 shadow-[0_0_8px_rgba(16,185,129,0.4)]" />
                <span className="font-semibold text-slate-800 dark:text-slate-200">{item}</span>
              </li>
            ))}
          </ul>
          <p className="text-xl font-black text-slate-900 dark:text-white italic bg-slate-100 dark:bg-slate-900 inline-block px-6 py-3 rounded-full shadow-sm">
            Es ist einfach, aber sehr effektiv.
          </p>
        </section>

        <section className="mb-16 bg-white dark:bg-slate-900/80 backdrop-blur rounded-[2.5rem] p-8 md:p-12 border border-slate-200 dark:border-slate-800 shadow-xl shadow-slate-200/40 dark:shadow-none">
          <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-8 tracking-tight">Wie schreibt man kursiv? (Schritt für Schritt)</h2>
          <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {[
              'Gib deinen Text in den Generator ein',
              'Wähle einen kursiven Stil',
              'Kopiere den Text',
              'Füge ihn überall ein'
            ].map((text, i) => (
              <li key={i} className="flex flex-col gap-4 relative group">
                <div className="w-14 h-14 bg-slate-50 dark:bg-slate-800 text-emerald-500 rounded-2xl flex items-center justify-center font-black text-2xl group-hover:bg-emerald-500 group-hover:text-white transition-all duration-300 shadow-sm group-hover:shadow-emerald-500/30 group-hover:scale-110">
                  {i + 1}
                </div>
                <span className="font-bold text-slate-800 dark:text-slate-200 leading-relaxed">{text}</span>
              </li>
            ))}
          </ol>
          <div className="bg-amber-50 dark:bg-amber-900/10 p-5 rounded-2xl border border-amber-100 dark:border-amber-800/50 inline-block">
            <p className="text-base text-amber-900 dark:text-amber-200 m-0"><strong>Tipp:</strong> Probiere verschiedene Stile und wähle den besten aus.</p>
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-6 tracking-tight">Kursiv schreiben online (einfache Methode)</h2>
          <div className="space-y-6 text-lg leading-relaxed font-medium">
            <p>Die einfachste Methode ist ein Online-Generator.</p>
            <p>Viele Apps unterstützen keine echte Formatierung. Unser Tool nutzt spezielle Unicode-Zeichen. Deshalb funktioniert dein Text auch auf Plattformen, die keine Kursivschrift unterstützen.</p>
            <p className="font-black text-emerald-600 dark:text-emerald-400 text-xl md:text-2xl tracking-tight bg-emerald-50 dark:bg-emerald-500/10 px-6 py-4 rounded-2xl inline-block border border-emerald-100 dark:border-emerald-800/30">
              Keine App. Kein Login. Einfach kopieren und nutzen.
            </p>
          </div>
        </section>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <section className="bg-gradient-to-br from-pink-50 to-orange-50 dark:from-pink-950/20 dark:to-orange-950/20 rounded-3xl p-8 border border-pink-100 dark:border-pink-900/30 shadow-lg shadow-pink-100/50 dark:shadow-none hover:-translate-y-1 transition-transform">
            <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-6">Kursiv schreiben auf Instagram</h2>
            <p className="mb-6 leading-relaxed font-medium text-slate-700 dark:text-slate-300">Instagram unterstützt standardmäßig keine Kursivschrift.</p>
            <ol className="space-y-4 mb-6">
              {[
                'Gib deinen Text ein',
                'Kopiere die kursive Version',
                'Füge sie in deine Bio oder Caption ein'
              ].map((text, i) => (
                <li key={i} className="flex gap-4 p-3 bg-white/60 dark:bg-slate-900/40 rounded-xl items-center border border-pink-100/50 dark:border-pink-800/30">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-pink-100 dark:bg-pink-900/50 text-pink-600 dark:text-pink-400 flex items-center justify-center font-black">{i + 1}</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">{text}</span>
                </li>
              ))}
            </ol>
            <p className="text-sm font-black text-pink-600 dark:text-pink-400 italic">So wird dein Profil stylischer und auffälliger.</p>
          </section>

          <section className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/20 rounded-3xl p-8 border border-green-100 dark:border-green-900/30 shadow-lg shadow-green-100/50 dark:shadow-none hover:-translate-y-1 transition-transform">
            <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-6">Kursiv schreiben auf WhatsApp</h2>
            <p className="mb-6 leading-relaxed font-medium text-slate-700 dark:text-slate-300">WhatsApp unterstützt einfache Kursivschrift.</p>
            <div className="mb-6">
              <span className="block mb-3 font-bold text-slate-800 dark:text-slate-200">Nutze dieses Format:</span>
              <code className="bg-white/80 dark:bg-slate-900/80 px-5 py-3 rounded-xl border border-green-200 dark:border-green-800 text-lg font-black text-green-600 dark:text-green-400 inline-block shadow-sm">_dein Text_</code>
            </div>
            <p className="text-sm font-medium leading-relaxed text-slate-600 dark:text-slate-400">
              Diese Methode ist einfach, bietet aber keine stylischen Schriftarten wie unser Generator.
            </p>
          </section>
        </div>

        <section className="mb-16 glass-premium rounded-3xl p-8 md:p-12 border border-slate-200/50 dark:border-slate-800/50 shadow-xl shadow-slate-200/20 dark:shadow-none">
          <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-10 tracking-tight">Kursiv schreiben in Word und HTML</h2>
          
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-xl font-black text-slate-900 dark:text-white mb-6 flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center font-black text-lg shadow-sm">W</span>
                Microsoft Word
              </h3>
              <ul className="space-y-4">
                {[
                  'Text markieren',
                  'Strg + I drücken'
                ].map((item, i) => (
                  <li key={i} className="flex gap-4 items-center bg-slate-50 dark:bg-slate-900/50 p-3 rounded-xl">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-500 text-white flex items-center justify-center font-bold text-xs">✓</span>
                    <span className="font-bold text-slate-800 dark:text-slate-200">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xl font-black text-slate-900 dark:text-white mb-6 flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center font-black text-sm shadow-sm tracking-tighter">&lt;/&gt;</span>
                HTML
              </h3>
              <div className="bg-slate-950 rounded-2xl p-6 mb-4 border border-slate-800 shadow-[inset_0_2px_10px_rgba(0,0,0,0.5)]">
                <pre><code className="text-emerald-400 font-mono text-sm leading-relaxed block overflow-x-auto selection:bg-emerald-500/30">
{`<i>Dein Text</i>
<em>Dein Text</em>`}
                </code></pre>
              </div>
              <p className="text-sm font-bold text-slate-500 dark:text-slate-400 tracking-wide">Beide Varianten machen den Text kursiv.</p>
            </div>
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-8 tracking-tight">Unterschied: Kursiv vs Fett vs Schreibschrift</h2>
          <ul className="grid sm:grid-cols-3 gap-6">
             {[
              { label: 'Kursiv', desc: 'Schräger Text für Hervorhebung', bg: 'bg-emerald-50', border: 'border-emerald-200', text: 'text-emerald-700', icon: 'bg-emerald-500' },
              { label: 'Fett', desc: 'Dicker Text für wichtige Inhalte', bg: 'bg-blue-50', border: 'border-blue-200', text: 'text-blue-700', icon: 'bg-blue-500' },
              { label: 'Schreibschrift', desc: 'Sieht wie Handschrift aus', bg: 'bg-purple-50', border: 'border-purple-200', text: 'text-purple-700', icon: 'bg-purple-500' },
            ].map((item, i) => (
              <li key={i} className={`p-6 rounded-3xl border ${item.bg} ${item.border} dark:bg-slate-900 dark:border-slate-800 text-center font-medium shadow-sm hover:shadow-md transition-shadow`}>
                <div className={`w-4 h-4 ${item.icon} rounded-full mx-auto mb-4 shadow-[0_0_10px_rgba(0,0,0,0.1)]`} />
                <strong className={`block text-xl mb-2 font-black text-slate-900 dark:text-white`}>
                  {item.label}:
                </strong>
                <span className="text-slate-600 dark:text-slate-400 text-sm font-semibold">{item.desc}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-6 tracking-tight">Warum sollte man kursiv schreiben?</h2>
          <ul className="space-y-4 text-lg">
            {[
              'Texte besser lesbar machen',
              'Wichtige Wörter hervorheben',
              'Inhalte stylischer gestalten',
              'Social-Media-Posts verbessern'
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-4 bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm hover:border-emerald-200 dark:hover:border-emerald-800/50 transition-colors">
                <span className="w-10 h-10 rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-black text-lg">✓</span>
                <span className="font-bold text-slate-800 dark:text-slate-200">{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mb-16 bg-gradient-to-r from-emerald-500 to-teal-500 text-white p-8 md:p-12 rounded-[2.5rem] shadow-2xl shadow-emerald-500/20 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700 pointer-events-none" />
          <h2 className="text-3xl md:text-4xl font-black text-white mb-6 tracking-tight relative z-10">Kursiv Text kopieren & einfügen</h2>
          <p className="text-lg md:text-xl font-medium mb-6 leading-relaxed relative z-10 text-emerald-50 max-w-2xl">
            Du kannst kursiven Text in Sekunden erstellen. Gib deinen Text ein, kopiere ihn und füge ihn überall ein.
          </p>
          <p className="text-lg font-black bg-white/20 px-6 py-4 rounded-2xl inline-block backdrop-blur-md border border-white/20 shadow-lg relative z-10">
            Funktioniert auf Instagram, WhatsApp, Facebook, TikTok und Discord.
          </p>
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-6 tracking-tight">Wie funktioniert kursiver Text?</h2>
          <div className="text-lg leading-relaxed space-y-6 font-medium">
            <p className="bg-slate-100 dark:bg-slate-900 p-6 rounded-2xl">
              Die Schrift ist keine echte Formatierung. Sie basiert auf Unicode-Zeichen.
              Diese Zeichen sehen kursiv aus, sind aber eigene Symbole.
            </p>
            <div className="bg-amber-50 dark:bg-amber-900/20 border-l-4 border-amber-400 p-5 rounded-r-2xl flex gap-4 items-center shadow-sm max-w-2xl">
              <span className="text-2xl">👉</span>
              <p className="font-bold text-amber-900 dark:text-amber-200 m-0 text-base">
                Hinweis: Die Darstellung kann je nach Gerät leicht variieren.
              </p>
            </div>
          </div>
        </section>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <section>
            <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-6 tracking-tight">Grenzen der Kursivschrift</h2>
            <ul className="space-y-4">
              {[
                'Nicht jede Plattform unterstützt alle Stile',
                'Manche Geräte zeigen Unterschiede',
                'Zu viel Nutzung kann die Lesbarkeit senken'
              ].map((item, i) => (
                <li key={i} className="flex gap-4 p-3 bg-red-50/50 dark:bg-red-900/10 rounded-xl border border-red-100 dark:border-red-900/20">
                  <span className="flex-shrink-0 w-6 h-6 bg-red-100 dark:bg-red-900/50 text-red-600 dark:text-red-400 rounded-full flex items-center justify-center font-black text-xs">✕</span>
                  <span className="font-medium text-slate-700 dark:text-slate-300">{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-6 tracking-tight">Best Practices für Kursivschrift</h2>
            <ul className="space-y-4">
              {[
                'Nur kurze Texte verwenden',
                'Lange Absätze vermeiden',
                'Mit normalem Text kombinieren',
                'Nur wichtige Wörter hervorheben'
              ].map((item, i) => (
                <li key={i} className="flex gap-4 p-3 bg-emerald-50/50 dark:bg-emerald-900/10 rounded-xl border border-emerald-100 dark:border-emerald-900/20">
                  <span className="flex-shrink-0 w-6 h-6 bg-emerald-100 dark:bg-emerald-900/50 text-emerald-600 dark:text-emerald-400 rounded-full flex items-center justify-center font-black text-xs">✓</span>
                  <span className="font-medium text-slate-700 dark:text-slate-300">{item}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section className="mb-16 bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200 dark:border-slate-800 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-bl-[100px]" />
          <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-4 relative z-10">Ist ein Text-Generator sicher?</h2>
          <p className="text-lg leading-relaxed m-0 font-bold text-slate-600 dark:text-slate-400 relative z-10">
            Ja, die Nutzung ist sicher. Unser Tool speichert keine Daten. Alles läuft direkt im Browser.
          </p>
        </section>

        <section className="mb-16">
          <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-8 tracking-tight">Über unser Tool</h2>
          <div className="space-y-8 text-lg leading-relaxed p-8 md:p-12 bg-slate-50 dark:bg-slate-900/40 rounded-[2.5rem] border border-slate-200 dark:border-slate-800 font-medium">
            <p>
              Auf <Link href="/" className="text-emerald-500 font-bold hover:underline bg-emerald-50 dark:bg-emerald-500/10 px-2 py-0.5 rounded-lg">schriftenpro.de</Link> entwickeln wir schnelle und einfache Text-Tools für Social Media Nutzer.
            </p>
            <p>
              Wenn du mehr Textstile entdecken möchtest, kannst du auch unseren <Link href="/" className="text-emerald-500 font-bold hover:underline">schrift generator</Link> nutzen, um verschiedene Schriftarten sofort zu erstellen.
            </p>
            <p>
              Für spezielle Plattformen haben wir zusätzlich optimierte Tools wie{' '}
              <Link href="/instagram-schrift" className="text-emerald-500 font-bold hover:underline">instagram schrift</Link>{' '}
              und{' '}
              <Link href="/tiktok-schriftarten" className="text-emerald-500 font-bold hover:underline">tiktok schriftarten</Link>,{' '}
              damit deine Texte überall perfekt aussehen.
            </p>
            <div className="bg-white dark:bg-slate-950 p-6 md:p-8 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-lg shadow-slate-200/20 dark:shadow-none mt-8 flex items-start gap-4">
              <span className="text-3xl">⭐</span>
              <p className="m-0 font-bold text-slate-800 dark:text-slate-200">
                Tausende Nutzer verwenden unsere Tools täglich, um stylischen Text für Social Media zu erstellen. Unser Ziel ist es, Textgestaltung für jeden einfach und schnell zugänglich zu machen.
              </p>
            </div>
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white mb-10 text-center tracking-tight">Häufig gestellte Fragen (FAQ)</h2>
          <div className="space-y-4 max-w-3xl mx-auto">
            {[
              { q: "Wie schreibe ich kursiv?", a: "Gib deinen Text in den Generator ein, kopiere ihn und füge ihn überall ein." },
              { q: "Kann ich kursiven Text auf Instagram nutzen?", a: "Ja, über einen Generator kannst du ihn einfügen." },
              { q: "Was bedeutet kursiv schreiben?", a: "Es bedeutet, Text schräg darzustellen." },
              { q: "Unterstützt WhatsApp kursiven Text?", a: "Ja, mit _Text_ kannst du Text kursiv machen." },
              { q: "Kann ich kursiven Text überall einfügen?", a: "Ja, auf den meisten Plattformen wie Instagram, WhatsApp und Discord." },
              { q: "Warum funktioniert mein Text manchmal nicht?", a: "Manche Geräte oder Apps unterstützen Unicode nicht vollständig." },
              { q: "Ist das Tool kostenlos?", a: "Ja, du kannst es kostenlos ohne Anmeldung nutzen." },
              { q: "Was ist der Unterschied zwischen kursiv und Schreibschrift?", a: "Kursiv ist leicht schräg. Schreibschrift sieht wie Handschrift aus." },
            ].map((item, index) => (
              <div key={index} className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm hover:shadow-md transition-all duration-300">
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full flex items-center justify-between px-6 py-5 text-left group gap-4 bg-transparent outline-none"
                >
                  <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 group-hover:text-emerald-500 transition-colors m-0">
                    {item.q}
                  </h3>
                  <div className={`w-10 h-10 flex-shrink-0 rounded-full flex items-center justify-center transition-all duration-300 ${openFaq === index ? 'bg-emerald-500 text-white rotate-180' : 'bg-slate-100 dark:bg-slate-800 text-slate-500 group-hover:bg-emerald-50 group-hover:text-emerald-500'}`}>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" /></svg>
                  </div>
                </button>
                <div className={`transition-all duration-300 ease-in-out overflow-hidden ${openFaq === index ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}>
                  <div className="px-6 pb-6 pt-2 text-lg leading-relaxed font-medium text-slate-600 dark:text-slate-400 mx-6 border-t border-slate-100 dark:border-slate-800/50">
                    <p className="m-0 pt-4">{item.a}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <hr className="border-slate-200 dark:border-slate-800 my-16" />

        <section className="text-center max-w-3xl mx-auto mb-8 bg-gradient-to-b from-slate-100 to-white dark:from-slate-900 dark:to-slate-950 p-10 md:p-14 rounded-[3rem] border border-slate-200 dark:border-slate-800 shadow-xl shadow-slate-200/40 dark:shadow-none">
          <h2 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white mb-6 tracking-tight">Fazit</h2>
          <p className="text-lg md:text-xl leading-relaxed mb-6 font-medium text-slate-700 dark:text-slate-300">
            Nach vielen Tests habe ich gemerkt, dass die meisten Lösungen entweder kompliziert oder eingeschränkt sind. Ein einfacher Generator, der überall funktioniert, ist die beste Lösung, um schnell kursiven Text zu erstellen.
          </p>
          <p className="text-lg md:text-xl font-bold leading-relaxed m-0 text-slate-800 dark:text-slate-200">
            Auf <Link href="/" className="text-emerald-500 hover:underline">schriftenpro.de</Link> legen wir Wert auf einfache, schnelle und sichere Tools. Wenn du stylischen Text für Social Media oder den Alltag brauchst, sparst du mit dieser Methode Zeit und bekommst zuverlässige Ergebnisse.
          </p>
        </section>

      </div>
    </article>
  );
};

export default KursivContent;

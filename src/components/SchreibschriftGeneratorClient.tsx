'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import Toast from '@/components/Toast';
import { fontStyles } from '@/lib/fonts';

interface SchreibschriftStyle {
  id: string;
  name: string;
  generator: (text: string) => string;
}

const EXAMPLE_TEXT = 'Schreibschrift Generator';
const STORAGE_KEY = 'schreibschrift_recent_text';

const schreibschriftStyles: SchreibschriftStyle[] = [
  { id: 'script', name: 'Elegant Script', generator: fontStyles.script },
  { id: 'cursive-bold', name: 'Bold Script', generator: fontStyles['cursive-bold'] },
  { id: 'elegant', name: 'Elegant', generator: fontStyles.elegant },
  { id: 'suetterlin', name: 'Suetterlin', generator: fontStyles.suetterlin },
  { id: 'deutsche-kurrent', name: 'Deutsche Kurrent', generator: fontStyles['deutsche-kurrent'] },
  { id: 'fraktur', name: 'Fraktur', generator: fontStyles.fraktur },
  { id: 'fraktur-bold', name: 'Fraktur Fett', generator: fontStyles['fraktur-bold'] },
  { id: 'gothic', name: 'Gotisch', generator: fontStyles.gothic },
  { id: 'squared', name: 'Squared', generator: fontStyles.squared },
  { id: 'serif-italic', name: 'Serif Kursiv', generator: fontStyles['serif-italic'] },
  { id: 'italic-sans', name: 'Sans Kursiv', generator: fontStyles['italic-sans'] },
  { id: 'bold-italic', name: 'Fett Kursiv', generator: fontStyles['bold-italic'] },
  { id: 'double-struck', name: 'Double Struck', generator: fontStyles['double-struck'] },
  { id: 'outline', name: 'Outline', generator: fontStyles.outline },
  { id: 'bubble', name: 'Bubble', generator: fontStyles.bubble },
  { id: 'cool', name: 'Cool', generator: fontStyles.cool },
];



export default function SchreibschriftGeneratorClient() {
  const [inputText, setInputText] = useState('');
  const [debouncedText, setDebouncedText] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [showToast, setShowToast] = useState(false);
  const [recentText, setRecentText] = useState('');
  const [highContrast, setHighContrast] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setDebouncedText(inputText), 100);
    return () => window.clearTimeout(timer);
  }, [inputText]);

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved) {
      setRecentText(saved);
      setInputText(saved);
    }
  }, []);

  useEffect(() => {
    const trimmed = inputText.trim();
    if (!trimmed) return;
    window.localStorage.setItem(STORAGE_KEY, trimmed);
    setRecentText(trimmed);
  }, [inputText]);

  const displayText = debouncedText.trim() || EXAMPLE_TEXT;
  const outputStyles = useMemo(
    () =>
      schreibschriftStyles.map((style) => ({
        ...style,
        output: style.generator(displayText),
      })),
    [displayText]
  );

  const copyText = async (text: string, sourceId: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedId(sourceId);
    setShowToast(true);
    window.setTimeout(() => setCopiedId((prev) => (prev === sourceId ? null : prev)), 1600);
  };

  return (
    <article className={highContrast ? 'dark' : ''}>
      <section className="bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900/60 pb-16">
        <div className="mx-auto w-full max-w-[640px] px-4 pb-12 pt-20 sm:px-6 md:pt-28">
          <div className="mb-8 text-center animate-fade-in">
            <h2 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              Schreibschrift Generator
            </h2>
            <p className="mt-4 text-sm font-medium text-slate-600 dark:text-slate-400 sm:text-base">
              Erstelle elegante Schreibschrift für Instagram, Tattoos und mehr
            </p>
          </div>

          <div className="glass-premium rounded-[2.5rem] p-4 sm:p-6 shadow-xl shadow-slate-200/50 dark:shadow-none transition-all duration-300">
            <textarea
              value={inputText}
              onChange={(event) => setInputText(event.target.value.slice(0, 500))}
              placeholder="Gib deinen Text hier ein..."
              className="min-h-[140px] w-full resize-none rounded-3xl border-transparent bg-slate-50 px-6 py-5 text-lg leading-relaxed text-slate-900 placeholder:text-slate-400 focus:bg-white focus:ring-4 focus:ring-emerald-500/10 focus:outline-none dark:bg-slate-950 dark:text-slate-50 dark:placeholder:text-slate-700 transition-all"
            />

            <div className="mt-4 flex items-center justify-between px-2">
              <div className="flex flex-col">
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-500">
                  Zeichenlimit
                </span>
                <span className="text-sm font-bold text-slate-600 dark:text-slate-300">
                  {inputText.length} / 500
                </span>
              </div>
              <button
                type="button"
                onClick={() => setHighContrast((prev) => !prev)}
                className="flex items-center gap-2 rounded-2xl bg-white dark:bg-slate-800 px-4 py-2.5 text-sm font-bold text-slate-700 dark:text-slate-200 shadow-sm border border-slate-100 dark:border-slate-700 transition active:scale-95"
              >
                {highContrast ? '☀️ Hell' : '🌙 Dunkel'}
              </button>
            </div>

            {recentText && recentText !== inputText ? (
              <button
                type="button"
                onClick={() => setInputText(recentText)}
                className="mt-4 flex items-center gap-3 w-full rounded-2xl bg-emerald-50 dark:bg-emerald-500/10 px-4 py-3 text-xs font-bold text-emerald-700 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-500/20 transition hover:bg-emerald-100 active:scale-[0.98]"
              >
                <span className="opacity-60">Zuletzt:</span>
                <span className="truncate flex-1 text-left italic">"{recentText}"</span>
              </button>
            ) : null}
          </div>

          <div className="mt-8 space-y-4">
            {outputStyles.map((style) => {
              const isCopied = copiedId === style.id;
              return (
                <div
                  key={style.id}
                  className="glass-card shimmer-on-hover rounded-[2rem] p-5 sm:p-6 transition-all duration-300 hover:-translate-y-1 active:scale-[0.98]"
                >
                  <div className="flex items-center justify-between mb-3 px-1">
                    <span className="text-[10px] font-black uppercase tracking-widest text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 px-2.5 py-1 rounded-full">
                      {style.name}
                    </span>
                  </div>
                  <div className="min-h-[60px] flex items-center mb-4">
                    <p className="w-full break-words text-[22px] leading-relaxed text-slate-900 dark:text-slate-50 sm:text-[26px]">
                      {style.output}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => void copyText(style.output, style.id)}
                    className={`min-h-[54px] w-full rounded-2xl text-base font-black uppercase tracking-wide transition-all shadow-md active:scale-95 ${
                      isCopied
                        ? 'bg-emerald-500 text-white shadow-emerald-500/20'
                        : 'bg-slate-900 text-white hover:bg-emerald-600 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-emerald-500'
                    }`}
                  >
                    {isCopied ? (
                      <span className="flex items-center justify-center gap-2">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>
                        Kopiert
                      </span>
                    ) : 'Kopieren'}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <Toast message="Text kopiert!" isVisible={showToast} onClose={() => setShowToast(false)} />
    </article>
  );
}

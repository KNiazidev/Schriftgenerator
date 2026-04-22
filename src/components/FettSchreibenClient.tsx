'use client';

import { useEffect, useMemo, useState } from 'react';
import { fontStyles } from '@/lib/fonts';
import Toast from '@/components/Toast';
import FontSizeSlider from '@/components/FontSizeSlider';

interface FettStyle {
  id: string;
  name: string;
  generator: (text: string) => string;
}

const EXAMPLE_TEXT = 'Dein Text';

const fettStyles: FettStyle[] = [
  { id: 'bold-sans', name: 'Fett Sans-Serif', generator: fontStyles['bold-sans'] },
  { id: 'bold', name: 'Fett Serif', generator: fontStyles.bold },
  { id: 'bold-italic-sans', name: 'Fett Kursiv Sans', generator: fontStyles['bold-italic-sans'] },
  { id: 'bold-italic', name: 'Fett Kursiv Serif', generator: fontStyles['bold-italic'] },
  { id: 'cursive-bold', name: 'Schreibschrift Fett', generator: fontStyles['cursive-bold'] },
  { id: 'fraktur-bold', name: 'Altdeutsch / Gothic Fett', generator: fontStyles['fraktur-bold'] },
  { id: 'double-struck', name: 'Umriss (Double-Struck)', generator: fontStyles['double-struck'] },
  { id: 'negativ', name: 'Schwarz Hinterlegt', generator: fontStyles.negativ },
  { id: 'squared', name: 'Eingerahmt (Eckig)', generator: fontStyles.squared },
  { id: 'bubble-filled', name: 'Kreise Schwarz', generator: fontStyles['bubble-filled'] },
  { id: 'bubble', name: 'Kreise Outline', generator: fontStyles.bubble },
  { id: 'small-caps', name: 'Kapitälchen (Small Caps)', generator: fontStyles['small-caps'] },
  { id: 'fullwidth', name: 'Breite Schrift', generator: fontStyles.fullwidth },
  { id: 'vaporwave', name: 'Vaporwave Fett', generator: fontStyles.vaporwave },
  { id: 'stars-border', name: 'Leuchtende Sterne', generator: fontStyles['stars-border'] },
  { id: 'fire-border', name: 'Brennend (Feuer)', generator: fontStyles['fire-border'] },
  { id: 'crown-border', name: 'VIP Krone', generator: fontStyles['crown-border'] },
  { id: 'fancy-border-10', name: 'Fancy Ornament', generator: fontStyles['fancy-border-10'] },
];

export default function FettSchreibenClient() {
  const [inputText, setInputText] = useState('');
  const [debouncedText, setDebouncedText] = useState('');
  const [fontSize, setFontSize] = useState<number>(24);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedText(inputText), 120);
    return () => clearTimeout(timer);
  }, [inputText]);

  const displayText = debouncedText.trim() || EXAMPLE_TEXT;

  const styleOutputs = useMemo(
    () =>
      fettStyles.map((style) => ({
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
    window.setTimeout(() => setCopiedId((prev) => (prev === sourceId ? null : prev)), 1800);
  };

  const copyAllStyles = async () => {
    const allStylesText = styleOutputs.map((style) => `${style.name}: ${style.output}`).join('\n');
    await copyText(allStylesText, 'copy-all');
  };

  return (
    <>
      <section className="relative pt-8 pb-10 md:pb-16 overflow-hidden bg-gradient-to-b from-slate-50 to-white dark:from-slate-950 dark:to-slate-900/60">
        <div className="container mx-auto px-4 md:px-6 max-w-5xl">
          <div className="text-center mb-7 md:mb-9">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400">
              Live Unicode Tool
            </span>
            <p className="mt-4 text-3xl md:text-5xl font-black text-slate-900 dark:text-white tracking-tight">
              Fett Schreiben Generator
            </p>
            <p className="mt-3 text-slate-600 dark:text-slate-400 max-w-2xl mx-auto text-sm md:text-base">
              Schreibe deinen Text fett für Instagram, Facebook & mehr. Einfach eingeben, kopieren und überall einfügen – ohne Installation.
            </p>
          </div>

          <div className="rounded-3xl border border-slate-200/70 dark:border-slate-800/70 bg-white/90 dark:bg-slate-900/80 backdrop-blur p-2 shadow-xl shadow-slate-900/5">
            <textarea
              value={inputText}
              onChange={(event) => setInputText(event.target.value.slice(0, 500))}
              placeholder="Text hier eingeben..."
              className="w-full min-h-[130px] resize-none rounded-2xl bg-transparent px-5 py-7 text-center text-2xl md:text-4xl font-bold text-slate-900 dark:text-white placeholder:text-slate-300 dark:placeholder:text-slate-700 focus:outline-none"
            />

            <div className="mt-1 flex items-center justify-between border-t border-slate-100 dark:border-slate-800 px-4 py-3">
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
                {inputText.length} / 500
              </span>
              <FontSizeSlider value={fontSize} onChange={setFontSize} />
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs">
            <button
              type="button"
              onClick={copyAllStyles}
              className="min-h-[44px] rounded-xl bg-emerald-500 px-4 py-2.5 font-bold uppercase tracking-wider text-white shadow-lg shadow-emerald-500/30 transition hover:bg-emerald-600 active:scale-[0.98]"
            >
              {copiedId === 'copy-all' ? 'Alle kopiert ✓' : 'Alle Stile kopieren'}
            </button>
            <button
              type="button"
              onClick={() => setInputText('')}
              className="min-h-[44px] rounded-xl bg-slate-100 px-4 py-2.5 font-bold uppercase tracking-wider text-slate-700 shadow-sm transition hover:bg-slate-200 active:scale-[0.98] dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
            >
              Leeren
            </button>
          </div>
        </div>
      </section>

      <section className="py-8 md:py-10 bg-white dark:bg-slate-950">
        <div className="container mx-auto px-4 md:px-6 max-w-6xl">
          <div className="mb-4 flex items-center justify-between">
            <p className="text-lg md:text-2xl font-bold text-slate-900 dark:text-white">Stil-Ausgabe</p>
            <span className="text-[11px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
              {fettStyles.length} Styles
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
            {styleOutputs.map((style) => {
              const isCopied = copiedId === style.id;

              return (
                <article
                  key={style.id}
                  className="rounded-2xl border border-slate-200/70 bg-slate-50/70 p-4 md:p-5 dark:border-slate-800/60 dark:bg-slate-900/50"
                >
                  <p className="mb-3 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {style.name}
                  </p>
                  <p
                    className="min-h-[52px] break-words text-slate-900 dark:text-slate-100"
                    style={{
                      fontSize: `clamp(18px, ${fontSize * 0.75}px, ${fontSize}px)`,
                      overflowWrap: 'anywhere',
                    }}
                  >
                    {style.output}
                  </p>
                  <button
                    type="button"
                    onClick={() => void copyText(style.output, style.id)}
                    className={`mt-4 w-full min-h-[46px] rounded-xl px-4 py-2.5 text-xs font-black uppercase tracking-wider transition ${
                      isCopied
                        ? 'bg-emerald-500 text-white'
                        : 'bg-slate-200 text-slate-700 hover:bg-emerald-500 hover:text-white dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    {isCopied ? 'Kopiert ✓' : 'Kopieren'}
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <Toast message="Text kopiert!" isVisible={showToast} onClose={() => setShowToast(false)} />
    </>
  );
}

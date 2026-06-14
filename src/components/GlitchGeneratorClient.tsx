'use client';

import { useState, useEffect, useMemo, useRef } from 'react';
import Link from 'next/link';

// Unicode combining diacritical marks
const COMBINING_ABOVE = [
  0x0300, 0x0301, 0x0302, 0x0303, 0x0304, 0x0305, 0x0306, 0x0307,
  0x0308, 0x0309, 0x030A, 0x030B, 0x030C, 0x030D, 0x030E, 0x030F,
  0x0310, 0x0311, 0x0312, 0x0313, 0x0314, 0x033D, 0x033E, 0x033F,
  0x0340, 0x0341, 0x0342, 0x0343, 0x0344, 0x0346, 0x034A, 0x034B,
  0x034C, 0x0350, 0x0351, 0x0352, 0x0357, 0x035B, 0x0363, 0x0364,
  0x0365, 0x0366, 0x0367, 0x0368, 0x0369, 0x036A, 0x036B, 0x036C,
  0x036D, 0x036E, 0x036F
];

const COMBINING_BELOW = [
  0x0316, 0x0317, 0x0318, 0x0319, 0x031C, 0x031D, 0x031E, 0x031F,
  0x0320, 0x0321, 0x0322, 0x0323, 0x0324, 0x0325, 0x0326, 0x0327,
  0x0328, 0x0329, 0x032A, 0x032B, 0x032C, 0x032D, 0x032E, 0x032F,
  0x0330, 0x0331, 0x0332, 0x0333, 0x0339, 0x033A, 0x033B, 0x033C,
  0x0345, 0x0347, 0x0348, 0x0349, 0x034D, 0x034E, 0x0353, 0x0354,
  0x0355, 0x0356, 0x0359, 0x035A, 0x0323
];

const COMBINING_MID = [0x0334, 0x0335, 0x0336, 0x0337, 0x0338];

function glitchText(text: string, intensity: number, style: string, seed: number = 0) {
  if (!text) return '';
  
  // Calculate marks per character based on intensity range:
  // Leicht (1–33): 1–4 marks per character
  // Mittel (34–66): 5–12 marks per character
  // Stark (67–100): 13–25 marks per character
  let marksPerChar: number;
  if (intensity <= 33) {
    marksPerChar = Math.round(1 + ((intensity - 1) / 32) * 3);
  } else if (intensity <= 66) {
    marksPerChar = Math.round(5 + ((intensity - 34) / 32) * 7);
  } else {
    marksPerChar = Math.round(13 + ((intensity - 67) / 33) * 12);
  }

  // Pseudo-random number generator utilizing seed
  let seedValue = seed || 1;
  const random = () => {
    const x = Math.sin(seedValue++) * 10000;
    return x - Math.floor(x);
  };

  return text.split('').map(char => {
    if (char === ' ' || char === '\n') return char;
    let result = char;
    for (let i = 0; i < marksPerChar; i++) {
      const rand = random();
      let pool: number[];
      if (style === 'drip') {
        pool = rand < 0.9 ? COMBINING_BELOW : COMBINING_MID;
      } else if (style === 'creepy') {
        pool = rand < 0.5 ? COMBINING_ABOVE : COMBINING_BELOW;
      } else if (style === 'subtle') {
        pool = rand < 0.7 ? COMBINING_ABOVE : COMBINING_MID;
      } else if (style === 'heavy') {
        pool = rand < 0.4 ? COMBINING_ABOVE : rand < 0.7 ? COMBINING_BELOW : COMBINING_MID;
      } else { // classic zalgo — balanced
        pool = rand < 0.45 ? COMBINING_ABOVE : rand < 0.85 ? COMBINING_BELOW : COMBINING_MID;
      }
      const codePoint = pool[Math.floor(random() * pool.length)];
      result += String.fromCodePoint(codePoint);
    }
    return result;
  }).join('');
}

export default function GlitchGeneratorClient() {
  const [inputText, setInputText] = useState('');
  const [intensity, setIntensity] = useState(30);
  const [activeFilterStyle, setActiveFilterStyle] = useState<string | null>(null);
  
  // Seeds for each style to allow independent re-randomization
  const [seeds, setSeeds] = useState<Record<string, number>>({
    classic: 111,
    subtle: 222,
    heavy: 333,
    creepy: 444,
    drip: 555
  });

  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [toastVisible, setToastVisible] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const handleTextareaChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInputText(e.target.value.slice(0, 500));
  };

  const handleIntensityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setIntensity(Number(e.target.value));
  };

  // Re-randomizes the combined marks of a style
  const handleRegenerate = (styleKey: string) => {
    setSeeds(prev => ({
      ...prev,
      [styleKey]: Math.floor(Math.random() * 100000) + 1
    }));
  };

  // Maps slider intensity to text label zone
  const intensityLabel = useMemo(() => {
    if (intensity <= 33) return { text: 'Leicht', color: 'text-emerald-400' };
    if (intensity <= 66) return { text: 'Mittel', color: 'text-amber-400' };
    return { text: 'Stark', color: 'text-red-400' };
  }, [intensity]);

  // Generates glitch outputs in real-time
  const outputs = useMemo(() => {
    const text = inputText || 'G̵͓͛l̴̟͊i̵̥͌t̵̺̓c̷̭̆h̴͇̅';
    const isPlaceholder = !inputText;
    
    // If it is a placeholder, we show the hardcoded stylized 'Glitch' for Zalgo Classic,
    // and simple versions for others to avoid weird layout shifts.
    return {
      classic: isPlaceholder ? 'G̵͓͛l̴̟͊i̵̥͌t̵̺̓c̷̭̆h̴͇̅' : glitchText(text, intensity, 'classic', seeds.classic),
      subtle: isPlaceholder ? 'G̵l̵i̵t̵c̵h̵' : glitchText(text, intensity, 'subtle', seeds.subtle),
      heavy: isPlaceholder ? 'G̵͓͛l̴̟͊i̵̥͌t̵̺̓c̷̭̆h̴͇̅' : glitchText(text, intensity, 'heavy', seeds.heavy),
      creepy: isPlaceholder ? 'G̵͓l̴̟i̵̥t̵̺c̷̭h̴͇' : glitchText(text, intensity, 'creepy', seeds.creepy),
      drip: isPlaceholder ? 'G̵͓l̴̟i̵̥t̵̺c̷̭h̴͇' : glitchText(text, intensity, 'drip', seeds.drip),
    };
  }, [inputText, intensity, seeds]);

  // Copies text to clipboard and triggers feedback
  const handleCopy = async (text: string, id: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Fallback for older browsers
      const textarea = document.createElement('textarea');
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }

    setCopiedId(id);
    setToastVisible(true);

    setTimeout(() => {
      setCopiedId(null);
    }, 2000);

    setTimeout(() => {
      setToastVisible(false);
    }, 2500);
  };

  const styleChips = [
    { id: 'classic', label: 'Zalgo Classic' },
    { id: 'subtle', label: 'Subtle / Leicht' },
    { id: 'heavy', label: 'Heavy / Schwer' },
    { id: 'creepy', label: 'Creepy' },
    { id: 'drip', label: 'Zalgo Drip' }
  ];

  const faqs = [
    {
      q: "Was ist Glitch Text?",
      a: "Glitch Text (auch Zalgo-Text oder Cursed Text) is normaler Text, dem eine große Zahl von Unicode Combining Diacritical Marks hinzugefügt wurden. Diese unsichtbaren Hilfszeichen stapeln sich über, unter und durch die Buchstaben und erzeugen den charakteristischen verzerrten Effekt."
    },
    {
      q: "Ist der Glitch Text Generator kostenlos?",
      a: "Ja, vollständig. Kein Konto, kein Abo, keine versteckten Kosten. Unbegrenzte Nutzung."
    },
    {
      q: "Funktioniert Glitch-Schrift auf Instagram?",
      a: "Ja. Instagram unterstützt Unicode vollständig, sowohl in der Bio als auch in Posts und Kommentaren. Kopiere den Text aus dem Generator und füge ihn direkt in Instagram ein."
    },
    {
      q: "Warum kann ich Glitch Text nicht als Font herunterladen?",
      a: "Glitch Text ist kein Schriftart-Dateiformat (.ttf, .woff). Er besteht aus Unicode-Zeichen, die auf jeder Plattform dargestellt werden, auf der Unicode unterstützt wird. Ein separater Download ist nicht nötig — einfach kopieren und einfügen."
    },
    {
      q: "Was ist Zalgo Text?",
      a: "Zalgo Text ist die älteste und bekannteste Form von Glitch-Text, benannt nach einem Internet-Meme. Er zeichnet sich durch ausgeprägte Combining-Zeichen aus, die weit über und unter die Buchstabengrundlinie hinausgehen."
    },
    {
      q: "Kann ich Glitch Text für meine Webseite verwenden?",
      a: "Für rein dekoratives Zier-Text in Headings: ja. Für SEO-relevante Inhalte wie Seitentitel, Beschreibungen oder Fließtext: nein. Suchmaschinen können Zalgo-Text nicht zuverlässig indexieren."
    }
  ];

  return (
    <div className="w-full font-sans pb-20 selection:bg-[#7B5CF5]/30">
      {/* CSS Styles injection */}
      <style dangerouslySetInnerHTML={{ __html: `
        .font-space {
          font-family: 'Space Grotesk', sans-serif;
        }
        .font-mono-jetbrains {
          font-family: 'JetBrains Mono', monospace;
        }
        .glitch-preview-text {
          font-family: 'Space Grotesk', sans-serif;
          animation: glitch-slice 3.5s infinite;
        }
        @keyframes glitch-slice {
          0%   { clip-path: polygon(0 0, 100% 0, 100% 33%, 0 33%); transform: translateX(-3px); }
          5%   { clip-path: polygon(0 67%, 100% 67%, 100% 100%, 0 100%); transform: translateX(3px); }
          10%  { clip-path: none; transform: translateX(0); }
          45%  { clip-path: polygon(0 20%, 100% 20%, 100% 55%, 0 55%); transform: translateX(-4px); }
          47%  { clip-path: polygon(0 40%, 100% 40%, 100% 80%, 0 80%); transform: translateX(4px); }
          50%  { clip-path: none; transform: translateX(0); }
          82%  { clip-path: polygon(0 0, 100% 0, 100% 45%, 0 45%); transform: translateX(-3px); }
          84%  { clip-path: polygon(0 55%, 100% 55%, 100% 100%, 0 100%); transform: translateX(3px); }
          86%  { clip-path: none; transform: translateX(0); }
          100% { clip-path: none; transform: translateX(0); }
        }
        @media (prefers-reduced-motion: reduce) {
          .glitch-preview-text {
            animation: none;
          }
        }
        
        /* Slider styling */
        .glitch-slider {
          -webkit-appearance: none;
          width: 100%;
          background: transparent;
        }
        .glitch-slider:focus {
          outline: none;
        }
        .glitch-slider::-webkit-slider-runnable-track {
          width: 100%;
          height: 6px;
          cursor: pointer;
          background: #2D2D35;
          border-radius: 3px;
        }
        .glitch-slider::-webkit-slider-thumb {
          height: 20px;
          width: 20px;
          border-radius: 50%;
          background: #7B5CF5;
          cursor: pointer;
          -webkit-appearance: none;
          margin-top: -7px;
          box-shadow: 0 0 10px rgba(123, 92, 245, 0.4);
          transition: transform 0.15s, background-color 0.15s;
        }
        .glitch-slider::-webkit-slider-thumb:hover {
          transform: scale(1.2);
          background-color: #9278FF;
        }
        .glitch-slider::-moz-range-track {
          width: 100%;
          height: 6px;
          cursor: pointer;
          background: #2D2D35;
          border-radius: 3px;
        }
        .glitch-slider::-moz-range-thumb {
          height: 20px;
          width: 20px;
          border-radius: 50%;
          background: #7B5CF5;
          cursor: pointer;
          border: none;
          box-shadow: 0 0 10px rgba(123, 92, 245, 0.4);
          transition: transform 0.15s, background-color 0.15s;
        }
        .glitch-slider::-moz-range-thumb:hover {
          transform: scale(1.2);
          background-color: #9278FF;
        }
      `}} />

      {/* ─── HERO SECTION ─── */}
      <section className="pt-8 pb-10 md:pb-14 bg-transparent max-w-5xl mx-auto px-4 md:px-6">
        {/* Breadcrumbs */}
        <nav className="text-xs md:text-sm text-slate-500 font-medium mb-4 flex items-center gap-1">
          <Link href="/" className="hover:text-[#7B5CF5] transition-colors">Startseite</Link>
          <span className="text-slate-400">›</span>
          <Link href="/tools" className="hover:text-[#7B5CF5] transition-colors">Tools</Link>
          <span className="text-slate-400">›</span>
          <span className="text-slate-800 font-semibold">Glitch Text Generator</span>
        </nav>

        {/* H1 Heading */}
        <h1 className="text-3xl md:text-5xl font-black font-space tracking-tight text-[#1A1A1A] leading-tight">
          Glitch Text Generator — Glitch Schrift erstellen & kopieren
        </h1>
        <p className="mt-3 text-slate-600 font-medium text-sm md:text-base max-w-3xl">
          Erstelle im Handumdrehen gruselige, verzerrte Zalgo- und Glitch-Schriften für Discord, Instagram, TikTok und mehr.
        </p>
      </section>

      {/* ─── TOOL CARD (Dark Cyber Theme) ─── */}
      <section className="max-w-5xl mx-auto px-4 md:px-6">
        <div className="bg-[#0D0D0F] border border-slate-800 rounded-3xl p-6 md:p-8 shadow-2xl relative overflow-hidden">
          {/* Animated Matrix Grid Ambient Background Effect */}
          <div className="absolute inset-0 opacity-[0.02] pointer-events-none bg-[linear-gradient(rgba(34,211,238,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(34,211,238,0.1)_1px,transparent_1px)] bg-[size:24px_24px]" />
          
          {/* Signature Live Preview Area */}
          <div className="border-b border-slate-800/80 pb-6 mb-6 flex flex-col items-center justify-center min-h-[120px] text-center relative z-10">
            <span className="text-[10px] uppercase font-bold tracking-widest text-[#22D3EE] mb-2">Live-Vorschau (Classic Zalgo)</span>
            <div className="w-full max-w-full overflow-x-auto no-scrollbar py-2">
              <span className="glitch-preview-text text-2xl md:text-5xl font-extrabold text-[#E8E8E8] break-words whitespace-pre-wrap block">
                {inputText ? outputs.classic : (
                  <span className="text-[#22D3EE] opacity-90 font-semibold tracking-wide">G̵͓͛l̴̟͊i̵̥͌t̵̺̓c̷̭̆h̴͇̅</span>
                )}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 relative z-10">
            {/* Input and Controls Left Column */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <div>
                <label className="block text-xs uppercase font-bold tracking-wider text-[#E8E8E8] mb-2">
                  Deinen Text eingeben
                </label>
                <div className="relative bg-[#16161A] border border-slate-800 rounded-2xl p-1 transition-all focus-within:border-[#7B5CF5]/50 focus-within:ring-1 focus-within:ring-[#7B5CF5]/30">
                  <textarea
                    value={inputText}
                    onChange={handleTextareaChange}
                    placeholder="Deinen Text hier eingeben…"
                    className="w-full bg-transparent border-none text-[#E8E8E8] placeholder-slate-600 focus:outline-none focus:ring-0 p-4 text-base md:text-lg min-h-[140px] resize-none"
                    maxLength={500}
                  />
                  <div className="flex justify-between items-center px-4 py-2 border-t border-slate-900 text-[10px] font-bold text-slate-600 uppercase tracking-wider">
                    <span>Zeichenlimit</span>
                    <span>{inputText.length} / 500</span>
                  </div>
                </div>
              </div>

              {/* Intensity Slider */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs uppercase font-bold tracking-wider text-[#E8E8E8]">
                    Intensität / Stärke
                  </span>
                  <span className={`text-xs font-bold font-mono-jetbrains px-2.5 py-0.5 rounded bg-[#16161A] border border-slate-800 ${intensityLabel.color}`}>
                    {intensityLabel.text} ({intensity}%)
                  </span>
                </div>
                <div className="bg-[#16161A] border border-slate-800 rounded-2xl p-5">
                  <input
                    type="range"
                    min="1"
                    max="100"
                    value={intensity}
                    onChange={handleIntensityChange}
                    className="glitch-slider cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-3 px-1">
                    <span className={intensity <= 33 ? 'text-emerald-400 font-extrabold' : ''}>Leicht</span>
                    <span className={intensity > 33 && intensity <= 66 ? 'text-amber-400 font-extrabold' : ''}>Mittel</span>
                    <span className={intensity > 66 ? 'text-red-400 font-extrabold' : ''}>Stark</span>
                  </div>
                </div>
              </div>

              {/* Style Selector Chips */}
              <div>
                <span className="block text-xs uppercase font-bold tracking-wider text-[#E8E8E8] mb-3">
                  Stil filtern
                </span>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => setActiveFilterStyle(null)}
                    className={`px-4 py-2.5 rounded-xl text-xs font-bold transition duration-200 uppercase tracking-wider min-h-[40px] border ${
                      activeFilterStyle === null
                        ? 'bg-[#7B5CF5] border-[#7B5CF5] text-white shadow-lg shadow-[#7B5CF5]/20'
                        : 'bg-[#16161A] border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
                    }`}
                  >
                    Alle anzeigen
                  </button>
                  {styleChips.map((chip) => (
                    <button
                      key={chip.id}
                      onClick={() => setActiveFilterStyle(chip.id)}
                      className={`px-4 py-2.5 rounded-xl text-xs font-bold transition duration-200 uppercase tracking-wider min-h-[40px] border ${
                        activeFilterStyle === chip.id
                          ? 'bg-[#7B5CF5] border-[#7B5CF5] text-white shadow-lg shadow-[#7B5CF5]/20'
                          : 'bg-[#16161A] border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
                      }`}
                    >
                      {chip.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Output cards grid Right Column */}
            <div className="lg:col-span-7">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs uppercase font-bold tracking-wider text-[#E8E8E8]">
                  Generierte Schriften
                </span>
                {inputText && (
                  <button
                    onClick={() => setInputText('')}
                    className="text-xs font-bold text-red-400 hover:text-red-300 transition-colors uppercase tracking-wider flex items-center gap-1.5"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                    Leeren
                  </button>
                )}
              </div>

              {/* Outputs Container */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* ZALGO CLASSIC - Full Width on desktop if no filter active */}
                {(!activeFilterStyle || activeFilterStyle === 'classic') && (
                  <div className={`bg-[#16161A] border border-slate-800/80 rounded-2xl p-5 hover:border-slate-700 transition duration-150 flex flex-col justify-between ${
                    !activeFilterStyle ? 'md:col-span-2' : 'md:col-span-1'
                  }`}>
                    <div className="flex justify-between items-start gap-4 mb-3">
                      <div>
                        <span className="text-[10px] font-bold font-mono-jetbrains uppercase tracking-widest text-[#22D3EE]">
                          Zalgo Classic
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleRegenerate('classic')}
                          title="Neu generieren (zufällige Zeichen variation)"
                          className="p-1.5 rounded-lg text-slate-500 hover:text-[#22D3EE] hover:bg-slate-900 transition-all"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 4v5h.582m15.356 2A8.001 8.001 0 1121.21 7.89M9 11l3-3 3 3" />
                          </svg>
                        </button>
                        <button
                          onClick={() => handleCopy(outputs.classic, 'classic')}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition ${
                            copiedId === 'classic'
                              ? 'bg-emerald-600 text-white'
                              : 'bg-slate-800 hover:bg-[#7B5CF5] text-slate-300 hover:text-white'
                          }`}
                        >
                          {copiedId === 'classic' ? '✓ Kopiert!' : 'Kopieren'}
                        </button>
                      </div>
                    </div>
                    <div className="bg-[#09090B] border border-slate-900 rounded-xl p-4 min-h-[72px] flex items-center max-w-full overflow-x-auto no-scrollbar">
                      <p className="font-mono-jetbrains text-[#E8E8E8] break-all whitespace-pre-wrap text-sm md:text-base leading-relaxed w-full">
                        {outputs.classic}
                      </p>
                    </div>
                  </div>
                )}

                {/* SUBTLE */}
                {(!activeFilterStyle || activeFilterStyle === 'subtle') && (
                  <div className="bg-[#16161A] border border-slate-800/80 rounded-2xl p-5 hover:border-slate-700 transition duration-150 flex flex-col justify-between col-span-1">
                    <div className="flex justify-between items-start gap-4 mb-3">
                      <div>
                        <span className="text-[10px] font-bold font-mono-jetbrains uppercase tracking-widest text-[#22D3EE]">
                          Subtle / Leicht
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleRegenerate('subtle')}
                          title="Neu generieren (zufällige Zeichen variation)"
                          className="p-1.5 rounded-lg text-slate-500 hover:text-[#22D3EE] hover:bg-slate-900 transition-all"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 4v5h.582m15.356 2A8.001 8.001 0 1121.21 7.89M9 11l3-3 3 3" />
                          </svg>
                        </button>
                        <button
                          onClick={() => handleCopy(outputs.subtle, 'subtle')}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition ${
                            copiedId === 'subtle'
                              ? 'bg-emerald-600 text-white'
                              : 'bg-slate-800 hover:bg-[#7B5CF5] text-slate-300 hover:text-white'
                          }`}
                        >
                          {copiedId === 'subtle' ? '✓ Kopiert!' : 'Kopieren'}
                        </button>
                      </div>
                    </div>
                    <div className="bg-[#09090B] border border-slate-900 rounded-xl p-4 min-h-[72px] flex items-center max-w-full overflow-x-auto no-scrollbar">
                      <p className="font-mono-jetbrains text-[#E8E8E8] break-all whitespace-pre-wrap text-sm md:text-base leading-relaxed w-full">
                        {outputs.subtle}
                      </p>
                    </div>
                  </div>
                )}

                {/* HEAVY */}
                {(!activeFilterStyle || activeFilterStyle === 'heavy') && (
                  <div className="bg-[#16161A] border border-slate-800/80 rounded-2xl p-5 hover:border-slate-700 transition duration-150 flex flex-col justify-between col-span-1">
                    <div className="flex justify-between items-start gap-4 mb-3">
                      <div>
                        <span className="text-[10px] font-bold font-mono-jetbrains uppercase tracking-widest text-[#22D3EE]">
                          Heavy / Schwer
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleRegenerate('heavy')}
                          title="Neu generieren (zufällige Zeichen variation)"
                          className="p-1.5 rounded-lg text-slate-500 hover:text-[#22D3EE] hover:bg-slate-900 transition-all"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 4v5h.582m15.356 2A8.001 8.001 0 1121.21 7.89M9 11l3-3 3 3" />
                          </svg>
                        </button>
                        <button
                          onClick={() => handleCopy(outputs.heavy, 'heavy')}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition ${
                            copiedId === 'heavy'
                              ? 'bg-emerald-600 text-white'
                              : 'bg-slate-800 hover:bg-[#7B5CF5] text-slate-300 hover:text-white'
                          }`}
                        >
                          {copiedId === 'heavy' ? '✓ Kopiert!' : 'Kopieren'}
                        </button>
                      </div>
                    </div>
                    <div className="bg-[#09090B] border border-slate-900 rounded-xl p-4 min-h-[72px] flex items-center max-w-full overflow-x-auto no-scrollbar">
                      <p className="font-mono-jetbrains text-[#E8E8E8] break-all whitespace-pre-wrap text-sm md:text-base leading-relaxed w-full">
                        {outputs.heavy}
                      </p>
                    </div>
                  </div>
                )}

                {/* CREEPY */}
                {(!activeFilterStyle || activeFilterStyle === 'creepy') && (
                  <div className="bg-[#16161A] border border-slate-800/80 rounded-2xl p-5 hover:border-slate-700 transition duration-150 flex flex-col justify-between col-span-1">
                    <div className="flex justify-between items-start gap-4 mb-3">
                      <div>
                        <span className="text-[10px] font-bold font-mono-jetbrains uppercase tracking-widest text-[#22D3EE]">
                          Creepy
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleRegenerate('creepy')}
                          title="Neu generieren (zufällige Zeichen variation)"
                          className="p-1.5 rounded-lg text-slate-500 hover:text-[#22D3EE] hover:bg-slate-900 transition-all"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 4v5h.582m15.356 2A8.001 8.001 0 1121.21 7.89M9 11l3-3 3 3" />
                          </svg>
                        </button>
                        <button
                          onClick={() => handleCopy(outputs.creepy, 'creepy')}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition ${
                            copiedId === 'creepy'
                              ? 'bg-emerald-600 text-white'
                              : 'bg-slate-800 hover:bg-[#7B5CF5] text-slate-300 hover:text-white'
                          }`}
                        >
                          {copiedId === 'creepy' ? '✓ Kopiert!' : 'Kopieren'}
                        </button>
                      </div>
                    </div>
                    <div className="bg-[#09090B] border border-slate-900 rounded-xl p-4 min-h-[72px] flex items-center max-w-full overflow-x-auto no-scrollbar">
                      <p className="font-mono-jetbrains text-[#E8E8E8] break-all whitespace-pre-wrap text-sm md:text-base leading-relaxed w-full">
                        {outputs.creepy}
                      </p>
                    </div>
                  </div>
                )}

                {/* ZALGO DRIP */}
                {(!activeFilterStyle || activeFilterStyle === 'drip') && (
                  <div className="bg-[#16161A] border border-slate-800/80 rounded-2xl p-5 hover:border-slate-700 transition duration-150 flex flex-col justify-between col-span-1">
                    <div className="flex justify-between items-start gap-4 mb-3">
                      <div>
                        <span className="text-[10px] font-bold font-mono-jetbrains uppercase tracking-widest text-[#22D3EE]">
                          Zalgo Drip
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleRegenerate('drip')}
                          title="Neu generieren (zufällige Zeichen variation)"
                          className="p-1.5 rounded-lg text-slate-500 hover:text-[#22D3EE] hover:bg-slate-900 transition-all"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 4v5h.582m15.356 2A8.001 8.001 0 1121.21 7.89M9 11l3-3 3 3" />
                          </svg>
                        </button>
                        <button
                          onClick={() => handleCopy(outputs.drip, 'drip')}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition ${
                            copiedId === 'drip'
                              ? 'bg-emerald-600 text-white'
                              : 'bg-slate-800 hover:bg-[#7B5CF5] text-slate-300 hover:text-white'
                          }`}
                        >
                          {copiedId === 'drip' ? '✓ Kopiert!' : 'Kopieren'}
                        </button>
                      </div>
                    </div>
                    <div className="bg-[#09090B] border border-slate-900 rounded-xl p-4 min-h-[72px] flex items-center max-w-full overflow-x-auto no-scrollbar">
                      <p className="font-mono-jetbrains text-[#E8E8E8] break-all whitespace-pre-wrap text-sm md:text-base leading-relaxed w-full">
                        {outputs.drip}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── HOW-TO SECTION (3-Step Visual) ─── */}
      <section className="max-w-5xl mx-auto px-4 md:px-6 mt-16 md:mt-24">
        <div className="text-center mb-10">
          <span className="text-xs uppercase font-bold tracking-widest text-[#7B5CF5] bg-[#7B5CF5]/10 px-3 py-1.5 rounded-full">
            Schnellanleitung
          </span>
          <h2 className="text-2xl md:text-4xl font-black font-space tracking-tight text-[#1A1A1A] mt-3">
            In 3 Schritten Glitch Schrift kopieren
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Step 1 */}
          <div className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-sm hover:shadow-md hover:border-slate-300 transition-all flex flex-col items-center text-center">
            <div className="w-12 h-12 bg-[#7B5CF5]/10 rounded-2xl flex items-center justify-center mb-4">
              <span className="text-lg font-extrabold text-[#7B5CF5] font-mono-jetbrains">01</span>
            </div>
            <h3 className="text-lg font-bold font-space text-[#1A1A1A] mb-2">Text eingeben</h3>
            <p className="text-slate-500 text-sm leading-relaxed">
              Tippe oder füge deinen normalen Text in das Eingabefeld ein.
            </p>
          </div>

          {/* Step 2 */}
          <div className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-sm hover:shadow-md hover:border-slate-300 transition-all flex flex-col items-center text-center">
            <div className="w-12 h-12 bg-[#7B5CF5]/10 rounded-2xl flex items-center justify-center mb-4">
              <span className="text-lg font-extrabold text-[#7B5CF5] font-mono-jetbrains">02</span>
            </div>
            <h3 className="text-lg font-bold font-space text-[#1A1A1A] mb-2">Stärke & Stil wählen</h3>
            <p className="text-slate-500 text-sm leading-relaxed">
              Passe den Regler für die Glitch-Stärke an und wähle aus 5 verschiedenen glitchy Stilen.
            </p>
          </div>

          {/* Step 3 */}
          <div className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-sm hover:shadow-md hover:border-slate-300 transition-all flex flex-col items-center text-center">
            <div className="w-12 h-12 bg-[#7B5CF5]/10 rounded-2xl flex items-center justify-center mb-4">
              <span className="text-lg font-extrabold text-[#7B5CF5] font-mono-jetbrains">03</span>
            </div>
            <h3 className="text-lg font-bold font-space text-[#1A1A1A] mb-2">Kopieren & Einfügen</h3>
            <p className="text-slate-500 text-sm leading-relaxed">
              Klicke auf den Kopieren-Button und füge den Cursed-Text auf Discord, Instagram oder TikTok ein.
            </p>
          </div>
        </div>
      </section>

      {/* ─── SEO ARTICLE SECTION ─── */}
      <section className="max-w-3xl mx-auto px-4 md:px-6 mt-16 md:mt-24 border-t border-slate-200/80 pt-16">
        <div className="prose prose-slate prose-lg max-w-none text-slate-600 leading-relaxed">
          
          {/* Article Banner image */}
          <div className="mb-10 rounded-3xl overflow-hidden shadow-xl border border-slate-200/60 bg-slate-900/5 aspect-[16/9] md:aspect-[21/9] relative">
            <img 
              src="/images/zalgo_banner.png" 
              alt="Zalgo Cursed Text Banner" 
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>

          <h2 className="text-2xl md:text-3xl font-black font-space text-[#1A1A1A] mb-4">
            Was ist ein Glitch Text Generator?
          </h2>
          <p className="mb-6">
            Ein <strong>Glitch Text Generator</strong> ist ein kostenloses Online-Tool, das normalen Text in optisch verzerrte, fehlerhafte Schrift umwandeln. Das Ergebnis sieht aus wie ein digitaler Fehler — als würde dein Text abstürzen, schmelzen oder sich selbst zerreißen. Diesen Effekt nennt man auch <strong>Zalgo-Text</strong>, <strong>Cursed Text</strong> oder einfach <strong>Glitch-Schrift</strong>.
          </p>
          <p className="mb-6">
            Technisch gesehen ist das kein echter Absturz. Als spezialisierter <Link href="/" className="text-[#7B5CF5] hover:underline font-semibold">Schrift Generator</Link> hängt dieses Tool an jeden Buchstaben eine Reihe unsichtbarer Unicode-Sonderzeichen — sogenannte <strong>Combining Diacritical Marks</strong> — die sich über, unter und durch die Buchstaben legen. Das Ergebnis: ein Text, der überall funktioniert, wo Unicode unterstützt wird — auf Instagram, Discord, TikTok, WhatsApp und in fast jedem Browser der Welt.
          </p>

          <h2 className="text-2xl md:text-3xl font-black font-space text-[#1A1A1A] mt-10 mb-4">
            Wie funktioniert Glitch-Schrift technisch?
          </h2>
          <p className="mb-6">
            Das Geheimnis hinter jedem Glitch-Text liegt im <strong>Unicode-Standard</strong>. Unicode ist das internationale Zeichensystem, das hinter allen digitalen Texten steht. Es enthält nicht nur normale Buchstaben, sondern auch Tausende von Hilfszeichen — darunter die sogenannten <strong>Combining Characters</strong> im Bereich U+0300 bis U+036F und darüber hinaus.
          </p>
          <p className="mb-6">
            Diese Zeichen wurden ursprünglich für Sprachen entwickelt, in denen Buchstaben mit Akzenten kombiniert werden — wie das <code>é</code> im Französischen (ein <code>e</code> + ein Akzent U+0301). Der Trick: Es gibt keine technische Begrenzung, wie viele solcher Zeichen auf einen einzelnen Buchstaben gestapelt werden können.
          </p>
          <p className="mb-6">
            Unser Generator stapelt davon je nach Intensitätsstufe zwischen <strong>1 und 25 Zeichen pro Buchstabe</strong>. Bei niedriger Intensität entsteht ein subtiler, lesbarer Effekt — perfekt für eine Discord-Bio. Bei maximaler Intensität entsteht ein Text, der aussieht, als würde er aus dem Bildschirm herausbrechen.
          </p>

          {/* Glitch Stacking Infographic */}
          <div className="my-10 rounded-3xl overflow-hidden shadow-lg border border-slate-200/60 bg-slate-900/5 relative">
            <img 
              src="/images/glitch_explanation.png" 
              alt="Glitch Text Unicode Stacking Infografik" 
              className="w-full h-auto"
              loading="lazy"
            />
          </div>

          <p className="mb-4">Es gibt drei Zonen:</p>
          <ul className="list-disc pl-6 mb-6 space-y-2">
            <li><strong>Combining Above</strong> (über dem Buchstaben): Erzeugt aufsteigende Zacken und Stacheln</li>
            <li><strong>Combining Below</strong> (unter dem Buchstaben): Erzeugt herunterhängende Tropfen — der klassische Zalgo-Drip-Effekt</li>
            <li><strong>Combining Middle</strong> (durch den Buchstaben): Erzeugt Durchstreichungen und Überlagerungen</li>
          </ul>
          <p className="mb-6">
            Jeder unserer fünf Stile — Zalgo Classic, Subtle, Heavy, Creepy und Zalgo Drip — betont andere Zonen, um einen unterschiedlichen visuellen Charakter zu erzeugen.
          </p>

          <h2 className="text-2xl md:text-3xl font-black font-space text-[#1A1A1A] mt-10 mb-4">
            Zalgo Text, Cursed Text, Glitch Schrift — was ist der Unterschied?
          </h2>
          <p className="mb-6">
            Diese drei Begriffe werden häufig synonym verwendet, bezeichnen aber leicht unterschiedliche Dinge:
          </p>
          <p className="mb-6">
            <strong>Zalgo Text</strong> ist der älteste Begriff und geht auf ein Internet-Meme aus den frühen 2000ern zurück — eine fiktive, übernatürliche Entität namens „Zalgo&quot;, die mit diesem chaotischen, korrumpierten Schriftstil assoziiert wurde. Der klassische Zalgo-Look hat ausgeprägte Stacheln nach oben und lange Tropfen nach unten.
          </p>
          <p className="mb-6">
            <strong>Cursed Text</strong> (deutsch: verfluchter Text) ist ein allgemeinerer Begriff für jede Art von visuell gestörter Schrift. Er betont die unheimliche, fast magische Wirkung des Textes — als wäre er verflucht oder beschädigt.
          </p>
          <p className="mb-6">
            <strong>Glitch-Schrift</strong> kommt aus der Gaming- und Cyberpunk-Ästhetik und bezieht sich auf den Effekt eines digitalen Fehlers, einer Videoanomalie. Glitch-Schrift suggeriert, dass etwas kaputtgegangen ist — ein Programm, das sich selbst zerstört, oder eine KI, die durchdreht. Im Gegensatz zu starr formatierten Schriftstilen wie dem <Link href="/fraktur-font" className="text-[#7B5CF5] hover:underline font-semibold">Fraktur Font</Link> oder Kursivschrift, ist Glitch-Schrift vollkommen unvorhersehbar und lebendig.
          </p>
          <p className="mb-6">
            In der Praxis erzeugt unser Generator alle drei. Du wählst einfach den Stil und die Intensität, die am besten zu deinem Zweck passen.
          </p>

          <h2 className="text-2xl md:text-3xl font-black font-space text-[#1A1A1A] mt-10 mb-4">
            Wofür wird Glitch Text verwendet?
          </h2>
          <p className="mb-6">
            Glitch-Schrift ist nicht nur ein Effekt — sie ist ein <strong>Kommunikationsmittel</strong>. Richtig eingesetzt signalisiert sie: Ich spiele die Regeln und mache mein Ding.
          </p>

          <h3 className="text-xl font-bold font-space text-[#1A1A1A] mt-8 mb-3">
            Discord & Gaming-Profile
          </h3>
          <p className="mb-6">
            Discord ist die Heimat von Glitch-Text. Benutzernamen, Server-Beschreibungen und Bio-Texte in Discord unterstützen Unicode vollständig — was bedeutet, dass Glitch-Schrift hier perfekt dargestellt wird. Gamer nutzen diesen Generator oder einen speziellen <Link href="/tools/discord-schrift-generator" className="text-[#7B5CF5] hover:underline font-semibold">Discord Schrift</Link> Generator, um sich von der Masse abzuheben, Horror- und Survival-Server-Namen zu gestalten oder ihren Charakter zu unterstreichen.
          </p>
          <p className="mb-6">
            <strong>Empfehlung:</strong> Intensitätsstufe <strong>Leicht bis Mittel</strong> für den Benutzernamen — so bleibt er lesbar. Für Server-Namen oder Rollen-Bezeichnungen darf die Intensität höher sein.
          </p>

          <h3 className="text-xl font-bold font-space text-[#1A1A1A] mt-8 mb-3">
            Instagram Bio und Posts
          </h3>
          <p className="mb-6">
            Instagram unterstützt Unicode-Zeichen vollständig, sowohl in der Bio als auch in Beiträgen und Kommentaren. Glitch-Schrift in der Bio signalisiert Persönlichkeit und einen bestimmten Ästhetik-Stil — besonders beliebt in der Streetwear-, Dark-Fashion- und Gaming-Content-Szene. Wenn du deine <Link href="/instagram-schrift" className="text-[#7B5CF5] hover:underline font-semibold">Instagram Schrift</Link> anpassen willst, wirkt Glitch-Text in der Bio am stärksten, wenn er sparsam eingesetzt wird. Zu viel Zalgo macht den Text unleserlich.
          </p>

          <h3 className="text-xl font-bold font-space text-[#1A1A1A] mt-8 mb-3">
            TikTok-Beschreibungen und Kommentare
          </h3>
          <p className="mb-6">
            TikTok-Kommentare mit Glitch-Text fallen sofort auf. In viral gehen Kommentarsektion-Wettbewerben — „Wer schreibt den krassesten Kommentar?&quot; — ist Glitch-Schrift ein bewährtes Mittel. TikTok-Bios unterstützen Unicode ebenfalls vollständig. Um deine <Link href="/tiktok-schriftarten" className="text-[#7B5CF5] hover:underline font-semibold">TikTok Schriftarten</Link> zu erweitern, kannst du diesen Generator nutzen, um in viralen Kommentarbereichen aufzufallen.
          </p>

          <h3 className="text-xl font-bold font-space text-[#1A1A1A] mt-8 mb-3">
            YouTube-Kanalnamen und About-Sektion
          </h3>
          <p className="mb-6">
            Der YouTube-Kanal-Name kann Glitch-Elemente enthalten, wenn sie kurz und lesbar bleiben. Die About-Sektion und Beschreibungsfelder sind dankbarere Flächen für kreativen Glitch-Einsatz.
          </p>

          <h3 className="text-xl font-bold font-space text-[#1A1A1A] mt-8 mb-3">
            Horror-, Gaming- und Cyberpunk-Design
          </h3>
          <p className="mb-6">
            Wenn du Thumbnails, Poster, Flyer oder Mockups erstellst und kein Designprogramm öffnen möchtest: kopiere Glitch-Text aus unserem Generator und füge ihn direkt in Canva, Figma oder PowerPoint ein. Er funktioniert als reiner Text und muss nicht als Bild exportiert werden.
          </p>

          <h3 className="text-xl font-bold font-space text-[#1A1A1A] mt-8 mb-3">
            WhatsApp-Status und Gruppen-Chats
          </h3>
          <p className="mb-6">
            WhatsApp unterstützt Unicode-Combining-Zeichen. Im Status sowie in Nachrichten und Gruppen-Chats kann Glitch-Text für Überraschungsmomente sorgen. Wenn du nach <Link href="/fett-schreiben-generator" className="text-[#7B5CF5] hover:underline font-semibold">Fette Schrift</Link> oder anderen WhatsApp-Stilen suchst, ist dieser Generator eine spannende Ergänzung. <strong>Hinweis:</strong> Sehr schwere Zalgo-Texte können auf älteren Android-Geräten zu Darstellungsproblemen führen. Nutze in WhatsApp bevorzugt die Stufe <strong>Leicht oder Mittel</strong>.
          </p>

          <h2 className="text-2xl md:text-3xl font-black font-space text-[#1A1A1A] mt-10 mb-4">
            Glitch Text richtig einsetzen — 7 Praxis-Tipps
          </h2>
          <ol className="list-decimal pl-6 mb-6 space-y-3">
            <li>
              <strong>Kurze Texte funktionieren am besten.</strong> Glitch-Schrift lebt von der Wirkung einzelner Wörter oder kurzer Phrasen. Benutzernamen, Überschriften, Slogan — das sind die idealen Einsatzfelder. Ganze Sätze in Intensitätsstufe Stark werden schnell unleserlich.
            </li>
            <li>
              <strong>Intensität abhängig vom Kontext wählen.</strong> Eine Discord-Bio, die jemand tatsächlich lesen soll: Intensität 20–35. Ein Horror-Server-Name, bei dem die Wirkung wichtiger ist als die Lesbarkeit: Intensität 60–80.
            </li>
            <li>
              <strong>Plattform testen.</strong> Kopiere den generierten Text und teste ihn auf dem Endgerät deiner Zielgruppe. iPhone und Android zeigen Unicode-Combining-Zeichen leicht unterschiedlich. Besonders ältere Smartphones können Darstellungsunterschiede zeigen.
            </li>
            <li>
              <strong>Nicht mit anderen Glitch-Tools mischen.</strong> Wenn du zusätzlich <Link href="/tools/spiegelschrift-generator" className="text-[#7B5CF5] hover:underline font-semibold">Spiegelschrift</Link> oder Fraktur verwendest, halte Glitch-Text als isoliertes Element. Zu viele Spezialstile auf einmal wirken chaotisch im schlechten Sinne.
            </li>
            <li>
              <strong>Glitch-Text ist kein „echter&quot; Font.</strong> Du kannst ihn nicht als <code>.ttf</code>-Datei herunterladen. Er besteht aus Unicode-Zeichen, die auf Schriften angewiesen sind, die diese Zeichen unterstützen. Alle modernen Betriebssysteme und Browser tun das.
            </li>
            <li>
              <strong>Neu generieren für Variationen.</strong> Drücke den Neu-generieren-Button, um bei gleicher Intensität und gleichem Text andere zufällige Combining-Zeichen zu erhalten. Jede Version ist einzigartig.
            </li>
            <li>
              <strong>Für SEO-relevante Texte niemals verwenden.</strong> Suchmaschinen können Zalgo-Text nicht korrekt indexieren. Verwende Glitch-Schrift ausschließlich für dekorative Zwecke — nie für Seitentitel, Meta-Descriptions oder Fließtext, den Google lesen soll.
            </li>
          </ol>

          <h2 className="text-2xl md:text-3xl font-black font-space text-[#1A1A1A] mt-10 mb-4">
            Glitch Text Generator vs. CSS Glitch Effekt — was ist der Unterschied?
          </h2>
          <p className="mb-6">
            Es gibt zwei grundlegend verschiedene Arten, einen Glitch-Effekt zu erzeugen:
          </p>
          <p className="mb-6">
            <strong>Unicode Glitch Text (das, was unser Generator macht):</strong>
          </p>
          <ul className="list-disc pl-6 mb-6 space-y-1">
            <li>Funktioniert überall, wo du Text eingeben kannst — Social Media, Chats, Texteditor</li>
            <li>Kein Code, kein Browser-Plugin nötig</li>
            <li>Sofort kopierbar und auf jede Plattform übertragbar</li>
            <li>Statischer Effekt — keine Animation</li>
          </ul>
          <p className="mb-6">
            <strong>CSS Glitch Effect (für Webentwickler):</strong>
          </p>
          <ul className="list-disc pl-6 mb-6 space-y-1">
            <li>Wird mit CSS-Keyframe-Animationen erzeugt (<code>clip-path</code>, <code>transform</code>)</li>
            <li>Erzeugt animierte, &quot;zitternde&quot; Schrift auf Webseiten</li>
            <li>Benötigt HTML + CSS und kann nicht in Social Media eingefügt werden</li>
            <li>Perfekt für Landing Pages, Portfolios und kreative Webprojekte</li>
          </ul>
          <p className="mb-6">
            Unser Tool erzeugt <strong>Unicode-basierten Glitch-Text</strong> — das ist das, was du auf Discord, Instagram und TikTok brauchst. Für animierte Webseiteneffekte mit CSS verweisen wir dich an spezialisierte Ressourcen.
          </p>

          <h2 className="text-2xl md:text-3xl font-black font-space text-[#1A1A1A] mt-10 mb-4">
            Häufige Probleme und Lösungen
          </h2>
          <p className="mb-6">
            <strong>„Der Text sieht auf meinem Handy anders aus als auf dem PC.&quot;</strong><br />
            Das ist normal. Verschiedene Betriebssysteme und Browser rendern Unicode-Combining-Zeichen mit leicht unterschiedlicher Darstellung. Die Zeichen selbst sind identisch — nur der visuelle Eindruck variiert. Probiere verschiedene Intensitätsstufen aus, um das beste Ergebnis auf deiner Zielplattform zu finden.
          </p>
          <p className="mb-6">
            <strong>„Die App zeigt leere Kästchen statt des Glitch-Textes.&quot;</strong><br />
            Ältere Apps oder sehr abgespeckte Messaging-Tools unterstützen manchmal nicht den vollständigen Unicode-Zeichensatz. In diesem Fall: reduziere die Intensität oder wähle den Stil <strong>Subtle</strong>, der weniger exotische Combining-Ranges nutzt.
          </p>
          <p className="mb-6">
            <strong>„Sehr schwerer Zalgo-Text lässt meinen Browser hängen.&quot;</strong><br />
            Extrem viele Combining-Zeichen können in seltenen Fällen ältere Browser verlangsamen. Unser Generator begrenzt die Ausgabe auf maximal 25 Zeichen pro Buchstabe, was auf modernen Geräten problemlos funktioniert.
          </p>
          <p className="mb-6">
            <strong>„Wie kopiere ich den Text auf dem iPhone?&quot;</strong><br />
            Tippe auf das Ausgabefeld, halte es gedrückt, bis das Kontextmenü erscheint, und wähle „Alles auswählen&quot; → „Kopieren&quot;. Alternativ nutze den <strong>Kopieren</strong>-Button direkt im Tool — er verwendet die Clipboard API und funktioniert auf iOS 13.4 und neueren Versionen.
          </p>

          <h2 className="text-2xl md:text-3xl font-black font-space text-[#1A1A1A] mt-10 mb-4">
            Warum SchriftenPro der beste Glitch Text Generator auf Deutsch ist
          </h2>
          <p className="mb-6">
            Es gibt viele Glitch-Generatoren — die meisten sind auf Englisch und bieten nur eine einzige Ausgabevariante ohne Intensitätskontrolle.
          </p>
          <p className="mb-4"><strong>SchriftenPro bietet:</strong></p>
          <ul className="list-disc pl-6 mb-8 space-y-2">
            <li><strong>5 verschiedene Glitch-Stile</strong> in einer einzigen Ansicht — kein Wechsel zwischen Tabs</li>
            <li><strong>Echtzeit-Generierung</strong> — sieh das Ergebnis bereits während du tippst</li>
            <li><strong>Intensitätsschieberegler</strong> von 1 bis 100 mit drei klar definierten Zonen</li>
            <li><strong>Neu-generieren-Funktion</strong> für Zufallsvariationen ohne Inhaltsverlust</li>
            <li><strong>Vollständig auf Deutsch</strong> — keine Sprachbarriere, keine unverständlichen Bedienelemente</li>
            <li><strong>Mobile-optimiert</strong> — funktioniert ebenso gut auf dem Smartphone wie am Desktop</li>
            <li><strong>Kein Account, kein Abo, keine Cookies-Pflicht</strong> — einfach öffnen und loslegen</li>
          </ul>

        </div>
      </section>

      {/* ─── FAQ SECTION ─── */}
      <section className="max-w-3xl mx-auto px-4 md:px-6 mt-16 md:mt-24 border-t border-slate-200/80 pt-16">
        <h2 className="text-2xl md:text-3xl font-black font-space text-[#1A1A1A] mb-8 text-center">
          Häufig gestellte Fragen (FAQ)
        </h2>

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div
                key={idx}
                className="bg-white border border-slate-200/80 rounded-2xl overflow-hidden transition-all duration-200 shadow-sm"
              >
                <button
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  className="w-full px-6 py-5 text-left flex justify-between items-center hover:bg-slate-50 transition-colors focus:outline-none min-h-[50px]"
                >
                  <span className="font-bold text-sm md:text-base text-[#1A1A1A] font-space pr-4">
                    {faq.q}
                  </span>
                  <span className={`w-5 h-5 flex items-center justify-center text-xl font-bold transition-transform duration-200 ${isOpen ? 'rotate-45 text-[#7B5CF5]' : 'text-slate-400'}`}>
                    +
                  </span>
                </button>
                <div
                  className={`transition-all duration-300 ease-in-out ${
                    isOpen ? 'max-h-[300px] border-t border-slate-100 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'
                  }`}
                >
                  <p className="px-6 py-5 text-slate-500 text-sm md:text-base leading-relaxed bg-slate-50/50">
                    {faq.a}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ─── OTHER TOOLS / FOOTER NAVIGATION LINKS ─── */}
      <section className="max-w-3xl mx-auto px-4 md:px-6 mt-16 md:mt-20 border-t border-slate-200/80 pt-12 text-center">
        <p className="text-slate-400 text-xs md:text-sm font-semibold mb-3 uppercase tracking-wider">
          Weitere kostenlose Tools entdecken
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs md:text-sm font-bold text-[#7B5CF5]">
          <Link href="/tools/spiegelschrift-generator" className="hover:underline">Spiegelschrift Generator</Link>
          <span className="text-slate-300">•</span>
          <Link href="/schreibschrift-generator" className="hover:underline">Schreibschrift Generator</Link>
          <span className="text-slate-300">•</span>
          <Link href="/fett-schreiben-generator" className="hover:underline">Fette Schrift Generator</Link>
          <span className="text-slate-300">•</span>
          <Link href="/kursiv-schrift-generator" className="hover:underline">Kursiv Schrift Generator</Link>
          <span className="text-slate-300">•</span>
          <Link href="/tools/ascii-art-generator" className="hover:underline">ASCII Art Generator</Link>
        </div>
      </section>

      {/* ─── TOAST NOTIFICATION ─── */}
      <div
        className={`fixed bottom-8 left-1/2 -translate-x-1/2 z-[100] transition-all duration-300 transform ${
          toastVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0 pointer-events-none'
        }`}
      >
        <div className="bg-[#0D0D0F] text-[#E8E8E8] border border-slate-800 px-6 py-3.5 rounded-2xl shadow-2xl flex items-center gap-3">
          <div className="w-5 h-5 bg-emerald-600 rounded-full flex items-center justify-center text-white text-xs font-bold shadow-md shadow-emerald-900/50">
            ✓
          </div>
          <span className="font-bold text-xs md:text-sm tracking-tight">Glitch-Text in die Zwischenablage kopiert! ✓</span>
        </div>
      </div>
    </div>
  );
}

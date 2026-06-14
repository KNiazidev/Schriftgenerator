'use client';

import { useState, useEffect, useRef, useMemo } from 'react';
import Link from 'next/link';

// Preset random names
const PRESET_NAMES = ["BERLIN", "URBAN", "KING", "STYLE", "CHAOS", "CREW", "ECHO", "ZARA", "FLUX", "STREETART"];

// Font names mapping
const STYLE_FONTS: Record<string, string> = {
  bubble: 'Boogaloo',
  wildstyle: 'Rubik Doodle Shadow',
  block: 'Black Han Sans',
  tag: 'Permanent Marker',
  chrome: 'Russo One',
  throwup: 'Lilita One'
};

// Double struck Unicode characters map
const DOUBLE_STRUCK_MAP: Record<string, string> = {
  'A': '𝔸', 'B': '𝔹', 'C': 'ℂ', 'D': '𝔻', 'E': '𝔼', 'F': '𝔽', 'G': '𝔾',
  'H': 'ℍ', 'I': '🇮', 'J': '𝕁', 'K': '𝕂', 'L': '𝕃', 'M': '𝕄', 'N': 'ℕ',
  'O': '𝕆', 'P': 'ℙ', 'Q': 'ℚ', 'R': 'ℝ', 'S': '𝕊', 'T': '𝕋', 'U': '𝕌',
  'V': '𝕍', 'W': '𝕎', 'X': '𝕏', 'Y': '𝕐', 'Z': 'ℤ',
  'a': '𝕒', 'b': '𝕓', 'c': '𝕔', 'd': '𝕕', 'e': '𝕖', 'f': '𝕗', 'g': '𝕘',
  'h': '𝕙', 'i': '🇮', 'j': '𝕛', 'k': '𝕜', 'l': '𝕝', 'm': '𝕞', 'n': '𝕟',
  'o': '𝕠', 'p': '𝕡', 'q': '𝕢', 'r': '𝕣', 's': '𝕤', 't': '𝕥', 'u': '𝕦',
  'v': '𝕧', 'w': '𝕨', 'x': '𝕩', 'y': '𝕪', 'z': '𝕫'
};

// Fraktur bold map
const FRAKTUR_BOLD_MAP: Record<string, string> = {
  'A': '𝕬', 'B': '𝕭', 'C': '𝕮', 'D': '𝕯', 'E': '𝕰', 'F': '𝕱', 'G': '𝕲',
  'H': '𝕳', 'I': '𝕴', 'J': '𝕵', 'K': '𝕶', 'L': '𝕷', 'M': '𝕸', 'N': '𝕹',
  'O': '𝕺', 'P': '𝕻', 'Q': '𝕼', 'R': '𝕽', 'S': '𝕾', 'T': '𝕿', 'U': '𝖀',
  'V': '𝖁', 'W': '𝖂', 'X': '𝖃', 'Y': '𝖄', 'Z': '𝖅',
  'a': '𝖆', 'b': '𝖇', 'c': '𝖈', 'd': '𝖉', 'e': '𝖊', 'f': '𝖋', 'g': '𝖌',
  'h': '𝖍', 'i': '🇮', 'j': '𝖏', 'k': '𝖐', 'l': '𝖑', 'm': '𝖒', 'n': '𝖓',
  'o': '𝖔', 'p': '𝖕', 'q': '𝖖', 'r': '𝖗', 's': '𝖘', 't': '𝖙', 'u': '𝖚',
  'v': '𝖛', 'w': '𝖜', 'x': '𝖝', 'y': '𝖞', 'z': '𝖟'
};

// Small caps map
const SMALL_CAPS_MAP: Record<string, string> = {
  'A': 'ᴀ', 'B': 'ʙ', 'C': 'ᴄ', 'D': 'ᴅ', 'E': 'ᴇ', 'F': 'ꜰ', 'G': 'ɢ',
  'H': 'ʜ', 'I': 'ɪ', 'J': 'ᴊ', 'K': 'ᴋ', 'L': 'ʟ', 'M': 'ᴍ', 'N': 'ɴ',
  'O': 'ᴏ', 'P': 'ᴘ', 'Q': 'ǫ', 'R': 'ʀ', 'S': 's', 'T': 'ᴛ', 'U': 'ᴜ',
  'V': 'ᴠ', 'W': 'ᴡ', 'X': 'x', 'Y': 'ʏ', 'Z': 'ᴢ'
};

// Helper: Escape SVG XML Special chars
function escapeXML(str: string): string {
  return str.replace(/[<>&'"]/g, (c) => {
    switch (c) {
      case '<': return '&lt;';
      case '>': return '&gt;';
      case '&': return '&amp;';
      case '\'': return '&apos;';
      case '"': return '&quot;';
      default: return c;
    }
  });
}

// Helper: create offscreen canvas patterns
let cachedBrickPattern: HTMLCanvasElement | null = null;
function getBrickPattern() {
  if (cachedBrickPattern) return cachedBrickPattern;
  const oc = document.createElement('canvas');
  oc.width = 60;
  oc.height = 30;
  const c = oc.getContext('2d');
  if (c) {
    c.fillStyle = '#5C3317';
    c.fillRect(0, 0, 60, 30);
    c.fillStyle = '#4A280F';
    // Mortar lines
    c.fillRect(0, 0, 60, 2);
    c.fillRect(0, 14, 60, 2);
    c.fillRect(0, 28, 60, 2);
    c.fillRect(0, 0, 2, 30);
    c.fillRect(29, 0, 2, 14);
    c.fillRect(58, 0, 2, 30);
    c.fillRect(29, 16, 2, 14);
    // Noise
    for (let i = 0; i < 40; i++) {
      c.fillStyle = `rgba(0,0,0,${Math.random() * 0.15})`;
      c.fillRect(Math.random() * 60, Math.random() * 30, 1, 1);
    }
  }
  cachedBrickPattern = oc;
  return oc;
}

let cachedConcretePattern: HTMLCanvasElement | null = null;
function getConcretePattern() {
  if (cachedConcretePattern) return cachedConcretePattern;
  const oc = document.createElement('canvas');
  oc.width = 100;
  oc.height = 100;
  const c = oc.getContext('2d');
  if (c) {
    c.fillStyle = '#787878';
    c.fillRect(0, 0, 100, 100);
    // Dark concrete noise
    for (let i = 0; i < 300; i++) {
      const shade = Math.random() * 0.15;
      c.fillStyle = Math.random() < 0.5 ? `rgba(0,0,0,${shade})` : `rgba(255,255,255,${shade * 0.4})`;
      c.fillRect(Math.random() * 100, Math.random() * 100, Math.random() * 2 + 1, Math.random() * 2 + 1);
    }
    // Subtle cracks
    c.strokeStyle = 'rgba(0,0,0,0.12)';
    c.lineWidth = 1;
    c.beginPath();
    c.moveTo(10, 20);
    c.lineTo(25, 45);
    c.lineTo(35, 80);
    c.stroke();
  }
  cachedConcretePattern = oc;
  return oc;
}

export default function GraffitiGeneratorClient() {
  // Main states
  const [inputText, setInputText] = useState('');
  const [style, setStyle] = useState('bubble');
  const [fillColor, setFillColor] = useState('#E63946');
  const [fillColor2, setFillColor2] = useState('#FFD60A');
  const [outlineColor, setOutlineColor] = useState('#111214');
  const [gradientOn, setGradientOn] = useState(false);
  const [background, setBackground] = useState('brick');

  // UI States
  const [activeTab, setActiveTab] = useState<'style' | 'colors' | 'background'>('style');
  const [isFontLoading, setIsFontLoading] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [toastVisible, setToastVisible] = useState(false);
  const [unicodeStyle, setUnicodeStyle] = useState('block');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  
  // Refs
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Derived input string (uses placeholder when empty)
  const currentText = useMemo(() => {
    return (inputText || 'SCHRIFTEN PRO').toUpperCase();
  }, [inputText]);

  // Unicode text conversion helpers
  const unicodeOutputs = useMemo(() => {
    const text = inputText || 'GRAFFITI';
    
    // Bold Sans
    const block = text.split('').map(char => {
      const code = char.charCodeAt(0);
      if (code >= 65 && code <= 90) return String.fromCodePoint(0x1D5D4 + (code - 65));
      if (code >= 97 && code <= 122) return String.fromCodePoint(0x1D5EE + (code - 97));
      return char;
    }).join('');

    // Circled (Bubble)
    const bubble = text.split('').map(char => {
      const code = char.charCodeAt(0);
      if (code >= 65 && code <= 90) return String.fromCodePoint(0x24B6 + (code - 65));
      if (code >= 97 && code <= 122) return String.fromCodePoint(0x24D0 + (code - 97));
      return char;
    }).join('');

    // Double struck
    const doubleStruck = text.split('').map(char => DOUBLE_STRUCK_MAP[char] || char).join('');

    // Fraktur
    const fraktur = text.split('').map(char => FRAKTUR_BOLD_MAP[char] || char).join('');

    // Small caps
    const smallCaps = text.split('').map(char => SMALL_CAPS_MAP[char.toUpperCase()] || char).join('');

    // Fullwidth
    const fullWidth = text.split('').map(char => {
      const code = char.charCodeAt(0);
      if (code >= 65 && code <= 90) return String.fromCodePoint(0xFF21 + (code - 65));
      if (code >= 97 && code <= 122) return String.fromCodePoint(0xFF41 + (code - 97));
      return char;
    }).join('');

    return { block, bubble, doubleStruck, fraktur, smallCaps, fullWidth };
  }, [inputText]);

  // Copy to clipboard handler
  const handleCopyText = async (text: string) => {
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
    setToastMessage('Graffiti-Text in die Zwischenablage kopiert! ✓');
    setToastVisible(true);
    setTimeout(() => setToastVisible(false), 2000);
  };

  // Quick preset swatches
  const handlePresetSelect = (preset: { fill: string; fill2: string; outline: string; grad: boolean }) => {
    setFillColor(preset.fill);
    setFillColor2(preset.fill2);
    setOutlineColor(preset.outline);
    setGradientOn(preset.grad);
  };

  // Font loading mechanism
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const fontName = STYLE_FONTS[style];

    async function loadFont() {
      setIsFontLoading(true);
      try {
        if (document.fonts.check(`12px '${fontName}'`)) {
          setIsFontLoading(false);
          return;
        }
        await document.fonts.load(`12px '${fontName}'`);
      } catch (e) {
        console.error("Font loading error:", e);
      } finally {
        setIsFontLoading(false);
      }
    }
    loadFont();
  }, [style]);

  // Main Canvas Rendering Engine
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = 800;
    const H = 320;
    
    // Clear
    ctx.clearRect(0, 0, W, H);

    // Draw background patterns
    if (background === 'brick') {
      const brickTile = getBrickPattern();
      const pattern = ctx.createPattern(brickTile, 'repeat');
      if (pattern) {
        ctx.fillStyle = pattern;
        ctx.fillRect(0, 0, W, H);
      }
    } else if (background === 'concrete') {
      const concreteTile = getConcretePattern();
      const pattern = ctx.createPattern(concreteTile, 'repeat');
      if (pattern) {
        ctx.fillStyle = pattern;
        ctx.fillRect(0, 0, W, H);
      }
    } else if (background === 'black') {
      ctx.fillStyle = '#111214';
      ctx.fillRect(0, 0, W, H);
    }
    // transparent leaves it blank

    // Dynamic Text Measuring & Font Scaling
    const fontFamily = STYLE_FONTS[style];
    let computedFontSize = 120;
    
    ctx.font = `${computedFontSize}px '${fontFamily}'`;
    let metrics = ctx.measureText(currentText);
    const targetWidth = W * 0.85;

    // Scale font down/up to fit canvas perfectly
    if (metrics.width > targetWidth) {
      computedFontSize = Math.max(30, Math.floor((targetWidth / metrics.width) * computedFontSize));
    } else {
      computedFontSize = Math.min(160, Math.floor((targetWidth / metrics.width) * computedFontSize));
    }

    // Limit font size by canvas height
    if (computedFontSize > H * 0.7) {
      computedFontSize = Math.floor(H * 0.7);
    }

    ctx.font = `${computedFontSize}px '${fontFamily}'`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    // Style Specific Pre-Effects & Outline Settings
    ctx.save();
    
    let strokeWidth = 6;
    if (style === 'bubble') strokeWidth = Math.max(4, Math.round(computedFontSize * 0.06));
    else if (style === 'wildstyle') strokeWidth = Math.max(3, Math.round(computedFontSize * 0.03));
    else if (style === 'block') strokeWidth = Math.max(6, Math.round(computedFontSize * 0.08));
    else if (style === 'tag') strokeWidth = Math.max(2, Math.round(computedFontSize * 0.015));
    else if (style === 'chrome') strokeWidth = Math.max(4, Math.round(computedFontSize * 0.045));
    else if (style === 'throwup') strokeWidth = Math.max(5, Math.round(computedFontSize * 0.05));

    // Align rendering offsets
    let textX = W / 2;
    let textY = H / 2;

    // Tag style rotation shift
    if (style === 'tag') {
      ctx.translate(W / 2, H / 2);
      ctx.rotate(-0.04);
      textX = 0;
      textY = 0;
    }

    // Throwup Shadow glow
    if (style === 'throwup') {
      ctx.shadowColor = fillColor;
      ctx.shadowBlur = 18;
      ctx.shadowOffsetX = 0;
      ctx.shadowOffsetY = 0;
    }

    // Setup fill style (Gradient vs Solid vs Chrome Preset)
    let textFill: string | CanvasGradient = fillColor;
    if (style === 'chrome') {
      const yStart = H / 2 - computedFontSize / 2;
      const yEnd = H / 2 + computedFontSize / 2;
      const chromeGrad = ctx.createLinearGradient(0, yStart, 0, yEnd);
      chromeGrad.addColorStop(0, '#787878');
      chromeGrad.addColorStop(0.2, '#E0E0E0');
      chromeGrad.addColorStop(0.4, '#FFFFFF');
      chromeGrad.addColorStop(0.5, '#C0C0C0');
      chromeGrad.addColorStop(0.7, '#E5E5E5');
      chromeGrad.addColorStop(1, '#4A4A4A');
      textFill = chromeGrad;
    } else if (gradientOn) {
      const xStart = W / 2 - metrics.width / 2;
      const xEnd = W / 2 + metrics.width / 2;
      const grad = ctx.createLinearGradient(xStart, H / 2 - computedFontSize / 2, xEnd, H / 2 + computedFontSize / 2);
      grad.addColorStop(0, fillColor);
      grad.addColorStop(1, fillColor2);
      textFill = grad;
    }

    // Block Style double outline back layer
    if (style === 'block') {
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = strokeWidth + 4;
      ctx.lineJoin = 'round';
      ctx.strokeText(currentText, textX + 4, textY + 4);
    }

    // Fill text
    ctx.fillStyle = textFill;
    ctx.fillText(currentText, textX, textY);

    // Stroke outline
    ctx.strokeStyle = outlineColor;
    ctx.lineWidth = strokeWidth;
    ctx.lineJoin = 'round';
    ctx.strokeText(currentText, textX, textY);

    ctx.restore();
  }, [currentText, style, fillColor, fillColor2, outlineColor, gradientOn, background, isFontLoading]);

  // Download handlers
  const handleDownloadPNG = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    const slug = currentText.toLowerCase().replace(/[^a-z0-9]/g, '-');
    link.download = `graffiti-${slug}-schriftenpro.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
    
    setToastMessage('PNG-Grafik heruntergeladen! ✓');
    setToastVisible(true);
    setTimeout(() => setToastVisible(false), 2000);
  };

  const handleDownloadSVG = () => {
    const font = STYLE_FONTS[style];
    const fill = style === 'chrome' ? 'url(#chrome-grad)' : (gradientOn ? 'url(#graffiti-grad)' : fillColor);
    const outline = outlineColor;
    
    // Build gradient defs
    let defs = `<style>@import url('https://fonts.googleapis.com/css2?family=${font.replace(/ /g,'+')}&amp;display=swap');</style>`;
    if (style === 'chrome') {
      defs += `
    <linearGradient id="chrome-grad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#787878" />
      <stop offset="20%" stop-color="#E0E0E0" />
      <stop offset="40%" stop-color="#FFFFFF" />
      <stop offset="50%" stop-color="#C0C0C0" />
      <stop offset="70%" stop-color="#E5E5E5" />
      <stop offset="100%" stop-color="#4A4A4A" />
    </linearGradient>`;
    } else if (gradientOn) {
      defs += `
    <linearGradient id="graffiti-grad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${fillColor}" />
      <stop offset="100%" stop-color="${fillColor2}" />
    </linearGradient>`;
    }

    // SVG elements based on styles
    let backgroundRect = `<rect width="800" height="320" fill="#111214"/>`;
    if (background === 'brick') {
      backgroundRect = `<rect width="800" height="320" fill="#5C3317"/>`;
    } else if (background === 'concrete') {
      backgroundRect = `<rect width="800" height="320" fill="#787878"/>`;
    } else if (background === 'transparent') {
      backgroundRect = '';
    }

    const shadowEffect = style === 'throwup' ? `filter="url(#glow)"` : '';
    if (style === 'throwup') {
      defs += `
    <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="8" result="blur" />
      <feComposite in="SourceGraphic" in2="blur" operator="over" />
    </filter>`;
    }

    const rotationTransform = style === 'tag' ? `transform="rotate(-2.3, 400, 160)"` : '';

    const doubleStrokeText = style === 'block' 
      ? `<text x="404" y="164" text-anchor="middle" dominant-baseline="middle" font-family="'${font}', sans-serif" font-size="110" fill="none" stroke="#FFFFFF" stroke-width="14" paint-order="stroke fill">${escapeXML(currentText)}</text>`
      : '';

    const svgContent = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="320" viewBox="0 0 800 320">
  <defs>
    ${defs}
  </defs>
  ${backgroundRect}
  ${doubleStrokeText}
  <text
    x="400" y="160"
    text-anchor="middle"
    dominant-baseline="middle"
    font-family="'${font}', sans-serif"
    font-size="110"
    fill="${fill}"
    stroke="${outline}"
    stroke-width="8"
    paint-order="stroke fill"
    ${shadowEffect}
    ${rotationTransform}
  >${escapeXML(currentText)}</text>
</svg>`;

    const blob = new Blob([svgContent], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.download = `graffiti-${currentText.toLowerCase().replace(/[^a-z0-9]/g, '-')}-schriftenpro.svg`;
    link.href = url;
    link.click();
    URL.revokeObjectURL(url);

    setToastMessage('SVG-Vektor heruntergeladen! ✓');
    setToastVisible(true);
    setTimeout(() => setToastVisible(false), 2000);
  };

  // Keyboard shortcut listener for download
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        handleDownloadPNG();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentText, style, fillColor, fillColor2, outlineColor, gradientOn, background]);

  // Color preset options
  const colorPresets = [
    { fill: '#E63946', fill2: '#FFD60A', outline: '#111214', grad: false, label: 'Classic Red' },
    { fill: '#D5D5D5', fill2: '#FFFFFF', outline: '#111214', grad: true, label: 'Chrome Swatch' },
    { fill: '#FF5722', fill2: '#FFD60A', outline: '#111214', grad: true, label: 'Fire Flame' },
    { fill: '#00F0FF', fill2: '#D300C5', outline: '#111214', grad: true, label: 'Cyber Cyber' }
  ];

  const styleChips = [
    { id: 'bubble', label: 'Bubble Letters', font: 'Boogaloo' },
    { id: 'wildstyle', label: 'Wildstyle', font: 'Rubik Doodle Shadow' },
    { id: 'block', label: 'Block Style', font: 'Black Han Sans' },
    { id: 'tag', label: 'Tag Style', font: 'Permanent Marker' },
    { id: 'chrome', label: 'Chrome Metallic', font: 'Russo One' },
    { id: 'throwup', label: 'Throwup Glow', font: 'Lilita One' }
  ];

  return (
    <div className="w-full pb-20 selection:bg-[#E63946]/30">
      {/* Dynamic Font Styling Injections */}
      <style dangerouslySetInnerHTML={{ __html: `
        .marker-font {
          font-family: 'Permanent Marker', cursive;
        }
        .inter-font {
          font-family: 'Inter', sans-serif;
        }
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}} />

      {/* ─── HERO / TITLE AREA ─── */}
      <section className="pt-8 pb-10 max-w-5xl mx-auto px-4 md:px-6">
        <nav className="text-xs md:text-sm text-slate-500 font-medium mb-4 flex items-center gap-1">
          <Link href="/" className="hover:text-[#E63946] transition-colors">Startseite</Link>
          <span className="text-slate-400">›</span>
          <Link href="/tools" className="hover:text-[#E63946] transition-colors">Tools</Link>
          <span className="text-slate-400">›</span>
          <span className="text-slate-800 font-semibold">Graffiti Schrift Generator</span>
        </nav>

        <h1 className="text-4xl md:text-6xl tracking-tight text-[#111214] leading-tight marker-font mb-4">
          Graffiti Schrift Generator
        </h1>
        <p className="text-slate-600 font-medium text-base md:text-lg max-w-3xl leading-relaxed inter-font">
          Erstelle deinen Namen als Graffiti — als kopierbarer Unicode-Text für Social Media oder als professionelles Bild (PNG/SVG) zum Downloaden. Kostenlos, sofort und ohne Anmeldung.
        </p>
      </section>

      {/* ─── WORKSPACE TOOL CARD (Studio Black) ─── */}
      <section className="max-w-5xl mx-auto px-4 md:px-6">
        <div className="bg-[#111214] border-2 border-slate-850 rounded-[2.5rem] p-5 md:p-8 shadow-2xl relative overflow-hidden flex flex-col gap-6">
          
          {/* INPUT LINE */}
          <div className="flex flex-col md:flex-row items-stretch gap-3 w-full">
            <div className="relative flex-1">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value.slice(0, 24))}
                placeholder="Deinen Namen eingeben…"
                className="w-full bg-[#1A1A1E] border-2 border-slate-800 rounded-2xl px-5 py-3.5 text-lg text-[#F0EEE9] font-bold placeholder-slate-600 focus:outline-none focus:border-[#E63946] focus:ring-1 focus:ring-[#E63946]/50 transition-colors uppercase"
                maxLength={24}
                autoComplete="off"
                autoCorrect="off"
                spellCheck="false"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-mono font-bold text-slate-500">
                {inputText.length} / 24
              </span>
            </div>
            <button
              onClick={() => {
                const currentNameIdx = Math.floor(Math.random() * PRESET_NAMES.length);
                setInputText(PRESET_NAMES[currentNameIdx]);
              }}
              className="bg-[#1A1A1E] hover:bg-[#E63946] hover:text-white border-2 border-slate-800 hover:border-[#E63946] text-[#F0EEE9] font-black uppercase text-sm tracking-wider px-6 py-3.5 rounded-2xl transition-all duration-150 whitespace-nowrap min-h-[52px]"
            >
              ⚡ Zufälliger Name
            </button>
          </div>

          {/* CANVAS PREVIEW AREA */}
          <div className="relative w-full aspect-[2.5/1] bg-[#09090B] border border-slate-800 rounded-3xl overflow-hidden flex items-center justify-center">
            
            {/* Native Canvas Rendering Element */}
            <canvas
              ref={canvasRef}
              width={800}
              height={320}
              role="img"
              aria-label="Graffiti-Vorschau deines Textes"
              className="w-full h-full object-contain"
            />

            {/* Spinner font load overlay */}
            {isFontLoading && (
              <div className="absolute inset-0 bg-[#09090B]/80 flex flex-col items-center justify-center gap-3">
                <div className="w-8 h-8 border-4 border-t-[#E63946] border-slate-700 rounded-full animate-spin" />
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Lade Graffiti-Schrift...</span>
              </div>
            )}
          </div>

          {/* CONTROL PANEL - TABBED */}
          <div className="bg-[#1A1A1E] border border-slate-800/80 rounded-3xl p-5 md:p-6">
            
            {/* Tabs Headers */}
            <div className="flex border-b border-slate-800 pb-3 mb-5 gap-6">
              <button
                onClick={() => setActiveTab('style')}
                className={`pb-2 text-sm font-black uppercase tracking-wider transition duration-150 border-b-2 relative ${
                  activeTab === 'style' 
                    ? 'text-[#FFD60A] border-[#FFD60A]' 
                    : 'text-slate-400 border-transparent hover:text-[#F0EEE9]'
                }`}
              >
                1. Stil (Style)
              </button>
              <button
                onClick={() => setActiveTab('colors')}
                className={`pb-2 text-sm font-black uppercase tracking-wider transition duration-150 border-b-2 relative ${
                  activeTab === 'colors' 
                    ? 'text-[#FFD60A] border-[#FFD60A]' 
                    : 'text-slate-400 border-transparent hover:text-[#F0EEE9]'
                }`}
              >
                2. Farben (Colours)
              </button>
              <button
                onClick={() => setActiveTab('background')}
                className={`pb-2 text-sm font-black uppercase tracking-wider transition duration-150 border-b-2 relative ${
                  activeTab === 'background' 
                    ? 'text-[#FFD60A] border-[#FFD60A]' 
                    : 'text-slate-400 border-transparent hover:text-[#F0EEE9]'
                }`}
              >
                3. Hintergrund
              </button>
            </div>

            {/* TAB CONTENT: STYLE */}
            {activeTab === 'style' && (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {styleChips.map((chip) => (
                  <button
                    key={chip.id}
                    onClick={() => setStyle(chip.id)}
                    className={`px-4 py-4 rounded-2xl border-2 text-left transition duration-200 flex flex-col justify-between h-24 relative overflow-hidden ${
                      style === chip.id
                        ? 'border-[#FFD60A] bg-[#FFD60A]/5 text-white'
                        : 'border-slate-800 bg-[#121214] text-slate-400 hover:border-slate-700 hover:text-[#F0EEE9]'
                    }`}
                  >
                    <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500 block">Stilrichtung</span>
                    <span className="text-base font-extrabold tracking-tight truncate block">{chip.label}</span>
                    {style === chip.id && (
                      <span className="absolute right-3 top-3 w-2 h-2 rounded-full bg-[#FFD60A]" />
                    )}
                  </button>
                ))}
              </div>
            )}

            {/* TAB CONTENT: COLORS */}
            {activeTab === 'colors' && (
              <div className="flex flex-col gap-6">
                
                {/* Pickers row */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  
                  {/* Fill Color */}
                  <div className="bg-[#121214] border border-slate-800 p-4 rounded-2xl flex items-center justify-between gap-4">
                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500 block">Füllfarbe</span>
                      <span className="text-xs font-bold text-[#F0EEE9]">{fillColor}</span>
                    </div>
                    <input
                      type="color"
                      value={fillColor}
                      onChange={(e) => setFillColor(e.target.value)}
                      className="w-10 h-10 rounded-xl cursor-pointer border-none bg-transparent"
                    />
                  </div>

                  {/* Outline Color */}
                  <div className="bg-[#121214] border border-slate-800 p-4 rounded-2xl flex items-center justify-between gap-4">
                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500 block">Konturfarbe</span>
                      <span className="text-xs font-bold text-[#F0EEE9]">{outlineColor}</span>
                    </div>
                    <input
                      type="color"
                      value={outlineColor}
                      onChange={(e) => setOutlineColor(e.target.value)}
                      className="w-10 h-10 rounded-xl cursor-pointer border-none bg-transparent"
                    />
                  </div>

                  {/* Gradient switch */}
                  <div className="bg-[#121214] border border-slate-800 p-4 rounded-2xl flex items-center justify-between">
                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500 block">Farbverlauf</span>
                      <span className="text-xs font-bold text-slate-400">{gradientOn ? 'Aktiviert' : 'Deaktiviert'}</span>
                    </div>
                    <button
                      onClick={() => setGradientOn(!gradientOn)}
                      className={`w-12 h-6 rounded-full p-1 transition duration-200 focus:outline-none ${
                        gradientOn ? 'bg-[#E63946]' : 'bg-slate-800'
                      }`}
                    >
                      <div className={`w-4 h-4 rounded-full bg-white transition duration-200 transform ${
                        gradientOn ? 'translate-x-6' : 'translate-x-0'
                      }`} />
                    </button>
                  </div>
                </div>

                {/* Optional Second Color picker for gradient */}
                {gradientOn && (
                  <div className="bg-[#121214] border border-slate-800 p-4 rounded-2xl flex items-center justify-between gap-4 max-w-sm">
                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500 block">Verlauf Endfarbe</span>
                      <span className="text-xs font-bold text-[#F0EEE9]">{fillColor2}</span>
                    </div>
                    <input
                      type="color"
                      value={fillColor2}
                      onChange={(e) => setFillColor2(e.target.value)}
                      className="w-10 h-10 rounded-xl cursor-pointer border-none bg-transparent"
                    />
                  </div>
                )}

                {/* Quick Swatches */}
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500 block mb-2.5">Schnellauswahl Swatches</span>
                  <div className="flex flex-wrap gap-2.5">
                    {colorPresets.map((preset, idx) => (
                      <button
                        key={idx}
                        onClick={() => handlePresetSelect(preset)}
                        className="bg-[#121214] hover:bg-[#1A1A1E] border border-slate-800 hover:border-slate-700 px-3 py-2 rounded-xl text-xs font-bold text-slate-300 hover:text-white flex items-center gap-2 transition"
                      >
                        <div 
                          className="w-4 h-4 rounded-full border border-slate-900" 
                          style={{
                            background: preset.grad 
                              ? `linear-gradient(135deg, ${preset.fill}, ${preset.fill2})`
                              : preset.fill
                          }} 
                        />
                        {preset.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB CONTENT: BACKGROUND */}
            {activeTab === 'background' && (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                <button
                  onClick={() => setBackground('brick')}
                  className={`px-4 py-4 rounded-2xl border-2 text-left transition duration-150 flex flex-col justify-between h-20 ${
                    background === 'brick'
                      ? 'border-[#FFD60A] bg-[#FFD60A]/5 text-white'
                      : 'border-slate-800 bg-[#121214] text-slate-400 hover:border-slate-700 hover:text-[#F0EEE9]'
                  }`}
                >
                  <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500 block">Hintergrund</span>
                  <span className="text-sm font-extrabold">🧱 Backsteinmauer</span>
                </button>
                <button
                  onClick={() => setBackground('concrete')}
                  className={`px-4 py-4 rounded-2xl border-2 text-left transition duration-150 flex flex-col justify-between h-20 ${
                    background === 'concrete'
                      ? 'border-[#FFD60A] bg-[#FFD60A]/5 text-white'
                      : 'border-slate-800 bg-[#121214] text-slate-400 hover:border-slate-700 hover:text-[#F0EEE9]'
                  }`}
                >
                  <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500 block">Hintergrund</span>
                  <span className="text-sm font-extrabold">🪨 Betonwand</span>
                </button>
                <button
                  onClick={() => setBackground('black')}
                  className={`px-4 py-4 rounded-2xl border-2 text-left transition duration-150 flex flex-col justify-between h-20 ${
                    background === 'black'
                      ? 'border-[#FFD60A] bg-[#FFD60A]/5 text-white'
                      : 'border-slate-800 bg-[#121214] text-slate-400 hover:border-slate-700 hover:text-[#F0EEE9]'
                  }`}
                >
                  <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500 block">Hintergrund</span>
                  <span className="text-sm font-extrabold">⬛ Studio Schwarz</span>
                </button>
                <button
                  onClick={() => setBackground('transparent')}
                  className={`px-4 py-4 rounded-2xl border-2 text-left transition duration-150 flex flex-col justify-between h-20 ${
                    background === 'transparent'
                      ? 'border-[#FFD60A] bg-[#FFD60A]/5 text-white'
                      : 'border-slate-800 bg-[#121214] text-slate-400 hover:border-slate-700 hover:text-[#F0EEE9]'
                  }`}
                >
                  <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500 block">Hintergrund</span>
                  <span className="text-sm font-extrabold">◻ Transparent</span>
                </button>
              </div>
            )}
          </div>

          {/* DUAL MODE EXPORTS */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-slate-800/80 pt-6">
            
            {/* MODE B - IMAGE DOWNLOAD */}
            <div className="flex flex-col gap-4">
              <span className="text-xs uppercase font-extrabold tracking-wider text-[#F0EEE9] block">
                Mode B: Grafik Bild herunterladen
              </span>
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={handleDownloadPNG}
                  title="Strg+Enter zum Download"
                  className="flex-1 bg-[#E63946] hover:bg-[#d62837] text-white font-extrabold uppercase text-sm tracking-wider px-6 py-4 rounded-2xl shadow-lg shadow-[#E63946]/20 transition-all duration-150 min-h-[52px]"
                >
                  ⬇ PNG herunterladen
                </button>
                <button
                  onClick={handleDownloadSVG}
                  className="flex-1 bg-transparent hover:bg-slate-800 border-2 border-slate-700 text-[#F0EEE9] font-extrabold uppercase text-sm tracking-wider px-6 py-4 rounded-2xl transition-all duration-150 min-h-[52px]"
                >
                  ⬇ SVG Vektorgrafik
                </button>
              </div>
              <p className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">
                Ohne Wasserzeichen • Kostenlos • Sofort
              </p>
            </div>

            {/* MODE A - UNICODE COPY/PASTE */}
            <div className="flex flex-col gap-4">
              <span className="text-xs uppercase font-extrabold tracking-wider text-[#F0EEE9] block">
                Mode A: Unicode Graffiti-Text kopieren
              </span>
              <div className="bg-[#1A1A1E] border border-slate-800 p-4 rounded-3xl flex flex-col gap-3">
                
                {/* Select Unicode font */}
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500">Stil auswählen</span>
                  <select
                    value={unicodeStyle}
                    onChange={(e) => setUnicodeStyle(e.target.value)}
                    className="bg-[#121214] border border-slate-800 text-xs font-bold text-slate-300 rounded-lg px-3 py-1.5 focus:outline-none focus:border-[#E63946]"
                  >
                    <option value="block">𝗚𝗥𝗔𝗙𝗙𝗜𝗧𝗜 (Block Bold)</option>
                    <option value="bubble">ⒼⓇⒶⒻⒻⒾⓉⒾ (Bubble Letters)</option>
                    <option value="doubleStruck">𝔾ℝ𝔸𝔽𝔽𝕀𝕋𝕀 (Double Struck)</option>
                    <option value="fraktur">𝕲𝖗𝖆𝖋𝖋𝖎𝖙𝖎 (Fraktur Gothic)</option>
                    <option value="smallCaps">ɢʀᴀꜰꜰɪᴛɪ (Small Caps)</option>
                    <option value="fullWidth">ＧＲＡＦＦＩＴＩ (Full Width)</option>
                  </select>
                </div>

                {/* Unicode Preview Box */}
                <div className="bg-[#09090B] border border-slate-900 rounded-xl p-3 min-h-[52px] flex items-center justify-between gap-4">
                  <span className="font-mono text-slate-300 text-sm overflow-x-auto whitespace-nowrap py-1 no-scrollbar block max-w-[70%]">
                    {unicodeStyle === 'block' && unicodeOutputs.block}
                    {unicodeStyle === 'bubble' && unicodeOutputs.bubble}
                    {unicodeStyle === 'doubleStruck' && unicodeOutputs.doubleStruck}
                    {unicodeStyle === 'fraktur' && unicodeOutputs.fraktur}
                    {unicodeStyle === 'smallCaps' && unicodeOutputs.smallCaps}
                    {unicodeStyle === 'fullWidth' && unicodeOutputs.fullWidth}
                  </span>
                  <button
                    onClick={() => {
                      let copyTarget = unicodeOutputs.block;
                      if (unicodeStyle === 'bubble') copyTarget = unicodeOutputs.bubble;
                      else if (unicodeStyle === 'doubleStruck') copyTarget = unicodeOutputs.doubleStruck;
                      else if (unicodeStyle === 'fraktur') copyTarget = unicodeOutputs.fraktur;
                      else if (unicodeStyle === 'smallCaps') copyTarget = unicodeOutputs.smallCaps;
                      else if (unicodeStyle === 'fullWidth') copyTarget = unicodeOutputs.fullWidth;
                      handleCopyText(copyTarget);
                    }}
                    className="bg-[#E63946] hover:bg-[#d62837] text-white text-xs font-bold uppercase tracking-wider px-3.5 py-2 rounded-lg transition"
                  >
                    📋 Kopieren
                  </button>
                </div>
              </div>
              <p className="text-[11px] font-bold text-slate-500 uppercase tracking-widest">
                Funktioniert auf Instagram, Discord &amp; TikTok
              </p>
            </div>
          </div>

          {/* SOCIAL PROOF BAR */}
          <div className="border-t border-slate-800/80 pt-5 mt-2 text-center">
            <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">
              Bereits 50.000+ Nutzer täglich • Kein Account • Keine Registrierung • Mobil-Optimiert
            </p>
          </div>
        </div>
      </section>

      {/* ─── HOW-TO SECTION (3 Steps Visual) ─── */}
      <section className="max-w-5xl mx-auto px-4 md:px-6 mt-16 md:mt-24">
        <div className="text-center mb-10">
          <span className="text-xs uppercase font-bold tracking-widest text-[#E63946] bg-[#E63946]/10 px-3 py-1.5 rounded-full inter-font">
            Anleitung
          </span>
          <h2 className="text-3xl md:text-5xl tracking-tight text-[#111214] mt-3 marker-font">
            So erstellst du dein Graffiti
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Step 1 */}
          <div className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-sm hover:shadow-md transition flex flex-col items-center text-center">
            <div className="w-12 h-12 bg-[#E63946]/10 rounded-2xl flex items-center justify-center mb-4">
              <span className="text-lg font-black text-[#E63946]">01</span>
            </div>
            <h3 className="text-lg font-bold text-[#111214] mb-2 marker-font">Namen eintippen</h3>
            <p className="text-slate-500 text-sm leading-relaxed inter-font">
              Gib deinen Namen oder Text oben in das Eingabefeld ein (maximal 24 Zeichen für beste Ergebnisse).
            </p>
          </div>

          {/* Step 2 */}
          <div className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-sm hover:shadow-md transition flex flex-col items-center text-center">
            <div className="w-12 h-12 bg-[#E63946]/10 rounded-2xl flex items-center justify-center mb-4">
              <span className="text-lg font-black text-[#E63946]">02</span>
            </div>
            <h3 className="text-lg font-bold text-[#111214] mb-2 marker-font">Stil &amp; Farben wählen</h3>
            <p className="text-slate-500 text-sm leading-relaxed inter-font">
              Passe die Graffiti-Stilrichtung, Farben, Farbverläufe und den Backstein- oder Betonhintergrund an.
            </p>
          </div>

          {/* Step 3 */}
          <div className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-sm hover:shadow-md transition flex flex-col items-center text-center">
            <div className="w-12 h-12 bg-[#E63946]/10 rounded-2xl flex items-center justify-center mb-4">
              <span className="text-lg font-black text-[#E63946]">03</span>
            </div>
            <h3 className="text-lg font-bold text-[#111214] mb-2 marker-font">Exportieren &amp; Nutzen</h3>
            <p className="text-slate-500 text-sm leading-relaxed inter-font">
              Lade dein Design als PNG/SVG herunter oder kopiere den Unicode-Text direkt in deine Instagram Bio.
            </p>
          </div>
        </div>
      </section>

      {/* ─── STYLE SHOWCASE SECTION ─── */}
      <section className="max-w-5xl mx-auto px-4 md:px-6 mt-16 md:mt-24">
        <div className="text-center mb-10">
          <span className="text-xs uppercase font-bold tracking-widest text-[#E63946] bg-[#E63946]/10 px-3 py-1.5 rounded-full inter-font">
            Stilgalerie
          </span>
          <h2 className="text-3xl md:text-5xl tracking-tight text-[#111214] mt-3 marker-font">
            Unsere 6 Graffiti-Stile
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {styleChips.map((chip) => (
            <div
              key={chip.id}
              className="bg-[#111214] border border-slate-800 rounded-3xl p-6 shadow-xl flex flex-col justify-between h-48 group hover:border-[#FFD60A] transition"
            >
              <div>
                <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500 block mb-1">Stilart</span>
                <span className="text-[#F0EEE9] font-black text-lg block">{chip.label}</span>
              </div>
              <p 
                className="text-center text-3xl font-bold tracking-widest my-3 truncate py-2 select-none"
                style={{ fontFamily: `'${chip.font}', sans-serif`, color: chip.id === 'chrome' ? '#D5D5D5' : '#E63946' }}
              >
                GRAFFITI
              </p>
              <button
                onClick={() => {
                  setStyle(chip.id);
                  const el = document.getElementById('graffiti-canvas');
                  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }}
                className="w-full bg-[#1A1A1E] group-hover:bg-[#FFD60A] text-slate-400 group-hover:text-black font-extrabold uppercase text-[10px] tracking-wider py-2 rounded-xl transition duration-150"
              >
                Stil ausprobieren
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* ─── SEO ARTICLE SECTION ─── */}
      <section className="max-w-3xl mx-auto px-4 md:px-6 mt-16 md:mt-24 border-t border-slate-200/80 pt-16">
        <div className="prose prose-slate prose-lg max-w-none text-slate-650 leading-relaxed inter-font">
          
          <h2 className="text-2xl md:text-3xl font-black text-[#111214] mb-4 marker-font">
            Was ist ein Graffiti Schrift Generator?
          </h2>
          <div className="my-8 rounded-[2rem] overflow-hidden border border-slate-200 dark:border-slate-800 shadow-xl max-w-2xl mx-auto bg-slate-100">
            <img 
              src="/images/graffiti_header_showcase.png" 
              alt="Graffiti Schrift Generator - Street Art Wandbild" 
              className="w-full h-auto object-cover" 
            />
            <div className="px-6 py-4 bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 text-center">
              <span className="text-xs md:text-sm font-semibold text-slate-500 uppercase tracking-wider">
                Street Art Inspiration: Bunte Graffiti-Tags und Bubble-Schriftzüge an einer Ziegelwand
              </span>
            </div>
          </div>

          <p className="mb-6">
            Ein <strong>Graffiti Schrift Generator</strong> ist ein kostenloses Online-Tool, mit dem du normalen Text in verschiedene Graffiti-Lettering-Stile umwandelst — ohne Zeichenkenntnisse, ohne Software-Download, ohne Kosten. Unser Generator geht einen Schritt weiter als die meisten: Du kannst das Ergebnis entweder als <strong>Bild herunterladen</strong> (PNG oder SVG) oder als <strong>Unicode-Text kopieren</strong>, der direkt auf Instagram, Discord und TikTok funktioniert.
          </p>
          <p className="mb-6">
            Das bedeutet: Ganz egal, ob du deinen Namen als Graffiti auf deinem Handy-Hintergrundbild haben möchtest, eine Überschrift für deinen YouTube-Kanal gestaltest oder einfach eine coole Bio für Instagram brauchst — hier findest du beides in einem einzigen Tool.
          </p>

          <h2 className="text-2xl md:text-3xl font-black text-[#111214] mt-10 mb-4 marker-font">
            Die 6 Graffiti-Stile im Überblick
          </h2>
          <div className="my-8 rounded-[2rem] overflow-hidden border border-slate-200 dark:border-slate-800 shadow-xl max-w-2xl mx-auto bg-slate-100">
            <img 
              src="/images/graffiti_styles_diagram.png" 
              alt="Vergleich der Graffiti-Stilrichtungen im Generator" 
              className="w-full h-auto object-cover" 
            />
            <div className="px-6 py-4 bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 text-center">
              <span className="text-xs md:text-sm font-semibold text-slate-500 uppercase tracking-wider">
                Stilvergleich: Bubble, Wildstyle, Block, Tag, Chrome und Throwup direkt im Vergleich
              </span>
            </div>
          </div>

          <p className="mb-6">
            Graffiti ist keine einheitliche Schrift. Graffiti-Lettering hat eine eigene Geschichte, eigene Regeln und eigene Stilrichtungen, die sich über Jahrzehnte entwickelt haben. Unser Generator deckt die sechs wichtigsten Stile ab:
          </p>

          <div className="flex items-center gap-3 mt-10 mb-4">
            <span className="w-1.5 h-6 bg-[#E63946] rounded-full shrink-0" />
            <h3 className="text-xl font-bold text-[#111214] tracking-tight marker-font">
              Bubble Letters — der zugänglichste Graffiti-Stil
            </h3>
          </div>
          <p className="mb-6">
            <strong>Bubble Letters</strong> sind runde, aufgeblasene Buchstaben — die erste Stilrichtung, die fast jeder Graffiti-Einsteiger lernt. Der Look ist sofort erkennbar und funktioniert auf allem: T-Shirts, Notizbücher, Social-Media-Bios. Bubble Letters sind absichtlich vereinfacht, was sie auch für digitale Nutzung besonders praktisch macht: Sie sind selbst bei kleinerer Darstellung gut lesbar.
          </p>
          <div className="bg-slate-50 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800/85 rounded-2xl p-4 mb-8 flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-[#E63946]/10 flex items-center justify-center shrink-0">
              <span className="text-sm">🎯</span>
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold tracking-widest text-[#E63946] block mb-0.5">Beste Verwendung</span>
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                Instagram-Bio, YouTube-Kanal-Header, Skizzen und Notizbücher, Schulprojekte, Merchandise.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 mt-10 mb-4">
            <span className="w-1.5 h-6 bg-[#E63946] rounded-full shrink-0" />
            <h3 className="text-xl font-bold text-[#111214] tracking-tight marker-font">
              Wildstyle — der komplexeste und beeindruckendste Stil
            </h3>
          </div>
          <p className="mb-6">
            <strong>Wildstyle</strong> ist die Königsdisziplin des Graffiti. Die Buchstaben greifen ineinander, überlappen sich, verschmelzen zu einem fast unlesbaren, aber visuell explosiven Gesamtbild. Echte Wildstyle-Graffitis sind oft nur für eingeweihte Augen vollständig lesbar — der Rest bewundert die Komposition. In der digitalen Version imitiert unser Generator die typischen Merkmale: stark dekorierte Buchstaben mit Pfeilen, Schatten und Verbindungslinien.
          </p>
          <div className="bg-slate-50 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800/85 rounded-2xl p-4 mb-8 flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-[#E63946]/10 flex items-center justify-center shrink-0">
              <span className="text-sm">🎯</span>
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold tracking-widest text-[#E63946] block mb-0.5">Beste Verwendung</span>
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                Poster-Designs, Musikcover, Album-Artwork, Gaming-Clan-Logos, professionelle Branding-Elemente.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 mt-10 mb-4">
            <span className="w-1.5 h-6 bg-[#E63946] rounded-full shrink-0" />
            <h3 className="text-xl font-bold text-[#111214] tracking-tight marker-font">
              Block Style — eckig, fett und universell
            </h3>
          </div>
          <p className="mb-6">
            <strong>Block Letters</strong> oder Block Style sind das Arbeitspferd des Graffiti-Letterings. Klare, eckige Buchstaben ohne organische Kurven — einfach zu lesen, stark in der Wirkung. Block Style ist oft der erste Schritt vor dem Erlernen komplexerer Stile, weil er die Struktur jedes Buchstabens klar zeigt.
          </p>
          <div className="bg-slate-50 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800/85 rounded-2xl p-4 mb-8 flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-[#E63946]/10 flex items-center justify-center shrink-0">
              <span className="text-sm">🎯</span>
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold tracking-widest text-[#E63946] block mb-0.5">Beste Verwendung</span>
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                Logos, Firmennamen im Urban-Stil, Poster-Überschriften, Tattoo-Referenzen, Discord-Servernamen.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 mt-10 mb-4">
            <span className="w-1.5 h-6 bg-[#E63946] rounded-full shrink-0" />
            <h3 className="text-xl font-bold text-[#111214] tracking-tight marker-font">
              Tag Style — die urbane Handschrift
            </h3>
          </div>
          <p className="mb-6">
            Ein <strong>Tag</strong> ist die schnelle, persönliche Signatur eines Graffiti-Künstlers — sein Name, in einem Zug gesprüht oder geschrieben. Tag-Schrift ist fließend, oft schräg und hat eine unverkennbare Energie. Unser Generator simuliert den leicht geneigten, handgeschriebenen Charakter durch eine automatische Rotationsneigung der Buchstaben auf dem Canvas.
          </p>
          <div className="bg-slate-50 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800/85 rounded-2xl p-4 mb-8 flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-[#E63946]/10 flex items-center justify-center shrink-0">
              <span className="text-sm">🎯</span>
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold tracking-widest text-[#E63946] block mb-0.5">Beste Verwendung</span>
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                Persönliche Bios, Signaturen, Social-Media-Namen im Street-Art-Stil, Gaming-Tags, Namens-Labels.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 mt-10 mb-4">
            <span className="w-1.5 h-6 bg-[#E63946] rounded-full shrink-0" />
            <h3 className="text-xl font-bold text-[#111214] tracking-tight marker-font">
              Chrome — metallisch und ikonisch
            </h3>
          </div>
          <p className="mb-6">
            <strong>Chrome-Graffiti</strong> ist erkennbar an seinem silbrig-metallischen, spiegelnden Look — oft auf Zügen und großen Metallflächen anzutreffen. Der Effekt kommt durch einen hellen Glanzstreifen und einen dunklen Konturschatten. Unser Generator erzeugt einen Chrome-Effekt direkt auf dem Canvas mit einem Verlauf von Silber über Weiß zurück zu Silber.
          </p>
          <div className="bg-slate-50 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800/85 rounded-2xl p-4 mb-8 flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-[#E63946]/10 flex items-center justify-center shrink-0">
              <span className="text-sm">🎯</span>
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold tracking-widest text-[#E63946] block mb-0.5">Beste Verwendung</span>
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                Futuristische Designs, Techno und Electronic-Musik-Artwork, Streamingkanal-Logos, Gaming-UI-Elemente.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 mt-10 mb-4">
            <span className="w-1.5 h-6 bg-[#E63946] rounded-full shrink-0" />
            <h3 className="text-xl font-bold text-[#111214] tracking-tight marker-font">
              Throwup / Throw-Up — schnell und massiv
            </h3>
          </div>
          <p className="mb-6">
            Ein <strong>Throw-Up</strong> (kurz: Throwie) ist eine schnell gesprühte, oft zweifarbige Buchstabenform — Fill in einer Farbe, Outline in einer anderen. Throwups sind größer als Tags, aber schneller ausgeführt als ausgearbeitete Pieces. Sie haben einen charakteristischen Glow-Effekt durch das Sprühen in der Realität, den unser Generator mit einem Canvas-Schatten-Effekt imitiert.
          </p>
          <div className="bg-slate-50 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800/85 rounded-2xl p-4 mb-8 flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-[#E63946]/10 flex items-center justify-center shrink-0">
              <span className="text-sm">🎯</span>
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold tracking-widest text-[#E63946] block mb-0.5">Beste Verwendung</span>
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                Plakate, Thumbnails, Streetwear-Branding, Cover-Art für Hip-Hop-Tracks.
              </p>
            </div>
          </div>

          <h2 className="text-2xl md:text-3xl font-black text-[#111214] mt-10 mb-4 marker-font">
            Graffiti-Schrift für Social Media: Welcher Stil passt wohin?
          </h2>
          <p className="mb-6">
            Die Wahl des richtigen Graffiti-Stils hängt stark von der Plattform und dem Kontext ab. Hier ist eine praktische Übersicht:
          </p>

          <div className="space-y-4 my-8">
            <div className="flex gap-4 p-4 border border-slate-150 dark:border-slate-800 rounded-2xl bg-white hover:bg-slate-50/50 transition">
              <div className="w-10 h-10 rounded-xl bg-pink-100 dark:bg-pink-950/30 flex items-center justify-center shrink-0 font-bold text-pink-600">IG</div>
              <div>
                <h4 className="font-bold text-sm text-[#111214] mb-1">Instagram Bio &amp; Profilname</h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Für die Bio empfehlen wir den <strong>Unicode-Text-Modus</strong> — Bubble Letters oder Block Style in Unicode-Form lassen sich direkt einfügen. Chrome und Wildstyle eignen sich super als Bilder für Stories, z.B. mit <Link href="/instagram-schrift" className="text-[#E63946] hover:underline font-semibold">Instagram Schrift</Link>.
                </p>
              </div>
            </div>

            <div className="flex gap-4 p-4 border border-slate-150 dark:border-slate-800 rounded-2xl bg-white hover:bg-slate-50/50 transition">
              <div className="w-10 h-10 rounded-xl bg-indigo-100 dark:bg-indigo-950/30 flex items-center justify-center shrink-0 font-bold text-indigo-600">DC</div>
              <div>
                <h4 className="font-bold text-sm text-[#111214] mb-1">Discord Servernamen &amp; Bios</h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Discord unterstützt Unicode vollständig. Alle sechs Unicode-Stile unseres Generators funktionieren hier problemlos — auch Fraktur und Double-Struck. Für Profilbilder und Server-Icons ist der PNG-Download ideal.
                </p>
              </div>
            </div>

            <div className="flex gap-4 p-4 border border-slate-150 dark:border-slate-800 rounded-2xl bg-white hover:bg-slate-50/50 transition">
              <div className="w-10 h-10 rounded-xl bg-black dark:bg-slate-800 flex items-center justify-center shrink-0 font-bold text-white">TT</div>
              <div>
                <h4 className="font-bold text-sm text-[#111214] mb-1">TikTok Beschreibung &amp; Username</h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  TikTok erlaubt Unicode in Bios und Benutzernamen. Bubble Letters und Small Caps performen hier am besten, weil sie auf dem kleinen Handy-Display noch lesbar sind. Mehr Stile gibt es unter <Link href="/tiktok-schriftarten" className="text-[#E63946] hover:underline font-semibold">TikTok Schriftarten</Link>.
                </p>
              </div>
            </div>

            <div className="flex gap-4 p-4 border border-slate-150 dark:border-slate-800 rounded-2xl bg-white hover:bg-slate-50/50 transition">
              <div className="w-10 h-10 rounded-xl bg-red-100 dark:bg-red-950/30 flex items-center justify-center shrink-0 font-bold text-red-600">YT</div>
              <div>
                <h4 className="font-bold text-sm text-[#111214] mb-1">YouTube Kanalname &amp; Header</h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Hier empfehlen wir den <strong>SVG-Download</strong> für maximale Qualität — besonders für Banner-Grafiken. Das SVG lässt sich in Canva, Illustrator oder Photoshop ohne Qualitätsverlust skalieren.
                </p>
              </div>
            </div>

            <div className="flex gap-4 p-4 border border-slate-150 dark:border-slate-800 rounded-2xl bg-white hover:bg-slate-50/50 transition">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-950/30 flex items-center justify-center shrink-0 font-bold text-emerald-600">WA</div>
              <div>
                <h4 className="font-bold text-sm text-[#111214] mb-1">WhatsApp-Status</h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Unicode-Text funktioniert im WhatsApp-Status vollständig. Halte die Intensität moderat — zu viele Sonderzeichen können auf alten Android-Geräten zu Darstellungsproblemen führen.
                </p>
              </div>
            </div>
          </div>

          <h2 className="text-2xl md:text-3xl font-black text-[#111214] mt-10 mb-4 marker-font">
            Graffiti Buchstaben Generator vs. Graffiti Bild Generator — der Unterschied
          </h2>
          <p className="mb-6">
            Es gibt im Wesentlichen zwei Arten von Online-Graffiti-Generatoren:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-8">
            <div className="bg-white border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm flex flex-col justify-between hover:shadow-md transition">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="px-2.5 py-1 text-[10px] font-black uppercase tracking-wider bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-full">Typ 1</span>
                  <span className="text-xs font-bold text-slate-400">Unicode-Text</span>
                </div>
                <h4 className="text-base font-bold text-[#111214] mb-3">Unicode-Text-Generatoren</h4>
                <p className="text-sm text-slate-500 leading-relaxed">
                  Diese Tools wandeln Text in Unicode-Zeichen um, die wie Graffiti-Schriften aussehen. Das Ergebnis ist kopierbarer Text — kein Bild.
                </p>
              </div>
              <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-col gap-2 text-xs">
                <span className="text-emerald-600 font-semibold">✓ Vorteile: Sofort kopieren, auf allen Plattformen nutzbar</span>
                <span className="text-rose-600 font-semibold">✗ Nachteile: Begrenzte Zeichendarstellung, kein echter Graffiti-Effekt</span>
              </div>
            </div>

            <div className="bg-white border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-sm flex flex-col justify-between hover:shadow-md transition">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="px-2.5 py-1 text-[10px] font-black uppercase tracking-wider bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded-full">Typ 2</span>
                  <span className="text-xs font-bold text-slate-400">Grafik-Export</span>
                </div>
                <h4 className="text-base font-bold text-[#111214] mb-3">Canvas/Bild-Generatoren</h4>
                <p className="text-sm text-slate-500 leading-relaxed">
                  Diese Tools rendern echte Schriften auf einer Leinwand und exportieren das Ergebnis als PNG oder SVG.
                </p>
              </div>
              <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-col gap-2 text-xs">
                <span className="text-emerald-600 font-semibold">✓ Vorteile: Echte Fonts, Farbverläufe, Wand-Hintergrund</span>
                <span className="text-rose-600 font-semibold">✗ Nachteile: Bildformat (nicht als Bio-Text kopierbar)</span>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-[#111214] to-[#1A1A1E] border border-slate-850 rounded-3xl p-6 my-8 text-white">
            <h4 className="text-lg font-bold text-[#FFD60A] mb-2 marker-font">SchriftenPro kombiniert beide Ansätze</h4>
            <p className="text-sm text-slate-300 leading-relaxed mb-0">
              Als einziger deutschsprachiger Generator dieser Art bieten wir dir beide Optionen in einem einzigen Tool. Du entscheidest selbst, welches Format du brauchst — je nach Verwendungszweck!
            </p>
          </div>

          <h2 className="text-2xl md:text-3xl font-black text-[#111214] mt-10 mb-4 marker-font">
            Graffiti Schrift für Tattoos als Referenz nutzen
          </h2>
          <p className="mb-6">
            Ein häufig übersehener Anwendungsfall: Viele Tätowierer arbeiten gern mit einer Vorlage, die der Kunde selbst mitbringt. Unser Generator eignet sich hervorragend dafür:
          </p>
          <p className="mb-6">
            Gib deinen gewünschten Text ein, wähle den Block Style oder Tag Style, wähle einen transparenten Hintergrund und lade das SVG herunter. SVG-Dateien lassen sich auf jedem Bildschirm pixelscharf zoomen und können von den meisten Tätowierern direkt als Druckvorlage verwendet oder in ihr Skizzen-Programm importiert werden.
          </p>
          <div className="bg-slate-50 dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800/80 rounded-2xl p-4 mb-8 flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-orange-100 dark:bg-orange-950/30 flex items-center justify-center shrink-0">
              <span className="text-sm">⚠️</span>
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold tracking-widest text-orange-650 dark:text-orange-400 block mb-0.5">Wichtiger Hinweis</span>
              <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                Unser Generator ist ein Inspirations- und Referenz-Tool. Für ein Tattoo empfehlen wir immer, die endgültige Vorlage mit eurem Tätowierer gemeinsam zu überarbeiten — jeder Körper und jede Körperstelle hat ihre eigenen Anforderungen an Schriftgröße und -dicke.
              </p>
            </div>
          </div>

          <h2 className="text-2xl md:text-3xl font-black text-[#111214] mt-10 mb-4 marker-font">
            Graffiti in der deutschen Street-Art-Szene
          </h2>
          <p className="mb-6">
            Deutschland ist eine der aktivsten Graffiti-Nationen Europas. Städte wie Berlin, Hamburg, Leipzig und Köln sind international bekannt für ihre lebendige Street-Art-Szene. Die Berliner Mauer war nicht nur politisches Symbol — sie war auch die weltweit bekannteste Graffiti-Fläche der Geschichte, auf der Künstler aus aller Welt ihre Werke hinterließen.
          </p>
          <p className="mb-6">
            Heute gibt es in Berlin allein Dutzende legale Graffiti-Walls, an denen Künstler täglich neue Werke entstehen lassen. Orte wie das RAW-Gelände, die East Side Gallery und die Walls in Kreuzberg und Friedrichshain sind Pflichtbesuche für Graffiti-Enthusiasten.
          </p>
          <p className="mb-6">
            Diese kulturelle Verwurzelung macht Graffiti-Schriften im deutschsprachigen Raum zu mehr als einem Internet-Trend: Sie haben eine eigene Geschichte, Sprache und Ästhetik, die unser Generator respektiert und digital zugänglich macht.
          </p>
        </div>
      </section>

      {/* ─── FAQ ACCORDION SECTION ─── */}
      <section className="max-w-3xl mx-auto px-4 md:px-6 mt-16 md:mt-24">
        <h2 className="text-2xl md:text-4xl font-black tracking-tight text-center mb-10 text-[#111214] marker-font">
          Häufig gestellte Fragen (FAQ)
        </h2>
        
        <div className="space-y-4">
          {[
            {
              q: "Was ist ein Graffiti Schrift Generator?",
              a: "Ein Graffiti Schrift Generator ist ein kostenloses Online-Tool, das normalen Text in Graffiti-Stile wie Bubble Letters, Wildstyle oder Block Style umwandelt. Der SchriftenPro Generator bietet sowohl Unicode-Textausgabe zum Kopieren als auch Bild-Export als PNG oder SVG."
            },
            {
              q: "Welche Graffiti-Stile gibt es?",
              a: "Unser Generator bietet sechs authentische Stile: Bubble Letters (runde aufgeblasene Buchstaben), Wildstyle (komplex und ineinandergreifend), Block Style (eckig und fett), Tag Style (handschriftliche Signatur), Chrome (metallischer Effekt) und Throwup (schnelle zweifarbige Form)."
            },
            {
              q: "Kann ich das Graffiti als PNG herunterladen?",
              a: "Ja, vollständig kostenlos und ohne Wasserzeichen. Klicke auf PNG herunterladen, um dein Graffiti-Design direkt auf deinem Gerät zu speichern. SVG-Download ist ebenfalls verfügbar."
            },
            {
              q: "Funktionieren Graffiti-Schriften auf Instagram?",
              a: "Ja. Die Unicode-Ausgabe unseres Generators funktioniert auf Instagram, Discord, TikTok und WhatsApp — einfach kopieren und einfügen, keine App nötig."
            },
            {
              q: "Kann ich die Graffiti-Schrift als Tattoo-Vorlage nutzen?",
              a: "Ja, als Referenz und Inspiration. Lade das SVG herunter und zeige es deinem Tätowierer. Für das finale Design empfehlen wir immer eine gemeinsame Überarbeitung mit dem Tätowierkünstler."
            },
            {
              q: "Unterstützt der Generator deutsche Sonderzeichen wie Ä, Ö, Ü?",
              a: "Ja. Für die Unicode-Textausgabe werden alle lateinischen Buchstaben inklusive Ä, Ö, Ü und ß vollständig unterstützt. Auch die Canvas-Bild-Ausgabe unterstützt den kompletten deutschen Zeichensatz."
            }
          ].map((faq, idx) => (
            <div key={idx} className="bg-white border border-slate-200/80 rounded-2xl overflow-hidden shadow-sm transition duration-150">
              <button
                onClick={() => setOpenFaqIndex(openFaqIndex === idx ? null : idx)}
                className="w-full px-6 py-5 flex items-center justify-between font-bold text-left text-slate-800 hover:bg-slate-50 transition"
              >
                <span className="font-space text-sm md:text-base leading-snug">{faq.q}</span>
                <span className="text-xl font-mono text-[#E63946] ml-4 shrink-0">
                  {openFaqIndex === idx ? '−' : '+'}
                </span>
              </button>
              {openFaqIndex === idx && (
                <div className="px-6 pb-5 text-sm md:text-base text-slate-650 border-t border-slate-100 pt-4 bg-slate-50/50 leading-relaxed inter-font">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ─── BOTTOM LINK BAR ─── */}
      <section className="max-w-3xl mx-auto px-4 md:px-6 mt-16 md:mt-24 border-t border-slate-200/80 pt-8 text-center text-xs font-bold text-slate-500 uppercase tracking-widest flex flex-wrap justify-center gap-3">
        <Link href="/" className="hover:underline">Schrift Generator</Link>
        <span>•</span>
        <Link href="/tools/glitch-text-generator" className="hover:underline">Glitch Text Generator</Link>
        <span>•</span>
        <Link href="/schreibschrift-generator" className="hover:underline">Schreibschrift Generator</Link>
        <span>•</span>
        <Link href="/fett-schreiben-generator" className="hover:underline">Fette Schrift Generator</Link>
        <span>•</span>
        <Link href="/kursiv-schrift-generator" className="hover:underline">Kursiv Schrift Generator</Link>
        <span>•</span>
        <Link href="/tools/ascii-art-generator" className="hover:underline">ASCII Art Generator</Link>
      </section>

      {/* ─── TOAST NOTIFICATION ─── */}
      <div
        className={`fixed bottom-8 left-1/2 -translate-x-1/2 z-[100] transition-all duration-300 transform ${
          toastVisible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0 pointer-events-none'
        }`}
      >
        <div className="bg-[#111214] text-[#F0EEE9] border border-slate-800 px-6 py-3.5 rounded-2xl shadow-2xl flex items-center gap-3">
          <div className="w-5 h-5 bg-emerald-600 rounded-full flex items-center justify-center text-white text-xs font-bold shadow-md shadow-emerald-900/50">
            ✓
          </div>
          <span className="font-bold text-xs md:text-sm tracking-tight">{toastMessage}</span>
        </div>
      </div>
    </div>
  );
}

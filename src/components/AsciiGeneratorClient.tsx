'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Toast from '@/components/Toast';
import Link from 'next/link';
import figlet from 'figlet';
import standardFont from 'figlet/importable-fonts/Standard.js';
import bannerFont from 'figlet/importable-fonts/Banner.js';
import doomFont from 'figlet/importable-fonts/Doom.js';
import starWarsFont from 'figlet/importable-fonts/Star Wars.js';
import graffitiFont from 'figlet/importable-fonts/Graffiti.js';
import blockFont from 'figlet/importable-fonts/Block.js';
import slantFont from 'figlet/importable-fonts/Slant.js';
import bubbleFont from 'figlet/importable-fonts/Bubble.js';
import d3AsciiFont from 'figlet/importable-fonts/3D-ASCII.js';


// --- ASCII CONVERSION LOGIC ---
const ASCII_PALETTES = {
  standard: ' .:-=+*#%@',
  detailed: ' `.-' + ":_,^=;><+!rc*/z?sLTv)J7(|Fi{C}fI31tlu[neoZ5Yxjya]2ESwqkP6h9d4VpOGbUAKXHm8RD#$Bg0MNWQ%&@",
  blocks: ' ░▒▓█',
  binary: ' 01',
  matrix: ' 0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  cyberpunk: ' -_=+\\/|',
  braille: ' ⡀⡄⡆⡇⢇⢏⢟⡿⣿',
};

type PaletteKey = keyof typeof ASCII_PALETTES;

const AsciiGeneratorClient = () => {
  const [activeTab, setActiveTab] = useState<'text' | 'image'>('text');
  const [inputText, setInputText] = useState('ASCII');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreviewUrl, setImagePreviewUrl] = useState<string | null>(null);
  
  const TEXT_FONTS = ['Standard', 'Banner', 'Doom', 'Star Wars', 'Graffiti', 'Block', 'Slant', 'Bubble', '3D-ASCII'];
  const [palette, setPalette] = useState<PaletteKey>('standard');
  const [textFont, setTextFont] = useState('Standard');
  const [isLoading, setIsLoading] = useState(false);
  const [invert, setInvert] = useState(false);
  const [resolution, setResolution] = useState(60); // Width in characters
  const [contrast, setContrast] = useState(100);
  
  const [asciiOutput, setAsciiOutput] = useState('');
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    try {
      figlet.parseFont('Standard', standardFont);
      figlet.parseFont('Banner', bannerFont);
      figlet.parseFont('Doom', doomFont);
      figlet.parseFont('Star Wars', starWarsFont);
      figlet.parseFont('Graffiti', graffitiFont);
      figlet.parseFont('Block', blockFont);
      figlet.parseFont('Slant', slantFont);
      figlet.parseFont('Bubble', bubbleFont);
      figlet.parseFont('3D-ASCII', d3AsciiFont);
    } catch(e) { console.error('Error loading figlet fonts', e); }
  }, []);


  // Core Conversion Function
  const generateAscii = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const charMap = ASCII_PALETTES[palette];
    const chars = invert ? charMap.split('').reverse().join('') : charMap;
    const charLen = chars.length;

    const processCanvas = (width: number, height: number) => {
      const imageData = ctx.getImageData(0, 0, width, height);
      const data = imageData.data;
      let ascii = '';

      for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
          const offset = (y * width + x) * 4;
          const r = data[offset];
          const g = data[offset + 1];
          const b = data[offset + 2];
          const a = data[offset + 3];

          if (a === 0) {
            ascii += chars[0]; // transparent
            continue;
          }

          // Apply contrast
          let gray = 0.299 * r + 0.587 * g + 0.114 * b;
          const factor = (259 * (contrast + 255)) / (255 * (259 - contrast));
          gray = factor * (gray - 128) + 128;
          gray = Math.max(0, Math.min(255, gray));

          const charIndex = Math.floor((gray / 255) * (charLen - 1));
          ascii += chars[charIndex];
        }
        ascii += '\n';
      }
      setAsciiOutput(ascii);
    };

    if (activeTab === 'text' && inputText.trim()) {
      
      setIsLoading(false);
      try {
        const ascii = figlet.textSync(inputText, { font: textFont as figlet.Fonts });
        setAsciiOutput(ascii);
      } catch (err) {
        setAsciiOutput('');
      }

    } else if (activeTab === 'image' && imagePreviewUrl) {
      const img = new Image();
      img.crossOrigin = 'Anonymous';
      img.onload = () => {
        const aspect = img.height / img.width;
        const targetWidth = resolution;
        // Characters are generally ~2x as tall as they are wide, so we divide height by 2
        const targetHeight = Math.max(1, Math.floor(targetWidth * aspect * 0.5));

        canvas.width = targetWidth;
        canvas.height = targetHeight;

        ctx.fillStyle = 'white';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, targetWidth, targetHeight);

        processCanvas(canvas.width, canvas.height);
      };
      img.src = imagePreviewUrl;
    } else {
      setAsciiOutput('');
    }
  }, [activeTab, inputText, imagePreviewUrl, palette, invert, contrast, resolution, textFont]);

  useEffect(() => {
    // Add a slight debounce to avoid stuttering on fast typing or slider drag
    const timer = setTimeout(() => {
      generateAscii();
    }, 100);
    return () => clearTimeout(timer);
  }, [generateAscii]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      const url = URL.createObjectURL(file);
      setImagePreviewUrl(url);
    }
  };

  const handleCopy = (context: string) => {
    let textToCopy = asciiOutput;
    
    // Formatting based on context
    if (context === 'discord' || context === 'github') {
      textToCopy = `\`\`\`text\n${asciiOutput}\n\`\`\``;
    }
    
    navigator.clipboard.writeText(textToCopy);
    setToastMessage(`Kopiert für ${context}!`);
    setShowToast(true);
  };

  const handleDownloadTxt = () => {
    const element = document.createElement('a');
    const file = new Blob([asciiOutput], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = 'ascii-art.txt';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const handleDownloadPng = () => {
    if (!asciiOutput) return;
    
    // Create a temporary canvas to draw the ASCII text
    const lines = asciiOutput.split('\n');
    const tempCanvas = document.createElement('canvas');
    const tempCtx = tempCanvas.getContext('2d');
    if (!tempCtx) return;
    
    // Settings for the output image
    const fontSize = 12;
    const lineHeight = 14;
    const padding = 20;
    
    tempCtx.font = `${fontSize}px "Courier New", monospace`;
    
    // Calculate dimensions
    let maxChars = 0;
    for (const line of lines) {
      if (line.length > maxChars) maxChars = line.length;
    }
    
    // Measure a single character (monospace)
    const charWidth = tempCtx.measureText('M').width;
    
    tempCanvas.width = maxChars * charWidth + padding * 2;
    tempCanvas.height = lines.length * lineHeight + padding * 2;
    
    // Set background
    tempCtx.fillStyle = '#0a0a0a';
    tempCtx.fillRect(0, 0, tempCanvas.width, tempCanvas.height);
    
    // Draw text
    tempCtx.font = `${fontSize}px "Courier New", monospace`;
    tempCtx.fillStyle = '#34d399'; // Emerald 400
    tempCtx.textAlign = 'left';
    tempCtx.textBaseline = 'top';
    
    lines.forEach((line, i) => {
      tempCtx.fillText(line, padding, padding + (i * lineHeight));
    });
    
    // Trigger download
    const dataUrl = tempCanvas.toDataURL('image/png');
    const element = document.createElement('a');
    element.href = dataUrl;
    element.download = 'ascii-art.png';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <>
      <Header />
      <main className="min-h-screen bg-[#050505] text-slate-300 font-sans selection:bg-cyan-500/30">
        <canvas ref={canvasRef} className="hidden" />
        <style dangerouslySetInnerHTML={{ __html: `
    /* ============================================================
       DESIGN SYSTEM — Retro Terminal / Dark Aesthetic
    ============================================================ */
    :root {
      --bg-primary:    #0a0c10;
      --bg-secondary:  #0f1117;
      --bg-card:       #13161e;
      --bg-card-hover: #181c27;
      --accent-green:  #00ff88;
      --accent-cyan:   #00d4ff;
      --accent-yellow: #f5c542;
      --accent-red:    #ff4f4f;
      --text-primary:  #e8eaf0;
      --text-secondary:#9aa5b8;
      --text-muted:    #5a6478;
      --border:        rgba(0,255,136,0.12);
      --border-bright: rgba(0,255,136,0.35);
      --glow-green:    0 0 20px rgba(0,255,136,0.25);
      --glow-cyan:     0 0 20px rgba(0,212,255,0.20);
      --font-mono:     'Share Tech Mono', monospace;
      --font-heading:  'Syne', sans-serif;
      --font-body:     'DM Sans', sans-serif;
      --radius:        10px;
      --radius-lg:     18px;
      --transition:    0.25s ease;
    }

    .ascii-page-wrapper {
      --scrollbar-bg: transparent;
      --scrollbar-thumb: rgba(0, 255, 136, 0.2);
    }
    
    details > summary { list-style: none; }
    details > summary::-webkit-details-marker { display: none; }
    
    .ascii-page-wrapper {
      background-color: var(--bg-primary);
      color: var(--text-primary);
      font-family: var(--font-body);
      font-size: 17px;
      line-height: 1.78;
      -webkit-font-smoothing: antialiased;
      overflow-x: hidden;
    }

    /* ============================================================
       GRID NOISE BACKGROUND
    ============================================================ */
    .ascii-page-wrapper::before {
      content: '';
      position: fixed;
      inset: 0;
      background-image:
        linear-gradient(rgba(0,255,136,0.03) 1px, transparent 1px),
        linear-gradient(90deg, rgba(0,255,136,0.03) 1px, transparent 1px);
      background-size: 40px 40px;
      pointer-events: none;
      z-index: 0;
    }

    /* ============================================================
       TYPOGRAPHY
    ============================================================ */
    .ascii-page-wrapper h1, .ascii-page-wrapper h2, .ascii-page-wrapper h3, .ascii-page-wrapper h4 {
      font-family: var(--font-heading);
      line-height: 1.2;
      letter-spacing: -0.02em;
    }

    .ascii-page-wrapper h1 {
      font-size: clamp(2rem, 5vw, 3.4rem);
      font-weight: 800;
      color: var(--text-primary);
    }

    .ascii-page-wrapper h2 {
      font-size: clamp(1.8rem, 4vw, 2.4rem); margin-top: 2rem;
      font-weight: 700;
      color: var(--text-primary);
      margin-bottom: 0.75rem;
    }

    .ascii-page-wrapper h3 {
      font-size: 1.15rem;
      font-weight: 700;
      color: var(--accent-green);
      margin-bottom: 0.5rem;
      font-family: var(--font-mono);
    }

    .ascii-page-wrapper p {
      color: var(--text-secondary);
      margin-bottom: 1.6rem;
      font-weight: 400;
      font-size: 1.05rem;
      line-height: 1.85;
    }

    .ascii-page-wrapper p:last-child { margin-bottom: 0; }

    .ascii-page-wrapper strong {
      color: var(--text-primary);
      font-weight: 500;
    }

    .ascii-page-wrapper a {
      color: var(--accent-cyan);
      text-decoration: none;
      border-bottom: 1px solid rgba(0,212,255,0.3);
      transition: color var(--transition), border-color var(--transition);
    }

    .ascii-page-wrapper a:hover {
      color: var(--accent-green);
      border-color: var(--accent-green);
    }

    .ascii-page-wrapper ul, .ascii-page-wrapper ol {
      padding-left: 1.4rem;
      color: var(--text-secondary);
      font-weight: 300;
    }

    .ascii-page-wrapper li {
      margin-bottom: 0.45rem;
    }

    .ascii-page-wrapper li .ascii-page-wrapper strong { color: var(--text-primary); }

    /* ============================================================
       LAYOUT CONTAINERS
    ============================================================ */
    .container {
      max-width: 860px;
      margin: 0 auto;
      padding: 0 1.5rem;
      position: relative;
      z-index: 1;
    }

    .container--wide {
      max-width: 1040px;
      margin: 0 auto;
      padding: 0 1.5rem;
      position: relative;
      z-index: 1;
    }

    /* ============================================================
       HEADER / HERO
    ============================================================ */
    .hero {
      position: relative;
      padding: 5rem 0 4rem;
      overflow: hidden;
    }

    .hero::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      height: 1px;
      background: linear-gradient(90deg, transparent, var(--accent-green), transparent);
    }

    /* Radial glow behind hero */
    .hero__glow {
      position: absolute;
      top: -120px;
      left: 50%;
      transform: translateX(-50%);
      width: 700px;
      height: 500px;
      background: radial-gradient(ellipse, rgba(0,255,136,0.07) 0%, transparent 70%);
      pointer-events: none;
    }

    .hero__badge {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      background: rgba(0,255,136,0.08);
      border: 1px solid var(--border-bright);
      border-radius: 50px;
      padding: 0.35rem 1rem;
      font-family: var(--font-mono);
      font-size: 0.78rem;
      color: var(--accent-green);
      letter-spacing: 0.08em;
      text-transform: uppercase;
      margin-bottom: 1.8rem;
      animation: fadeDown 0.7s ease both;
    }

    .hero__badge::before {
      content: '';
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: var(--accent-green);
      box-shadow: 0 0 8px var(--accent-green);
      animation: blink 1.4s ease infinite;
    }

    @keyframes blink {
      0%, 100% { opacity: 1; }
      50%       { opacity: 0.2; }
    }

    .hero__title {
      animation: fadeDown 0.8s 0.1s ease both;
      margin-bottom: 1.2rem;
    }

    .hero__title .highlight {
      background: linear-gradient(135deg, var(--accent-green), var(--accent-cyan));
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .hero__subtitle {
      font-size: 1.1rem;
      color: var(--text-secondary);
      max-width: 600px;
      font-weight: 300;
      animation: fadeDown 0.8s 0.2s ease both;
      margin-bottom: 2rem;
    }

    .hero__meta {
      display: flex;
      flex-wrap: wrap;
      gap: 1.2rem;
      animation: fadeDown 0.8s 0.3s ease both;
    }

    .hero__meta-item {
      display: flex;
      align-items: center;
      gap: 0.45rem;
      font-family: var(--font-mono);
      font-size: 0.82rem;
      color: var(--text-muted);
    }

    .hero__meta-item .dot {
      color: var(--accent-green);
      font-size: 1.1em;
    }

    /* ASCII art display */
    .ascii-banner {
      font-family: var(--font-mono);
      font-size: clamp(0.48rem, 1.1vw, 0.65rem);
      line-height: 1.2;
      color: var(--accent-green);
      opacity: 0.55;
      white-space: pre;
      overflow: hidden;
      text-align: center;
      margin: 3rem 0 0;
      animation: fadeIn 1.5s 0.5s ease both;
      text-shadow: 0 0 12px rgba(0,255,136,0.4);
    }

    @keyframes fadeDown {
      from { opacity: 0; transform: translateY(-18px); }
      to   { opacity: 1; transform: translateY(0); }
    }

    @keyframes fadeIn {
      from { opacity: 0; }
      to   { opacity: 0.55; }
    }

    /* ============================================================
       MAIN CONTENT
    ============================================================ */
    .content {
      padding: 3.5rem 0 5rem;
    }

    /* ============================================================
       SECTION BLOCKS
    ============================================================ */
    .section {
      margin-bottom: 3.5rem;
      animation: slideUp 0.6s ease both;
    }

    @keyframes slideUp {
      from { opacity: 0; transform: translateY(24px); }
      to   { opacity: 1; transform: translateY(0); }
    }

    .section__label {
      font-family: var(--font-mono);
      font-size: 0.72rem;
      letter-spacing: 0.15em;
      text-transform: uppercase;
      color: var(--accent-green);
      margin-bottom: 0.6rem;
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .section__label::after {
      content: '';
      flex: 1;
      height: 1px;
      background: var(--border);
      max-width: 80px;
    }

    /* ============================================================
       CARD
    ============================================================ */
    .card {
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: var(--radius-lg);
      padding: 2rem;
      transition: border-color var(--transition), box-shadow var(--transition);
    }

    .card:hover {
      border-color: var(--border-bright);
      box-shadow: var(--glow-green);
    }

    /* ============================================================
       INTRO / PAS SECTION
    ============================================================ */
    .intro-card {
      background: linear-gradient(135deg, #0e1520 0%, #0a1018 100%);
      border: 1px solid rgba(0,212,255,0.18);
      border-radius: var(--radius-lg);
      padding: 2.2rem 2.4rem;
      position: relative;
      overflow: hidden;
      margin-bottom: 3rem;
    }

    .intro-card::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 3px;
      background: linear-gradient(90deg, var(--accent-green), var(--accent-cyan));
    }

    .intro-card__problem {
      font-family: var(--font-mono);
      font-size: 0.78rem;
      color: var(--accent-red);
      letter-spacing: 0.1em;
      text-transform: uppercase;
      margin-bottom: 0.5rem;
    }

    .intro-card__solution {
      font-family: var(--font-mono);
      font-size: 0.78rem;
      color: var(--accent-green);
      letter-spacing: 0.1em;
      text-transform: uppercase;
      margin-top: 1.2rem;
      margin-bottom: 0.5rem;
    }

    /* ============================================================
       STEPS
    ============================================================ */
    .steps {
      display: flex;
      flex-direction: column;
      gap: 1.2rem;
    }

    .step {
      display: grid;
      grid-template-columns: 48px 1fr;
      gap: 1.2rem;
      align-items: flex-start;
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: var(--radius-lg);
      padding: 1.4rem 1.6rem;
      transition: border-color var(--transition), transform var(--transition);
    }

    .step:hover {
      border-color: var(--border-bright);
      transform: translateX(4px);
    }

    .step__number {
      width: 48px;
      height: 48px;
      border-radius: 12px;
      background: linear-gradient(135deg, rgba(0,255,136,0.12), rgba(0,212,255,0.08));
      border: 1px solid var(--border-bright);
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: var(--font-mono);
      font-size: 1.1rem;
      font-weight: 700;
      color: var(--accent-green);
      flex-shrink: 0;
    }

    .step__body .ascii-page-wrapper h3 {
      margin-bottom: 0.4rem;
    }

    /* ============================================================
       USE-CASE GRID
    ============================================================ */
    .usecase-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 1rem;
    }

    .usecase-card {
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: var(--radius-lg);
      padding: 1.4rem 1.5rem;
      transition: border-color var(--transition), box-shadow var(--transition), transform var(--transition);
    }

    .usecase-card:hover {
      border-color: var(--border-bright);
      box-shadow: var(--glow-green);
      transform: translateY(-3px);
    }

    .usecase-card__icon {
      font-size: 1.6rem;
      margin-bottom: 0.7rem;
      display: block;
    }

    .usecase-card__title {
      font-family: var(--font-mono);
      font-size: 0.9rem;
      color: var(--accent-green);
      margin-bottom: 0.4rem;
      font-weight: 700;
    }

    .usecase-card .ascii-page-wrapper p {
      font-size: 0.88rem;
      margin: 0;
      color: var(--text-muted);
    }

    /* ============================================================
       COMPARISON TABLE
    ============================================================ */
    .table-wrapper {
      overflow-x: auto;
      border-radius: var(--radius-lg);
      border: 1px solid var(--border);
      background: var(--bg-card);
    }

    .ascii-page-wrapper table {
      width: 100%;
      border-collapse: collapse;
      font-size: 0.92rem;
    }

    .ascii-page-wrapper thead .ascii-page-wrapper tr {
      background: rgba(0,255,136,0.06);
      border-bottom: 1px solid var(--border-bright);
    }

    .ascii-page-wrapper thead .ascii-page-wrapper th {
      padding: 1rem 1.2rem;
      text-align: left;
      font-family: var(--font-mono);
      font-size: 0.78rem;
      letter-spacing: 0.1em;
      text-transform: uppercase;
      color: var(--accent-green);
      white-space: nowrap;
    }

    .ascii-page-wrapper tbody .ascii-page-wrapper tr {
      border-bottom: 1px solid var(--border);
      transition: background var(--transition);
    }

    .ascii-page-wrapper tbody .ascii-page-wrapper tr:last-child {
      border-bottom: none;
    }

    .ascii-page-wrapper tbody .ascii-page-wrapper tr:hover {
      background: rgba(0,255,136,0.03);
    }

    .ascii-page-wrapper tbody .ascii-page-wrapper td {
      padding: 0.85rem 1.2rem;
      color: var(--text-secondary);
      font-weight: 300;
      vertical-align: top;
    }

    .ascii-page-wrapper tbody .ascii-page-wrapper td:first-child {
      font-family: var(--font-mono);
      font-size: 0.88rem;
      color: var(--accent-cyan);
      white-space: nowrap;
    }

    .tag {
      display: inline-block;
      padding: 0.18rem 0.6rem;
      border-radius: 4px;
      font-size: 0.75rem;
      font-family: var(--font-mono);
    }

    .tag--easy    { background: rgba(0,255,136,0.1); color: var(--accent-green); }
    .tag--medium  { background: rgba(245,197,66,0.1); color: var(--accent-yellow); }
    .tag--hard    { background: rgba(255,79,79,0.1);  color: var(--accent-red); }
    .tag--heavy   { background: rgba(0,212,255,0.1);  color: var(--accent-cyan); }

    /* ============================================================
       DIFF BLOCK (ASCII vs Unicode)
    ============================================================ */
    .diff-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
    }

    @media (max-width: 560px) {
      .diff-grid { grid-template-columns: 1fr; }
    }

    .diff-card {
      border-radius: var(--radius-lg);
      padding: 1.5rem;
      border: 1px solid;
    }

    .diff-card--ascii {
      background: rgba(0,255,136,0.04);
      border-color: rgba(0,255,136,0.2);
    }

    .diff-card--unicode {
      background: rgba(0,212,255,0.04);
      border-color: rgba(0,212,255,0.2);
    }

    .diff-card__label {
      font-family: var(--font-mono);
      font-size: 0.72rem;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      margin-bottom: 0.8rem;
    }

    .diff-card--ascii .diff-card__label { color: var(--accent-green); }
    .diff-card--unicode .diff-card__label { color: var(--accent-cyan); }

    .diff-card .ascii-page-wrapper ul {
      font-size: 0.88rem;
      color: var(--text-secondary);
      padding-left: 1rem;
    }

    /* ============================================================
       TIPS
    ============================================================ */
    .tips-list {
      list-style: none;
      padding: 0;
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }

    .tips-list .ascii-page-wrapper li {
      display: flex;
      gap: 0.9rem;
      align-items: flex-start;
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      padding: 1rem 1.2rem;
      font-size: 0.92rem;
      transition: border-color var(--transition);
    }

    .tips-list .ascii-page-wrapper li:hover {
      border-color: var(--border-bright);
    }

    .tips-list__icon {
      color: var(--accent-green);
      font-family: var(--font-mono);
      font-size: 0.85rem;
      margin-top: 0.1rem;
      flex-shrink: 0;
    }

    /* ============================================================
       EXPERT QUOTE
    ============================================================ */
    .quote-block {
      position: relative;
      background: linear-gradient(135deg, #0e1a15, #0b1218);
      border-left: 3px solid var(--accent-green);
      border-radius: 0 var(--radius-lg) var(--radius-lg) 0;
      padding: 1.8rem 2rem;
      margin: 2rem 0;
    }

    .quote-block::before {
      content: '"';
      position: absolute;
      top: -0.4rem;
      left: 1.5rem;
      font-size: 5rem;
      line-height: 1;
      color: var(--accent-green);
      opacity: 0.18;
      font-family: Georgia, serif;
    }

    .quote-block__text {
      font-size: 1.05rem;
      font-style: italic;
      color: var(--text-primary);
      line-height: 1.65;
      margin-bottom: 0.8rem;
    }

    .quote-block__author {
      font-family: var(--font-mono);
      font-size: 0.78rem;
      color: var(--accent-green);
      letter-spacing: 0.06em;
    }

    /* ============================================================
       FAQ ACCORDION
    ============================================================ */
    .faq {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
    }

    .faq-item {
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: var(--radius-lg);
      overflow: hidden;
      transition: border-color var(--transition);
    }

    .faq-item.open {
      border-color: var(--border-bright);
      box-shadow: var(--glow-green);
    }

    .faq-item__question {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 1.15rem 1.4rem;
      cursor: pointer;
      user-select: none;
      gap: 1rem;
    }

    .faq-item__question:hover {
      background: rgba(0,255,136,0.03);
    }

    .faq-item__question .ascii-page-wrapper h3 {
      font-family: var(--font-heading);
      font-size: 0.97rem;
      font-weight: 600;
      color: var(--text-primary);
      margin: 0;
      line-height: 1.4;
    }

    .faq-item__icon {
      width: 26px;
      height: 26px;
      border-radius: 50%;
      border: 1px solid var(--border-bright);
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
      font-family: var(--font-mono);
      font-size: 1.1rem;
      color: var(--accent-green);
      transition: transform var(--transition), background var(--transition);
    }

    .faq-item.open .faq-item__icon {
      transform: rotate(45deg);
      background: rgba(0,255,136,0.12);
    }

    .faq-item__answer {
      max-height: 0;
      overflow: hidden;
      transition: max-height 0.38s cubic-bezier(0.4,0,0.2,1),
                  padding     0.38s cubic-bezier(0.4,0,0.2,1);
      padding: 0 1.4rem;
    }

    .faq-item.open .faq-item__answer {
      max-height: 400px;
      padding: 0 1.4rem 1.3rem;
    }

    .faq-item__answer .ascii-page-wrapper p {
      font-size: 0.93rem;
      line-height: 1.7;
      margin: 0;
    }

    /* ============================================================
       CONCLUSION
    ============================================================ */
    .conclusion-card {
      background: linear-gradient(135deg, #0c1a14 0%, #0a1520 100%);
      border: 1px solid rgba(0,255,136,0.2);
      border-radius: var(--radius-lg);
      padding: 2.4rem;
      position: relative;
      overflow: hidden;
    }

    .conclusion-card::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      height: 3px;
      background: linear-gradient(90deg, var(--accent-cyan), var(--accent-green));
    }

    /* ============================================================
       INLINE CODE
    ============================================================ */
    .ascii-page-wrapper code {
      font-family: var(--font-mono);
      font-size: 0.85em;
      background: rgba(0,255,136,0.08);
      color: var(--accent-green);
      padding: 0.12em 0.4em;
      border-radius: 4px;
      border: 1px solid rgba(0,255,136,0.15);
    }

    /* ============================================================
       DIVIDER
    ============================================================ */
    .divider {
      height: 1px;
      background: linear-gradient(90deg, transparent, var(--border-bright), transparent);
      margin: 2.5rem 0;
    }

    /* ============================================================
       FOOTER
    ============================================================ */
    .footer {
      border-top: 1px solid var(--border);
      padding: 2rem 0;
      text-align: center;
    }

    .footer .ascii-page-wrapper p {
      font-family: var(--font-mono);
      font-size: 0.76rem;
      color: var(--text-muted);
      margin: 0;
    }

    /* ============================================================
       BREADCRUMB
    ============================================================ */
    .breadcrumb {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      font-family: var(--font-mono);
      font-size: 0.76rem;
      color: var(--text-muted);
      margin-bottom: 2rem;
      flex-wrap: wrap;
    }

    .breadcrumb .ascii-page-wrapper a {
      color: var(--text-muted);
      border: none;
      transition: color var(--transition);
    }

    .breadcrumb .ascii-page-wrapper a:hover { color: var(--accent-green); }

    .breadcrumb__sep {
      color: var(--border-bright);
    }

    /* Old TOC removed */
    /* ============================================================
       HIGHLIGHT BOX
    ============================================================ */
    .highlight-box {
      background: rgba(0,255,136,0.05);
      border: 1px solid rgba(0,255,136,0.18);
      border-radius: var(--radius);
      padding: 1rem 1.3rem;
      margin: 1.3rem 0;
    }

    .highlight-box .ascii-page-wrapper p {
      font-size: 0.9rem;
      margin: 0;
      color: var(--text-secondary);
    }

    /* ============================================================
       RESPONSIVE
    ============================================================ */
    @media (max-width: 640px) {
      .hero { padding: 3.5rem 0 3rem; }
      .ascii-banner { display: none; }
      .card, .intro-card { padding: 1.4rem; }
      .step { grid-template-columns: 36px 1fr; gap: 0.9rem; }
      .step__number { width: 36px; height: 36px; font-size: 0.9rem; }
      .ascii-page-wrapper h2 { font-size: 1.3rem; }
      .ascii-page-wrapper table { font-size: 0.82rem; }
      .ascii-page-wrapper thead .ascii-page-wrapper th, .ascii-page-wrapper tbody .ascii-page-wrapper td { padding: 0.65rem 0.8rem; }
    }
  ` }} />
        <div className="ascii-page-wrapper">
          

  {/*  ===================== HERO =====================  */}
  <header className="hero pt-10 md:pt-16">
    <div className="hero__glow"></div>
    <div className="container">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <a href="/">Startseite</a>
        <span className="breadcrumb__sep">›</span>
        <a href="/tools">Tools</a>
        <span className="breadcrumb__sep">›</span>
        <span>ASCII Art Generator</span>
      </nav>

      <div className="hero__badge">&#9679; Leitfaden 2025</div>

      <h1 className="hero__title">
        <span className="highlight">ASCII Art Generator</span> –<br />
        Der komplette Leitfaden
      </h1>

      <p className="hero__subtitle">
        Erfahre, wie du mit einem kostenlosen ASCII Art Generator deinen Text in kreative Textkunst verwandelst –
        ohne Anmeldung, ohne Software, direkt im Browser.
      </p>

      </div>
  </header>
          {/* Tool Section */}
        <section className="py-12 relative z-10">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="bg-[#0a0a0a] border border-white/10 rounded-2xl shadow-2xl overflow-hidden backdrop-blur-xl">
              
              {/* Tool Header / Tabs */}
              <div className="flex border-b border-white/10">
                <button
                  onClick={() => setActiveTab('text')}
                  className={`flex-1 py-4 px-6 text-sm md:text-base font-semibold transition-all ${
                    activeTab === 'text' 
                      ? 'text-emerald-400 border-b-2 border-emerald-400 bg-white/5' 
                      : 'text-slate-500 hover:text-slate-300 hover:bg-white/5'
                  }`}
                >
                  <span className="flex items-center justify-center gap-2">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                    Text zu ASCII
                  </span>
                </button>
                <button
                  onClick={() => setActiveTab('image')}
                  className={`flex-1 py-4 px-6 text-sm md:text-base font-semibold transition-all ${
                    activeTab === 'image' 
                      ? 'text-cyan-400 border-b-2 border-cyan-400 bg-white/5' 
                      : 'text-slate-500 hover:text-slate-300 hover:bg-white/5'
                  }`}
                >
                  <span className="flex items-center justify-center gap-2">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    Bild zu ASCII
                  </span>
                </button>
              </div>

              <div className="flex flex-col lg:flex-row">
                {/* Left Side: Controls */}
                <div className="w-full lg:w-1/3 p-6 border-r border-white/10 bg-white/[0.02] space-y-8">
                  
                  {/* Input Area */}
                  {activeTab === 'text' ? (
                    <div>
                      <label className="block text-xs font-mono text-slate-400 mb-2 uppercase tracking-wider">Dein Text</label>
                      <input
                        type="text"
                        value={inputText}
                        onChange={(e) => setInputText(e.target.value)}
                        className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-slate-600 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 font-mono transition-all"
                        placeholder="Hier tippen..."
                      />
                    </div>
                  ) : (
                    <div>
                      <label className="block text-xs font-mono text-slate-400 mb-2 uppercase tracking-wider">Bild hochladen</label>
                      <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-white/10 rounded-lg cursor-pointer bg-black/50 hover:bg-white/5 hover:border-cyan-500/50 transition-all">
                        <div className="flex flex-col items-center justify-center pt-5 pb-6">
                          <svg className="w-8 h-8 mb-3 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                          </svg>
                          <p className="text-sm text-slate-400 font-mono">Klick oder Drag & Drop</p>
                        </div>
                        <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
                      </label>
                    </div>
                  )}

                  {/* Settings */}
                  <div className="space-y-6">
                    {activeTab === 'text' ? (
                      <div>
                        <label className="block text-xs font-mono text-slate-400 mb-3 uppercase tracking-wider">Schriftart</label>
                        <div className="grid grid-cols-2 gap-2 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                          {TEXT_FONTS.map((font) => (
                            <button
                              key={font}
                              onClick={() => setTextFont(font)}
                              className={`px-3 py-2 rounded-md text-xs font-mono transition-all ${
                                textFont === font 
                                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/50 shadow-inner' 
                                  : 'bg-black/40 text-slate-500 border border-transparent hover:bg-white/5 hover:text-slate-300'
                              }`}
                            >
                              {font}
                            </button>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <>
                        <div>
                          <label className="block text-xs font-mono text-slate-400 mb-3 uppercase tracking-wider">Style / Palette</label>
                          <div className="grid grid-cols-2 gap-2">
                            {(Object.keys(ASCII_PALETTES) as PaletteKey[]).map((key) => (
                              <button
                                key={key}
                                onClick={() => setPalette(key)}
                                className={`px-3 py-2 rounded-md text-xs font-mono uppercase transition-all ${
                                  palette === key 
                                    ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/50 shadow-inner' 
                                    : 'bg-black/40 text-slate-500 border border-transparent hover:bg-white/5 hover:text-slate-300'
                                }`}
                              >
                                {key}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div>
                          <div className="flex justify-between mb-2">
                            <label className="text-xs font-mono text-slate-400 uppercase tracking-wider">Dichte (Breite)</label>
                            <span className="text-xs font-mono text-emerald-400">{resolution}px</span>
                          </div>
                          <input
                            type="range"
                            min="20"
                            max="150"
                            value={resolution}
                            onChange={(e) => setResolution(Number(e.target.value))}
                            className="w-full accent-emerald-500"
                          />
                        </div>

                        <div>
                          <div className="flex justify-between mb-2">
                            <label className="text-xs font-mono text-slate-400 uppercase tracking-wider">Kontrast</label>
                            <span className="text-xs font-mono text-emerald-400">{contrast}%</span>
                          </div>
                          <input
                            type="range"
                            min="0"
                            max="200"
                            value={contrast}
                            onChange={(e) => setContrast(Number(e.target.value))}
                            className="w-full accent-emerald-500"
                          />
                        </div>

                        <label className="flex items-center gap-3 cursor-pointer group mt-4">
                          <div className={`w-5 h-5 rounded border flex items-center justify-center transition-all ${invert ? 'bg-emerald-500 border-emerald-500' : 'border-slate-600 group-hover:border-slate-400'}`}>
                            {invert && <svg className="w-3.5 h-3.5 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>}
                          </div>
                          <input type="checkbox" className="hidden" checked={invert} onChange={(e) => setInvert(e.target.checked)} />
                          <span className="text-sm font-mono text-slate-300">Farben umkehren</span>
                        </label>
                      </>
                    )}
                  </div>
                </div>

                {/* Right Side: Output */}
                <div className="w-full lg:w-2/3 p-4 md:p-6 flex flex-col bg-[#050505]">
                  <div className="flex justify-between items-center mb-4 flex-wrap gap-4">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-red-500" />
                      <span className="w-2 h-2 rounded-full bg-yellow-500" />
                      <span className="w-2 h-2 rounded-full bg-green-500" />
                      <span className="ml-2 text-xs font-mono text-slate-500">terminal.exe</span>
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => handleCopy('Standard')} className="px-3 py-1.5 bg-white/5 hover:bg-emerald-500/20 text-slate-300 hover:text-emerald-400 rounded-md text-xs font-mono border border-white/10 hover:border-emerald-500/50 transition-all flex items-center gap-1.5">
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
                        Kopieren
                      </button>
                      <button onClick={handleDownloadTxt} className="px-3 py-1.5 bg-white/5 hover:bg-cyan-500/20 text-slate-300 hover:text-cyan-400 rounded-md text-xs font-mono border border-white/10 hover:border-cyan-500/50 transition-all flex items-center gap-1.5">
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                        .TXT
                      </button>
                      <button onClick={handleDownloadPng} className="px-3 py-1.5 bg-white/5 hover:bg-purple-500/20 text-slate-300 hover:text-purple-400 rounded-md text-xs font-mono border border-white/10 hover:border-purple-500/50 transition-all flex items-center gap-1.5">
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                        .PNG
                      </button>
                    </div>
                  </div>

                  <div className="flex-1 bg-[#020202] rounded-xl border border-white/5 relative group overflow-hidden min-h-[300px]">
                    <div className="absolute inset-0 overflow-auto no-scrollbar p-6">
                      <pre className="font-mono text-[8px] md:text-[10px] leading-[8px] md:leading-[10px] text-emerald-400 whitespace-pre text-center">
                        {isLoading ? 'Lädt...' : asciiOutput || 'Generiere...'}
                      </pre>
                    </div>
                    {/* Copy Overlays */}
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex gap-2">
                      <button onClick={() => handleCopy('Discord')} className="px-3 py-1.5 bg-slate-900/80 backdrop-blur text-emerald-400 text-xs font-mono rounded border border-emerald-500/30 hover:bg-emerald-500 hover:text-white transition-all shadow-xl">
                        Copy für Discord
                      </button>
                      <button onClick={() => handleCopy('GitHub')} className="px-3 py-1.5 bg-slate-900/80 backdrop-blur text-cyan-400 text-xs font-mono rounded border border-cyan-500/30 hover:bg-cyan-500 hover:text-white transition-all shadow-xl">
                        Copy für GitHub
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        
          

  {/*  ===================== MAIN CONTENT =====================  */}
  <main className="content">
    <div className="container">

      {/*  TABLE OF CONTENTS  */}
      
      <details className="toc-details group mb-10 bg-[#13161e] border border-[rgba(0,255,136,0.18)] rounded-xl overflow-hidden shadow-lg">
        <summary className="cursor-pointer flex justify-between items-center p-5 hover:bg-[#181c27] transition-colors select-none">
          <span className="font-mono text-emerald-400 text-lg flex items-center gap-3 font-semibold tracking-wide">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h7" /></svg>
            INHALTSVERZEICHNIS
          </span>
          <span className="text-emerald-400 transition-transform group-open:rotate-180 duration-300">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
          </span>
        </summary>
        <div className="p-6 border-t border-[rgba(0,255,136,0.1)] bg-[#0f1117]">
          <ol className="space-y-3 m-0 pl-4 list-decimal marker:text-emerald-500 marker:font-mono">
            
          <li className="pl-2 text-[1.05rem]"><a className="text-slate-300 hover:text-emerald-400 transition-colors underline decoration-emerald-500/30 underline-offset-4" href="#was-ist">Was ist ein ASCII Art Generator?</a></li>
          <li className="pl-2 text-[1.05rem]"><a className="text-slate-300 hover:text-emerald-400 transition-colors underline decoration-emerald-500/30 underline-offset-4" href="#geschichte">Die Geschichte der ASCII Art</a></li>
          <li className="pl-2 text-[1.05rem]"><a className="text-slate-300 hover:text-emerald-400 transition-colors underline decoration-emerald-500/30 underline-offset-4" href="#anleitung">Schritt-für-Schritt-Anleitung</a></li>
          <li className="pl-2 text-[1.05rem]"><a className="text-slate-300 hover:text-emerald-400 transition-colors underline decoration-emerald-500/30 underline-offset-4" href="#anwendungen">Die besten Anwendungsbereiche</a></li>
          <li className="pl-2 text-[1.05rem]"><a className="text-slate-300 hover:text-emerald-400 transition-colors underline decoration-emerald-500/30 underline-offset-4" href="#schriftarten">Die richtige Schriftart wählen</a></li>
          <li className="pl-2 text-[1.05rem]"><a className="text-slate-300 hover:text-emerald-400 transition-colors underline decoration-emerald-500/30 underline-offset-4" href="#ascii-vs-unicode">ASCII Art vs. Unicode-Schriften</a></li>
          <li className="pl-2 text-[1.05rem]"><a className="text-slate-300 hover:text-emerald-400 transition-colors underline decoration-emerald-500/30 underline-offset-4" href="#tipps">Tipps für beste Ergebnisse</a></li>
          <li className="pl-2 text-[1.05rem]"><a className="text-slate-300 hover:text-emerald-400 transition-colors underline decoration-emerald-500/30 underline-offset-4" href="#faq">Häufige Fragen (FAQ)</a></li>
          <li className="pl-2 text-[1.05rem]"><a className="text-slate-300 hover:text-emerald-400 transition-colors underline decoration-emerald-500/30 underline-offset-4" href="#fazit">Fazit</a></li>
        
          </ol>
        </div>
      </details>
    

      {/*  PAS INTRO  */}
      <div className="intro-card section" id="einleitung">
        
        <p>
          Dein Text sieht langweilig und austauschbar aus. In einer Welt voller kreativer Profile,
          auffälliger Discord-Server und stilvoller GitHub-Seiten fällt gewöhnlicher Text einfach nicht mehr auf.
          Du willst etwas, das sofort ins Auge springt – etwas Unverwechselbares.
        </p>
        <p>
          Vielleicht hast du bereits verschiedene Tools ausprobiert. Manche sind langsam. Andere fordern eine Registrierung.
          Einige verlangen sogar Geld für etwas so Einfaches. Das ist frustrierend und kostet deine Zeit.
        </p>
        
        <p>
          Ein <strong>ASCII Art Generator</strong> löst dieses Problem sofort. Er nimmt deine normalen Wörter
          und verwandelt sie in fettgedruckte, retro-stilisierte Textkunst – vollständig aus Standard-Tastaturzeichen.
          Keine Anmeldung. Keine Software. Keine Kosten. Nur Ergebnisse in Sekunden.
        </p>
      </div>

      {/*  SECTION 1: Was ist ein ASCII Art Generator?  */}
      <section className="section" id="was-ist">
        
        <h2>Was ist ein ASCII Art Generator?</h2>
        <p>
          Ein <strong>ASCII Art Generator</strong> ist ein kostenloses Online-Tool. Es konvertiert einfachen Text –
          oder sogar Bilder – in Kunstwerke, die ausschließlich aus Zeichen bestehen.
        </p>
        <p>
          Diese Zeichen stammen aus dem ASCII-Zeichensatz. ASCII steht für
          <strong>American Standard Code for Information Interchange</strong> – auf Deutsch: Amerikanischer Standardcode
          für den Informationsaustausch. Dabei handelt es sich um ein System, das jedem Buchstaben,
          jeder Zahl und jedem Symbol einen numerischen Code zuweist. Der Buchstabe „A" hat zum Beispiel den ASCII-Code 65.
        </p>
        <p>
          Wenn du deinen Namen in einen ASCII Art Generator eingibst, ersetzt das Tool jeden Buchstaben
          durch ein Muster aus ASCII-Zeichen. Das Ergebnis ist eine große, stilisierte Version deines Textes –
          so, als wäre sie von Hand gestaltet worden.
        </p>

        <div className="diff-grid" style={{ marginTop: "1.5rem" }}>
          <div className="diff-card diff-card--ascii">
            <div className="diff-card__label">▸ Text-zu-ASCII</div>
            <ul>
              <li>Eingegebene Wörter werden in große ASCII-Banner umgewandelt</li>
              <li>Verschiedene Schriftstile verfügbar</li>
              <li>Ideal für Banner, Signaturen und README-Dateien</li>
            </ul>
          </div>
          <div className="diff-card diff-card--unicode">
            <div className="diff-card__label">▸ Bild-zu-ASCII</div>
            <ul>
              <li>Fotos und Logos werden in ASCII-Zeichenraster konvertiert</li>
              <li>Jeder Pixel wird einem passenden Zeichen zugeordnet</li>
              <li>Ideal für kreative Porträts und Retro-Design</li>
            </ul>
          </div>
        </div>

        <div className="highlight-box" style={{ marginTop: "1.3rem" }}>
          <p>
            Beide Typen funktionieren direkt in deinem Browser. Sie sind schnell, datenschutzfreundlich
            und vollständig kostenlos nutzbar.
          </p>
        </div>
      </section>

      <div className="divider"></div>

      {/*  SECTION 2: Geschichte  */}
      <section className="section" id="geschichte">
        
        <h2>Die Geschichte der ASCII Art</h2>
        <p>
          ASCII Art hat eine lange und faszinierende Vergangenheit. Sie begann in den <strong>1960er-Jahren</strong>,
          als frühe Computer-Terminals ausschließlich Text darstellen konnten. Programmierer und Künstler entdeckten
          schnell, dass sie Zeichen so anordnen konnten, dass einfache Bilder entstanden.
        </p>
        <p>
          In den <strong>1970er- und 1980er-Jahren</strong> wurde ASCII Art zu einem festen Bestandteil der kreativen
          Computerkultur. Sie verbreitete sich über Bulletin Board Systems (BBS), frühe E-Mail-Ketten und
          Usenet-Gruppen. Bevor das Internet Bilder unterstützte, war ASCII Art die Art, wie Menschen
          visuelle Inhalte teilten.
        </p>
        <p>
          Im Jahr <strong>1991</strong> entwickelten Glenn Chappell und Ian Chai <strong>FIGlet</strong> –
          ein Kommandozeilen-Tool, das Text in große ASCII-Banner umwandelte. Viele moderne ASCII Art Generatoren
          basieren noch heute auf FIGlet-Schriftarten.
        </p>
        <p>
          Heute ist ASCII Art überall zu finden. Sie erscheint in Discord-Server-Bannern, GitHub-README-Dateien,
          E-Mail-Signaturen und retro-thematischen Social-Media-Beiträgen. Mehr über die
          <a href="https://en.wikipedia.org/wiki/ASCII_art" target="_blank" rel="noopener noreferrer">Geschichte der ASCII Art</a>
          findest du auf Wikipedia.
        </p>
        <p>
          ASCII Art ist also nie verschwunden – sie hat sich lediglich weiterentwickelt.
        </p>
      </section>

      <div className="divider"></div>

      {/*  SECTION 3: Anleitung  */}
      <section className="section" id="anleitung">
        
        <h2>So verwendest du einen ASCII Art Generator</h2>
        <p>
          Ein <strong>ASCII Art Generator online</strong> zu benutzen ist denkbar einfach. Folge diesen drei Schritten:
        </p>

        <div className="steps">
          <div className="step">
            <div className="step__number">01</div>
            <div className="step__body">
              <h3>Eingabetyp auswählen</h3>
              <p>
                Entscheide zunächst, was du konvertieren möchtest. Hast du einen Text, einen Namen oder ein Logo?
                Die meisten Generatoren unterstützen sowohl Texteingabe als auch Bild-Upload.
                Für Text-Art tippst du einfach dein Wort in das Eingabefeld. Halte es kurz für die besten Ergebnisse –
                lange Sätze können schwer lesbar werden. Für Bild-Art lädst du eine PNG-, JPG- oder WebP-Datei hoch.
                Kontrastreiche Bilder mit klaren Motiven funktionieren am besten.
              </p>
            </div>
          </div>

          <div className="step">
            <div className="step__number">02</div>
            <div className="step__body">
              <h3>Einstellungen anpassen</h3>
              <p>
                Wähle als nächstes deinen bevorzugten Schriftstil und die Anzeigeeinstellungen. Hier beginnt der Spaß.
                Die meisten Tools bieten Optionen wie: <strong>Schriftstil</strong> (Banner, Doom, Star Wars, Graffiti, Block, 3D),
                <strong>Rahmen</strong> (mit oder ohne Box), <strong>Farbmodus</strong> (Schwarz-Weiß, Graustufen oder RGB)
                sowie <strong>Helligkeit und Kontrast</strong> für Bild-Ausgaben. Probiere mehrere Schriftarten aus –
                jede erzeugt eine völlig andere Stimmung.
              </p>
            </div>
          </div>

          <div className="step">
            <div className="step__number">03</div>
            <div className="step__body">
              <h3>Konvertieren und kopieren</h3>
              <p>
                Klicke schließlich auf den „Konvertieren"-Button. Deine ASCII Art erscheint sofort.
                Dann klicke einfach auf „Kopieren", um sie in deine Zwischenablage zu übertragen.
                Viele Tools ermöglichen außerdem den Download als <code>.txt</code>- oder <code>.html</code>-Datei –
                besonders nützlich für GitHub-README-Dateien oder gespeicherte Vorlagen.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="divider"></div>

      {/*  SECTION 4: Anwendungen  */}
      <section className="section" id="anwendungen">
        
        <h2>Die besten Anwendungsbereiche für ASCII Art</h2>
        <p>
          Ein ASCII Art Generator ist vielseitiger als die meisten Menschen denken.
          Hier sind die wichtigsten Bereiche, in denen ASCII Art wirklich glänzt:
        </p>

        <div className="usecase-grid">
          <div className="usecase-card">
            <span className="usecase-card__icon">🎮</span>
            <div className="usecase-card__title">Discord Server</div>
            <p>Viele Discord-Nutzer platzieren ASCII Art Header oben in ihren Channels. Das verleiht dem Server Persönlichkeit und Struktur. Ein fetter ASCII-Textgenerator-Output hebt deinen Channel sofort hervor.</p>
          </div>
          <div className="usecase-card">
            <span className="usecase-card__icon">💻</span>
            <div className="usecase-card__title">GitHub README</div>
            <p>Entwickler nutzen ASCII Art für benutzerdefinierte Banner in ihrer Projektdokumentation. Ein sauberes ASCII-Logo am Anfang einer README-Datei sieht professionell und einprägsam aus.</p>
          </div>
          <div className="usecase-card">
            <span className="usecase-card__icon">📱</span>
            <div className="usecase-card__title">Social Media Bio</div>
            <p>Kurze ASCII-Designs lassen sich perfekt in WhatsApp, Telegram und andere Messenger-Apps einfügen. Sie machen Nachrichten persönlicher und unterhaltsamer.</p>
          </div>
          <div className="usecase-card">
            <span className="usecase-card__icon">✉️</span>
            <div className="usecase-card__title">E-Mail-Signatur</div>
            <p>Einige Profis fügen eine kleine ASCII-Signatur zu ihren E-Mails hinzu. Das ist eine einzigartige und unvergessliche Art, eine Nachricht zu beenden.</p>
          </div>
          <div className="usecase-card">
            <span className="usecase-card__icon">🖥️</span>
            <div className="usecase-card__title">Terminal &amp; Code</div>
            <p>Programmierer setzen ASCII-Banner als Einleitung für Skripte oder CLI-Tools ein. Das macht den Code menschlicher und verleiht ihm einen unverwechselbaren Stil.</p>
          </div>
          <div className="usecase-card">
            <span className="usecase-card__icon">🎨</span>
            <div className="usecase-card__title">Retro-Design</div>
            <p>Für Webseiten, Poster und kreative Projekte mit Retro-Ästhetik bietet ASCII Art eine einzigartige visuelle Sprache, die sofort auffällt.</p>
          </div>
        </div>

        <div className="highlight-box" style={{ marginTop: "1.5rem" }}>
          <p>
            Wenn du außerdem nach ausgefallenen Unicode-Schriften und Sonderzeichen für soziale Medien suchst,
            empfehlen wir unseren <a href="http://localhost:3000">Schriftgenerator</a> –
            er bietet eine breite Palette kreativer Textstile für jede Plattform.
          </p>
        </div>
      </section>

      <div className="divider"></div>

      {/*  SECTION 5: Schriftarten Tabelle  */}
      <section className="section" id="schriftarten">
        
        <h2>Die richtige ASCII-Schriftart wählen</h2>
        <p>
          Nicht alle Schriftarten eignen sich für jeden Zweck. Hier ist ein übersichtlicher Vergleich,
          der dir bei der Auswahl hilft:
        </p>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Schriftstil</th>
                <th>Am besten geeignet für</th>
                <th>Optische Stärke</th>
                <th>Lesbarkeit</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Banner</td>
                <td>Social Media, Discord</td>
                <td><span className="tag tag--heavy">Kräftig</span></td>
                <td><span className="tag tag--easy">Leicht</span></td>
              </tr>
              <tr>
                <td>Doom</td>
                <td>Gaming-Profile, Haupttitel</td>
                <td><span className="tag tag--heavy">Sehr kräftig</span></td>
                <td><span className="tag tag--medium">Mittel</span></td>
              </tr>
              <tr>
                <td>Star Wars</td>
                <td>Thematische Inhalte</td>
                <td><span className="tag tag--heavy">Einzigartig</span></td>
                <td><span className="tag tag--medium">Mittel</span></td>
              </tr>
              <tr>
                <td>Small</td>
                <td>Kompakte Bereiche, Signaturen</td>
                <td><span className="tag tag--easy">Leicht</span></td>
                <td><span className="tag tag--easy">Sehr leicht</span></td>
              </tr>
              <tr>
                <td>Slant</td>
                <td>Stilvoller, moderner Look</td>
                <td><span className="tag tag--medium">Mittel</span></td>
                <td><span className="tag tag--easy">Leicht</span></td>
              </tr>
              <tr>
                <td>3D ASCII</td>
                <td>Beeindruckende Haupttitel</td>
                <td><span className="tag tag--heavy">Sehr kräftig</span></td>
                <td><span className="tag tag--hard">Schwer</span></td>
              </tr>
              <tr>
                <td>Graffiti</td>
                <td>Kreative Profile</td>
                <td><span className="tag tag--medium">Mittel</span></td>
                <td><span className="tag tag--medium">Mittel</span></td>
              </tr>
              <tr>
                <td>Bubble</td>
                <td>Spielerische, lustige Inhalte</td>
                <td><span className="tag tag--medium">Mittel</span></td>
                <td><span className="tag tag--easy">Leicht</span></td>
              </tr>
            </tbody>
          </table>
        </div>

        <p style={{ marginTop: "1.2rem" }}>
          Daher sind „Small" oder „Slant" ideal für Einsteiger. „Doom" und „Star Wars" hingegen erzeugen
          dramatische, fettgedruckte Ergebnisse, die perfekt für Header und Server-Banner geeignet sind.
          Probiere außerdem mindestens drei bis vier verschiedene Stile aus, bevor du dich entscheidest.
          Das gleiche Wort sieht in „Doom" komplett anders aus als in „Small".
        </p>
      </section>

      <div className="divider"></div>

      {/*  SECTION 6: ASCII vs Unicode  */}
      <section className="section" id="ascii-vs-unicode">
        
        <h2>ASCII Art vs. Unicode-Schriften – Was ist der Unterschied?</h2>
        <p>
          Das ist ein häufiger Verwechslungspunkt. Deshalb lohnt es sich, ihn klar zu erklären.
        </p>

        <div className="diff-grid" style={{ margin: "1.5rem 0" }}>
          <div className="diff-card diff-card--ascii">
            <div className="diff-card__label">▸ ASCII Art</div>
            <ul>
              <li>Verwendet nur die 128 Standard-ASCII-Zeichen</li>
              <li>Zeichen wie <code>|</code>, <code>/</code>, <code>\</code>, <code>-</code>, <code>*</code></li>
              <li>Zeichenanordnung erzeugt Bilder und Textdesigns</li>
              <li>Besser für Terminals, README-Dateien und Retro-Designs</li>
            </ul>
          </div>
          <div className="diff-card diff-card--unicode">
            <div className="diff-card__label">▸ Unicode-Schriften</div>
            <ul>
              <li>Verwendet spezielle Unicode-Zeichen, die wie Buchstaben aussehen</li>
              <li>Beispiel: 𝐅𝐞𝐭𝐭𝐬𝐜𝐡𝐫𝐢𝐟𝐭 oder 𝕾𝖙𝖎𝖑𝖘𝖈𝖍𝖗𝖎𝖋𝖙</li>
              <li>Keine echten Schriftarten, sondern einzelne Unicode-Zeichen</li>
              <li>Besser für Social-Media-Bios und Messaging-Apps</li>
            </ul>
          </div>
        </div>

        <p>
          Beide sind nützlich. Sie dienen jedoch unterschiedlichen Zwecken. ASCII Art eignet sich besser für
          Terminal-Ausgaben, README-Dateien und Retro-Designs. Unicode-Schriften sind hingegen besser für
          Social-Media-Bios und Messaging-Apps geeignet. Unser
          <a href="http://localhost:3000">Schriftgenerator</a> unterstützt außerdem
          beide Formate – probiere ihn kostenlos aus.
        </p>
      </section>

      <div className="divider"></div>

      {/*  SECTION 7: Tipps  */}
      <section className="section" id="tipps">
        
        <h2>Tipps für die besten Ergebnisse</h2>
        <p>
          Großartige ASCII Art zu erstellen erfordert nur ein wenig Übung.
          Hier sind die wichtigsten Hinweise:
        </p>

        <ul className="tips-list">
          <li>
            <span className="tips-list__icon">→</span>
            <div>
              <strong>Verwende eine Monospace-Schriftart beim Anzeigen der Ergebnisse.</strong>
              Schriftarten wie <code>Courier</code>, <code>Consolas</code> oder <code>Monaco</code> halten
              den Zeichenabstand gleichmäßig. Ohne eine Monospace-Schriftart werden die Zeichen
              versetzt dargestellt und das Kunstwerk verliert seine Form.
            </div>
          </li>
          <li>
            <span className="tips-list__icon">→</span>
            <div>
              <strong>Halte den Text kurz.</strong>
              Ein oder zwei Wörter sehen am besten aus. Lange Sätze werden im ASCII-Format schwer lesbar.
              Außerdem verbreitern sich lange Texte stark und passen möglicherweise nicht in das gewünschte Layout.
            </div>
          </li>
          <li>
            <span className="tips-list__icon">→</span>
            <div>
              <strong>Verwende kontrastreiche Bilder.</strong>
              Für die Bild-zu-ASCII-Konvertierung funktionieren einfache Logos und Silhouetten weitaus besser
              als detaillierte Fotos. Je klarer das Motiv, desto besser das Ergebnis.
            </div>
          </li>
          <li>
            <span className="tips-list__icon">→</span>
            <div>
              <strong>Probiere mehrere Schriftstile aus.</strong>
              Das gleiche Wort kann in verschiedenen Schriftarten völlig unterschiedlich wirken. Teste
              mindestens drei bis vier Varianten, bevor du eine auswählst.
            </div>
          </li>
          <li>
            <span className="tips-list__icon">→</span>
            <div>
              <strong>Kopiere als reinen Text, nicht als formatierten Text.</strong>
              Das stellt sicher, dass die Zeichen korrekt ohne Formatierungsprobleme eingefügt werden.
              Nutze dazu <code>Strg+Umschalt+V</code> in den meisten Anwendungen.
            </div>
          </li>
          <li>
            <span className="tips-list__icon">→</span>
            <div>
              <strong>Exportiere als .html für farbige Ergebnisse.</strong>
              Wenn du farbige ASCII Art erstellt hast, bewahrt die HTML-Exportfunktion alle
              Farbinformationen. Das ist ideal für Webseiten und digitale Präsentationen.
            </div>
          </li>
        </ul>

        {/*  Expert Quote  */}
        <div className="quote-block">
          <p className="quote-block__text">
            „ASCII Art ist eine der ältesten Formen digitaler Kreativität. Sie entstand aus einer
            technischen Einschränkung und wurde zu einer Kunstform. Heute ist sie relevanter denn je –
            weil sie jedem ermöglicht, sofort aufzufallen, ohne ein einziges Design-Programm zu beherrschen."
          </p>
          <div className="quote-block__author">— Erfahrung aus jahrelanger Arbeit mit kreativen Text-Tools &amp; Open-Source-Entwicklung</div>
        </div>
      </section>

      <div className="divider"></div>

      {/*  SECTION 8: FAQ  */}
      <section className="section" id="faq">
        
        <h2>Häufig gestellte Fragen (FAQ)</h2>
        <p>
          Hier findest du Antworten auf die am häufigsten gestellten Fragen rund um den
          ASCII Art Generator.
        </p>

        <div className="faq">

          <div className="faq-item">
            <div className="faq-item__question" >
              <h3>Was ist ein ASCII Art Generator?</h3>
              <div className="faq-item__icon">+</div>
            </div>
            <div className="faq-item__answer">
              <p>
                Ein ASCII Art Generator ist ein kostenloses Online-Tool, das eingegebenen Text oder
                hochgeladene Bilder in Designs aus ausschließlich Tastaturzeichen umwandelt.
                Es verwendet ASCII-Kodierung, um visuelle Muster aus Buchstaben, Zahlen und Symbolen zu erstellen.
                Das Ergebnis ist Textkunst, die in jedem textbasierten Medium angezeigt werden kann.
              </p>
            </div>
          </div>

          <div className="faq-item">
            <div className="faq-item__question" >
              <h3>Ist ein ASCII Art Generator kostenlos?</h3>
              <div className="faq-item__icon">+</div>
            </div>
            <div className="faq-item__answer">
              <p>
                Ja. Die meisten seriösen ASCII Art Generatoren sind vollständig kostenlos.
                Du musst dich weder registrieren noch Software herunterladen oder zahlen.
                Das Tool läuft direkt in deinem Webbrowser. Du kannst unbegrenzt viele
                Texte und Bilder konvertieren und die Ergebnisse frei verwenden.
              </p>
            </div>
          </div>

          <div className="faq-item">
            <div className="faq-item__question" >
              <h3>Welche Schriftarten stehen in einem ASCII Textgenerator zur Verfügung?</h3>
              <div className="faq-item__icon">+</div>
            </div>
            <div className="faq-item__answer">
              <p>
                Beliebte Optionen sind Banner, Doom, Star Wars, Graffiti, Slant, Bubble, Block und 3D ASCII.
                Einige Tools bieten über 100 Schriftstile an. Jede Schriftart erzeugt einen anderen visuellen Effekt.
                Grundsätzlich gilt: Je größer und kräftiger die Schriftart, desto mehr Platz beansprucht sie –
                aber desto beeindruckender ist auch das Ergebnis.
              </p>
            </div>
          </div>

          <div className="faq-item">
            <div className="faq-item__question" >
              <h3>Wie füge ich ASCII Art korrekt ein?</h3>
              <div className="faq-item__icon">+</div>
            </div>
            <div className="faq-item__answer">
              <p>
                Kopiere deine ASCII Art und füge sie in ein Textfeld ein, das eine Monospace-Schriftart verwendet.
                Beispiele dafür sind Discord-Nachrichtenfelder (mit dem Code-Block-Format), Code-Editoren oder
                Terminal-Fenster. Wenn die Zeichen versetzt wirken, wechsle zur Schriftart <code>Consolas</code>,
                <code>Courier New</code> oder <code>Monaco</code>. Auf Discord kannst du drei Backticks
                (<code>```</code>) vor und nach deiner ASCII Art setzen, um sie in einem Code-Block anzuzeigen.
              </p>
            </div>
          </div>

          <div className="faq-item">
            <div className="faq-item__question" >
              <h3>Kann ich ein Bild in ASCII Art umwandeln?</h3>
              <div className="faq-item__icon">+</div>
            </div>
            <div className="faq-item__answer">
              <p>
                Absolut. Die meisten modernen ASCII Art Generatoren unterstützen Bild-Uploads.
                Lade eine PNG-, JPG- oder WebP-Datei hoch. Das Tool analysiert die Helligkeit jedes Pixels
                und ersetzt ihn durch ein passendes ASCII-Zeichen. Kontrastreiche Bilder liefern
                die besten Ergebnisse – einfache Logos und Silhouetten eignen sich daher besser als
                detaillierte Fotos.
              </p>
            </div>
          </div>

          <div className="faq-item">
            <div className="faq-item__question" >
              <h3>Was ist der Unterschied zwischen ASCII Art und Unicode-Schriften?</h3>
              <div className="faq-item__icon">+</div>
            </div>
            <div className="faq-item__answer">
              <p>
                ASCII Art verwendet ausschließlich die 128 originalen ASCII-Zeichen, um Muster zu bilden.
                Unicode-Text hingegen verwendet spezielle Unicode-Symbole, die wie gestaltete Buchstaben aussehen.
                Beide sind textbasiert, funktionieren jedoch unterschiedlich und eignen sich für
                verschiedene Anwendungsfälle. ASCII Art eignet sich besser für Terminal-Ausgaben und README-Dateien,
                während Unicode-Schriften für Social-Media-Bios und Messaging-Apps geeigneter sind.
              </p>
            </div>
          </div>

          <div className="faq-item">
            <div className="faq-item__question" >
              <h3>Kann ich ASCII Art kommerziell verwenden?</h3>
              <div className="faq-item__icon">+</div>
            </div>
            <div className="faq-item__answer">
              <p>
                In den meisten Fällen ja. Text, den du selbst generierst, ist frei verwendbar –
                sowohl privat als auch kommerziell. Wenn du jedoch ein fremdes Bild in ASCII Art umwandelst,
                benötigst du möglicherweise die Genehmigung des ursprünglichen Bildurhebers,
                insbesondere für kommerzielle Projekte. Überprüfe daher immer die Lizenz des
                Quellbildes, bevor du es kommerziell einsetzt.
              </p>
            </div>
          </div>

        </div>
      </section>

      <div className="divider"></div>

      {/*  SECTION 9: FAZIT  */}
      <section className="section" id="fazit">
        
        <div className="conclusion-card">
          <h2 style={{ marginBottom: "1rem" }}>Fazit</h2>
          <p>
            Ich verwende <strong>ASCII Art Generatoren</strong> seit Jahren – ob zum Aufwerten einer GitHub-README,
            zum Gestalten eines Discord-Servers oder einfach zum kreativen Experimentieren mit Textgestaltung.
            Das richtige Tool macht dabei einen echten Unterschied. Ein guter ASCII Art Generator ist einfach,
            schnell und vollständig kostenlos.
          </p>
          <p>
            Ob du Entwickler, Gamer oder einfach jemand bist, der einen kreativen Touch sucht –
            ASCII Art ist eine zeitlose Fähigkeit. Sie ist zugänglich, macht Spaß und liefert sofortige Ergebnisse.
            Probiere es heute aus. Du wirst überrascht sein, wie sehr ein einziger Textstil die Art verändern kann,
            wie andere deinen Inhalt wahrnehmen.
          </p>
        </div>
      </section>

    </div>
  </main>

        </div>
</main>

      <Footer />

      <Toast
        message={toastMessage}
        isVisible={showToast}
        onClose={() => setShowToast(false)}
      />
    </>
  );
};

export default AsciiGeneratorClient;

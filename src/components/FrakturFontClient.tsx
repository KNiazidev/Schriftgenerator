'use client';

import { useState, useEffect } from 'react';
import { fontStyles } from '@/lib/fonts';
import Toast from '@/components/Toast';
import FontSizeSlider from '@/components/FontSizeSlider';

// ─── Types ───────────────────────────────────────────────────────
interface FrakturFontStyle {
    id: string;
    name: string;
    description: string;
    example: { input: string; output: string };
    generator: (text: string) => string;
    highlighted?: boolean;
    specialCharsNote?: boolean;
}

const EXAMPLE_TEXT = 'Your Text';

// ─── Helper: Combining character wrappers ────────────────────────
const withUnderline = (gen: (t: string) => string) =>
    (text: string) => Array.from(gen(text)).map(c => c + '\u0332').join('');
const withOverline = (gen: (t: string) => string) =>
    (text: string) => Array.from(gen(text)).map(c => c + '\u0305').join('');
const withStrikethrough = (gen: (t: string) => string) =>
    (text: string) => Array.from(gen(text)).map(c => c + '\u0336').join('');
const withDotBelow = (gen: (t: string) => string) =>
    (text: string) => Array.from(gen(text)).map(c => c + '\u0323').join('');
const withDotAbove = (gen: (t: string) => string) =>
    (text: string) => Array.from(gen(text)).map(c => c + '\u0307').join('');
const withSlash = (gen: (t: string) => string) =>
    (text: string) => Array.from(gen(text)).map(c => c + '\u0338').join('');
const withCross = (gen: (t: string) => string) =>
    (text: string) => Array.from(gen(text)).map(c => c + '\u0334').join('');
const spaced = (gen: (t: string) => string) =>
    (text: string) => Array.from(gen(text)).join(' ');
const mixedFraktur = (text: string) =>
    Array.from(text).map((c, i) =>
        i % 2 === 0 ? (fontStyles['fraktur-bold'](c)) : (fontStyles['fraktur'](c))
    ).join('');

// ─── 35 Fraktur / Gothic / Blackletter / Medieval Styles ────────
const frakturFontStyles: FrakturFontStyle[] = [
    // ━━━━━━━━━━━━ CORE FRAKTUR ━━━━━━━━━━━━
    {
        id: 'fraktur-classic',
        name: 'Classic Fraktur',
        description: 'The traditional 16th-century German manuscript style.',
        example: { input: 'guten tag', output: '𝔤𝔲𝔱𝔢𝔫 𝔱𝔞𝔤' },
        generator: fontStyles['fraktur'],
        highlighted: true,
        specialCharsNote: true,
    },
    {
        id: 'bold-fraktur',
        name: 'Bold Fraktur',
        description: 'A heavier, thicker version for maximum impact.',
        example: { input: 'Hallo', output: '𝕳𝖆𝖑𝖑𝖔' },
        generator: fontStyles['fraktur-bold'],
        highlighted: true,
        specialCharsNote: true,
    },
    {
        id: 'math-fraktur',
        name: 'Mathematische Fraktur',
        description: 'Unicode-Fraktur aus dem Block der mathematischen alphanumerischen Symbole. Funktioniert überall ohne Schriftinstallation.',
        example: { input: 'Altdeutsch', output: '𝔄𝔩𝔱𝔡𝔢𝔲𝔱𝔰𝔠𝔥' },
        generator: fontStyles['fraktur'],
        specialCharsNote: true,
    },
    {
        id: 'math-bold-fraktur',
        name: 'Mathematische Fette Fraktur',
        description: 'Fette Unicode-Version der mathematischen Fraktur mit stärkerem visuellen Gewicht.',
        example: { input: 'Altdeutsch', output: '𝕬𝖑𝖙𝖉𝖊𝖚𝖙𝖘𝖈𝖍' },
        generator: fontStyles['fraktur-bold'],
        specialCharsNote: true,
    },
    {
        id: 'bold-blackletter-caps',
        name: 'Fette Blackletter-Großbuchstaben',
        description: 'Dicker gotischer Großbuchstaben-Stil. Starke visuelle Wirkung für Anzeigetexte.',
        example: { input: 'FRANKFURT', output: '𝕱𝕽𝕬𝕹𝕶𝕱𝖀𝕽𝕿' },
        generator: fontStyles['fraktur-bold'],
        specialCharsNote: true,
    },

    // ━━━━━━━━━━━━ GOTHIC VARIANTS ━━━━━━━━━━━━
    {
        id: 'gothic-classic',
        name: 'Gothic / Blackletter',
        description: 'The dark, standard medieval lettering style.',
        example: { input: 'Burg', output: '𝔅𝔲𝔯𝔤' },
        generator: fontStyles['gothic'],
        highlighted: true,
        specialCharsNote: true,
    },
    {
        id: 'gothic-doublestruck',
        name: 'Gotisch Doppelt Gestrichen',
        description: 'Sieht dem Blackletter ähnlich, aber etwas moderner und klarer.',
        example: { input: 'Berlin', output: '𝔹𝕖𝕣𝕝𝕚𝕟' },
        generator: fontStyles['double-struck'],
        specialCharsNote: true,
    },
    {
        id: 'old-english',
        name: 'Altenglischer Blackletter',
        description: 'Ähnlich wie Fraktur, aber etwas runder im englisch-gotischen Stil.',
        example: { input: 'Königreich', output: '𝔎ö𝔫𝔦𝔤𝔯𝔢𝔦𝔠𝔥' },
        generator: fontStyles['gothic'],
        specialCharsNote: true,
    },
    {
        id: 'medieval-serif-gothic',
        name: 'Mittelalterlich Serif Gotisch',
        description: 'Vom alten Manuskript inspirierter Look mit dicken dekorativen Kanten.',
        example: { input: 'Geschichte', output: '𝕲𝖊𝖘𝖈𝖍𝖎𝖈𝖍𝖙𝖊' },
        generator: fontStyles['fraktur-bold'],
        specialCharsNote: true,
    },
    {
        id: 'heavy-gothic-outline',
        name: 'Schwerer Gotischer Umriss',
        description: 'Fettes Blackletter-Gefühl mit dramatischer Form und schweren Strichen.',
        example: { input: 'Ritter', output: '𝕽𝖎𝖙𝖙𝖊𝖗' },
        generator: fontStyles['fraktur-bold'],
        specialCharsNote: true,
    },

    // ━━━━━━━━━━━━ SCRIPT & CURSIVE OLD GERMAN ━━━━━━━━━━━━
    {
        id: 'script-old-german',
        name: 'Altdeutsche Schrift (Kurrent)',
        description: 'Inspiriert von der alten handgeschriebenen deutschen Kurrentschrift.',
        example: { input: 'Name', output: '𝒩𝒶𝓂𝑒' },
        generator: fontStyles['script'],
        specialCharsNote: true,
    },
    {
        id: 'cursive-gothic-bold',
        name: 'Fette Kursive Gotisch',
        description: 'Fette Schriftbuchstaben mit einem dunklen gotischen Kursivgefühl.',
        example: { input: 'Legende', output: '𝓛𝓮𝓰𝓮𝓷𝓭𝓮' },
        generator: fontStyles['cursive-bold'],
        specialCharsNote: true,
    },
    {
        id: 'suetterlin',
        name: 'Sütterlin-Stil',
        description: 'Inspiriert von der Sütterlinschrift — eine deutsche Handschrift, die ab 1915 in Schulen gelehrt wurde.',
        example: { input: 'Schule', output: '𝒮𝒸𝒽𝓊𝓁𝑒' },
        generator: fontStyles['script'],
        specialCharsNote: true,
    },
    {
        id: 'deutsche-kurrent',
        name: 'Deutsche Kurrent',
        description: 'Alte deutsche Handschrift, die vom 16. bis zum 20. Jahrhundert verwendet wurde.',
        example: { input: 'Brief', output: '𝓑𝓻𝓲𝓮𝓯' },
        generator: fontStyles['cursive-bold'],
        specialCharsNote: true,
    },

    // ━━━━━━━━━━━━ COMBINING CHARACTER STYLES ━━━━━━━━━━━━
    {
        id: 'fraktur-underlined',
        name: 'Unterstrichene Fraktur',
        description: 'Klassische Fraktur mit mittelalterlicher Unterstrich-Verzierung.',
        example: { input: 'Dark', output: '𝔇̲𝔞̲𝔯̲𝔨̲' },
        generator: withUnderline(fontStyles['fraktur']),
    },
    {
        id: 'bold-fraktur-underlined',
        name: 'Fette Fraktur Unterstrichen',
        description: 'Fetter Blackletter mit starkem Unterstrich für zusätzliche Betonung.',
        example: { input: 'Held', output: '𝕳̲𝖊̲𝖑̲𝖉̲' },
        generator: withUnderline(fontStyles['fraktur-bold']),
    },
    {
        id: 'fraktur-overlined',
        name: 'Überstrichene Fraktur',
        description: 'Fraktur-Buchstaben mit Überstrich — verleiht ein königliches, formelles Erscheinungsbild.',
        example: { input: 'König', output: '𝔎̅ö̅𝔫̅𝔦̅𝔤̅' },
        generator: withOverline(fontStyles['fraktur']),
    },
    {
        id: 'fraktur-strikethrough',
        name: 'Durchgestrichene Fraktur',
        description: 'Fraktur-Text mit horizontalem Durchstrich — ideal für verfluchte oder dunkle Kunst-Ästhetik.',
        example: { input: 'Schicksal', output: '𝔖̶𝔠̶𝔥̶𝔦̶𝔠̶𝔨̶𝔰̶𝔞̶𝔩̶' },
        generator: withStrikethrough(fontStyles['fraktur']),
    },
    {
        id: 'bold-fraktur-strikethrough',
        name: 'Cursed Bold Fraktur',
        description: 'A creepy, strikethrough text for an eerie vibe.',
        example: { input: 'Dunkel', output: '𝕯̶𝖚̶𝖓̶𝖐̶𝖊̶𝖑̶' },
        generator: withStrikethrough(fontStyles['fraktur-bold']),
        highlighted: true,
    },
    {
        id: 'fraktur-dotted',
        name: 'Punktierte Fraktur',
        description: 'Klassische Fraktur mit Punkten unter jedem Buchstaben — antikes Gravur-Gefühl.',
        example: { input: 'Rune', output: '𝔑̣𝔲̣𝔫̣𝔢̣' },
        generator: withDotBelow(fontStyles['fraktur']),
    },
    {
        id: 'fraktur-dot-above',
        name: 'Gekrönte Fraktur (Punkte oben)',
        description: 'Fraktur mit Punkten über jedem Buchstaben, wie kleine Kronen.',
        example: { input: 'Stern', output: '𝔖̇𝔱̇𝔢̇𝔯̇𝔫̇' },
        generator: withDotAbove(fontStyles['fraktur']),
    },
    {
        id: 'fraktur-slashed',
        name: 'Schrägstrich-Fraktur',
        description: 'Fraktur-Buchstaben mit diagonalem Schrägstrich — perfekt für durchgestrichenen oder verbotenen Stil.',
        example: { input: 'Leere', output: '𝔏̸𝔢̸𝔢̸𝔯̸𝔢̸' },
        generator: withSlash(fontStyles['fraktur']),
    },
    {
        id: 'distortion-gothic',
        name: 'Verzerrte Gotisch',
        description: 'Fette Fraktur mit kurzen horizontalen Strichen — Heavy-Metal-/Verzerrungseffekt.',
        example: { input: 'Metall', output: '𝕸̴𝖊̴𝖙̴𝖆̴𝖑̴𝖑̴' },
        generator: withCross(fontStyles['fraktur-bold']),
    },

    // ━━━━━━━━━━━━ SPACED & MIXED ━━━━━━━━━━━━
    {
        id: 'spaced-fraktur',
        name: 'Gesperrte Fraktur',
        description: 'Klassische Fraktur mit extra Abstand zwischen den Buchstaben — eleganter, weiter Look.',
        example: { input: 'Weit', output: '𝔚 𝔢 𝔦 𝔱' },
        generator: spaced(fontStyles['fraktur']),
    },
    {
        id: 'spaced-bold-fraktur',
        name: 'Gesperrte Fette Gotisch',
        description: 'Fetter Blackletter mit dramatischem Breitabstand für maximale visuelle Wirkung.',
        example: { input: 'Fett', output: '𝕱 𝖊 𝖙 𝖙' },
        generator: spaced(fontStyles['fraktur-bold']),
    },
    {
        id: 'mixed-fraktur',
        name: 'Abwechselnde Fraktur',
        description: 'Wechselt zwischen fetter und normaler Fraktur für einen rhythmischen, geschichteten Look.',
        example: { input: 'Tanz', output: '𝕿𝔞𝖓𝔷' },
        generator: mixedFraktur,
    },

    // ━━━━━━━━━━━━ DECORATIVE MEDIEVAL ━━━━━━━━━━━━
    {
        id: 'shadow-gothic',
        name: 'Schatten-Gotisch',
        description: 'Gotische Buchstaben mit kreuzförmiger Symbolverzierung umrahmt.',
        example: { input: 'Dunkel', output: '✠𝕯𝖚𝖓𝖐𝖊𝖑✠' },
        generator: (text: string) => `✠${fontStyles['fraktur-bold'](text)}✠`,
    },
    {
        id: 'symbolic-medieval',
        name: 'Symbolisches Mittelalter',
        description: 'Frakturbeschriftung mit mittelalterlichen Kreuz-Dekorationszeichen.',
        example: { input: 'Glaube', output: '☨𝕲𝖑𝖆𝖚𝖇𝖊☨' },
        generator: (text: string) => `☨${fontStyles['fraktur-bold'](text)}☨`,
    },
    {
        id: 'decorative-swords',
        name: 'Fraktur Schwert-Stil',
        description: 'Fantasy-Fraktur mit gekreuzten Schwertern für eine Krieger-Ästhetik.',
        example: { input: 'Kampf', output: '⚔️𝕶𝖆𝖒𝖕𝖋⚔️' },
        generator: (text: string) => `⚔️${fontStyles['fraktur-bold'](text)}⚔️`,
        highlighted: true,
    },
    {
        id: 'royal-fraktur',
        name: 'Royal Fraktur',
        description: 'Elegant letters decorated with intricate borders.',
        example: { input: 'König', output: '꧁ 𝔎ö𝔫𝔦𝔤 ꧂' },
        generator: (text: string) => `꧁ ${fontStyles['fraktur'](text)} ꧂`,
    },
    {
        id: 'crown-gothic',
        name: 'Kronen-Gotisch',
        description: 'Fetter Blackletter mit Kronensymbolen für einen königlichen Look.',
        example: { input: 'Adel', output: '♔ 𝕬𝖉𝖊𝖑 ♔' },
        generator: (text: string) => `♔ ${fontStyles['fraktur-bold'](text)} ♔`,
    },
    {
        id: 'shield-gothic',
        name: 'Schild-Gotisch',
        description: 'Mittelalterlich schildgerahmte fette Fraktur für einen heraldischen Look.',
        example: { input: 'Wache', output: '🛡️𝖂𝖆𝖈𝖍𝖊🛡️' },
        generator: (text: string) => `🛡️${fontStyles['fraktur-bold'](text)}🛡️`,
    },
    {
        id: 'fleur-de-lis',
        name: 'Lilien-Mittelalter',
        description: 'Klassische Fraktur mit Lilien umschlossen für französisch-gotischen Stil.',
        example: { input: 'Edel', output: '⚜️ 𝔈𝔡𝔢𝔩 ⚜️' },
        generator: (text: string) => `⚜️ ${fontStyles['fraktur'](text)} ⚜️`,
    },
    {
        id: 'iron-cross',
        name: 'Eisernes Kreuz-Stil',
        description: 'Fette Fraktur mit Eisernen Kreuz-Zeichen — starke mittelalterliche Krieger-Ästhetik.',
        example: { input: 'Stahl', output: '✙ 𝕾𝖙𝖆𝖍𝖑 ✙' },
        generator: (text: string) => `✙ ${fontStyles['fraktur-bold'](text)} ✙`,
    },
    {
        id: 'gothic-star',
        name: 'Gotische Stern-Fraktur',
        description: 'Frakturtext mit Sternverzierungen für Dark-Fantasy-Ästhetik.',
        example: { input: 'Nacht', output: '★彡 𝔑𝔞𝔠𝔥𝔱 彡★' },
        generator: (text: string) => `★彡 ${fontStyles['fraktur'](text)} 彡★`,
    },
    {
        id: 'dark-gothic-border',
        name: 'Dunkler Gotischer Rahmen',
        description: 'Fetter Blackletter in eleganten Winkelklammern umschlossen.',
        example: { input: 'Reich', output: '◤ 𝕽𝖊𝖎𝖈𝖍 ◢' },
        generator: (text: string) => `◤ ${fontStyles['fraktur-bold'](text)} ◢`,
    },
    {
        id: 'bracket-fraktur',
        name: 'Klammer-Fraktur',
        description: 'Eingerahmt von dekorativen Klammern.',
        example: { input: 'Buch', output: '【 𝔅𝔲𝔠𝔥 】' },
        generator: (text: string) => `【 ${fontStyles['fraktur'](text)} 】`,
    },
    {
        id: 'bracket-bold-fraktur',
        name: 'Fette Klammer-Fraktur',
        description: 'Fette Fraktur eingerahmt von dicken Klammern.',
        example: { input: 'Schild', output: '【 𝕾𝖈𝖍𝖎𝖑𝖉 】' },
        generator: (text: string) => `【 ${fontStyles['fraktur-bold'](text)} 】`,
    },
    {
        id: 'wavy-fraktur',
        name: 'Wellen-Fraktur',
        description: 'Fraktur mit Wellen-Dekoration.',
        example: { input: 'Meer', output: '〰 𝔐𝔢𝔢𝔯 〰' },
        generator: (text: string) => `〰 ${fontStyles['fraktur'](text)} 〰`,
    },
    {
        id: 'cross-bold',
        name: 'Kreuz-Gotisch Fett',
        description: 'Gotisch mit kleinen Kreuzen.',
        example: { input: 'Klerus', output: '† 𝕶𝖑𝖊𝖗𝖚𝖘 †' },
        generator: (text: string) => `† ${fontStyles['fraktur-bold'](text)} †`,
    },
    {
        id: 'gothic-hearts',
        name: 'Gotische Herzen',
        description: 'Fraktur mit schwarzen Herzen.',
        example: { input: 'Liebe', output: '🖤 𝔏𝔦𝔢𝔟𝔢 🖤' },
        generator: (text: string) => `🖤 ${fontStyles['fraktur'](text)} 🖤`,
    },
];

// ─── Component ──────────────────────────────────────────────────
export default function FrakturFontClient() {
    const [inputText, setInputText] = useState('');
    const [debouncedText, setDebouncedText] = useState('');
    const [fontSize, setFontSize] = useState<number>(26);
    const [showToast, setShowToast] = useState(false);
    const [toastMessage, setToastMessage] = useState('Text kopiert!');
    const [copiedId, setCopiedId] = useState<string | null>(null);

    useEffect(() => {
        const t = setTimeout(() => setDebouncedText(inputText), 200);
        return () => clearTimeout(t);
    }, [inputText]);

    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) entry.target.classList.add('reveal-visible');
            });
        }, { threshold: 0.1 });
        document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
        return () => observer.disconnect();
    }, [debouncedText]);

    const displayText = debouncedText.trim() || EXAMPLE_TEXT;

    const handleCopy = async (text: string, id: string) => {
        try {
            await navigator.clipboard.writeText(text);
            setCopiedId(id);
            setToastMessage('Copied!');
            setShowToast(true);
            setTimeout(() => setCopiedId(null), 2000);
        } catch {
            const ta = document.createElement('textarea');
            ta.value = text;
            document.body.appendChild(ta);
            ta.select();
            document.execCommand('copy');
            document.body.removeChild(ta);
            setCopiedId(id);
            setToastMessage('Copied!');
            setShowToast(true);
            setTimeout(() => setCopiedId(null), 2000);
        }
    };

    const handleCopyAll = async () => {
        const allTexts = frakturFontStyles
            .map((f) => `${f.name}:\n${f.generator(displayText)}`)
            .join('\n\n');
        try {
            await navigator.clipboard.writeText(allTexts);
            setToastMessage('All styles copied!');
            setShowToast(true);
        } catch {
            const ta = document.createElement('textarea');
            ta.value = allTexts;
            document.body.appendChild(ta);
            ta.select();
            document.execCommand('copy');
            document.body.removeChild(ta);
            setToastMessage('All styles copied!');
            setShowToast(true);
        }
    };

    const heroPreview = fontStyles['fraktur'](displayText);

    return (
        <>
            {/* ═══════════════════════════════════════════
                    HERO SECTION
                ═══════════════════════════════════════════ */}
            <section className="relative pt-6 pb-10 md:pb-20 overflow-hidden bg-[var(--bg-primary)]">
                {/* Background effects */}
                <div className="absolute inset-0 bg-mesh-dark pointer-events-none" />
                <div className="absolute inset-0 bg-grid-pattern pointer-events-none opacity-20" />
                <div className="absolute inset-0 overflow-hidden pointer-events-none hidden sm:block">
                    <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-emerald-500/[0.05] rounded-full blur-[120px]" style={{ animation: 'float-slow 20s ease-in-out infinite' }} />
                    <div className="absolute bottom-[5%] right-[-8%] w-[35%] h-[35%] bg-teal-500/[0.04] rounded-full blur-[100px]" style={{ animation: 'float-slow 25s ease-in-out infinite', animationDelay: '-8s' }} />
                    <div className="absolute top-[40%] left-[60%] w-[20%] h-[20%] bg-blue-500/[0.03] rounded-full blur-[80px]" style={{ animation: 'float-slow 18s ease-in-out infinite', animationDelay: '-4s' }} />
                </div>

                <div className="container mx-auto px-3 sm:px-4 md:px-6 relative z-10 text-center">
                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-emerald-500/[0.08] dark:bg-emerald-500/[0.12] border border-emerald-500/20 dark:border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-semibold uppercase tracking-[0.15em] mb-8 animate-slide-up backdrop-blur-sm">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                        </span>
                        Kostenloses Online-Tool
                    </div>

                    {/* Heading */}
                    <h1 className="text-4xl md:text-5xl lg:text-[3.5rem] font-display font-extrabold text-slate-900 dark:text-white mb-5 tracking-tight leading-[1.1] animate-slide-up" style={{ animationDelay: '0.1s' }}>
                        Fraktur{' '}
                        <span className="relative inline-block">
                            <span className="gradient-text-emerald">Font</span>
                            <span className="absolute -bottom-1 left-0 right-0 h-[3px] bg-gradient-to-r from-emerald-400 via-green-400 to-teal-400 rounded-full opacity-40" />
                        </span>
                        {' '}Generator
                    </h1>
                    <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto mb-10 text-sm md:text-[15px] font-normal leading-relaxed animate-slide-up" style={{ animationDelay: '0.2s' }}>
                        Verwandeln Sie Ihren normalen Text sofort in wunderschöne, fette gotische Buchstaben. Perfekt für Ihre Instagram-Bio, den Discord-Server oder kreative Gaming-Namen.
                    </p>

                    {/* ─── Input Card ─── */}
                    <div className="max-w-3xl mx-auto relative group animate-slide-up sticky top-20 z-30 md:relative md:top-auto mb-16" style={{ animationDelay: '0.35s' }}>
                        <div className="absolute -inset-[2px] bg-gradient-to-r from-emerald-500/20 via-teal-500/10 to-emerald-500/20 rounded-[1.75rem] blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                        <div className="relative bg-white dark:bg-slate-900/90 rounded-[1.75rem] shadow-xl dark:shadow-2xl dark:shadow-black/20 border border-slate-200/60 dark:border-white/[0.06] p-1.5 backdrop-blur-xl">
                            <textarea
                                id="fraktur-text-input"
                                value={inputText}
                                onChange={(e) => setInputText(e.target.value.slice(0, 500))}
                                placeholder="Geben Sie hier Ihren normalen Text ein..."
                                className="w-full px-6 py-6 md:py-8 text-xl md:text-2xl font-display font-bold text-slate-900 dark:text-white bg-transparent border-0 focus:outline-none focus:ring-0 resize-none min-h-[100px] md:min-h-[150px] text-center placeholder:text-slate-200 dark:placeholder:text-slate-800 transition-all"
                                rows={1}
                            />
                            {inputText && (
                                <button onClick={() => setInputText('')} className="absolute top-5 right-5 p-2 text-slate-400 hover:text-red-500 rounded-xl bg-slate-50/80 dark:bg-slate-800/80 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all duration-300 hover:rotate-90" aria-label="Clear text">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" /></svg>
                                </button>
                            )}
                            <div className="flex items-center justify-between px-5 py-3 border-t border-slate-100/80 dark:border-slate-800/50">
                                <span className={`text-[11px] font-bold tracking-[0.15em] uppercase transition-colors duration-300 tabular-nums ${inputText.length > 450 ? 'text-amber-500' : inputText.length > 0 ? 'text-emerald-500' : 'text-slate-300 dark:text-slate-700'}`}>{inputText.length} <span className="opacity-30">/</span> 500</span>
                                <FontSizeSlider value={fontSize} onChange={setFontSize} />
                            </div>
                        </div>
                    </div>

                    {/* ─── Live Preview ─── */}
                    <div className="max-w-3xl mx-auto animate-slide-up" style={{ animationDelay: '0.5s' }}>
                        <div className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 dark:from-slate-800 dark:via-slate-700 dark:to-slate-800 rounded-2xl p-7 md:p-9 shadow-2xl border border-white/[0.04] overflow-hidden">
                            {/* Subtle glow inside */}
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[60%] h-[1px] bg-gradient-to-r from-transparent via-emerald-400/30 to-transparent" />
                            <div className="flex items-center justify-between mb-5">
                                <div className="flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                                    <span className="text-[10px] font-semibold text-emerald-400/60 uppercase tracking-[0.2em]">Ihr Fraktur-Text</span>
                                </div>
                                <button onClick={() => handleCopy(heroPreview, 'hero-preview')} className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all duration-300 active:scale-[0.97] ${copiedId === 'hero-preview' ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/30' : 'bg-white/[0.07] text-white/80 hover:bg-emerald-500 hover:text-white hover:shadow-lg hover:shadow-emerald-500/25 border border-white/[0.06] hover:border-emerald-500/50'}`}>
                                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
                                    {copiedId === 'hero-preview' ? 'Kopiert ✓' : 'Text kopieren'}
                                </button>
                            </div>
                            <p className="text-white font-medium leading-relaxed break-words whitespace-pre-wrap text-center min-h-[3rem] flex items-center justify-center" style={{ fontSize: `${fontSize + 4}px` }}>{heroPreview}</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* ═══════════════════════════════════════════
                FONT STYLES GRID — 35 Styles
            ═══════════════════════════════════════════ */}
            <section className="py-10 md:py-16 bg-[var(--bg-secondary)] dark:bg-[var(--bg-primary)] relative">
                <div className="absolute inset-0 bg-grid-pattern pointer-events-none opacity-30 dark:opacity-10" />
                <div className="container mx-auto px-3 sm:px-4 md:px-6 max-w-5xl relative z-10">
                    <div className="flex items-center justify-between mb-8">
                        <div className="flex items-center gap-3">
                            <span className="w-1 h-7 md:h-8 bg-gradient-to-b from-emerald-400 to-teal-500 rounded-full" />
                            <h2 className="text-xl md:text-2xl font-display font-bold text-slate-900 dark:text-white">
                                Wählen Sie Ihren Fraktur-Stil
                            </h2>
                            <span className="text-[10px] font-semibold text-slate-400 dark:text-slate-500 bg-slate-100 dark:bg-slate-800/60 px-2.5 py-1 rounded-full border border-slate-200/50 dark:border-slate-700/30">{frakturFontStyles.length} Stile</span>
                        </div>
                        <button onClick={handleCopyAll} className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg shadow-emerald-500/20 hover:shadow-xl hover:shadow-emerald-500/30 hover:-translate-y-0.5 active:scale-[0.97] transition-all duration-300">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
                            <span>Alle kopieren</span>
                        </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
                        {frakturFontStyles.map((font, idx) => {
                            const generatedText = font.generator(displayText);
                            const isCopied = copiedId === font.id;
                            return (
                                <div key={font.id} className="bg-white dark:bg-slate-900/60 rounded-xl border border-slate-200/60 dark:border-slate-800/60 p-4 transition-all hover:border-emerald-500/30 shadow-sm hover:shadow-md" style={{ animationDelay: `${idx * 0.03}s`, animation: 'fraktur-fade-in 0.4s ease-out both' }}>
                                    <div className="text-[11px] font-semibold uppercase tracking-[0.05em] text-slate-500 dark:text-slate-400 mb-2 ml-1">
                                        {font.name}
                                    </div>
                                    <div 
                                        onClick={() => handleCopy(generatedText, font.id)}
                                        className="w-full bg-slate-50 dark:bg-slate-800/40 p-4 rounded-lg cursor-pointer hover:bg-emerald-50 dark:hover:bg-emerald-500/10 transition-colors flex items-center justify-between group/box border border-slate-100 dark:border-slate-700/50"
                                    >
                                        <span className="text-slate-900 dark:text-white break-all leading-relaxed" style={{ fontSize: `${fontSize}px` }}>
                                            {generatedText}
                                        </span>
                                        <button className={`shrink-0 ml-4 text-xs font-bold px-3 py-1.5 rounded-md transition-all ${isCopied ? 'bg-emerald-500 text-white scale-95' : 'bg-white dark:bg-slate-700 text-slate-500 dark:text-slate-300 shadow-sm border border-slate-200 dark:border-slate-600 group-hover/box:border-emerald-500/50 group-hover/box:text-emerald-600 dark:group-hover/box:text-emerald-400'}`}>
                                            {isCopied ? 'Kopiert ✓' : 'Kopieren'}
                                        </button>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* ═══════════════════════════════════════════
                ARTICLE CONTENT (NEW)
            ═══════════════════════════════════════════ */}
            <section className="py-12 md:py-20 bg-[var(--bg-primary)] border-t border-slate-100 dark:border-slate-800/50 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-500/[0.03] rounded-full blur-[150px] -z-10 translate-x-1/2 -translate-y-1/2" />
                <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-teal-500/[0.03] rounded-full blur-[120px] -z-10 -translate-x-1/2 translate-y-1/2" />

                <div className="container mx-auto px-4 md:px-6 max-w-4xl">
                    <div className="prose prose-slate dark:prose-invert max-w-none">

                        {/* What Is a Fraktur Font Generator? */}
                        <div className="mb-16 reveal">
                            <h2 className="text-2xl md:text-3xl font-display font-extrabold text-slate-900 dark:text-white mb-6 tracking-tight">Was ist ein Fraktur Font Generator?</h2>
                            <p className="text-[17px] leading-relaxed text-slate-600 dark:text-slate-400 mb-4">
                                Ein Fraktur Font Generator ist ein hochspezialisiertes Online-Tool zur Erstellung von Typografie. Es verwandelt Ihre standardmäßigen Tastaturbuchstaben schnell in auffällige mittelalterliche und historische Typografie. So können Sie sofort wunderschöne Vintage-Textdesigns für jedes digitale Projekt erstellen.
                            </p>
                            <p className="text-[17px] leading-relaxed text-slate-600 dark:text-slate-400 mb-4">
                                Dieser leistungsstarke Fraktur Text Generator benötigt absolut keine komplizierten Software-Downloads. Stattdessen funktioniert er komplett in Ihrem bevorzugten Webbrowser auf jedem modernen Gerät. Folglich kann jeder in Sekundenschnelle atemberaubende gotische Designs ohne technische Kenntnisse erstellen.
                            </p>
                            <p className="text-[17px] leading-relaxed text-slate-600 dark:text-slate-400 mb-4">
                                Millionen von kreativen Menschen nutzen diesen Altdeutsche Schrift Generator täglich. Gamer, Grafikdesigner und Social-Media-Influencer lieben die fette, dramatische Ästhetik. Die schweren, dunklen Buchstaben ziehen in überfüllten digitalen Räumen sofort die Aufmerksamkeit auf sich.
                            </p>
                            <p className="text-[17px] leading-relaxed text-slate-600 dark:text-slate-400">
                                Zusätzlich verwenden professionelle Tätowierer ihn häufig, um dunkle Schriftideen einfach in der Vorschau anzuzeigen. Er bietet eine schnelle, zuverlässige Möglichkeit, verschiedene historische Textstile zu testen. Letztendlich ist es das perfekte Werkzeug, um tiefe, historische Typografie online zu erkunden.
                            </p>
                        </div>

                        {/* How Does It Work? */}
                        <div className="mb-16 reveal">
                            <h2 className="text-2xl md:text-3xl font-display font-extrabold text-slate-900 dark:text-white mb-6 tracking-tight">Wie funktioniert es?</h2>
                            <p className="text-[17px] leading-relaxed text-slate-600 dark:text-slate-400 mb-4">
                                Unser Tool verlässt sich vollständig auf ein fortschrittliches Unicode-Zeichen-Mapping-System. Zuerst geben Sie Ihre Standardbuchstaben in das einfache Online-Textfeld ein. Als nächstes ordnet das Tool diese bestimmten mathematischen alphanumerischen Symbolen zu, die online verborgen sind.
                            </p>
                            <p className="text-[17px] leading-relaxed text-slate-600 dark:text-slate-400 mb-4">
                                Dieser clevere Prozess erzeugt die perfekte visuelle Illusion einer brandneuen Schriftart. Sie generieren jedoch tatsächlich spezielle Symbole, die bereits im Internet integriert sind. Daher müssen Sie niemals tatsächliche Schriftart-Dateien herunterladen oder lokal installieren.
                            </p>
                            <p className="text-[17px] leading-relaxed text-slate-600 dark:text-slate-400">
                                Es ist sehr wichtig, Klartext und Schriftart-Dateien vollständig zu unterscheiden. Normale Schriftdateien ändern nur, wie Ihr persönlicher Computer einfache Wörter anzeigt. Da unser Tool Fraktur-Unicode-Zeichen verwendet, reist das einzigartige Design überall perfekt mit.
                            </p>
                        </div>

                        {/* How to Use the SchriftenPro Fraktur Generator */}
                        <div className="mb-16 reveal">
                            <h2 className="text-2xl md:text-3xl font-display font-extrabold text-slate-900 dark:text-white mb-6 tracking-tight">Wie man den SchriftenPro Fraktur Generator benutzt</h2>
                            <ol className="list-decimal pl-5 text-[17px] leading-relaxed text-slate-600 dark:text-slate-400 space-y-2">
                                <li>Geben Sie zuerst Ihren Text in das Haupteingabefeld ein.</li>
                                <li>Durchsuchen Sie als nächstes die Liste und wählen Sie Ihren bevorzugten Fraktur-Stil.</li>
                                <li>Klicken Sie abschließend auf die Kopieren-Schaltfläche und fügen Sie den Text überall ein.</li>
                            </ol>
                        </div>

                        {/* Where Can You Use Fraktur Text? */}
                        <div className="mb-16 reveal">
                            <h2 className="text-2xl md:text-3xl font-display font-extrabold text-slate-900 dark:text-white mb-6 tracking-tight">Wo können Sie Fraktur-Text verwenden?</h2>
                            <p className="text-[17px] leading-relaxed text-slate-600 dark:text-slate-400 mb-4">
                                Sie können diese einzigartigen Buchstaben heute problemlos auf allen großen sozialen Netzwerken verwenden. Zum Beispiel zieht eine Fraktur-Schriftart für Instagram-Bios sofort die Aufmerksamkeit der Follower auf sich. Ebenso lieben Gamer es absolut, eine Fraktur-Schriftart für Discord-Servernamen zu verwenden.
                            </p>
                            <p className="text-[17px] leading-relaxed text-slate-600 dark:text-slate-400 mb-4">
                                Der dramatische Text funktioniert auch perfekt auf TikTok, WhatsApp und Twitter/X. Da die fetten Symbole Standard-Unicode verwenden, werden sie überall richtig angezeigt, wo Sie sie einfügen. Somit zeigen moderne Smartphones jedem problemlos Ihre dunkle, historische Ästhetik.
                            </p>
                            <p className="text-[17px] leading-relaxed text-slate-600 dark:text-slate-400 mb-4">
                                Grafikdesigner verlassen sich auch stark auf dieses praktische Tool für schnelle visuelle Mockups. Sie können schnell benutzerdefinierten Text für Heavy-Metal- oder Gothic-Ästhetik generieren. Darüber hinaus verwenden aggressive Musikbands die Beschriftung, um einprägsame, auffällige Branding-Materialien zu erstellen.
                            </p>
                            <p className="text-[17px] leading-relaxed text-slate-600 dark:text-slate-400">
                                Viele kreative Menschen nutzen es auch, um ihre zukünftige Körperkunst zu planen. Sie können Ihre mittelalterlichen und germanischen Tattoo-Ideen vor dem Stechen einfach visualisieren. Wenn Sie nach weiteren eleganten Stilen suchen, bietet unser <a href="/schreibschrift-generator" className="text-emerald-500 hover:text-emerald-600 underline transition-colors">Schreibschrift Generator</a> ähnliche kreative Möglichkeiten für Ihr tägliches digitales Leben.
                            </p>
                        </div>

                        {/* Fraktur vs. Gothic vs. Blackletter */}
                        <div className="mb-16 reveal">
                            <h2 className="text-2xl md:text-3xl font-display font-extrabold text-slate-900 dark:text-white mb-6 tracking-tight">Fraktur vs. Gotisch vs. Blackletter — Was ist der Unterschied?</h2>
                            <p className="text-[17px] leading-relaxed text-slate-600 dark:text-slate-400 mb-4">
                                Viele Menschen verwenden diese alten typografischen Begriffe heutzutage völlig austauschbar. Die Geschichte der Blackletter-Typografie zeigt jedoch, dass sie tatsächlich deutlich unterschiedliche Bedeutungen haben. Daher kann Ihnen das Verständnis des wahren Unterschieds helfen, den perfekten historischen Stil zu wählen.
                            </p>
                            <p className="text-[17px] leading-relaxed text-slate-600 dark:text-slate-400 mb-4">
                                Erstens ist <strong>Blackletter</strong> (Gebrochene Schrift) die große übergreifende Kategorie für alle schweren mittelalterlichen Schriften. Sie umfasst die gesamte historische Familie dunkler, dicker europäischer Schreibstile. Folglich sind sowohl Gotisch als auch Fraktur einfach spezifische, einzigartige Arten der Blackletter-Typografie.
                            </p>
                            <p className="text-[17px] leading-relaxed text-slate-600 dark:text-slate-400 mb-4">
                                <strong>Gotisch</strong> bezieht sich typischerweise auf die allerfrühesten europäischen mittelalterlichen Schreibformen. Es weist abgerundete, geschwungene Kurven auf, die eng mit sehr dicken, schweren vertikalen Linien gemischt sind. Im Gegensatz dazu ist <strong>Fraktur</strong> ein hochdekorativer deutscher Zweig der Blackletter-Familie.
                            </p>
                            <p className="text-[17px] leading-relaxed text-slate-600 dark:text-slate-400">
                                Fraktur zeichnet sich durch deutliche gebrochene Linien und unglaublich scharfe, dramatische künstlerische Winkel aus. Unser praktisches Fraktur-Tool enthält wunderschöne Variationen all dieser Stile. Letztendlich können Sie ganz einfach den genauen historischen Look für Ihr Projekt wählen.
                            </p>
                        </div>

                        {/* The History of Fraktur Font */}
                        <div className="mb-16 reveal">
                            <h2 className="text-2xl md:text-3xl font-display font-extrabold text-slate-900 dark:text-white mb-6 tracking-tight">Die Geschichte der Fraktur-Schrift</h2>
                            <p className="text-[17px] leading-relaxed text-slate-600 dark:text-slate-400 mb-4">
                                Die reiche Geschichte dieses wunderschönen Textes beginnt im Deutschland des 16. Jahrhunderts. Kaiser Maximilian I. gab die allerersten einzigartigen Fraktur-Schriftarten für königliche Zwecke in Auftrag. Bald wurde es der unangefochtene Standard für die gesamte deutsche Drucktradition.
                            </p>
                            <p className="text-[17px] leading-relaxed text-slate-600 dark:text-slate-400 mb-4">
                                Hunderte von Jahren lang verwendeten fast alle deutschen Bücher diese scharfen, gebrochenen Buchstaben. Der dramatische Stil fing den bemerkenswert starken, künstlerischen Nationalgeist der Kultur perfekt ein. Die geliebte Schriftart erlebte jedoch Mitte des 20. Jahrhunderts einen starken Rückgang.
                            </p>
                            <p className="text-[17px] leading-relaxed text-slate-600 dark:text-slate-400 mb-4">
                                Moderne, einfachere Schriftarten ersetzten sie schließlich vollständig für das alltägliche Lesen und den kommerziellen Druck. Die Menschen fanden Standard-Lateinbuchstaben auf digitalen Bildschirmen einfach viel leichter zu lesen. Daher verschwanden die alten gebrochenen Buchstaben langsam aus dem Mainstream-Gebrauch.
                            </p>
                            <p className="text-[17px] leading-relaxed text-slate-600 dark:text-slate-400">
                                Heute erleben wir jedoch eine massive digitale Wiederbelebung dieser klassischen Designs. Kreative Menschen auf der ganzen Welt lieben das starke, rebellische Gefühl der alten historischen Buchstaben. Jetzt bringt unser modernes Tool diese reiche Geschichte direkt auf Ihre persönliche Tastatur.
                            </p>
                        </div>

                        {/* Why Use SchriftenPro's Fraktur Generator? */}
                        <div className="mb-16 reveal">
                            <h2 className="text-2xl md:text-3xl font-display font-extrabold text-slate-900 dark:text-white mb-6 tracking-tight">Warum den Fraktur Generator von SchriftenPro verwenden?</h2>
                            <p className="text-[17px] leading-relaxed text-slate-600 dark:text-slate-400">
                                Wir bieten ein völlig kostenloses Tool ohne nervige Downloads. Darüber hinaus verlässt sich unser sicheres Tool ausschließlich auf den Standard des <a href="https://home.unicode.org/" target="_blank" rel="noopener noreferrer" className="text-emerald-500 hover:text-emerald-600 underline transition-colors">Unicode Consortium</a>, was eine perfekte Gerätekompatibilität gewährleistet. Als etablierte Experten in der deutschen typografischen Tradition bieten wir stolz über 40 einzigartige Stile an.
                            </p>
                        </div>

                        {/* Fraktur Font for Instagram, Discord & Social Media */}
                        <div className="mb-16 reveal">
                            <h2 className="text-2xl md:text-3xl font-display font-extrabold text-slate-900 dark:text-white mb-6 tracking-tight">Fraktur-Schrift für Instagram, Discord & Social Media</h2>
                            <p className="text-[17px] leading-relaxed text-slate-600 dark:text-slate-400 mb-4">
                                Das Aufwerten Ihrer Social-Media-Profile ist jetzt unglaublich schnell und überraschend einfach. Sie können eine wunderschöne Fraktur-Schrift generieren oder unsere <a href="/instagram-schrift" className="text-emerald-500 hover:text-emerald-600 underline transition-colors">Instagram Schrift</a> nutzen, um Ihre Bio hervorzuheben. Da die Buchstaben so bemerkenswert fett sind, wird Ihr Profil sofort auffallen.
                            </p>
                            <p className="text-[17px] leading-relaxed text-slate-600 dark:text-slate-400 mb-4">
                                Gamer verwenden das Text-Tool auch häufig für ihre kompetitiven Online-Identitäten. Sie können schnell eine auffällige Fraktur-Schrift für Discord-Benutzernamen und -Kanäle erstellen. Darüber hinaus sieht der dunkle Gothic-Text in viralen YouTube-Videotiteln erstaunlich aus.
                            </p>
                            <p className="text-[17px] leading-relaxed text-slate-600 dark:text-slate-400 mb-4">
                                Diese einzigartige Typografie hilft Ihnen, ganz einfach eine einprägsame digitale persönliche Marke aufzubauen. Follower werden Ihre deutliche, aggressive und historische Ästhetik auf verschiedenen Plattformen sofort erkennen. So können Sie ganz einfach ein einheitliches visuelles Thema auf all Ihren Profilen beibehalten.
                            </p>
                            <p className="text-[17px] leading-relaxed text-slate-600 dark:text-slate-400">
                                Sie müssen jedoch immer daran denken, dekorativen Text auf Ihren Profilen überlegt einzusetzen. Screenreader haben manchmal Schwierigkeiten, diese hochkomplexen mathematischen alphanumerischen Symbole zu lesen. Halten Sie daher Ihre wichtigen Informationen normal und verwenden Sie Fraktur ausschließlich zur visuellen Dekoration.
                            </p>
                        </div>

                        {/* FAQ-Bereich */}
                        <div className="mt-16 reveal">
                            <div className="text-center mb-10">
                                <h2 className="text-3xl md:text-4xl font-display font-extrabold text-slate-900 dark:text-white mb-4 tracking-tight">Häufig gestellte <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-500">Fragen</span> zu Fraktur-Schriften</h2>
                                <div className="w-16 h-1 bg-gradient-to-r from-emerald-400 to-teal-500 mx-auto rounded-full" />
                            </div>
                            <div className="grid grid-cols-1 gap-4 max-w-4xl mx-auto">
                                {[
                                    {
                                        q: 'Was ist ein Fraktur Font Generator?',
                                        a: 'Es ist ein kostenloses Online-Tool, das normalen Text in Fraktur-Buchstaben umwandelt. Sie können die atemberaubenden Ergebnisse einfach kopieren und überall einfügen, wo Sie möchten.'
                                    },
                                    {
                                        q: 'Wie funktioniert der Fraktur Font Generator?',
                                        a: 'Das Tool ersetzt Ihre Tastaturbuchstaben sofort durch passende Unicode-Symbole. Daher behält der Text seinen einzigartigen Stil, ohne dass komplexe Schriftart-Downloads erforderlich sind.'
                                    },
                                    {
                                        q: 'Wo kann ich Fraktur-Text verwenden?',
                                        a: 'Sie können den Text perfekt auf Instagram, Discord, TikTok und WhatsApp verwenden. Er funktioniert auch einwandfrei in grundlegenden Textdokumenten und kompetitiven Online-Multiplayer-Spielen.'
                                    },
                                    {
                                        q: 'Was ist der Unterschied zwischen Fraktur und gotischen Schriftarten?',
                                        a: 'Blackletter oder Gotisch ist die breite historische Familie alter mittelalterlicher Schriften. Fraktur hingegen ist ein hochspezifischer deutscher Stil mit scharfen, gebrochenen Linien.'
                                    },
                                    {
                                        q: 'Ist die Nutzung der Fraktur-Schrift kostenlos?',
                                        a: 'Ja, unser Tool für kostenlose Fraktur-Schriften ist für jeden absolut kostenlos. Sie können unbegrenzt Text generieren und kopieren, ohne jemals auf versteckte Gebühren zu stoßen.'
                                    },
                                    {
                                        q: 'Kann ich Fraktur-Schriftarten auf Instagram verwenden?',
                                        a: 'Ja, Sie können den kopierten Text ganz einfach direkt in Ihre Instagram-Bio einfügen. Die speziellen Fraktur-Unicode-Symbole werden sowohl auf iOS- als auch auf Android-Geräten immer perfekt angezeigt.'
                                    },
                                    {
                                        q: 'Was ist die Geschichte der Fraktur-Schrift?',
                                        a: 'Fraktur entstand im wunderschönen Deutschland des 16. Jahrhunderts für wichtige königliche Druckprojekte. Sie blieb mehrere Jahrhunderte lang die wichtigste deutsche Schriftart, bevor moderne Schriftarten auftauchten.'
                                    },
                                ].map((faq, i) => (
                                    <FAQItem key={i} faq={faq} />
                                ))}
                            </div>
                        </div>

                        {/* Closing Paragraph */}
                        <div className="mt-16 text-center reveal">
                            <p className="text-[17px] font-medium leading-relaxed text-slate-700 dark:text-slate-300">
                                Erleben Sie jetzt mit unserer Plattform die unglaubliche Magie der historischen Typografie. Probieren Sie noch heute unseren kostenlosen Generator aus und verwandeln Sie Ihren einfachen Text im Handumdrehen in atemberaubende mittelalterliche Kunst!
                            </p>
                        </div>

                    </div>
                </div>
            </section>

            <Toast message={toastMessage} isVisible={showToast} onClose={() => setShowToast(false)} />

            <style jsx global>{`
                .reveal { opacity: 0; transform: translateY(30px); transition: all 0.8s cubic-bezier(0.2, 0.8, 0.2, 1); }
                .reveal-visible { opacity: 1; transform: translateY(0); }
                @keyframes fraktur-fade-in { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }
                @keyframes float-slow { 0%, 100% { transform: translate(0, 0); } 50% { transform: translate(20px, -30px); } }
            `}</style>
        </>
    );
}

function FAQItem({ faq }: { faq: { q: string, a: string } }) {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div className="bg-white dark:bg-slate-900/50 border border-slate-100/80 dark:border-slate-800/50 rounded-2xl overflow-hidden transition-all duration-300 hover:border-emerald-500/20">
                                            <button
                                                onClick={() => setIsOpen(!isOpen)}
                                                className="w-full flex items-center justify-between px-6 py-5 text-left group"
                                            >
                                                <div className="flex items-center gap-3.5">
                                                    <span className="flex-shrink-0 w-7 h-7 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold text-xs">F</span>
                                                    <h3 className="font-display font-bold text-slate-900 dark:text-white text-[18px] tracking-tight leading-snug m-0 group-hover:text-emerald-500 transition-colors">
                                                        {faq.q}
                                                    </h3>
                                                </div>
                                                <div className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-all duration-300 ${isOpen
                                                    ? 'bg-emerald-500 text-white rotate-180'
                                                    : 'bg-slate-100 dark:bg-slate-800/60 text-slate-400'
                                                    }`}>
                                                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                                                    </svg>
                                                </div>
                                            </button>
                                            <div className={`transition-all duration-300 ease-in-out overflow-hidden ${isOpen ? 'max-h-[300px] opacity-100' : 'max-h-0 opacity-0'}`}>
                                                <div className="px-6 pb-6 pt-2 border-t border-slate-100/50 dark:border-slate-800/50">
                                                    <div className="flex gap-3.5">
                                                        <span className="flex-shrink-0 w-7 h-7 rounded-lg bg-slate-100 dark:bg-slate-800/60 text-slate-400 dark:text-slate-500 flex items-center justify-center font-bold text-xs">A</span>
                                                        <p className="text-slate-500 dark:text-slate-400 leading-relaxed m-0 text-[16px]">
                                                            {faq.a}
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
        </div>
    );
}

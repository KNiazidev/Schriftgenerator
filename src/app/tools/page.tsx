import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Schrift Generator Tools – Uebersicht',
  description:
    'Alle kostenlosen Schrift-Tools: Fett, Kursiv, Schreibschrift, Instagram, TikTok, WhatsApp und ASCII Art. Stylischer Text in Sekunden.',
  path: '/tools',
  keywords: ['Schrift Generator Tools', 'Schriftarten Generator', 'Unicode Schrift'],
});

const toolsList = [
  {
    title: 'Schreibschrift Generator',
    description: 'Erstelle elegante Schreibschrift Texte',
    href: '/schreibschrift-generator',
    icon: '𝒮',
    color: 'from-violet-400 to-fuchsia-500',
    shadow: 'shadow-violet-500/20'
  },
  {
    title: 'Fett Schreiben Generator',
    description: 'Verwandle normalen Text in dicke, auffällige Buchstaben. Ideal für Instagram-Bio und Facebook-Posts.',
    href: '/fett-schreiben-generator',
    icon: '𝗕',
    color: 'from-blue-400 to-indigo-500',
    shadow: 'shadow-blue-500/20'
  },
  {
    title: 'Kursive Schrift Generator',
    description: 'Erstelle elegante kursive Texte. Perfekt für Zitate, Namen und stilvolle Social-Media-Beschreibungen.',
    href: '/kursiv-schrift-generator',
    icon: '𝑖',
    color: 'from-emerald-400 to-teal-500',
    shadow: 'shadow-emerald-500/20'
  },
  {
    title: 'ASCII Art Generator',
    description: 'Verwandle Bilder und Text in beeindruckende ASCII-Kunst für Discord, GitHub und Social Media.',
    href: '/tools/ascii-art-generator',
    icon: '░',
    color: 'from-cyan-400 to-emerald-500',
    shadow: 'shadow-cyan-500/20'
  },
  {
    title: 'Glitch Text Generator',
    description: 'Erstelle Zalgo, Cursed und Glitch Schrift online. Intensität einstellen, sofort kopieren.',
    href: '/tools/glitch-text-generator',
    icon: 'G̵',
    color: 'from-purple-500 to-cyan-500',
    shadow: 'shadow-purple-500/20'
  },
  {
    title: 'Graffiti Schrift Generator',
    description: 'Erstelle deinen Namen als Graffiti — als kopierbarer Text oder als downloadbares Bild.',
    href: '/tools/graffiti-schrift-generator',
    icon: 'G',
    color: 'from-orange-400 to-red-500',
    shadow: 'shadow-orange-500/20'
  }
];

export default function ToolsCategoryPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-slate-50 dark:bg-slate-950 pt-24 md:pt-32 pb-20">
        
        {/* Header Section */}
        <div className="container mx-auto px-4 md:px-6 max-w-6xl relative z-10 mb-16 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-emerald-600 dark:text-emerald-400 mb-6">
            Unsere Werkzeuge
          </span>
          <h1 className="text-4xl md:text-6xl font-black text-slate-900 dark:text-white tracking-tight mb-6">
            Alle Schrift Generator Tools
          </h1>
          <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto font-medium">
            Entdecke unsere Sammlung kostenloser Tools, mit denen du deinen Text für Social Media anpassen und hervorheben kannst.
          </p>
        </div>

        {/* Tools Grid Section */}
        <div className="container mx-auto px-4 md:px-6 max-w-6xl relative z-10">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {toolsList.map((tool, index) => (
              <Link 
                href={tool.href} 
                key={index}
                className="group flex flex-col bg-white dark:bg-slate-900 rounded-[2rem] p-8 border border-slate-200 dark:border-slate-800 shadow-xl shadow-slate-200/40 dark:shadow-none hover:-translate-y-2 transition-all duration-300 relative overflow-hidden"
              >
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${tool.color} opacity-5 dark:opacity-10 rounded-bl-[100px] transition-transform duration-500 group-hover:scale-150`} />
                
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl mb-6 bg-gradient-to-br ${tool.color} text-white shadow-lg ${tool.shadow} group-hover:scale-110 transition-transform duration-300 relative z-10 font-bold`}>
                  {tool.icon}
                </div>
                
                <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-3 tracking-tight relative z-10">
                  {tool.title}
                </h2>
                
                <p className="text-slate-600 dark:text-slate-400 font-medium leading-relaxed flex-grow relative z-10">
                  {tool.description}
                </p>
                
                <div className="mt-8 flex items-center text-emerald-600 dark:text-emerald-400 font-bold text-sm tracking-wide uppercase relative z-10 group-hover:text-emerald-500">
                  Jetzt ausprobieren
                  <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-20 text-center bg-slate-100 dark:bg-slate-900/50 rounded-3xl p-8 border border-slate-200 dark:border-slate-800">
             <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Fehlt dir ein Tool?</h3>
             <p className="text-slate-600 dark:text-slate-400">Schreib uns, und wir fügen es vielleicht bald hinzu.</p>
          </div>
        </div>

      </main>
      <Footer />
    </>
  );
}

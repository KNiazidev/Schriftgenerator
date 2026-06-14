'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header id="main-header" className="fixed top-4 left-0 right-0 z-50 flex justify-center px-4">
      <nav className={`w-full max-w-5xl rounded-2xl border transition-all duration-500 ${scrolled
        ? 'glass-premium shadow-xl shadow-black/5 dark:shadow-black/20 border-white/30 dark:border-white/[0.06]'
        : 'bg-white/40 dark:bg-slate-950/40 backdrop-blur-xl border-slate-200/40 dark:border-slate-800/30 shadow-lg shadow-black/[0.02]'
        }`}>
        <div className="container mx-auto px-5 max-w-7xl">
          <div className="flex justify-between items-center h-14 md:h-[60px]">
            {/* Logo */}
            <Link href="/" className="group flex items-center gap-2.5">
              <div className="relative w-8 h-8 bg-gradient-to-br from-emerald-400 via-green-500 to-teal-500 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/25 group-hover:shadow-emerald-500/40 group-hover:scale-110 transition-all duration-300">
                <span className="text-white font-black text-[10px] tracking-tight">SG</span>
                <div className="absolute inset-0 rounded-xl bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <span className="text-base md:text-lg font-display font-extrabold tracking-tight text-slate-900 dark:text-white">
                Schriftgenerator
              </span>
            </Link>

            {/* Links & Badge */}
            <div className="flex items-center gap-3 md:gap-6">
              <div className="hidden md:flex items-center gap-5 text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500 dark:text-slate-400">
                <Link href="/" className="hover:text-emerald-500 transition-colors duration-300 relative group/link py-1">
                  Home
                  <span className="absolute -bottom-0.5 left-0 w-0 h-[2px] bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full transition-all duration-300 group-hover/link:w-full" />
                </Link>
                <Link href="/instagram-schrift" className="hover:text-emerald-500 transition-colors duration-300 relative group/link py-1">
                  Instagram Schrift
                  <span className="absolute -bottom-0.5 left-0 w-0 h-[2px] bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full transition-all duration-300 group-hover/link:w-full" />
                </Link>
                <Link href="/tiktok-schriftarten" className="hover:text-emerald-500 transition-colors duration-300 relative group/link py-1">
                  TikTok Schrift
                  <span className="absolute -bottom-0.5 left-0 w-0 h-[2px] bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full transition-all duration-300 group-hover/link:w-full" />
                </Link>
                <Link href="/whatsapp-schrift" className="hover:text-emerald-500 transition-colors duration-300 relative group/link py-1">
                  WhatsApp Schrift
                  <span className="absolute -bottom-0.5 left-0 w-0 h-[2px] bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full transition-all duration-300 group-hover/link:w-full" />
                </Link>
                <Link href="/fraktur-font" className="hover:text-emerald-500 transition-colors duration-300 relative group/link py-1">
                  Fraktur Font
                  <span className="absolute -bottom-0.5 left-0 w-0 h-[2px] bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full transition-all duration-300 group-hover/link:w-full" />
                </Link>
                <div className="relative group/dropdown flex items-center h-full">
                  <Link href="/tools" className="hover:text-emerald-500 transition-colors duration-300 relative group/link py-2 -my-1">
                    Tools
                    <span className="absolute bottom-1 left-0 w-0 h-[2px] bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full transition-all duration-300 group-hover/link:w-full" />
                  </Link>
                  <div className="absolute top-[calc(100%-4px)] left-1/2 -translate-x-1/2 opacity-0 invisible group-hover/dropdown:opacity-100 group-hover/dropdown:visible transition-all duration-300 z-50 pt-2">
                    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-xl shadow-black/5 dark:shadow-black/20 p-1.5 flex flex-col w-48">
                      <Link href="/schreibschrift-generator" className="px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500 dark:text-slate-400 hover:text-emerald-500 hover:bg-slate-50 dark:hover:bg-slate-800/50 rounded-lg transition-colors">
                        Schreibschrift
                      </Link>
                      <Link href="/fett-schreiben-generator" className="px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500 dark:text-slate-400 hover:text-emerald-500 hover:bg-slate-50 dark:hover:bg-slate-800/50 rounded-lg transition-colors">
                        Fette Schrift
                      </Link>
                      <Link href="/kursiv-schrift-generator" className="px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500 dark:text-slate-400 hover:text-emerald-500 hover:bg-slate-50 dark:hover:bg-slate-800/50 rounded-lg transition-colors">
                        Kursive Schrift
                      </Link>
                      <Link href="/tools/ascii-art-generator" className="px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500 dark:text-slate-400 hover:text-emerald-500 hover:bg-slate-50 dark:hover:bg-slate-800/50 rounded-lg transition-colors">
                        ASCII Art
                      </Link>
                      <Link href="/tools/glitch-text-generator" className="px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500 dark:text-slate-400 hover:text-emerald-500 hover:bg-slate-50 dark:hover:bg-slate-800/50 rounded-lg transition-colors">
                        Glitch Text
                      </Link>
                      <Link href="/tools/graffiti-schrift-generator" className="px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-500 dark:text-slate-400 hover:text-emerald-500 hover:bg-slate-50 dark:hover:bg-slate-800/50 rounded-lg transition-colors">
                        Graffiti Schrift
                      </Link>
                    </div>
                  </div>
                </div>
                <Link href="/blog" className="hover:text-emerald-500 transition-colors duration-300 relative group/link py-1">
                  Blog
                  <span className="absolute -bottom-0.5 left-0 w-0 h-[2px] bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full transition-all duration-300 group-hover/link:w-full" />
                </Link>
                <Link href="/kontakt" className="hover:text-emerald-500 transition-colors duration-300 relative group/link py-1">
                  Kontakt
                  <span className="absolute -bottom-0.5 left-0 w-0 h-[2px] bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full transition-all duration-300 group-hover/link:w-full" />
                </Link>

              </div>


              {/* Mobile Menu Button */}
              <button
                className="md:hidden p-2 text-slate-600 dark:text-slate-400 hover:text-emerald-500 transition-colors"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                aria-label="Open menu"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
                </svg>
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMounted && isMenuOpen && (
            <div className="md:hidden pt-3 pb-5 border-t border-slate-200/50 dark:border-slate-800/50 animate-fade-in">
              <div className="flex flex-col gap-0.5 px-1">
                <Link
                  href="/"
                  className="group flex items-center gap-3 px-4 py-3 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-emerald-50/80 dark:hover:bg-emerald-500/10 hover:text-emerald-600 dark:hover:text-emerald-400 rounded-xl transition-all [-webkit-tap-highlight-color:transparent]"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <svg className="w-4 h-4 text-slate-400 group-hover:text-emerald-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                  </svg>
                  <span>Home</span>
                </Link>

                <Link
                  href="/instagram-schrift"
                  className="group flex items-center gap-3 px-4 py-3 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-emerald-50/80 dark:hover:bg-emerald-500/10 hover:text-emerald-600 dark:hover:text-emerald-400 rounded-xl transition-all [-webkit-tap-highlight-color:transparent]"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <svg className="w-4 h-4 text-slate-400 group-hover:text-emerald-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>Instagram Schrift</span>
                </Link>

                <Link
                  href="/tiktok-schriftarten"
                  className="group flex items-center gap-3 px-4 py-3 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-emerald-50/80 dark:hover:bg-emerald-500/10 hover:text-emerald-600 dark:hover:text-emerald-400 rounded-xl transition-all [-webkit-tap-highlight-color:transparent]"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <svg className="w-4 h-4 text-slate-400 group-hover:text-emerald-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                  <span>TikTok Schrift</span>
                </Link>

                <Link
                  href="/whatsapp-schrift"
                  className="group flex items-center gap-3 px-4 py-3 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-emerald-50/80 dark:hover:bg-emerald-500/10 hover:text-emerald-600 dark:hover:text-emerald-400 rounded-xl transition-all [-webkit-tap-highlight-color:transparent]"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <svg className="w-4 h-4 text-slate-400 group-hover:text-emerald-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                  <span>WhatsApp Schrift</span>
                </Link>

                <Link
                  href="/fraktur-font"
                  className="group flex items-center gap-3 px-4 py-3 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-emerald-50/80 dark:hover:bg-emerald-500/10 hover:text-emerald-600 dark:hover:text-emerald-400 rounded-xl transition-all [-webkit-tap-highlight-color:transparent]"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <svg className="w-4 h-4 text-slate-400 group-hover:text-emerald-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                  <span>Fraktur Font</span>
                </Link>

                <div className="flex flex-col">
                  <Link
                    href="/tools"
                    className="group flex items-center gap-3 px-4 py-3 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-emerald-50/80 dark:hover:bg-emerald-500/10 hover:text-emerald-600 dark:hover:text-emerald-400 rounded-xl transition-all [-webkit-tap-highlight-color:transparent]"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <svg className="w-4 h-4 text-slate-400 group-hover:text-emerald-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                    </svg>
                    <span>Tools</span>
                  </Link>

                  <div className="pl-11 pr-4 pb-2 flex flex-col gap-1">
                    <Link
                      href="/schreibschrift-generator"
                      className="group flex items-center gap-3 px-3 py-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-emerald-50/50 dark:hover:bg-emerald-500/5 hover:text-emerald-600 dark:hover:text-emerald-400 rounded-lg transition-all [-webkit-tap-highlight-color:transparent]"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-500/50 group-hover:bg-emerald-500 transition-colors" />
                      <span>Schreibschrift</span>
                    </Link>
                    <Link
                      href="/fett-schreiben-generator"
                      className="group flex items-center gap-3 px-3 py-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-emerald-50/50 dark:hover:bg-emerald-500/5 hover:text-emerald-600 dark:hover:text-emerald-400 rounded-lg transition-all [-webkit-tap-highlight-color:transparent]"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-500/50 group-hover:bg-emerald-500 transition-colors" />
                      <span>Fette Schrift</span>
                    </Link>
                    <Link
                      href="/kursiv-schrift-generator"
                      className="group flex items-center gap-3 px-3 py-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-emerald-50/50 dark:hover:bg-emerald-500/5 hover:text-emerald-600 dark:hover:text-emerald-400 rounded-lg transition-all [-webkit-tap-highlight-color:transparent]"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-500/50 group-hover:bg-emerald-500 transition-colors" />
                      <span>Kursive Schrift</span>
                    </Link>
                    <Link
                      href="/tools/ascii-art-generator"
                      className="group flex items-center gap-3 px-3 py-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-emerald-50/50 dark:hover:bg-emerald-500/5 hover:text-emerald-600 dark:hover:text-emerald-400 rounded-lg transition-all [-webkit-tap-highlight-color:transparent]"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-500/50 group-hover:bg-emerald-500 transition-colors" />
                      <span>ASCII Art</span>
                    </Link>
                    <Link
                      href="/tools/glitch-text-generator"
                      className="group flex items-center gap-3 px-3 py-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-emerald-50/50 dark:hover:bg-emerald-500/5 hover:text-emerald-600 dark:hover:text-emerald-400 rounded-lg transition-all [-webkit-tap-highlight-color:transparent]"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-500/50 group-hover:bg-emerald-500 transition-colors" />
                      <span>Glitch Text</span>
                    </Link>
                    <Link
                      href="/tools/graffiti-schrift-generator"
                      className="group flex items-center gap-3 px-3 py-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:bg-emerald-50/50 dark:hover:bg-emerald-500/5 hover:text-emerald-600 dark:hover:text-emerald-400 rounded-lg transition-all [-webkit-tap-highlight-color:transparent]"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-500/50 group-hover:bg-emerald-500 transition-colors" />
                      <span>Graffiti Schrift</span>
                    </Link>
                  </div>
                </div>

                <Link
                  href="/blog"
                  className="group flex items-center gap-3 px-4 py-3 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-emerald-50/80 dark:hover:bg-emerald-500/10 hover:text-emerald-600 dark:hover:text-emerald-400 rounded-xl transition-all [-webkit-tap-highlight-color:transparent]"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <svg className="w-4 h-4 text-slate-400 group-hover:text-emerald-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                  </svg>
                  <span>Blog</span>
                </Link>

                <Link
                  href="/kontakt"
                  className="group flex items-center gap-3 px-4 py-3 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-emerald-50/80 dark:hover:bg-emerald-500/10 hover:text-emerald-600 dark:hover:text-emerald-400 rounded-xl transition-all [-webkit-tap-highlight-color:transparent]"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <svg className="w-4 h-4 text-slate-400 group-hover:text-emerald-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span>Kontakt</span>
                </Link>

                <div className="h-px bg-slate-100 dark:bg-slate-800 my-2 mx-4" />



                <Link
                  href="/datenschutz"
                  className="group flex items-center gap-3 px-4 py-3 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-emerald-50/80 dark:hover:bg-emerald-500/10 hover:text-emerald-600 dark:hover:text-emerald-400 rounded-xl transition-all [-webkit-tap-highlight-color:transparent]"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <svg className="w-4 h-4 text-slate-400 group-hover:text-emerald-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                  <span>Datenschutz</span>
                </Link>


              </div>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}

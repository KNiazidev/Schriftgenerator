import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Link from 'next/link';

import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
    title: 'Blog | SchriftenPro – Tipps & Anleitungen',
    description:
        'Artikel und Tutorials zu Schriftarten, Social-Media-Branding und Online-Textgestaltung. Praxis-Tipps fuer Instagram, TikTok und WhatsApp.',
    path: '/blog',
});

const blogPosts = [
    {
        title: '5 Wege, Text online kostenlos zu stylen – Welcher ist der beste?',
        excerpt: 'Willst du deinen Text online kostenlos stylen? Hier sind 5 echte Methoden – mit Vor- und Nachteilen und einem klaren Gewinner.',
        href: '/blog/text-online-kostenlos-stylen',
        date: '8. März 2026',
        image: '/blog-assets/style-text-online-feature.png'
    },
    {
        title: 'Schriftart online kostenlos ändern – Ohne App & Download',
        excerpt: 'Möchtest du deine Schriftart online kostenlos ändern? Keine App. Kein Download. Öffne einfach deinen Browser, gib deinen Text ein, wähle einen Stil und kopiere ihn.',
        href: '/blog/schriftart-online-kostenlos-aendern',
        date: '8. März 2026',
        image: '/blog-assets/change-font-online-feature.png'
    },
    {
        title: 'So wandelst du Text online in coole Schriftarten um – Schritt für Schritt',
        excerpt: 'Erfahre, wie du normalen Text in stylische Schriftarten für Instagram, TikTok und Discord umwandelst.',
        href: '/blog/text-in-schriftart-umwandeln',
        date: '8. März 2026',
        image: '/blog-assets/feature-font-converter.png'
    }
];

export default function BlogListingPage() {
    return (
        <>
            <Header />
            <main className="min-h-screen bg-slate-50 dark:bg-slate-950 pt-24 pb-16">
                <div className="container mx-auto px-4 max-w-6xl">
                    <div className="mb-12 text-center">
                        <h1 className="text-3xl md:text-5xl font-black text-slate-900 dark:text-white mb-4">
                            Schriftgenerator <span className="text-emerald-500">Blog</span>
                        </h1>
                        <p className="text-lg text-slate-600 dark:text-slate-400 font-light">
                            Tipps and tutorials to make your social media presence stand out.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {blogPosts.map((post, i) => (
                            <Link
                                href={post.href}
                                key={i}
                                className="group bg-white dark:bg-slate-900 rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl hover:shadow-emerald-500/10 hover:-translate-y-1 transition-all duration-300"
                            >
                                <div className="aspect-video overflow-hidden">
                                    <img
                                        src={post.image}
                                        alt={post.title}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                </div>
                                <div className="p-6">
                                    <div className="text-xs font-bold text-emerald-500 uppercase tracking-widest mb-2">
                                        {post.date}
                                    </div>
                                    <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-emerald-500 transition-colors">
                                        {post.title}
                                    </h2>
                                    <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed mb-4">
                                        {post.excerpt}
                                    </p>
                                    <div className="flex items-center gap-2 text-emerald-500 font-bold text-sm">
                                        Read More
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                        </svg>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}

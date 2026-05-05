import type { Metadata } from 'next';
import FrakturFontClient from '@/components/FrakturFontClient';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
    title: 'Kostenloser Fraktur Font Generator — Gotische Schrift Kopieren & Einfügen',
    description: 'Verwenden Sie unseren kostenlosen Fraktur Font Generator, um normalen Text in wunderschöne gotische Buchstaben zu verwandeln. Kopieren und fügen Sie Fraktur-Text für Instagram, Discord oder Gaming ein.',
    keywords: [
        'fraktur font generator',
        'fraktur text generator',
        'gotische schrift generator',
        'blackletter font online',
        'fraktur kopieren einfügen',
        'altdeutsche schrift generator',
        'fraktur unicode',
        'fraktur schrift für Instagram',
        'fraktur schrift für Discord',
        'fraktur font kostenlos',
        'gotischer text kopieren einfügen',
        'blackletter text generator',
    ],
    openGraph: {
        title: 'Kostenloser Fraktur Font Generator — Gotische Schrift Kopieren & Einfügen',
        description: 'Verwenden Sie unseren kostenlosen Fraktur Font Generator, um normalen Text in wunderschöne gotische Buchstaben zu verwandeln. Kopieren und fügen Sie Fraktur-Text für Instagram, Discord oder Gaming ein.',
        type: 'website',
        locale: 'de_DE',
    },
    alternates: {
        canonical: '/fraktur-font',
    },
};

const frakturFaqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
        {
            '@type': 'Question',
            name: 'Was ist ein Fraktur Font Generator?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Es ist ein kostenloses Online-Tool, das normalen Text in Fraktur-Buchstaben umwandelt. Sie können die atemberaubenden Ergebnisse einfach kopieren und überall einfügen, wo Sie möchten.',
            },
        },
        {
            '@type': 'Question',
            name: 'Wie funktioniert der Fraktur Font Generator?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Das Tool ersetzt Ihre Tastaturbuchstaben sofort durch passende Unicode-Symbole. Daher behält der Text seinen einzigartigen Stil, ohne dass komplexe Schriftart-Downloads erforderlich sind.',
            },
        },
        {
            '@type': 'Question',
            name: 'Wo kann ich Fraktur-Text verwenden?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Sie können den Text perfekt auf Instagram, Discord, TikTok und WhatsApp verwenden. Er funktioniert auch einwandfrei in grundlegenden Textdokumenten und kompetitiven Online-Multiplayer-Spielen.',
            },
        },
        {
            '@type': 'Question',
            name: 'Was ist der Unterschied zwischen Fraktur und gotischen Schriftarten?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Blackletter oder Gotisch ist die breite historische Familie alter mittelalterlicher Schriften. Fraktur hingegen ist ein hochspezifischer deutscher Stil mit scharfen, gebrochenen Linien.',
            },
        },
        {
            '@type': 'Question',
            name: 'Ist die Nutzung der Fraktur-Schrift kostenlos?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Ja, unser Tool für kostenlose Fraktur-Schriften ist für jeden absolut kostenlos. Sie können unbegrenzt Text generieren und kopieren, ohne jemals auf versteckte Gebühren zu stoßen.',
            },
        },
        {
            '@type': 'Question',
            name: 'Kann ich Fraktur-Schriftarten auf Instagram verwenden?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Ja, Sie können den kopierten Text ganz einfach direkt in Ihre Instagram-Bio einfügen. Die speziellen Fraktur-Unicode-Symbole werden sowohl auf iOS- als auch auf Android-Geräten immer perfekt angezeigt.',
            },
        },
        {
            '@type': 'Question',
            name: 'Was ist die Geschichte der Fraktur-Schrift?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Fraktur entstand im wunderschönen Deutschland des 16. Jahrhunderts für wichtige königliche Druckprojekte. Sie blieb mehrere Jahrhunderte lang die wichtigste deutsche Schriftart, bevor moderne Schriftarten auftauchten.',
            },
        },
    ],
};

export default function FrakturFontPage() {
    return (
        <>
            <Header />
            <main className="min-h-screen bg-transparent pt-20 md:pt-24">
                <FrakturFontClient />

                {/* Structured Data for SEO */}
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify({
                            '@context': 'https://schema.org',
                            '@type': 'WebApplication',
                            name: 'Fraktur Font Generator',
                            description: 'Verwenden Sie unseren kostenlosen Fraktur Font Generator, um normalen Text in wunderschöne gotische Buchstaben zu verwandeln. Kopieren und fügen Sie Fraktur-Text für Instagram, Discord oder Gaming ein.',
                            applicationCategory: 'UtilitiesApplication',
                            operatingSystem: 'All',
                            offers: {
                                '@type': 'Offer',
                                price: '0',
                                priceCurrency: 'EUR',
                            },
                            inLanguage: 'de',
                        }),
                    }}
                />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(frakturFaqSchema) }}
                />

            </main>
            <Footer />
        </>
    );
}

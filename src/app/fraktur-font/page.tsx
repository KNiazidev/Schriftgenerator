import type { Metadata } from 'next';
import FrakturFontClient from '@/components/FrakturFontClient';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
    title: 'Fraktur Schrift Generator | Text in gotische Blackletter-Schrift umwandeln',
    description: 'Entdecke Frakturtext und gotische Schriftstile. Erstelle einzigartige Nachrichten, Profile und Benutzernamen mit mittelalterlich inspirierten Unicode-Zeichen sofort.',
    keywords: [
        'Fraktur Schrift',
        'Fraktur Schrift Generator',
        'Gotische Schrift Generator',
        'Blackletter Schrift',
        'Altdeutsche Schrift',
        'Fraktur Text',
        'Fraktur Unicode',
        'Mittelalterliche Schrift Generator',
        'Fraktur kopieren einfügen',
        'Gotischer Text Generator',
    ],
    openGraph: {
        title: 'Fraktur Schrift Generator | Gotischer Blackletter Text Konverter',
        description: 'Verwandle normalen Text in schöne Fraktur-, Gotik- und mittelalterliche Unicode-Stile. Kostenlos, sofort, kein Download nötig.',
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
            name: 'Was macht Frakturschriften anders als andere Blackletter-Schriften?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Frakturschriften sind einzigartig durch ihre kunstvollen Buchstabenformen, scharfen Striche und historische gotische Ästhetik, die sie von Standard-Blackletter-Schriften wie Textura oder Schwabacher unterscheiden.',
            },
        },
        {
            '@type': 'Question',
            name: 'Kann ich Frakturtext auf Social-Media-Plattformen wie Instagram oder TikTok verwenden?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Ja, du kannst Frakturtext in Social-Media-Beiträge, Profile und Bildunterschriften auf Plattformen wie Instagram, TikTok, Facebook oder YouTube einbauen und so deine Inhalte visuell hervorstechen lassen.',
            },
        },
        {
            '@type': 'Question',
            name: 'Gibt es kostenlose Möglichkeiten, Frakturschriften für meine Projekte zu nutzen?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Absolut, es gibt kostenlose Frakturschrift-Sammlungen, die du herunterladen und für Vintage-inspirierte soziale Projekte, künstlerische Kreationen oder dekorative Elemente ohne Kosten nutzen kannst.',
            },
        },
        {
            '@type': 'Question',
            name: 'Unterstützen Frakturschriften Sonderzeichen wie Eszett, Umlaute oder langes s?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Ja, viele Frakturschriften umfassen das ISO-Basislateinische Alphabet, Eszett (ß), langes s (ſ), Vokale mit Umlauten und historische Ligaturen für akkurate und traditionelle Blackletter-Typografie.',
            },
        },
        {
            '@type': 'Question',
            name: 'Kann ich die Fraktur-Gotische Schrift für professionelle Designprojekte verwenden?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Definitiv. Die Fraktur-Gotische Schrift ist ideal für auffällige Überschriften, künstlerische Designs und Social-Media-Inhalte und verleiht deinen Projekten einen einzigartigen und historischen Charme.',
            },
        },
        {
            '@type': 'Question',
            name: 'Gibt es historische Regeln, die ich bei der Verwendung von Frakturschriften beachten sollte?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Ja, einige Frakturvarianten enthalten r rotunda, gestrichene Buchstaben und palatalisierte Konsonanten, mit Regeln für Majuskeln (I, J) und Minuskeln (i, j). Das Verständnis dieser Details kann die historische Genauigkeit deiner Typografie wahren.',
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
                            name: 'Fraktur Schrift Generator',
                            description: 'Verwandle normalen Text sofort in Fraktur-, Gotik- und altdeutsche Blackletter-Unicode-Stile.',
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

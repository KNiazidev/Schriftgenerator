import type { Metadata } from 'next';
import TikTokSchriftClient from '@/components/TikTokSchriftClient';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
    title: 'TikTok Schriftarten Generator | Stylische Schriften kopieren & einfügen',
    description: 'Erstelle coole TikTok-Schriftarten für Bio, Benutzername und Videos. Über 25 Schriftstile zum sofort Kopieren und Einfügen. Kostenlos & ohne Anmeldung.',
    keywords: [
        'TikTok Schriftarten',
        'TikTok Schrift',
        'TikTok Bio Schrift',
        'coole TikTok Schrift',
        'TikTok Schrift kopieren',
        'TikTok Schriftgenerator',
        'TikTok Name Schrift',
        'TikTok Benutzername Schrift',
        'ästhetische TikTok Schrift',
        'stylische TikTok Schriftarten'
    ],
    openGraph: {
        title: 'TikTok Schriftarten Generator | Stylische Schriften kopieren & einfügen',
        description: 'Erstelle coole TikTok-Schriftarten für Bio, Benutzername und Videos. Kostenlos & einfach zu nutzen.',
        type: 'website',
        locale: 'de_DE',
    },
    alternates: {
        canonical: '/tiktok-schriftarten',
    },
};

const tiktokFaqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
        {
            '@type': 'Question',
            name: '1. Was ist ein TikTok-Schriftgenerator?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Ein TikTok-Schriftgenerator ist ein Online-Tool, das deinen normalen Text mithilfe von Unicode-Zeichen in stylische TikTok-Schriften umwandelt. Er hilft dir dabei, schicken Text für deine TikTok-Bio, deinen Benutzernamen, Spitznamen, deine Bildunterschrift und sogar Videotitel zu erstellen, ohne dass ein Download oder Programmierung erforderlich ist.',
            },
        },
        {
            '@type': 'Question',
            name: '2. Wie verwende ich den TikTok-Schriftgenerator?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Gib einfach deinen Text in das Eingabefeld (erstes Textfeld) ein, durchsuche die verschiedenen Schriftstile, die sofort generiert werden, klicke auf den Stil, der dir gefällt, und er wird automatisch in deine Zwischenablage kopiert. Füge ihn dann in dein TikTok-Profil, Bio-Textfeld, Namens- oder Bildunterschriftenbereich ein und speichere die Änderungen.',
            },
        },
        {
            '@type': 'Question',
            name: '3. Wo kann ich diese TikTok-Schriften verwenden?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Du kannst sie auf deinem TikTok-Account verwenden, um deinen Handle, deine Bio oder Video-Beschreibung zu transformieren. Da das Tool mit Unicode arbeitet, kannst du es auch auf Instagram, Facebook, Twitter (X), Tumblr, Discord, Reddit und anderen Social-Media-Plattformen oder Foren verwenden.',
            },
        },
        {
            '@type': 'Question',
            name: '4. Können TikTok-Schriften meinem Account helfen, viral zu gehen?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Stylische Schriften allein machen dein Video vielleicht nicht viral, aber sie helfen dir dabei, bemerkt zu werden und die Aufmerksamkeit der Leute zu erregen. Eine einzigartige Schriftart, die zu deiner Persönlichkeit und Nische passt, kann dir helfen, dich von der Masse abzuheben.',
            },
        },
        {
            '@type': 'Question',
            name: '5. Muss ich etwas herunterladen oder mich registrieren, um das Tool zu nutzen?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Nein, das Tool ist kostenlos und einfach zu bedienen. Es ist kein Download oder eine Registrierung erforderlich, und es funktioniert reibungslos auf sowohl mobilen als auch Desktop-Geräten.',
            },
        },
        {
            '@type': 'Question',
            name: '6. Welche Schriftstile sind verfügbar?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Du kannst aus mehreren Stilen wählen, wie kursiv, fett, ästhetisch, Glitch, gruselig und winzigem Text. Diese Stile können mit einem Klick kopiert und überall eingefügt werden, wo du möchtest.',
            },
        },
        {
            '@type': 'Question',
            name: '7. Warum funktionieren diese Schriften auf verschiedenen Plattformen?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Der Generator wandelt deine normalen Alphabet-Zeichen in Unicode-Zeichen um. Da die meisten Geräte und Plattformen Unicode unterstützen, wird der schicke Text fast überall korrekt angezeigt.',
            },
        },
    ],
};

export default function TikTokSchriftartenPage() {
    return (
        <>
            <Header />
            <main className="min-h-screen bg-slate-50 dark:bg-slate-950 pt-20 md:pt-24">
                <TikTokSchriftClient />

                {/* Structured Data for SEO */}
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify({
                            '@context': 'https://schema.org',
                            '@type': 'WebApplication',
                            name: 'TikTok Schriftarten Generator',
                            description: 'Erstelle coole TikTok-Schriftarten für Bio, Benutzername und Videos.',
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
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(tiktokFaqSchema) }}
                />
            </main>
            <Footer />
        </>
    );
}

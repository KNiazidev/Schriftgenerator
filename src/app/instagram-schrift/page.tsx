import type { Metadata } from 'next';
import InstagramSchriftClient from '@/components/InstagramSchriftClient';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
    title: 'Instagram Schrift Generator – Coole Schriften kopieren | SchriftenPro',
    description: 'Erstelle einzigartige Instagram Schriften fuer Bio, Captions & Stories. 200+ Stile - kursiv, fett, aesthetisch. Kostenlos & sofort.',
    keywords: [
        'Instagram Schrift',
        'Instagram Bio Schrift',
        'coole Instagram Schrift',
        'Instagram Schrift kopieren',
        'Instagram Schriftarten',
        'Instagram Schriftgenerator',
        'Instagram Name Schrift',
        'Instagram Caption Schrift',
        'ästhetische Instagram Schrift',
        'Instagram Story Schrift'
    ],
    openGraph: {
        title: 'Instagram Schrift Generator – Coole Schriften kopieren | SchriftenPro',
        description: 'Erstelle einzigartige Instagram Schriften fuer Bio, Captions & Stories. 200+ Stile - kursiv, fett, aesthetisch. Kostenlos & sofort.',
        type: 'website',
        locale: 'de_DE',
    },
    alternates: {
        canonical: '/instagram-schrift',
    },
};

const instagramFaqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
        {
            '@type': 'Question',
            name: 'Was ist ein Instagram Schriftgenerator?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Ein Instagram Schriftgenerator ist ein Online-Tool, das normalen Text in stilvolle und ausgefallene Schriften umwandelt. Diese Schriften können kopiert und in deine Instagram-Bio, Bildunterschriften, Kommentare oder deinen Profilnamen eingefügt werden, um dein Konto hervorzuheben.',
            },
        },
        {
            '@type': 'Question',
            name: 'Wie funktioniert ein Instagram Schriftgenerator?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Ein Instagram Schriftgenerator verwendet spezielle Unicode-Zeichen, um stilvolle Texte zu erstellen. Wenn du deinen Text in das Tool eingibst, wird er automatisch in verschiedene Schriftarten umgewandelt, die auf Instagram und anderen Plattformen funktionieren.',
            },
        },
        {
            '@type': 'Question',
            name: 'Ist der Instagram Schriftgenerator kostenlos?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Die meisten Instagram Schriftgeneratoren sind völlig kostenlos. Du kannst unbegrenzt stylische Texte erstellen, ohne zu bezahlen oder dich anzumelden.',
            },
        },
        {
            '@type': 'Question',
            name: 'Kann ich die generierten Schriften in meine Instagram-Bio einfügen?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Ja, du kannst die generierte Schrift einfach kopieren und direkt in deine Instagram-Bio, Bildunterschriften, Kommentare oder deinen Profilnamen einfügen.',
            },
        },
        {
            '@type': 'Question',
            name: 'Funktionieren Instagram-Schriften in Bildunterschriften und Kommentaren?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Ja, ausgefallene Instagram-Schriften funktionieren in Bios, Bildunterschriften, Kommentaren und sogar Direktnachrichten, solange die Plattform Unicode-Zeichen unterstützt.',
            },
        },
        {
            '@type': 'Question',
            name: 'Warum werden einige Instagram-Schriften nicht richtig angezeigt?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Einige Schriften werden möglicherweise auf bestimmten Geräten nicht korrekt angezeigt, da sie auf Unicode-Symbolen basieren. Ältere Geräte oder Apps unterstützen möglicherweise nicht alle Zeichen.',
            },
        },
        {
            '@type': 'Question',
            name: 'Ist die Nutzung eines Instagram Schriftgenerators sicher?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Ja, die Nutzung eines Instagram Schriftgenerators ist sicher. Er wandelt nur Text in Unicode-Zeichen um und erfordert kein Passwort oder persönliche Informationen.',
            },
        },
        {
            '@type': 'Question',
            name: 'Kann ich Instagram-Schriften auf anderen Plattformen verwenden?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Ja, du kannst die generierten Schriften auf TikTok, Facebook, Twitter, WhatsApp und vielen anderen Social-Media-Plattformen verwenden, die Unicode-Text unterstützen.',
            },
        },
        {
            '@type': 'Question',
            name: 'Beeinflussen ausgefallene Instagram-Schriften die Reichweite?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Instagram-Schriften beeinflussen den Algorithmus nicht direkt. Stilvolle Texte können jedoch Aufmerksamkeit erregen, das Profilerscheinungsbild verbessern und das Engagement der Nutzer steigern.',
            },
        },
        {
            '@type': 'Question',
            name: 'Gibt es ein Zeichenlimit für Instagram-Bio-Schriften?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Ja, Instagram erlaubt bis zu 150 Zeichen in der Bio. Ausgefallene Schriften zählen als normale Zeichen, stelle also sicher, dass dein Text innerhalb des Limits bleibt.',
            },
        },
        {
            '@type': 'Question',
            name: 'Warum sehen Instagram-Schriften auf verschiedenen Geräten unterschiedlich aus?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Verschiedene Geräte und Betriebssysteme zeigen Unicode-Zeichen unterschiedlich an. Deshalb können einige Schriften auf Android, iPhone oder Desktop leicht anders aussehen.',
            },
        },
        {
            '@type': 'Question',
            name: 'Muss ich eine App herunterladen, um Instagram-Schriften zu erstellen?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Nein, die meisten Instagram Schriftgeneratoren sind webbasierte Tools. Du kannst sie direkt in deinem Browser nutzen, ohne eine App herunterzuladen.',
            },
        },
    ],
};

export default function InstagramSchriftPage() {
    return (
        <>
            <Header />
            <main className="min-h-screen bg-transparent pt-20 md:pt-24">
                <InstagramSchriftClient />

                {/* Structured Data for SEO */}
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify({
                            '@context': 'https://schema.org',
                            '@type': 'WebApplication',
                            name: 'Instagram Schrift Generator',
                            description: 'Kostenloser Instagram Schrift Generator für stylische Bios, Namen und Captions',
                            url: 'https://schriftenpro.de/instagram-schrift',
                            applicationCategory: 'UtilityApplication',
                            operatingSystem: 'Any',
                            offers: {
                                '@type': 'Offer',
                                price: '0',
                                priceCurrency: 'EUR',
                            },
                            inLanguage: 'de-DE',
                        }),
                    }}
                />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(instagramFaqSchema) }}
                />
            </main>
            <Footer />
        </>
    );
}

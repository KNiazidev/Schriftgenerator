import type { Metadata } from 'next';
import WhatsAppSchriftClient from '@/components/WhatsAppSchriftClient';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
    title: 'WhatsApp Schrift Generator | Stylische Schriften für WhatsApp',
    description: 'Kostenloser WhatsApp Schrift Generator: Wandle deinen Text sofort in über 20 stylische Unicode-Schriftarten um. Perfekt für WhatsApp Chats, Status & Bio. Einfach kopieren & einfügen!',
    keywords: [
        'WhatsApp Schrift',
        'WhatsApp Schriftarten',
        'WhatsApp Schrift Generator',
        'WhatsApp Text Schrift',
        'WhatsApp Bio Schrift',
        'WhatsApp Status Schrift',
        'coole WhatsApp Schrift',
        'WhatsApp Schrift kopieren',
        'stylische WhatsApp Schrift',
        'WhatsApp Sonderzeichen',
    ],
    openGraph: {
        title: 'WhatsApp Schrift Generator | Stylische Schriften kopieren & einfügen',
        description: 'Erstelle coole WhatsApp-Schriftarten für Chats, Status und Bio. Kostenlos & einfach zu nutzen.',
        type: 'website',
        locale: 'de_DE',
    },
    alternates: {
        canonical: '/whatsapp-schrift',
    },
};

const whatsappFaqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
        {
            '@type': 'Question',
            name: 'Kann ich die Schriftart in WhatsApp selbst ändern?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Nein, WhatsApp erlaubt es nicht, die Standardschriftart der App innerhalb der App zu ändern. Du kannst nur die integrierte Formatierung wie Fett, Kursiv oder Durchgestrichen verwenden oder externe Tools und Schriftgenerator-Seiten nutzen, um deinen Text zu stylen, bevor du ihn in WhatsApp kopierst/einfügst.',
            },
        },
        {
            '@type': 'Question',
            name: 'Wie kann ich die Schriftart für meine Nachrichten oder WhatsApp-Bio ändern?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Du kannst online WhatsApp-Schriftgenerator-Tools verwenden, die deinen normalen Text in stylische, Unicode-basierte Schriftarten (wie Schreibschrift, Fett, Bubble, Gotisch usw.) umwandeln, und diesen gestylten Text dann in deine WhatsApp-Nachrichten, deinen Status, deine Bio oder Gruppennamen kopieren/einfügen.',
            },
        },
        {
            '@type': 'Question',
            name: 'Sind diese gestylten Schriftarten sicher in der Anwendung?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Ja – die meisten Generatoren verwenden Unicode-Zeichen, und diese sind sicher und kompatibel mit WhatsApp auf Android, iPhone und im Web. Sie schaden weder deinem Konto noch deinem Gerät.',
            },
        },
        {
            '@type': 'Question',
            name: 'Wird die andere Person die gestylte Schriftart sehen?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Ja – wenn du gestylten Text von einem Schriftgenerator kopierst und in WhatsApp einfügst, sehen deine Kontakte denselben Stil, da Unicode-Zeichen auf den meisten Geräten unterstützt werden.',
            },
        },
        {
            '@type': 'Question',
            name: 'Kann ich diese Schriftarten im WhatsApp-Status, in Gruppennamen und Profilen verwenden?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Ja – stylische Schriftarten funktionieren in Statusmeldungen, Chat-Nachrichten, Gruppennamen und BIOS, solange sie Unicode-basiert und kompatibel sind.',
            },
        },
        {
            '@type': 'Question',
            name: 'Erfordern diese Tools einen Download oder eine Installation?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Die meisten sind webbasiert, sodass man einfach tippt, seinen Stil auswählt und kopiert – es ist keine Installation erforderlich.',
            },
        },
        {
            '@type': 'Question',
            name: 'Warum kann ich die WhatsApp-Schriftart nicht direkt in der App ändern?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'WhatsApp verwendet eine Standard-Systemschriftart und erlaubt keine interne Anpassung der Schriftarten – man kann nur externe Generatoren oder Formatierungs-Tricks verwenden, da WhatsApp selbst keine vollständige Schriftauswahl enthält.',
            },
        },
        {
            '@type': 'Question',
            name: 'Werden alle gestylten Schriftarten auf jedem Gerät immer korrekt angezeigt?',
            acceptedAnswer: {
                '@type': 'Answer',
                text: 'Nicht immer – einige sehr dekorative Stile oder seltene Unicode-Zeichen werden möglicherweise nicht auf allen Telefonen korrekt angezeigt. Die meisten grundlegenden Stile funktionieren jedoch einwandfrei.',
            },
        },
    ],
};

export default function WhatsAppSchriftPage() {
    return (
        <>
            <Header />
            <main className="min-h-screen bg-transparent pt-20 md:pt-24">
                <WhatsAppSchriftClient />

                {/* Structured Data for SEO */}
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify({
                            '@context': 'https://schema.org',
                            '@type': 'WebApplication',
                            name: 'WhatsApp Schrift Generator',
                            description: 'Erstelle coole WhatsApp-Schriftarten für Chats, Status und Bio.',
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
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(whatsappFaqSchema) }}
                />
            </main>
            <Footer />
        </>
    );
}

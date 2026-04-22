'use client';

import React, { useState } from 'react';

const FettContent: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const faqs = [
    {
      q: "Kann ich fetten Text auf Instagram nutzen?",
      a: "Ja. Kopiere den Text und füge ihn in Bio, Beiträge oder Kommentare ein."
    },
    {
      q: "Funktioniert fetter Text auf WhatsApp?",
      a: "Ja. Du kannst Unicode-fetten Text problemlos verwenden."
    },
    {
      q: "Warum funktioniert fetter Text überall?",
      a: "Weil er Unicode-Zeichen verwendet und keine echte Schriftformatierung ist."
    },
    {
      q: "Ist der Fett Schreiben Generator kostenlos?",
      a: "Ja, er ist komplett kostenlos."
    },
    {
      q: "Muss ich etwas installieren?",
      a: "Nein, alles funktioniert direkt im Browser."
    },
    {
      q: "Funktioniert das Tool auf dem Handy?",
      a: "Ja, es ist vollständig mobiloptimiert."
    },
    {
      q: "Funktioniert fetter Text überall?",
      a: "Er funktioniert auf den meisten Plattformen, aber nicht auf allen alten Geräten."
    }
  ];

  return (
    <>
      <style>{`
        .fett-content-wrapper {
          font-family: inherit;
          color: #e5e7eb;
          line-height: 1.7;
          padding: 40px 0;
          background: #0b1220; /* Dark background as requested */
        }
        .fett-content-wrapper .container {
          max-width: 900px;
          margin: auto;
          padding: 20px;
        }
        .fett-content-wrapper h1, .fett-content-wrapper h2, .fett-content-wrapper h3 {
          color: #ffffff;
          font-weight: 800;
          letter-spacing: -0.025em;
        }
        .fett-content-wrapper h1 {
          font-size: 36px;
          margin-bottom: 24px;
          line-height: 1.25;
        }
        .fett-content-wrapper h2 {
          margin-top: 48px;
          margin-bottom: 24px;
          font-size: 28px;
          border-left: 5px solid #10b981;
          padding-left: 16px;
          line-height: 1.3;
        }
        .fett-content-wrapper h3 {
          font-size: 20px;
          margin-top: 32px;
          margin-bottom: 12px;
          color: #f1f5f9;
        }
        .fett-content-wrapper p {
          margin-bottom: 20px;
          color: #94a3b8;
          font-size: 17px;
        }
        .fett-content-wrapper strong {
          color: #f8fafc;
        }
        .fett-content-wrapper .box {
          background: rgba(15, 23, 42, 0.6);
          border: 1px solid rgba(51, 65, 85, 0.5);
          padding: 24px;
          border-radius: 16px;
          margin: 24px 0;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
        }
        .fett-content-wrapper .box p {
          margin-bottom: 0;
          margin-top: 16px;
          font-weight: 600;
          color: #10b981;
        }
        .fett-content-wrapper .cta {
          background: linear-gradient(135deg, #10b981, #14b8a6);
          padding: 16px 24px;
          text-align: center;
          border-radius: 12px;
          font-weight: 800;
          font-size: 18px;
          margin-top: 40px;
          box-shadow: 0 10px 15px -3px rgba(16, 185, 129, 0.3);
          color: white;
          cursor: pointer;
          transition: transform 0.2s, box-shadow 0.2s;
        }
        .fett-content-wrapper .cta:hover {
          transform: translateY(-2px);
          box-shadow: 0 20px 25px -5px rgba(16, 185, 129, 0.4);
        }
        .fett-content-wrapper ul, .fett-content-wrapper ol {
          padding-left: 24px;
          color: #cbd5e1;
          font-size: 17px;
        }
        .fett-content-wrapper li {
          margin-bottom: 12px;
        }
        .fett-content-wrapper .faq {
          background: rgba(15, 23, 42, 0.4);
          border: 1px solid rgba(51, 65, 85, 0.5);
          border-radius: 12px;
          margin-top: 16px;
          overflow: hidden;
          transition: all 0.3s ease;
        }
        .fett-content-wrapper .faq-question {
          padding: 20px;
          cursor: pointer;
          display: flex;
          justify-content: space-between;
          align-items: center;
          background: rgba(30, 41, 59, 0.5);
          transition: background 0.2s;
        }
        .fett-content-wrapper .faq-question:hover {
          background: rgba(30, 41, 59, 0.8);
        }
        .fett-content-wrapper .faq-question h3 {
          margin: 0;
          font-size: 18px;
          color: #f8fafc;
        }
        .fett-content-wrapper .faq-icon {
          color: #10b981;
          font-weight: bold;
          font-size: 24px;
          line-height: 1;
          transition: transform 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .fett-content-wrapper .faq-answer {
          padding: 0 20px;
          color: #94a3b8;
          font-size: 16px;
          max-height: 0;
          overflow: hidden;
          opacity: 0;
          transition: max-height 0.3s ease, padding 0.3s ease, opacity 0.3s ease;
        }
        .fett-content-wrapper .faq.open .faq-answer {
          padding: 20px;
          max-height: 500px;
          opacity: 1;
          border-top: 1px solid rgba(51, 65, 85, 0.5);
        }
        .fett-content-wrapper .faq.open .faq-icon {
          transform: rotate(45deg);
        }
        .fett-content-wrapper .divider {
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(51, 65, 85, 0.8), transparent);
          margin: 40px 0;
        }
      `}</style>
      <div className="fett-content-wrapper">
        <div className="container">

          <h1>Fett Schreiben Generator – Bold Text Copy & Paste (Instagram & WhatsApp)</h1>

          <p>
            Die meisten Apps wie Instagram oder WhatsApp erlauben es nicht, Text einfach fett zu machen. Deine Nachrichten wirken oft langweilig und dein Profil fällt nicht auf. Ich hatte genau das gleiche Problem, als ich wichtige Wörter in meinen Beiträgen hervorheben wollte, aber nichts hat nativ funktioniert.
          </p>

          <p>
            Deshalb gibt es Tools wie diesen <strong>Fett Schreiben Generator</strong>. Nach dem Testen verschiedener Methoden habe ich festgestellt, dass Unicode-basierte Generatoren der schnellste und zuverlässigste Weg sind, um fetten Text zu erstellen, der auf allen Plattformen funktioniert.
          </p>

          <div className="divider"></div>

          <h2>Text eingeben und sofort fett erhalten</h2>

          <div className="box">
            <ul>
              <li>Live-Vorschau beim Tippen</li>
              <li>Ein-Klick-Kopieren</li>
              <li>Mehrere Fett-Stile</li>
              <li>100 % kostenlos und mobilfreundlich</li>
            </ul>
            <p>Kein Login. Kein Warten.</p>
          </div>

          <h2>So benutzt du den Fett Schreiben Generator</h2>

          <div className="box">
            <ol>
              <li>Gib deinen Text ein</li>
              <li>Sieh dir die fett formatierten Varianten an</li>
              <li>Kopiere deine Lieblingsversion</li>
              <li>Füge sie überall ein</li>
            </ol>
            <p>Das ist alles.</p>
          </div>

          <h2>Warum dieser Bold Text Generator besser ist</h2>

          <div className="box">
            <ul>
              <li>Sofortige Ergebnisse (kein Laden)</li>
              <li>Viele Schriftstile an einem Ort</li>
              <li>Funktioniert auf den meisten Plattformen</li>
              <li>Einfaches Kopieren und Einfügen</li>
              <li>Sauberes und einfaches Design</li>
            </ul>
            <p>Erstelle fetten Text in Sekunden ohne Aufwand.</p>
          </div>

          <h2>Fett Schreiben für Instagram, WhatsApp & mehr</h2>

          <h3>Instagram</h3>
          <p>Mache deine Bio auffälliger. Nutze fetten Text in Beiträgen und Kommentaren, um mehr Aufmerksamkeit zu bekommen.</p>

          <h3>WhatsApp</h3>
          <p>Hebe wichtige Wörter in Chats hervor. Sende stylische Nachrichten an deine Freunde.</p>

          <h3>Facebook</h3>
          <p>Mache deine Beiträge und Kommentare leichter sichtbar.</p>

          <h3>TikTok & Discord</h3>
          <p>Erstelle einzigartige Benutzernamen und auffälligen Text.</p>

          <h2>Beste Anwendungsfälle für fetten Text</h2>

          <div className="box">
            <ul>
              <li>Instagram Bios</li>
              <li>Social Media Captions</li>
              <li>Chat Nachrichten</li>
              <li>Überschriften und kurze Notizen</li>
              <li>Hervorhebung wichtiger Wörter</li>
            </ul>
            <p>Nutze fetten Text dort, wo du Aufmerksamkeit willst.</p>
          </div>

          <h2>Was ist ein Fett Schreiben Generator?</h2>

          <p>Ein <strong>Fett Schreiben Generator</strong> ist ein Online-Tool.</p>

          <p>Es wandelt normalen Text in fetten Text mit Unicode-Zeichen um.</p>

          <p>
            Diese Zeichen sehen aus wie echte Schriftarten, sind aber Symbole.<br />
            Deshalb funktionieren sie auf den meisten Plattformen.
          </p>

          <h2>Wie fetter Text funktioniert (einfach erklärt)</h2>

          <p>Normaler Text nutzt Standardbuchstaben.</p>

          <p>Dieses Tool ersetzt sie durch Unicode-Symbole, die fett aussehen.</p>

          <p>
            Beispiel:<br/>
            Normal: Hello<br/>
            Fett: 𝗛𝗲𝗹𝗹𝗼
          </p>

          <p>Das ist keine echte Schriftart, sondern ein visueller Trick.</p>

          <h2>Beliebte Fett Text Stile</h2>

          <div className="box">
            <ul>
              <li>Bold Serif</li>
              <li>Bold Sans</li>
              <li>Fancy Bold</li>
              <li>Double-Struck Bold</li>
              <li>Dekorative Stile</li>
            </ul>
            <p>Du bekommst mehrere Varianten gleichzeitig.</p>
          </div>

          <h2>Tipps für bessere Ergebnisse</h2>

          <div className="box">
            <ul>
              <li>Nur wichtige Wörter fett machen</li>
              <li>Kurze und klare Texte verwenden</li>
              <li>Nicht zu viel Fett verwenden</li>
              <li>Mit Emojis kombinieren</li>
            </ul>
          </div>

          <h2>Wann du fetten Text NICHT verwenden solltest</h2>

          <div className="box">
            <ul>
              <li>Keine langen Absätze</li>
              <li>Nicht für SEO-Titel</li>
              <li>Nicht für durchsuchbare Inhalte</li>
              <li>Einige alte Geräte unterstützen es nicht</li>
            </ul>
            <p>Nutze fetten Text nur dort, wo er wirklich sinnvoll ist.</p>
          </div>

          <h2>Ist dieses Tool sicher?</h2>

          <p>Ja, es ist sicher.</p>

          <ul>
            <li>Keine Speicherung von Daten</li>
            <li>Läuft direkt im Browser</li>
            <li>Kein Login erforderlich</li>
          </ul>

          <h2>Warum SchriftenPro?</h2>

          <div className="box">
            <ul>
              <li>Mobile-First Design</li>
              <li>Sofortige Performance</li>
              <li>Einfach zu bedienen</li>
              <li>Auf echten Plattformen getestet</li>
            </ul>
          </div>

          <h2>FAQ – Häufige Fragen</h2>

          <div className="faq-container">
            {faqs.map((faq, index) => (
              <div 
                key={index} 
                className={`faq ${openFaq === index ? 'open' : ''}`}
              >
                <div 
                  className="faq-question" 
                  onClick={() => toggleFaq(index)}
                >
                  <h3>{faq.q}</h3>
                  <div className="faq-icon">+</div>
                </div>
                <div className="faq-answer">
                  <p style={{ margin: 0 }}>{faq.a}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="cta" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            Jetzt starten und sofort fetten Text erstellen
          </div>

          <h2>Fazit</h2>

          <p>
            Aus meiner Erfahrung mit Text-Tools und Tests auf verschiedenen Plattformen funktionieren einfache und schnelle Tools immer am besten. Nutzer wollen sofortige Ergebnisse, und dieser Generator löst genau dieses Problem ohne komplizierte Schritte.
          </p>

          <p>
            Wenn du möchtest, dass dein Text auffällt, ist dies eine der einfachsten Lösungen. Nutze es sinnvoll, halte deine Texte klar, und du wirst mehr Engagement in deinen Beiträgen und Nachrichten sehen.
          </p>

        </div>
      </div>
    </>
  );
};

export default FettContent;

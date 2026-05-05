'use client';

import React from 'react';

export default function ContentSection() {
  const toggleFaq = (e: React.MouseEvent<HTMLButtonElement>) => {
    const btn = e.currentTarget;
    const item = btn.closest('.faq-item');
    if (!item) return;

    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item.open').forEach(el => {
      el.classList.remove('open');
      el.querySelector('.faq-q')?.setAttribute('aria-expanded', 'false');
    });
    if (!isOpen) {
      item.classList.add('open');
      btn.setAttribute('aria-expanded', 'true');
    }
  };

  return (
    <div className="article-wrapper-container bg-[#FAFAF8]">
      <style dangerouslySetInnerHTML={{
        __html: `
        :root {
          --c-bg: #FAFAF8;
          --c-surface: #FFFFFF;
          --c-border: #E8E6DF;
          --c-text: #1A1917;
          --c-muted: #6B6860;
          --c-accent: #2A52BE;
          --c-accent-light: #EEF2FF;
          --c-accent-dark: #1A3A9F;
          --c-green: #0F6E56;
          --c-green-light: #E1F5EE;
          --c-amber: #854F0B;
          --c-amber-light: #FAEEDA;
          --c-coral: #993C1D;
          --c-coral-light: #FAECE7;
          --font-display: 'DM Serif Display', Georgia, serif;
          --font-body: 'DM Sans', system-ui, sans-serif;
          --radius-sm: 6px;
          --radius-md: 10px;
          --radius-lg: 16px;
          --shadow-sm: 0 1px 3px rgba(0,0,0,0.06);
          --shadow-md: 0 4px 16px rgba(0,0,0,0.08);
        }

        .article-wrapper-container {
          font-family: var(--font-body);
          background: var(--c-bg);
          color: var(--c-text);
          line-height: 1.7;
          font-size: 16px;
          padding-top: 2rem;
        }

        /* ── ARTICLE WRAPPER ── */
        .article-wrapper {
          max-width: 820px;
          margin: 0 auto;
          padding: 3rem 1.5rem 5rem;
        }

        /* ── BREADCRUMB ── */
        .breadcrumb {
          font-size: 13px;
          color: var(--c-muted);
          margin-bottom: 2rem;
          display: flex;
          align-items: center;
          gap: 6px;
          flex-wrap: wrap;
        }
        .breadcrumb a { color: var(--c-accent); text-decoration: none; }
        .breadcrumb a:hover { text-decoration: underline; }
        .breadcrumb-sep { color: var(--c-border); }

        /* ── HERO ── */
        .hero { margin-bottom: 3rem; }
        .hero-kw-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: var(--c-accent-light);
          color: var(--c-accent-dark);
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          padding: 5px 12px;
          border-radius: 20px;
          margin-bottom: 1rem;
        }
        .article-wrapper h1 {
          font-family: var(--font-display);
          font-size: clamp(2rem, 5vw, 3rem);
          line-height: 1.15;
          color: var(--c-text);
          margin-bottom: 1rem;
          font-weight: 400;
        }
        .article-wrapper h1 em { font-style: italic; color: var(--c-accent); }
        .hero-intro {
          font-size: 17px;
          color: var(--c-muted);
          line-height: 1.75;
          max-width: 680px;
          border-left: 3px solid var(--c-accent);
          padding-left: 1rem;
        }

        /* ── STATS BAR ── */
        .stats-bar {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
          gap: 12px;
          margin: 2.5rem 0;
        }
        .stat-card {
          background: var(--c-surface);
          border: 1px solid var(--c-border);
          border-radius: var(--radius-md);
          padding: 1rem 1.25rem;
          text-align: center;
          box-shadow: var(--shadow-sm);
        }
        .stat-num {
          font-family: var(--font-display);
          font-size: 1.8rem;
          color: var(--c-accent);
          display: block;
        }
        .stat-label {
          font-size: 12px;
          color: var(--c-muted);
          margin-top: 2px;
        }

        /* ── SECTION HEADINGS ── */
        .article-wrapper h2 {
          font-family: var(--font-display);
          font-size: clamp(1.4rem, 3vw, 1.9rem);
          font-weight: 400;
          color: var(--c-text);
          margin: 3rem 0 1rem;
          line-height: 1.25;
        }
        .article-wrapper h2 .accent { color: var(--c-accent); }
        .article-wrapper h3 {
          font-family: var(--font-body);
          font-size: 1.05rem;
          font-weight: 600;
          color: var(--c-text);
          margin: 1.5rem 0 0.5rem;
        }

        /* ── BODY TEXT ── */
        .article-wrapper p { margin-bottom: 1rem; color: var(--c-text); font-size: 16px; }
        .article-wrapper p:last-child { margin-bottom: 0; }
        .article-wrapper strong { font-weight: 600; }

        /* ── STEP CARDS ── */
        .steps {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 16px;
          margin: 2rem 0;
        }
        .step-card {
          background: var(--c-surface);
          border: 1px solid var(--c-border);
          border-radius: var(--radius-lg);
          padding: 1.5rem;
          box-shadow: var(--shadow-sm);
          position: relative;
          overflow: hidden;
        }
        .step-card::before {
          content: attr(data-step);
          position: absolute;
          top: -10px;
          right: 14px;
          font-family: var(--font-display);
          font-size: 5rem;
          color: var(--c-accent-light);
          line-height: 1;
          pointer-events: none;
        }
        .step-icon {
          width: 40px;
          height: 40px;
          background: var(--c-accent-light);
          border-radius: var(--radius-sm);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 20px;
          margin-bottom: 0.75rem;
        }
        .step-card h3 { margin-top: 0; font-size: 1rem; }
        .step-card p { font-size: 14px; color: var(--c-muted); margin: 0; }

        /* ── FEATURE GRID ── */
        .features {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(230px, 1fr));
          gap: 14px;
          margin: 2rem 0;
        }
        .feature-item {
          background: var(--c-surface);
          border: 1px solid var(--c-border);
          border-radius: var(--radius-md);
          padding: 1.25rem;
          display: flex;
          gap: 12px;
          align-items: flex-start;
          box-shadow: var(--shadow-sm);
          transition: box-shadow 0.2s;
        }
        .feature-item:hover { box-shadow: var(--shadow-md); }
        .feature-icon {
          font-size: 22px;
          flex-shrink: 0;
          margin-top: 2px;
        }
        .feature-text h3 { font-size: 0.95rem; margin: 0 0 3px; }
        .feature-text p { font-size: 13px; color: var(--c-muted); margin: 0; }

        /* ── PLATFORM CARDS ── */
        .platforms {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
          gap: 12px;
          margin: 2rem 0;
        }
        .platform-card {
          background: var(--c-surface);
          border: 1px solid var(--c-border);
          border-radius: var(--radius-md);
          padding: 1rem;
          text-align: center;
          text-decoration: none;
          color: var(--c-text);
          transition: border-color 0.2s, box-shadow 0.2s;
          box-shadow: var(--shadow-sm);
        }
        .platform-card:hover {
          border-color: var(--c-accent);
          box-shadow: 0 0 0 3px var(--c-accent-light);
        }
        .platform-card .p-icon { font-size: 28px; display: block; margin-bottom: 6px; }
        .platform-card .p-name { font-size: 13px; font-weight: 600; display: block; }
        .platform-card .p-desc { font-size: 11px; color: var(--c-muted); display: block; margin-top: 2px; }

        /* ── INFO BOX ── */
        .info-box {
          border-radius: var(--radius-md);
          padding: 1.25rem 1.5rem;
          margin: 2rem 0;
          border-left: 4px solid;
        }
        .info-box.blue {
          background: var(--c-accent-light);
          border-color: var(--c-accent);
          color: var(--c-accent-dark);
        }
        .info-box.green {
          background: var(--c-green-light);
          border-color: var(--c-green);
          color: var(--c-green);
        }
        .info-box p { color: inherit; margin: 0; font-size: 15px; }
        .info-box strong { color: inherit; }

        /* ── INTERNAL LINK BLOCK ── */
        .internal-links {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
          gap: 10px;
          margin: 1.5rem 0;
        }
        .int-link {
          display: flex;
          align-items: center;
          gap: 8px;
          background: var(--c-surface);
          border: 1px solid var(--c-border);
          border-radius: var(--radius-md);
          padding: 0.75rem 1rem;
          text-decoration: none;
          color: var(--c-text);
          font-size: 14px;
          font-weight: 500;
          transition: all 0.2s;
          box-shadow: var(--shadow-sm);
        }
        .int-link:hover {
          border-color: var(--c-accent);
          color: var(--c-accent);
          background: var(--c-accent-light);
        }
        .int-link-arrow {
          margin-left: auto;
          color: var(--c-muted);
          font-size: 12px;
        }
        .int-link:hover .int-link-arrow { color: var(--c-accent); }

        /* ── FAQ ── */
        .faq { margin: 2rem 0; }
        .faq-item {
          background: var(--c-surface);
          border: 1px solid var(--c-border);
          border-radius: var(--radius-md);
          margin-bottom: 10px;
          overflow: hidden;
          box-shadow: var(--shadow-sm);
        }
        .faq-q {
          width: 100%;
          background: none;
          border: none;
          padding: 1rem 1.25rem;
          text-align: left;
          font-family: var(--font-body);
          font-size: 15px;
          font-weight: 600;
          color: var(--c-text);
          cursor: pointer;
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
        }
        .faq-q:hover { background: var(--c-bg); }
        .faq-chevron {
          font-size: 12px;
          color: var(--c-muted);
          transition: transform 0.25s;
          flex-shrink: 0;
        }
        .faq-item.open .faq-chevron { transform: rotate(180deg); }
        .faq-a {
          max-height: 0;
          overflow: hidden;
          transition: max-height 0.3s ease, padding 0.3s;
          padding: 0 1.25rem;
        }
        .faq-item.open .faq-a {
          max-height: 300px;
          padding: 0 1.25rem 1rem;
        }
        .faq-a p { font-size: 15px; color: var(--c-muted); margin: 0; }

        /* ── CATEGORY CHIPS ── */
        .cat-chips {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin: 1.5rem 0;
        }
        .cat-chip {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          background: var(--c-surface);
          border: 1px solid var(--c-border);
          border-radius: 20px;
          padding: 5px 14px;
          font-size: 13px;
          font-weight: 500;
          text-decoration: none;
          color: var(--c-text);
          transition: all 0.2s;
          box-shadow: var(--shadow-sm);
        }
        .cat-chip:hover {
          background: var(--c-accent-light);
          border-color: var(--c-accent);
          color: var(--c-accent-dark);
        }

        /* ── CTA SECTION ── */
        .cta-section {
          background: linear-gradient(135deg, var(--c-accent) 0%, var(--c-accent-dark) 100%);
          border-radius: var(--radius-lg);
          padding: 2.5rem;
          text-align: center;
          margin: 3rem 0 0;
        }
        .cta-section h2 {
          color: #fff;
          margin: 0 0 0.75rem;
          font-size: 1.7rem;
        }
        .cta-section p {
          color: rgba(255,255,255,0.85);
          margin-bottom: 1.5rem;
          font-size: 16px;
        }
        .cta-btn {
          display: inline-block;
          background: #fff;
          color: var(--c-accent-dark);
          font-family: var(--font-body);
          font-size: 16px;
          font-weight: 600;
          padding: 0.85rem 2.25rem;
          border-radius: 50px;
          text-decoration: none;
          transition: transform 0.2s, box-shadow 0.2s;
          box-shadow: 0 4px 20px rgba(0,0,0,0.2);
        }
        .cta-btn:hover { transform: translateY(-2px); box-shadow: 0 8px 28px rgba(0,0,0,0.25); }

        /* ── DIVIDER ── */
        .divider {
          border: none;
          border-top: 1px solid var(--c-border);
          margin: 2.5rem 0;
        }

        /* ── RESPONSIVE ── */
        @media (max-width: 600px) {
          .article-wrapper { padding: 2rem 1rem 4rem; }
          .stats-bar { grid-template-columns: 1fr 1fr; }
          .cta-section { padding: 2rem 1.25rem; }
        }
        `
      }} />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "Was ist ein Schrift Generator?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Ein Schrift Generator ist ein kostenloses Online-Tool. Es wandelt normalen Text in stylische Unicode-Schriftarten um. Du kannst diese Schriften direkt kopieren und auf Instagram, TikTok oder WhatsApp einfügen."
            }
          },
          {
            "@type": "Question",
            "name": "Ist der Schrift Generator wirklich kostenlos?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Ja. Der Schrift Generator auf SchriftenPro ist 100% kostenlos. Du brauchst keine Anmeldung und kein Abo. Du kannst unbegrenzt Schriftarten erstellen."
            }
          },
          {
            "@type": "Question",
            "name": "Welche Schriftarten kann ich für Instagram verwenden?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Du kannst alle Unicode-Schriftarten auf Instagram verwenden. Besonders beliebt sind kursive Schriften, Fettdruck, Kalligrafie und Fraktur-Stile. Einfach kopieren und in deine Bio oder deinen Post einfügen."
            }
          },
          {
            "@type": "Question",
            "name": "Warum werden manche Schriften nicht richtig angezeigt?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Manche Geräte oder Apps unterstützen bestimmte Unicode-Zeichen nicht. Ältere Geräte zeigen dann ein Kästchen statt der Schrift an. Das passiert selten und betrifft nur sehr seltene Sonderzeichen."
            }
          },
          {
            "@type": "Question",
            "name": "Muss ich eine App herunterladen?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Nein. Der Schrift Generator von SchriftenPro funktioniert direkt im Browser. Kein Download, keine App, keine Installation nötig."
            }
          },
          {
            "@type": "Question",
            "name": "Funktionieren die Schriftarten auf TikTok und WhatsApp?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Ja. Da die Schriftarten auf Unicode basieren, funktionieren sie auf allen Plattformen. Das gilt für TikTok, WhatsApp, Instagram, Facebook, Discord und viele mehr."
            }
          }
        ]
      })}} />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebSite",
        "name": "SchriftenPro – Schrift Generator",
        "url": "https://schriftenpro.de/",
        "description": "Kostenloser Schrift Generator mit 200+ Unicode-Schriftarten für Instagram, TikTok und WhatsApp.",
        "inLanguage": "de",
        "potentialAction": {
          "@type": "SearchAction",
          "target": "https://schriftenpro.de/?s={search_term_string}",
          "query-input": "required name=search_term_string"
        }
      })}} />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        "name": "SchriftenPro Schrift Generator",
        "applicationCategory": "UtilitiesApplication",
        "operatingSystem": "Web",
        "offers": {
          "@type": "Offer",
          "price": "0",
          "priceCurrency": "EUR"
        },
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "4.9",
          "reviewCount": "1240"
        }
      })}} />

      <article className="article-wrapper" itemScope itemType="https://schema.org/Article">

        <meta itemProp="author" content="SchriftenPro Team" />
        <meta itemProp="datePublished" content="2025-01-01" />
        <meta itemProp="dateModified" content="2026-05-01" />
        <meta itemProp="inLanguage" content="de" />

        {/* BREADCRUMB */}
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <a href="https://schriftenpro.de/">Startseite</a>
          <span className="breadcrumb-sep">›</span>
          <span>Schrift Generator</span>
        </nav>

        {/* ══ HERO ══ */}
        <header className="hero">
          <div className="hero-kw-badge">
            <span>✦</span>
            Schrift Generator
          </div>
          <h1 itemProp="headline">
            Schrift Generator –<br />
            <em>200+ Schriftarten</em> kostenlos kopieren
          </h1>
          <p className="hero-intro">
            Du möchtest deinen Text in eine coole Schriftart umwandeln?
            Unser <strong>Schrift Generator</strong> macht das in Sekunden.
            Einfach Text eingeben, Schriftart wählen und mit einem Klick kopieren.
            Kein Download. Keine Anmeldung. 100&nbsp;% kostenlos.
          </p>
        </header>

        {/* STATS */}
        <div className="stats-bar" aria-label="Tool-Statistiken">
          <div className="stat-card">
            <span className="stat-num">50K+</span>
            <span className="stat-label">Nutzer täglich</span>
          </div>
          <div className="stat-card">
            <span className="stat-num">200+</span>
            <span className="stat-label">Schriftarten</span>
          </div>
          <div className="stat-card">
            <span className="stat-num">100%</span>
            <span className="stat-label">Kostenlos</span>
          </div>
          <div className="stat-card">
            <span className="stat-num">1-Klick</span>
            <span className="stat-label">Kopieren</span>
          </div>
        </div>

        <hr className="divider" />

        {/* ══ SECTION: WAS IST EIN SCHRIFT GENERATOR ══ */}
        <section aria-labelledby="was-ist-schrift-generator" itemProp="articleBody">

          <h2 id="was-ist-schrift-generator">
            Was ist ein <span className="accent">Schrift Generator</span>?
          </h2>

          <p>
            Ein <strong>Schrift Generator</strong> ist ein kostenloses Online-Tool.
            Es wandelt normalen Text in besondere Schriftarten um.
            Du gibst deinen Text ein. Das Tool zeigt dir sofort viele verschiedene Stile.
            Diese Stile kannst du kopieren und überall einfügen.
          </p>

          <p>
            Der Schrift Generator wird auch <strong>Schriftarten Generator</strong>,
            <strong>Font Generator</strong> oder <strong>Fontgenerator</strong> genannt.
            Alle diese Begriffe meinen das gleiche Tool.
          </p>

          <p>
            Das Tool nutzt <strong>Unicode-Zeichen</strong>.
            <a href="https://unicode.org" target="_blank" rel="noopener noreferrer">Unicode</a>
            ist ein internationaler Standard für Zeichen und Symbole.
            Er ermöglicht es, Buchstaben in verschiedenen Stilen darzustellen.
            Diese Stile sehen aus wie echte Schriftarten.
            Aber sie sind eigentlich spezielle Zeichen.
            Deshalb funktionieren sie überall dort, wo du Text eingeben kannst.
          </p>

          <div className="info-box blue">
            <p>
              <strong>Wichtig zu wissen:</strong> Diese Schriftarten sind keine echten Systemfonts.
              Sie bestehen aus Unicode-Symbolen. Das ist der Grund, warum du sie auf Instagram,
              TikTok und WhatsApp verwenden kannst – ohne eine App zu installieren.
            </p>
          </div>

          {/* ══ SECTION: WIE ES FUNKTIONIERT ══ */}
          <h2 id="so-funktioniert-schrift-generator">
            So funktioniert der <span className="accent">Schrift Generator</span>
          </h2>

          <p>
            Die Nutzung ist sehr einfach. Du brauchst nur drei Schritte.
            Jeder kann das sofort tun – auch ohne Vorkenntnisse.
          </p>

          <div className="steps" role="list">
            <div className="step-card" data-step="1" role="listitem">
              <div className="step-icon">✏️</div>
              <h3>Text eingeben</h3>
              <p>Tippe deinen Wunschtext in das Eingabefeld ein. Die Schriften erscheinen sofort in Echtzeit.</p>
            </div>
            <div className="step-card" data-step="2" role="listitem">
              <div className="step-icon">🎨</div>
              <h3>Schriftart wählen</h3>
              <p>Durchstöbere über 200 Stile. Von kursiv über Fraktur bis hin zu Gaming-Schriften ist alles dabei.</p>
            </div>
            <div className="step-card" data-step="3" role="listitem">
              <div className="step-icon">📋</div>
              <h3>Kopieren &amp; einfügen</h3>
              <p>Klicke auf „Kopieren&quot;. Füge die Schrift dann direkt in Instagram, TikTok oder WhatsApp ein.</p>
            </div>
          </div>

          <figure className="my-10 md:my-14 mx-auto w-full max-w-md rounded-2xl overflow-hidden shadow-xl border border-slate-200 dark:border-slate-800 bg-white">
            <img 
              src="/images/schrift-generator-desktop-laptop-mann.webp" 
              alt="Mann vergleicht verschiedene Schriftarten im Schrift Generator auf dem Desktop-Computer" 
              className="w-full h-auto object-cover"
              loading="lazy"
            />
            <figcaption className="p-4 text-center text-sm text-slate-500 border-t border-slate-100">
              Der Schrift Generator zeigt alle Schriftarten in Echtzeit an – so findest du sofort die perfekte Schriftart für Instagram, TikTok oder WhatsApp.
            </figcaption>
          </figure>

          {/* ══ INTERNAL LINK BLOCK 1 ══ */}
          <p>
            Du suchst Schriftarten für eine bestimmte Plattform?
            Wir haben spezielle Tools für jede Plattform:
          </p>
          <nav className="internal-links" aria-label="Thematisch verwandte Seiten">
            <a className="int-link" href="https://schriftenpro.de/instagram-schrift">
              <span>📸</span>
              <span>Instagram Schrift</span>
              <span className="int-link-arrow">›</span>
            </a>
            <a className="int-link" href="https://schriftenpro.de/tiktok-schriftarten">
              <span>🎵</span>
              <span>TikTok Schriftarten</span>
              <span className="int-link-arrow">›</span>
            </a>
            <a className="int-link" href="https://schriftenpro.de/whatsapp-schrift">
              <span>💬</span>
              <span>WhatsApp Schrift</span>
              <span className="int-link-arrow">›</span>
            </a>
            <a className="int-link" href="https://schriftenpro.de/fraktur-font">
              <span>🏛️</span>
              <span>Fraktur Font</span>
              <span className="int-link-arrow">›</span>
            </a>
          </nav>

          {/* ══ SECTION: SCHRIFTARTEN KATEGORIEN ══ */}
          <h2 id="schriftarten-kategorien">
            Die besten <span className="accent">Schriftarten-Kategorien</span>
          </h2>

          <p>
            Unser <strong>Schriftarten Generator</strong> bietet viele verschiedene Kategorien.
            Für jeden Geschmack ist etwas dabei.
            Hier sind die beliebtesten Kategorien:
          </p>

          <div className="cat-chips" role="navigation" aria-label="Schriftart-Kategorien">
            <a className="cat-chip" href="https://schriftenpro.de/kursiv-schrift-generator">✍️ Kursive Schrift</a>
            <a className="cat-chip" href="https://schriftenpro.de/fett-schreiben-generator">💪 Fette Schrift</a>
            <a className="cat-chip" href="https://schriftenpro.de/schreibschrift-generator">🖋️ Schreibschrift</a>
            <a className="cat-chip" href="https://schriftenpro.de/fraktur-font">⚜️ Fraktur</a>
            <a className="cat-chip" href="https://schriftenpro.de/instagram-schrift">📸 Instagram Fonts</a>
            <a className="cat-chip" href="https://schriftenpro.de/tiktok-schriftarten">🎵 TikTok Fonts</a>
          </div>

          <h3>Kursive Schrift – elegant und beliebt</h3>
          <p>
            <a href="https://schriftenpro.de/kursiv-schrift-generator"><strong>Kursive Schriftarten</strong></a>
            sind sehr beliebt auf Instagram und TikTok.
            Sie sehen elegant und professionell aus.
            Viele Influencer nutzen sie für ihre Bio.
            Sie lassen jeden Text besonderer wirken.
          </p>

          <h3>Fette Schrift – stark und auffällig</h3>
          <p>
            <a href="https://schriftenpro.de/fett-schreiben-generator"><strong>Fette Schriftarten</strong></a>
            sorgen dafür, dass dein Text sofort auffällt.
            Sie sind ideal für wichtige Aussagen in Posts.
            Deine Follower lesen fette Texte zuerst.
            Nutze fette Schrift für Überschriften und Call-to-Actions.
          </p>

          <h3>Fraktur und Altdeutsche Schrift – historisch und einzigartig</h3>
          <p>
            Der <a href="https://schriftenpro.de/fraktur-font"><strong>Fraktur Font</strong></a>
            ist besonders beliebt im Gaming- und Tattoo-Bereich.
            Er gibt deinem Profil einen historischen Look.
            Streetwear-Marken und Musiker nutzen Fraktur sehr häufig.
          </p>

          {/* ══ SECTION: PLATTFORMEN ══ */}
          <h2 id="schriftarten-fuer-social-media">
            Schriftarten für alle <span className="accent">Social-Media-Plattformen</span>
          </h2>

          <p>
            Die generierten Schriftarten funktionieren auf jeder Plattform.
            Da sie auf Unicode basieren, werden sie überall angezeigt.
            Du musst nichts Besonderes einstellen.
            Einfach kopieren und einfügen – fertig.
          </p>

          <div className="platforms" role="list" aria-label="Unterstützte Plattformen">
            <a className="platform-card" href="https://schriftenpro.de/instagram-schrift" role="listitem">
              <span className="p-icon">📸</span>
              <span className="p-name">Instagram</span>
              <span className="p-desc">Bio, Posts &amp; Stories</span>
            </a>
            <a className="platform-card" href="https://schriftenpro.de/tiktok-schriftarten" role="listitem">
              <span className="p-icon">🎵</span>
              <span className="p-name">TikTok</span>
              <span className="p-desc">Bio &amp; Username</span>
            </a>
            <a className="platform-card" href="https://schriftenpro.de/whatsapp-schrift" role="listitem">
              <span className="p-icon">💬</span>
              <span className="p-name">WhatsApp</span>
              <span className="p-desc">Status &amp; Nachrichten</span>
            </a>
            <div className="platform-card" role="listitem">
              <span className="p-icon">🎮</span>
              <span className="p-name">Discord</span>
              <span className="p-desc">Servername &amp; Bio</span>
            </div>
            <div className="platform-card" role="listitem">
              <span className="p-icon">🌐</span>
              <span className="p-name">Facebook</span>
              <span className="p-desc">Posts &amp; Kommentare</span>
            </div>
            <div className="platform-card" role="listitem">
              <span className="p-icon">🎯</span>
              <span className="p-name">YouTube</span>
              <span className="p-desc">Kanalname &amp; Bio</span>
            </div>
          </div>

          <div className="info-box green">
            <p>
              <strong>Tipp für Gamer:</strong> Nutze unsere{' '}
              <a href="https://schriftenpro.de/tiktok-schriftarten" style={{color: 'var(--c-green)'}}>Gaming-Schriftarten</a>
              {' '}für deinen PUBG- oder Fortnite-Benutzernamen.
              Einzigartige Namen fallen deinen Mitspielern sofort auf.
            </p>
          </div>

          {/* ══ SECTION: WARUM SCHRIFTENPRO ══ */}
          <h2 id="warum-schriftenpro">
            Warum SchriftenPro der beste <span className="accent">Schrift Generator</span> ist
          </h2>

          <p>
            Es gibt viele Schrift Generatoren im Web.
            Aber SchriftenPro bietet mehr als die meisten anderen.
            Hier sind die sechs wichtigsten Vorteile:
          </p>

          <div className="features" role="list">
            <div className="feature-item" role="listitem">
              <div className="feature-icon">🔢</div>
              <div className="feature-text">
                <h3>200+ Schriftarten</h3>
                <p>Die größte Auswahl an Unicode-Schriften im deutschsprachigen Web.</p>
              </div>
            </div>
            <div className="feature-item" role="listitem">
              <div className="feature-icon">⚡</div>
              <div className="feature-text">
                <h3>Live-Vorschau</h3>
                <p>Du siehst alle Schriften sofort – während du tippst. Keine Wartezeit.</p>
              </div>
            </div>
            <div className="feature-item" role="listitem">
              <div className="feature-icon">💰</div>
              <div className="feature-text">
                <h3>100% kostenlos</h3>
                <p>Kein Abo, kein Konto, keine versteckten Kosten. Immer gratis.</p>
              </div>
            </div>
            <div className="feature-item" role="listitem">
              <div className="feature-icon">📱</div>
              <div className="feature-text">
                <h3>Mobiloptimiert</h3>
                <p>Funktioniert perfekt auf iPhone, Android und Desktop-PC.</p>
              </div>
            </div>
            <div className="feature-item" role="listitem">
              <div className="feature-icon">🌍</div>
              <div className="feature-text">
                <h3>Alle Sonderzeichen</h3>
                <p>Umlaute wie ä, ö und ü werden vollständig unterstützt.</p>
              </div>
            </div>
            <div className="feature-item" role="listitem">
              <div className="feature-icon">🔒</div>
              <div className="feature-text">
                <h3>Keine Anmeldung</h3>
                <p>Direkt loslegen – ohne Registrierung oder Passwort.</p>
              </div>
            </div>
          </div>

          {/* ══ SECTION: TIPPS ══ */}
          <h2 id="tipps-schriftarten-social-media">
            Tipps für die <span className="accent">richtige Schrift</span> auf Social Media
          </h2>

          <p>
            Die falsche Schriftart kann deinen Text schwer lesbar machen.
            Die richtige Schriftart macht deinen Content besser.
            Hier sind unsere besten Tipps:
          </p>

          <h3>Wähle eine Schrift, die zu deiner Marke passt</h3>
          <p>
            Kursive Schriften wirken elegant. Fette Schriften wirken stark.
            Fraktur wirkt historisch und edgy. Gaming-Schriften wirken technisch.
            Überlege, welche Wirkung du erzielen möchtest. Dann wähle die passende Schrift.
          </p>

          <h3>Verwende nicht zu viele verschiedene Stile</h3>
          <p>
            Nutze maximal zwei verschiedene Schriftstile in einem Post.
            Zu viele Stile wirken unruhig. Ein klarer Kontrast wirkt besser.
            Zum Beispiel: ein normaler Text mit einer Überschrift in Fraktur.
          </p>

          <h3>Teste deine Schrift auf dem Smartphone</h3>
          <p>
            Die meisten User sehen deinen Content auf dem Handy.
            Teste deine gewählte Schrift immer auch auf dem Smartphone.
            So stellst du sicher, dass sie überall gut aussieht.
          </p>

          {/* INTERNAL LINK BLOCK 2 */}
          <h3>Weitere nützliche Tools von SchriftenPro</h3>
          <p>Entdecke unsere speziellen Generatoren für noch mehr Möglichkeiten:</p>
          <nav className="internal-links" aria-label="Weitere Tools von SchriftenPro">
            <a className="int-link" href="https://schriftenpro.de/schreibschrift-generator">
              <span>🖋️</span>
              <span>Schreibschrift Generator</span>
              <span className="int-link-arrow">›</span>
            </a>
            <a className="int-link" href="https://schriftenpro.de/fett-schreiben-generator">
              <span>💪</span>
              <span>Fette Schrift Generator</span>
              <span className="int-link-arrow">›</span>
            </a>
            <a className="int-link" href="https://schriftenpro.de/kursiv-schrift-generator">
              <span>✍️</span>
              <span>Kursiv Schrift Generator</span>
              <span className="int-link-arrow">›</span>
            </a>
            <a className="int-link" href="https://schriftenpro.de/blog">
              <span>📝</span>
              <span>Blog &amp; Tipps</span>
              <span className="int-link-arrow">›</span>
            </a>
          </nav>

          <hr className="divider" />

          {/* ══ FAQ SECTION ══ */}
          <h2 id="faq-schrift-generator">
            Häufige Fragen zum <span className="accent">Schrift Generator</span>
          </h2>

          <p>Hier findest du Antworten auf die häufigsten Fragen.</p>

          <div className="faq" role="list">

            <div className="faq-item" role="listitem">
              <button className="faq-q" aria-expanded="false" onClick={toggleFaq}>
                Was ist ein Schrift Generator?
                <span className="faq-chevron">▾</span>
              </button>
              <div className="faq-a">
                <p>
                  Ein <strong>Schrift Generator</strong> ist ein kostenloses Online-Tool.
                  Es wandelt normalen Text in stilvolle Unicode-Schriftarten um.
                  Du kannst diese Schriften direkt kopieren und auf Instagram,
                  TikTok oder WhatsApp einfügen. Keine App nötig.
                </p>
              </div>
            </div>

            <div className="faq-item" role="listitem">
              <button className="faq-q" aria-expanded="false" onClick={toggleFaq}>
                Ist der Schrift Generator wirklich kostenlos?
                <span className="faq-chevron">▾</span>
              </button>
              <div className="faq-a">
                <p>
                  Ja. SchriftenPro ist <strong>100% kostenlos</strong>.
                  Du brauchst keine Anmeldung und kein Abo.
                  Du kannst unbegrenzt Schriftarten erstellen – ohne Limits.
                </p>
              </div>
            </div>

            <div className="faq-item" role="listitem">
              <button className="faq-q" aria-expanded="false" onClick={toggleFaq}>
                Welche Schriftarten kann ich für Instagram nutzen?
                <span className="faq-chevron">▾</span>
              </button>
              <div className="faq-a">
                <p>
                  Alle Schriftarten aus unserem Generator funktionieren auf Instagram.
                  Besonders beliebt sind{' '}
                  <a href="https://schriftenpro.de/kursiv-schrift-generator">kursive Schriften</a>,
                  Fettdruck, Kalligrafie und Fraktur.
                  Kopiere einfach deine Lieblingsschrift und füge sie in deine Bio ein.
                </p>
              </div>
            </div>

            <div className="faq-item" role="listitem">
              <button className="faq-q" aria-expanded="false" onClick={toggleFaq}>
                Warum werden manche Schriften nicht richtig angezeigt?
                <span className="faq-chevron">▾</span>
              </button>
              <div className="faq-a">
                <p>
                  Ältere Geräte oder Apps unterstützen manchmal bestimmte Unicode-Zeichen nicht.
                  Dann erscheint ein kleines Kästchen. Das passiert selten.
                  Wähle in diesem Fall eine andere Schrift aus unserem Generator.
                </p>
              </div>
            </div>

            <div className="faq-item" role="listitem">
              <button className="faq-q" aria-expanded="false" onClick={toggleFaq}>
                Muss ich eine App herunterladen?
                <span className="faq-chevron">▾</span>
              </button>
              <div className="faq-a">
                <p>
                  Nein. Unser <strong>Schrift Generator</strong> funktioniert direkt im Browser.
                  Kein Download, keine App, keine Installation. Einfach Seite öffnen und loslegen.
                </p>
              </div>
            </div>

            <div className="faq-item" role="listitem">
              <button className="faq-q" aria-expanded="false" onClick={toggleFaq}>
                Funktionieren die Schriften auch auf TikTok und WhatsApp?
                <span className="faq-chevron">▾</span>
              </button>
              <div className="faq-a">
                <p>
                  Ja. Da alle Schriften auf Unicode basieren, funktionieren sie auf allen Plattformen.
                  Das gilt für <a href="https://schriftenpro.de/tiktok-schriftarten">TikTok</a>,
                  <a href="https://schriftenpro.de/whatsapp-schrift">WhatsApp</a>,
                  Instagram, Facebook, Discord und viele mehr.
                </p>
              </div>
            </div>

          </div>{/* /faq */}

        </section>

        {/* ══ CTA ══ */}
        <div className="cta-section" role="complementary" aria-label="Jetzt starten">
          <h2>Starte jetzt – deine perfekte Schrift wartet</h2>
          <p>
            Kein Abo. Kein Download. Keine Anmeldung.<br />
            Erstelle in Sekunden einzigartige Schriftarten für Instagram, TikTok und WhatsApp.
          </p>
          <a className="cta-btn" href="#schrift-generator-tool" aria-label="Jetzt Schrift Generator nutzen">
            Jetzt Schrift Generator nutzen ↑
          </a>
        </div>

      </article>
    </div>
  );
}

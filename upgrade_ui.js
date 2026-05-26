const fs = require('fs');

let content = fs.readFileSync('src/components/AsciiGeneratorClient.tsx', 'utf8');

// 1. Remove small labels
content = content.replace(/<div className="intro-card__problem">.*?<\/div>/g, '');
content = content.replace(/<div className="intro-card__solution">.*?<\/div>/g, '');
content = content.replace(/<div className="section__label">.*?<\/div>/g, '');

// 2. Enhance Typography & Readability in CSS
// Update paragraph margins and font size
content = content.replace(
  /\.ascii-page-wrapper p \{\n\s*color: var\(--text-secondary\);\n\s*margin-bottom: 1.1rem;\n\s*font-weight: 300;\n\s*\}/,
  `.ascii-page-wrapper p {
      color: var(--text-secondary);
      margin-bottom: 1.6rem;
      font-weight: 400;
      font-size: 1.05rem;
      line-height: 1.85;
    }`
);

// Update H2 and H3 sizes slightly for better hierarchy
content = content.replace(
  /font-size: clamp\(1.4rem, 3vw, 2rem\);/,
  'font-size: clamp(1.8rem, 4vw, 2.4rem); margin-top: 2rem;'
);

// 3. WordPress-style collapsible TOC
// The existing TOC block starts with `<nav className="toc"` and ends with `</nav>`
const tocRegex = /<nav className="toc"[^>]*>([\s\S]*?)<\/nav>/;
const tocMatch = content.match(tocRegex);

if (tocMatch) {
  const innerHtml = tocMatch[1]; // Contains <div className="toc__title">...</div>\n<ol>...</ol>
  
  // Extract just the <ol> block
  const olRegex = /<ol>([\s\S]*?)<\/ol>/;
  const olMatch = innerHtml.match(olRegex);
  
  if (olMatch) {
    const olContent = olMatch[1];
    
    // Build the new WordPress-style Details/Summary TOC
    const newToc = `
      <details className="toc-details group mb-10 bg-[#13161e] border border-[rgba(0,255,136,0.18)] rounded-xl overflow-hidden shadow-lg">
        <summary className="cursor-pointer flex justify-between items-center p-5 hover:bg-[#181c27] transition-colors select-none">
          <span className="font-mono text-emerald-400 text-lg flex items-center gap-3 font-semibold tracking-wide">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h7" /></svg>
            INHALTSVERZEICHNIS
          </span>
          <span className="text-emerald-400 transition-transform group-open:rotate-180 duration-300">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
          </span>
        </summary>
        <div className="p-6 border-t border-[rgba(0,255,136,0.1)] bg-[#0f1117]">
          <ol className="space-y-3 m-0 pl-4 list-decimal marker:text-emerald-500 marker:font-mono">
            ${olContent.replace(/<li>/g, '<li className="pl-2 text-[1.05rem]">').replace(/<a /g, '<a className="text-slate-300 hover:text-emerald-400 transition-colors underline decoration-emerald-500/30 underline-offset-4" ')}
          </ol>
        </div>
      </details>
    `;
    
    content = content.replace(tocMatch[0], newToc);
  }
}

// 4. Update CSS for details/summary marker (hide default arrow in safari/chrome)
content = content.replace(
  /\.ascii-page-wrapper \{\n/,
  `.ascii-page-wrapper {
      --scrollbar-bg: transparent;
      --scrollbar-thumb: rgba(0, 255, 136, 0.2);
    }
    
    details > summary { list-style: none; }
    details > summary::-webkit-details-marker { display: none; }
    
    .ascii-page-wrapper {
`
);

// 5. Hide the old `.toc` CSS since we are using tailwind for `.toc-details`
content = content.replace(
  /\/\* ============================================================\n\s*TABLE OF CONTENTS\n\s*============================================================ \*\/(?:[\s\S]*?)(?=\/\* ============================================================\n\s*HIGHLIGHT BOX)/,
  `/* Old TOC removed */\n    `
);

fs.writeFileSync('src/components/AsciiGeneratorClient.tsx', content);
console.log('UI updated successfully');

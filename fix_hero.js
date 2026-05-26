const fs = require('fs');

let content = fs.readFileSync('src/components/AsciiGeneratorClient.tsx', 'utf8');

// 1. Remove the global reset in the injected CSS
content = content.replace(
  /\s*\*, \*::before, \*::after \{\s*box-sizing: border-box;\s*margin: 0;\s*padding: 0;\s*\}/,
  ''
);
content = content.replace(
  /\s*html \{\s*scroll-behavior: smooth;\s*\}/,
  ''
);

// 2. Remove the hero__meta and ascii-banner from JSX
const metaRegex = /<div className="hero__meta">[\s\S]*?<\/div>\s*<div className="ascii-banner" aria-hidden="true">[\s\S]*?<\/div>\s*<\/div>\s*<\/header>/;

const match = content.match(/<div className="hero__meta">[\s\S]*?<\/header>/);
if (match) {
    const fixedHeaderEnd = `</div>\n  </header>`;
    content = content.replace(match[0], fixedHeaderEnd);
}

// Ensure proper spacing around the hero text
content = content.replace(/<header className="hero">/, '<header className="hero pt-10 md:pt-16">'); // add some extra top padding just in case

fs.writeFileSync('src/components/AsciiGeneratorClient.tsx', content);
console.log('Fixed Header and Hero section');

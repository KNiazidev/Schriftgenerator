const fs = require('fs');

// 1. Delete the API route
if (fs.existsSync('src/app/api/ascii/route.ts')) {
    fs.unlinkSync('src/app/api/ascii/route.ts');
}
if (fs.existsSync('src/app/api/ascii')) {
    try { fs.rmdirSync('src/app/api/ascii'); } catch (e) {}
}

// 2. Modify AsciiGeneratorClient.tsx
let code = fs.readFileSync('src/components/AsciiGeneratorClient.tsx', 'utf8');

// Add imports
const imports = `
import figlet from 'figlet';
import standardFont from 'figlet/importable-fonts/Standard.js';
import bannerFont from 'figlet/importable-fonts/Banner.js';
import doomFont from 'figlet/importable-fonts/Doom.js';
import starWarsFont from 'figlet/importable-fonts/Star Wars.js';
import graffitiFont from 'figlet/importable-fonts/Graffiti.js';
import blockFont from 'figlet/importable-fonts/Block.js';
import slantFont from 'figlet/importable-fonts/Slant.js';
import bubbleFont from 'figlet/importable-fonts/Bubble.js';
import d3AsciiFont from 'figlet/importable-fonts/3D-ASCII.js';
`;

code = code.replace(/import Link from 'next\/link';/, "import Link from 'next/link';" + imports);

// Add useEffect to register fonts
const registerEffect = `
  useEffect(() => {
    try {
      figlet.parseFont('Standard', standardFont);
      figlet.parseFont('Banner', bannerFont);
      figlet.parseFont('Doom', doomFont);
      figlet.parseFont('Star Wars', starWarsFont);
      figlet.parseFont('Graffiti', graffitiFont);
      figlet.parseFont('Block', blockFont);
      figlet.parseFont('Slant', slantFont);
      figlet.parseFont('Bubble', bubbleFont);
      figlet.parseFont('3D-ASCII', d3AsciiFont);
    } catch(e) { console.error('Error loading figlet fonts', e); }
  }, []);
`;

// Insert after `const canvasRef = useRef<HTMLCanvasElement>(null);`
code = code.replace(/const canvasRef = useRef<HTMLCanvasElement>\(null\);/, `const canvasRef = useRef<HTMLCanvasElement>(null);\n${registerEffect}`);

// Update the generateAscii logic for 'text'
const fetchLogicRegex = /setIsLoading\(true\);\s*fetch\('\/api\/ascii[\s\S]*?catch\(err => \{\s*console\.error\(err\);\s*setIsLoading\(false\);\s*\}\);/;

const synchronousLogic = `
      setIsLoading(false);
      try {
        const ascii = figlet.textSync(inputText, { font: textFont as figlet.Fonts });
        setAsciiOutput(ascii);
      } catch (err) {
        setAsciiOutput('');
      }
`;

code = code.replace(fetchLogicRegex, synchronousLogic);

fs.writeFileSync('src/components/AsciiGeneratorClient.tsx', code);
console.log('Client upgraded to use client-side Figlet fonts');

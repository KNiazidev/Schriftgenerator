const fs = require('fs');

const parsed = JSON.parse(fs.readFileSync('parsed.json', 'utf8'));
const original = fs.readFileSync('src/components/AsciiGeneratorClient.tsx', 'utf8');

const returnRegex = /return \(\s*<>\s*<Header \/>\s*<main className="min-h-screen bg-\[#050505\] text-slate-300 font-sans selection:bg-cyan-500\/30">\s*<canvas ref=\{canvasRef\} className="hidden" \/>/;
const match = original.match(returnRegex);

if (!match) {
    console.error("Could not find return statement");
    process.exit(1);
}

const splitIndex = match.index;
const beforeReturn = original.slice(0, splitIndex);

// We need to extract the Tool Section
// From {/* Tool Section */} to {/* Content Sections for SEO */}
const toolStartRegex = /{\/\* Tool Section \*\/}/;
const toolEndRegex = /{\/\* Content Sections for SEO \*\/}/;

const toolStartMatch = original.match(toolStartRegex);
const toolEndMatch = original.match(toolEndRegex);

const toolSection = original.slice(toolStartMatch.index, toolEndMatch.index);

// Now we build the new return
let newReturn = `return (
    <>
      <Header />
      
      <style dangerouslySetInnerHTML={{ __html: \`${parsed.css.replace(/`/g, '\\`')}\` }} />

      <div className="ascii-page-wrapper">
        <canvas ref={canvasRef} className="hidden" />
        
        {/* We insert the user's body, but we need to split it at the end of <header class="hero"> to insert the tool */}
`;

const bodyParts = parsed.body.split('</header>');
newReturn += bodyParts[0] + '</header>\n\n';
newReturn += `        <section className="py-12 relative z-10 bg-[#050505] border-y border-[rgba(0,255,136,0.12)]">\n`;
newReturn += `          <div className="container mx-auto px-4 max-w-6xl">\n`;

// Extract inner content of tool section (remove the outer <section> tag)
const toolInnerMatch = toolSection.match(/<div className="bg-\[#0a0a0a\].*?>([\s\S]*?)<\/section>/);
// Wait, the tool section is:
/*
        {/* Tool Section *\/}
        <section className="py-12 relative z-10">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="bg-[#0a0a0a] border border-white/10 rounded-2xl shadow-2xl overflow-hidden backdrop-blur-xl">
*/
const toolExtract = toolSection.match(/<div className="bg-\[#0a0a0a\] border border-white\/10 rounded-2xl shadow-2xl overflow-hidden backdrop-blur-xl">[\s\S]*?<\/section>/)[0].replace(/<\/section>$/, '').trim();

newReturn += `            ${toolExtract}\n`;
newReturn += `          </div>\n        </section>\n\n`;
newReturn += bodyParts[1];

newReturn += `\n      </div>\n\n      <Footer />\n\n      <Toast\n        message={toastMessage}\n        isVisible={showToast}\n        onClose={() => setShowToast(false)}\n      />\n    </>\n  );\n};\n\nexport default AsciiGeneratorClient;\n`;

fs.writeFileSync('src/components/AsciiGeneratorClient.tsx', beforeReturn + newReturn);
console.log('Rebuilt successfully');

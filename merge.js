const fs = require('fs');
let clientContent = fs.readFileSync('src/components/AsciiGeneratorClient.tsx', 'utf8');
const parsed = JSON.parse(fs.readFileSync('parsed.json', 'utf8'));

// The user's provided HTML body has a hero and a main content area.
// parsed.body has the following structure:
// <header className="hero">...</header>
// <main className="content">...</main>
// We will split parsed.body at </header>
const parts = parsed.body.split('</header>');
let headerPart = parts[0] + '</header>';
let mainPart = parts[1];

// Extract the interactive tool from our client file.
const toolStart = clientContent.indexOf('{/* Tool Section */}');
const toolEnd = clientContent.indexOf('{/* SEO CONTENT SECTION TO BE REPLACED SHORTLY */}');
const toolSection = clientContent.slice(toolStart, toolEnd);

// Create the new injected content
let newContent = `
        <style dangerouslySetInnerHTML={{ __html: \`${parsed.css.replace(/`/g, '\\`')}\` }} />
        <div className="ascii-page-wrapper">
          ${headerPart}
          ${toolSection}
          ${mainPart}
        </div>
`;

// Replace everything between <canvas ref={canvasRef} className="hidden" /> and </main>
const splitStartStr = '<canvas ref={canvasRef} className="hidden" />';
const splitEndStr = '</main>';

const splitStartIndex = clientContent.indexOf(splitStartStr) + splitStartStr.length;
const splitEndIndex = clientContent.lastIndexOf(splitEndStr);

const finalFileContent = clientContent.slice(0, splitStartIndex) + newContent + clientContent.slice(splitEndIndex);

fs.writeFileSync('src/components/AsciiGeneratorClient.tsx', finalFileContent);
console.log('Replaced successfully');

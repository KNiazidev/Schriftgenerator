const fs = require('fs');
const content = fs.readFileSync('overview_copy.txt', 'utf8');
const lines = content.split('\n');

// Find the start of the view_file output for AsciiGeneratorClient.tsx
let startIndex = -1;
let endIndex = -1;

for (let i = 0; i < lines.length; i++) {
    if (lines[i].includes('File Path: `file:///c:/laragon/www/Schriftgenerator/src/components/AsciiGeneratorClient.tsx`')) {
        startIndex = i;
    }
    if (startIndex !== -1 && i > startIndex + 10 && lines[i].includes('The above content shows the entire, complete file contents of the requested file.')) {
        endIndex = i;
        break;
    }
}

if (startIndex !== -1 && endIndex !== -1) {
    let originalLines = [];
    // The code lines start a few lines after File Path...
    // Format is "1: 'use client';"
    for (let i = startIndex; i < endIndex; i++) {
        const match = lines[i].match(/^\d+:\s(.*)/);
        if (match) {
            originalLines.push(match[1]);
        }
    }
    fs.writeFileSync('src/components/AsciiGeneratorClient.tsx', originalLines.join('\n'));
    console.log('Restored correctly');
} else {
    console.log('Could not find original file content in overview_copy.txt');
}

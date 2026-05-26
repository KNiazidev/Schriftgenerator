const fs = require('fs');
let code = fs.readFileSync('src/components/AsciiGeneratorClient.tsx', 'utf8');

const textFontsList = `const TEXT_FONTS = ['Standard', 'Banner', 'Doom', 'Star Wars', 'Graffiti', 'Block', 'Slant', 'Bubble', '3D-ASCII'];\n`;

// Add TEXT_FONTS and textFont state
code = code.replace(/const \[palette, setPalette\] = useState<PaletteKey>\('standard'\);/, `${textFontsList}  const [palette, setPalette] = useState<PaletteKey>('standard');\n  const [textFont, setTextFont] = useState('Standard');\n  const [isLoading, setIsLoading] = useState(false);`);

// Update generateAscii
const oldGenerateAsciiStart = `    if (activeTab === 'text' && inputText.trim()) {
      // Draw text`;
const oldGenerateAsciiEnd = `      processCanvas(canvas.width, canvas.height);
    } else if (activeTab === 'image' && imagePreviewUrl) {`;

const newTextLogic = `    if (activeTab === 'text' && inputText.trim()) {
      setIsLoading(true);
      fetch('/api/ascii?text=' + encodeURIComponent(inputText) + '&font=' + encodeURIComponent(textFont))
        .then(res => res.json())
        .then(data => {
          if (data.ascii) setAsciiOutput(data.ascii);
          setIsLoading(false);
        })
        .catch(err => {
          console.error(err);
          setIsLoading(false);
        });
    } else if (activeTab === 'image' && imagePreviewUrl) {`;

code = code.replace(oldGenerateAsciiStart + code.substring(code.indexOf(oldGenerateAsciiStart) + oldGenerateAsciiStart.length, code.indexOf(oldGenerateAsciiEnd)) + oldGenerateAsciiEnd, newTextLogic);

// Add textFont to generateAscii dependencies
code = code.replace(/, palette, invert, contrast, resolution\]\);/, ', palette, invert, contrast, resolution, textFont]);');

// Update UI settings panel
const settingsUIStart = `{/* Settings */}
                  <div className="space-y-6">`;
const newSettingsUI = `{/* Settings */}
                  <div className="space-y-6">
                    {activeTab === 'text' ? (
                      <div>
                        <label className="block text-xs font-mono text-slate-400 mb-3 uppercase tracking-wider">Schriftart</label>
                        <div className="grid grid-cols-2 gap-2 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                          {TEXT_FONTS.map((font) => (
                            <button
                              key={font}
                              onClick={() => setTextFont(font)}
                              className={\`px-3 py-2 rounded-md text-xs font-mono transition-all \${
                                textFont === font 
                                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/50 shadow-inner' 
                                  : 'bg-black/40 text-slate-500 border border-transparent hover:bg-white/5 hover:text-slate-300'
                              }\`}
                            >
                              {font}
                            </button>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <>
                        <div>
                          <label className="block text-xs font-mono text-slate-400 mb-3 uppercase tracking-wider">Style / Palette</label>
                          <div className="grid grid-cols-2 gap-2">
                            {(Object.keys(ASCII_PALETTES) as PaletteKey[]).map((key) => (
                              <button
                                key={key}
                                onClick={() => setPalette(key)}
                                className={\`px-3 py-2 rounded-md text-xs font-mono uppercase transition-all \${
                                  palette === key 
                                    ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/50 shadow-inner' 
                                    : 'bg-black/40 text-slate-500 border border-transparent hover:bg-white/5 hover:text-slate-300'
                                }\`}
                              >
                                {key}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div>
                          <div className="flex justify-between mb-2">
                            <label className="text-xs font-mono text-slate-400 uppercase tracking-wider">Dichte (Breite)</label>
                            <span className="text-xs font-mono text-emerald-400">{resolution}px</span>
                          </div>
                          <input
                            type="range"
                            min="20"
                            max="150"
                            value={resolution}
                            onChange={(e) => setResolution(Number(e.target.value))}
                            className="w-full accent-emerald-500"
                          />
                        </div>

                        <div>
                          <div className="flex justify-between mb-2">
                            <label className="text-xs font-mono text-slate-400 uppercase tracking-wider">Kontrast</label>
                            <span className="text-xs font-mono text-emerald-400">{contrast}%</span>
                          </div>
                          <input
                            type="range"
                            min="0"
                            max="200"
                            value={contrast}
                            onChange={(e) => setContrast(Number(e.target.value))}
                            className="w-full accent-emerald-500"
                          />
                        </div>

                        <label className="flex items-center gap-3 cursor-pointer group mt-4">
                          <div className={\`w-5 h-5 rounded border flex items-center justify-center transition-all \${invert ? 'bg-emerald-500 border-emerald-500' : 'border-slate-600 group-hover:border-slate-400'}\`}>
                            {invert && <svg className="w-3.5 h-3.5 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>}
                          </div>
                          <input type="checkbox" className="hidden" checked={invert} onChange={(e) => setInvert(e.target.checked)} />
                          <span className="text-sm font-mono text-slate-300">Farben umkehren</span>
                        </label>
                      </>
                    )}`;

const regexSettings = /{\/\* Settings \*\/}\s*<div className="space-y-6">([\s\S]*?)<\/label>\s*<\/div>/;
const match = code.match(regexSettings);
if(match) {
    code = code.replace(regexSettings, newSettingsUI + '\n                  </div>');
} else {
    console.log("Could not find settings block");
}

// Update loading text
code = code.replace(/{asciiOutput \|\| 'Generiere\.\.\.'}/, "{isLoading ? 'Lädt...' : asciiOutput || 'Generiere...'}");

fs.writeFileSync('src/components/AsciiGeneratorClient.tsx', code);
console.log('Tool upgraded successfully');

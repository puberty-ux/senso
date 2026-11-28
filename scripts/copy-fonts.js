// Copies the Vazirmatn and Lalezar web fonts, and the receipt design fonts, into app/fonts so the app works
// fully offline. If the font packages aren't installed, the app falls back to
// Windows/Android system fonts (Segoe UI, Tahoma, Noto) and still works.
const fs = require('fs');
const path = require('path');

const roots = [process.env.FONTS_FROM, path.join(__dirname, '..', 'node_modules')].filter(Boolean);
const out = path.join(__dirname, '..', 'app', 'fonts');
fs.mkdirSync(out, { recursive: true });

const wanted = [
  ['@fontsource-variable/vazirmatn', /-arabic-wght-normal\.woff2$/, 'vazirmatn-arabic.woff2'],
  ['@fontsource-variable/vazirmatn', /-latin-wght-normal\.woff2$/, 'vazirmatn-latin.woff2'],
  ['@fontsource/lalezar', /-arabic-400-normal\.woff2$/, 'lalezar-arabic.woff2'],
  ['@fontsource/lalezar', /-latin-400-normal\.woff2$/, 'lalezar-latin.woff2'],
  // receipt designs
  ['@fontsource/markazi-text', /-arabic-400-normal\.woff2$/, 'markazi-text-arabic-400.woff2'],
  ['@fontsource/markazi-text', /-arabic-700-normal\.woff2$/, 'markazi-text-arabic-700.woff2'],
  ['@fontsource/markazi-text', /-latin-400-normal\.woff2$/, 'markazi-text-latin-400.woff2'],
  ['@fontsource/markazi-text', /-latin-700-normal\.woff2$/, 'markazi-text-latin-700.woff2'],
  ['@fontsource/noto-nastaliq-urdu', /-arabic-400-normal\.woff2$/, 'noto-nastaliq-urdu-arabic-400.woff2'],
  ['@fontsource/noto-nastaliq-urdu', /-arabic-700-normal\.woff2$/, 'noto-nastaliq-urdu-arabic-700.woff2'],
  ['@fontsource/reem-kufi', /-arabic-400-normal\.woff2$/, 'reem-kufi-arabic-400.woff2'],
  ['@fontsource/reem-kufi', /-arabic-700-normal\.woff2$/, 'reem-kufi-arabic-700.woff2'],
  ['@fontsource/reem-kufi', /-latin-400-normal\.woff2$/, 'reem-kufi-latin-400.woff2'],
  ['@fontsource/reem-kufi', /-latin-700-normal\.woff2$/, 'reem-kufi-latin-700.woff2'],
  ['@fontsource/aref-ruqaa', /-arabic-400-normal\.woff2$/, 'aref-ruqaa-arabic-400.woff2'],
  ['@fontsource/aref-ruqaa', /-arabic-700-normal\.woff2$/, 'aref-ruqaa-arabic-700.woff2'],
  ['@fontsource/aref-ruqaa', /-latin-400-normal\.woff2$/, 'aref-ruqaa-latin-400.woff2'],
  ['@fontsource/playfair-display', /-latin-700-normal\.woff2$/, 'playfair-display-latin-700.woff2'],
  ['@fontsource/playfair-display', /-latin-400-italic\.woff2$/, 'playfair-display-latin-400-italic.woff2'],
  ['@fontsource/cormorant-garamond', /-latin-600-normal\.woff2$/, 'cormorant-garamond-latin-600.woff2'],
  ['@fontsource/cormorant-garamond', /-latin-500-italic\.woff2$/, 'cormorant-garamond-latin-500-italic.woff2'],
  ['@fontsource/dm-serif-display', /-latin-400-normal\.woff2$/, 'dm-serif-display-latin-400.woff2'],
  ['@fontsource/dm-serif-display', /-latin-400-italic\.woff2$/, 'dm-serif-display-latin-400-italic.woff2'],
  ['@fontsource/poiret-one', /-latin-400-normal\.woff2$/, 'poiret-one-latin-400.woff2'],
  ['@fontsource/inter-tight', /-latin-500-normal\.woff2$/, 'inter-tight-latin-500.woff2'],
  ['@fontsource/inter-tight', /-latin-800-normal\.woff2$/, 'inter-tight-latin-800.woff2'],
];

let copied = 0;
for (const [pkg, re, name] of wanted) {
  let done = false;
  for (const root of roots) {
    const dir = path.join(root, pkg, 'files');
    if (!fs.existsSync(dir)) continue;
    const file = fs.readdirSync(dir).find(f => re.test(f) && !/latin-ext/.test(f));
    if (file) { fs.copyFileSync(path.join(dir, file), path.join(out, name)); copied++; done = true; break; }
  }
  if (!done) console.warn(`fonts: ${name} not found (${pkg}); system fonts will be used.`);
}
console.log(`fonts: copied ${copied} of ${wanted.length}`);

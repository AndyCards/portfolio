// Builds the responsive picture set. Every original in public/img is kept untouched and is always the largest
// option; smaller WebP copies are generated next to it so each device downloads only the size it needs.
// Output: public/img/**/<name>-w<width>.webp and src/imageManifest.json (width, height, srcset, sizes per picture).
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = path.resolve('public/img');
const WIDTHS = [480, 960, 1600, 2400, 3200];
const rendered = JSON.parse(fs.readFileSync('scripts/rendered-sizes.json', 'utf8'));
const manifest = {};
let made = 0, kept = 0;

function* walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) yield* walk(p);
    else if (/\.(png|jpe?g|webp|gif)$/i.test(e.name) && !/-w\d+\.webp$/.test(e.name)) yield p;
  }
}

for (const file of walk(ROOT)) {
  const rel = path.relative(ROOT, file).split(path.sep).join('/');
  const meta = await sharp(file, { animated: false }).metadata();
  const entry = { w: meta.width, h: meta.height, o: `/img/${rel}`, v: [] };
  if (!/\.gif$/i.test(rel) && meta.width > 640) {
    const stem = file.replace(/\.[^.]+$/, '');
    for (const w of WIDTHS) {
      if (w > meta.width * 0.9) continue; // the original is the next step up
      const out = `${stem}-w${w}.webp`;
      if (!fs.existsSync(out) || fs.statSync(out).mtimeMs < fs.statSync(file).mtimeMs) {
        await sharp(file).resize({ width: w }).webp({ quality: 90, effort: 4 }).toFile(out);
        made++;
      } else kept++;
      entry.v.push([w, `/img/${path.relative(ROOT, out).split(path.sep).join('/')}`]);
    }
  }
  const r = rendered[rel];
  if (r) {
    const phone = r['390'] || r['1440'], desk = r['1440'] || r['390'];
    entry.s = phone === desk ? `${desk}px` : `(max-width: 760px) ${phone}px, ${desk}px`;
  }
  manifest[rel] = entry;
}
// favicon, touch icon and share-preview pictures (1200 x 630) made from the portfolio's own pictures
fs.mkdirSync('public/og', { recursive: true });
const BG = { r: 42, g: 42, b: 42, alpha: 1 };
await sharp('public/img/brand-face-max.png').resize(128, 128, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toFile('public/favicon.png');
await sharp('public/img/brand-face-max.png').resize(140, 140, { fit: 'contain', background: BG }).extend({ top: 20, bottom: 20, left: 20, right: 20, background: BG }).flatten({ background: BG }).png().toFile('public/apple-touch-icon.png');
for (const [name, src] of Object.entries({ civio: 'card-civio-max.jpg', fetchr: 'card-fetchr-max.jpg', nestle: 'card-nestle-max.jpg', travello: 'card-travello-max.jpg' })) {
  await sharp(`public/img/${src}`).resize(1200, 630, { fit: 'cover' }).jpeg({ quality: 88 }).toFile(`public/og/${name}.jpg`);
}
const desk = await sharp('public/img/hero-desk.png').resize({ height: 560 }).toBuffer();
await sharp({ create: { width: 1200, height: 630, channels: 4, background: BG } }).composite([{ input: desk, gravity: 'center' }]).jpeg({ quality: 88 }).toFile('public/og/index.jpg');
fs.copyFileSync('public/og/index.jpg', 'public/og/404.jpg');
fs.mkdirSync('src', { recursive: true });
fs.writeFileSync('src/imageManifest.json', JSON.stringify(manifest));
console.log(`pictures: ${Object.keys(manifest).length}, variants made: ${made}, already present: ${kept}`);

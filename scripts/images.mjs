// Génère les versions AVIF / WebP / JPEG des photos de media/originals.
// Les originaux ne sont jamais modifiés. Le résultat est mis en cache par taille + date.
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';

const SRC = 'media/originals', OUT = 'public/img', MANIFEST = 'src/data/images.generated.json';
const WIDTHS = [360, 640, 960, 1280];
fs.mkdirSync(OUT, { recursive: true });
const files = fs.readdirSync(SRC);
const rows = fs.readFileSync('src/data/images.txt', 'utf8').split('\n')
  .filter((l) => l.trim() && !l.startsWith('#')).map((l) => l.split('|').map((s) => s.trim()));

const used = new Set(), manifest = {}, errors = [];
async function one([prefix, slug, fr, en]) {
  const hits = files.filter((f) => f.startsWith(prefix));
  // « techwear » / « retro » : on prend la correspondance exacte « nom- » si plusieurs fichiers partagent le préfixe
  const file = hits.length > 1 ? hits.find((f) => f.startsWith(prefix + '-')) : hits[0];
  if (!file) return errors.push(`introuvable : ${prefix}`);
  if (!fr || !en) return errors.push(`texte alternatif manquant : ${slug}`);
  used.add(file);
  const input = path.join(SRC, file), img = sharp(input);
  const { width: W, height: H, hasAlpha } = await img.metadata();
  const widths = [...new Set([...WIDTHS.filter((w) => w < W), Math.min(W, 1600)])];
  const mtime = fs.statSync(input).mtimeMs;
  const fresh = (f) => fs.existsSync(f) && fs.statSync(f).mtimeMs >= mtime;
  for (const w of widths) {
    const base = path.join(OUT, `${slug}-${w}`);
    if (!fresh(base + '.avif')) await sharp(input).resize(w).avif({ quality: 58, effort: 3 }).toFile(base + '.avif');
    if (!fresh(base + '.webp')) await sharp(input).resize(w).webp({ quality: 80 }).toFile(base + '.webp');
  }
  // JPEG 1200 px max : partage social, données structurées et navigateurs anciens
  const jw = Math.min(W, 1200), jpg = path.join(OUT, `${slug}.jpg`);
  if (!fresh(jpg)) await sharp(input).resize(jw).flatten({ background: '#ffffff' }).jpeg({ quality: 82, mozjpeg: true }).toFile(jpg);
  const { dominant } = await sharp(input).resize(64).flatten({ background: '#ffffff' }).toBuffer().then((b) => sharp(b).stats());
  manifest[slug] = { file, w: W, h: H, widths, jw, jh: Math.round((H * jw) / W), color: `rgb(${dominant.r} ${dominant.g} ${dominant.b})`, fr, en, alpha: hasAlpha };
}
const queue = [...rows];
await Promise.all(Array.from({ length: Math.max(2, os.cpus().length) }, async () => { while (queue.length) await one(queue.shift()); }));
for (const f of files) if (!used.has(f)) errors.push(`photo non référencée : ${f}`);
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
fs.writeFileSync(MANIFEST, JSON.stringify(Object.fromEntries(Object.entries(manifest).sort()), null, 1));
console.log(`${rows.length} photos prêtes`);

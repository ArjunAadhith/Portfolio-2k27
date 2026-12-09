// Optimise downloaded portfolio media to webp and build contact sheets for review.
const sharp = require('sharp');
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..', 'public', 'media');
const out = process.argv[2];
sharp.cache(false);

function walk(d) {
  return fs.readdirSync(d, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]
  );
}

(async () => {
  const files = walk(root).filter((f) => /\.(png|jpe?g)$/i.test(f));
  const metaPath = path.join(root, 'meta.json');
  const meta = fs.existsSync(metaPath) ? JSON.parse(fs.readFileSync(metaPath, 'utf8')) : {};
  for (const f of files) {
    const dest = f.replace(/\.(png|jpe?g)$/i, '.webp');
    const input = fs.readFileSync(f);
    const m = await sharp(input, { limitInputPixels: false }).metadata();
    const maxW = /projects[\\/](pgian|kfc|buildo|tnstc|swayam|stucor)\.png$/.test(f) ? 2400 : 1800;
    await sharp(input, { limitInputPixels: false })
      .resize({ width: Math.min(m.width, maxW), withoutEnlargement: true })
      .webp({ quality: 80 })
      .toFile(dest);
    const m2 = await sharp(dest).metadata();
    meta[path.relative(root, dest).replace(/\\/g, '/')] = [m2.width, m2.height];
    fs.unlinkSync(f);
  }
  fs.writeFileSync(path.join(root, 'meta.json'), JSON.stringify(meta, null, 1));
  // contact sheet
  const all = Object.keys(meta).filter((k) => !process.argv[3] || k.startsWith(process.argv[3]));
  const W = 260, H = 190, cols = 8;
  const rows = Math.ceil(all.length / cols);
  const composites = [];
  for (let i = 0; i < all.length; i++) {
    const buf = await sharp(path.join(root, all[i])).resize(W - 10, H - 30, { fit: 'inside' }).toBuffer();
    composites.push({ input: buf, left: (i % cols) * W + 5, top: Math.floor(i / cols) * H + 5 });
    const label = Buffer.from(`<svg width="${W}" height="20"><text x="2" y="14" font-size="12" font-family="Arial">${all[i]} ${meta[all[i]].join('x')}</text></svg>`);
    composites.push({ input: label, left: (i % cols) * W, top: Math.floor(i / cols) * H + H - 22 });
  }
  await sharp({ create: { width: cols * W, height: rows * H, channels: 3, background: '#ffffff' } })
    .composite(composites).jpeg({ quality: 70 }).toFile(out);
  console.log('done', all.length);
})();

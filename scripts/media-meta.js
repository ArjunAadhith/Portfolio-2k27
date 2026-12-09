const sharp = require('sharp');
const fs = require('fs');
const path = require('path');
sharp.cache(false);
const root = path.join(__dirname, '..', 'public', 'media');
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
(async () => {
  const meta = {};
  for (const f of walk(root).filter((f) => /\.(webp|gif)$/i.test(f))) {
    const m = await sharp(fs.readFileSync(f), { animated: false }).metadata();
    meta[path.relative(root, f).replace(/\\/g, '/')] = [m.width, m.height];
  }
  fs.writeFileSync(path.join(root, 'meta.json'), JSON.stringify(meta, null, 1));
  const pick = Object.keys(meta).filter((k) => (process.argv[3] || '').split(',').some((p) => k.startsWith(p)));
  if (!process.argv[2]) return;
  const W = 260, H = 190, cols = 8, rows = Math.ceil(pick.length / cols);
  const comps = [];
  for (let i = 0; i < pick.length; i++) {
    const buf = await sharp(fs.readFileSync(path.join(root, pick[i])), { animated: false }).resize(W - 10, H - 30, { fit: 'inside' }).toBuffer();
    comps.push({ input: buf, left: (i % cols) * W + 5, top: Math.floor(i / cols) * H + 5 });
    comps.push({ input: Buffer.from(`<svg width="${W}" height="20"><text x="2" y="14" font-size="12" font-family="Arial">${pick[i]} ${meta[pick[i]].join('x')}</text></svg>`), left: (i % cols) * W, top: Math.floor(i / cols) * H + H - 22 });
  }
  await sharp({ create: { width: cols * W, height: rows * H, channels: 3, background: '#fff' } }).composite(comps).jpeg({ quality: 70 }).toFile(process.argv[2]);
  console.log(pick.length);
})();

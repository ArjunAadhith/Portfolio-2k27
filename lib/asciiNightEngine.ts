/* ═══════════════════════════════════════════════════════════════════════════
   4-Pass Raw WebGL2 ASCII Night Meadow Renderer (1:1 suho.studio architecture)
   Pass 1 (sky):   Procedural night sky, cratered lunar moon + aura, dust band,
                   2-layer diffraction stars, dual async meteors, 5 cyan fireflies
   Pass 2 (field): Procedural 2.5D curved botanical triangle mesh (~17k tris),
                   travelling wind wave front, scroll stir, cursor parting,
                   gl.SCISSOR_TEST reading clip, and 56-particle click flower bursts
   Pass 3 (cells): 6-point spatial shape matching against 55-glyph atlas,
                   context glyph masks, 8x8 Bayer dither, 4-neighbor contrast,
                   and ping-pong temporal hysteresis
   Pass 4 (print): Crisp 20x32 monospace glyph atlas blit, 2.4s arrival stagger,
                   crimson/violet hue polish, and SKY_INK (#020408) composite
   ═══════════════════════════════════════════════════════════════════════════ */

const NIGHT_GLYPHS = " .,:;'-_~!/\\|(){}[]<>+*oxvYtfnLCJ7?%&@#"; // 39
const ANISO_GLYPHS = ' .:-=+*#%@'; // 10
const EXTRA_FOLIAGE_GLYPHS = '^VIilj'; // 6
const ALL_GLYPHS = NIGHT_GLYPHS + ANISO_GLYPHS + EXTRA_FOLIAGE_GLYPHS; // 55
const GLYPH_COUNT = ALL_GLYPHS.length; // 55

const FOLIAGE_SET = new Set("|!'/\\^vVYtfniIlj".split(''));
const MOON_SET = new Set('.,:;ox%&@#'.split(''));
const MOON_AURA_SET = new Set('.,:;+*ox'.split(''));
const SKY_DIM_SET = new Set('.:'.split(''));
const SKY_BRIGHT_SET = new Set('.,:+*ox'.split(''));

const SHAPE_SAMPLES: ReadonlyArray<[number, number]> = [
  [0.34, 0.22],
  [0.66, 0.16],
  [0.34, 0.53],
  [0.66, 0.47],
  [0.34, 0.84],
  [0.66, 0.78],
];

const SKY_INK: [number, number, number] = [0.009, 0.016, 0.032];
const FIELD_LIFT = 0.56;
const FIELD_SETTLE = 0.145;

/* ── Deterministic PRNG ── */
function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function clamp(v: number, lo: number, hi: number) {
  return v < lo ? lo : v > hi ? hi : v;
}

function smoothstep(e0: number, e1: number, x: number) {
  const t = clamp((x - e0) / (e1 - e0), 0, 1);
  return t * t * (3 - 2 * t);
}

function mix3(a: [number, number, number], b: [number, number, number], t: number): [number, number, number] {
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
}

/* ── Build 1100x32 White Monospace Glyph Atlas + 6-Point Shape Vectors & Context Masks ── */
function buildGlyphAtlasAndShapes() {
  const gw = 20;
  const gh = 32;
  const canvas = document.createElement('canvas');
  canvas.width = gw * GLYPH_COUNT;
  canvas.height = gh;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  const shapesData = new Float32Array(GLYPH_COUNT * 2 * 4);

  if (!ctx) return { canvas, shapesData };

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#ffffff';
  ctx.font = '500 27px monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  for (let i = 0; i < GLYPH_COUNT; i++) {
    const ch = ALL_GLYPHS[i];
    if (ch !== ' ') {
      ctx.fillText(ch, i * gw + gw * 0.5, gh * 0.54);
    }
  }

  const img = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
  const rawSamples: number[][] = Array.from({ length: GLYPH_COUNT }, () => new Array(6).fill(0));
  const rawDensities = new Float32Array(GLYPH_COUNT);
  const maxPerSample = new Float32Array(6).fill(0.001);

  for (let g = 0; g < GLYPH_COUNT; g++) {
    const x0 = g * gw;
    let totalInk = 0;
    for (let y = 0; y < gh; y++) {
      for (let x = 0; x < gw; x++) {
        totalInk += img[((y * canvas.width + (x0 + x)) << 2) + 3] / 255;
      }
    }
    rawDensities[g] = totalInk / (gw * gh);

    for (let s = 0; s < 6; s++) {
      const cx = SHAPE_SAMPLES[s][0] * gw;
      const cy = SHAPE_SAMPLES[s][1] * gh;
      let sum = 0;
      let cnt = 0;
      for (let dy = -4; dy <= 4; dy++) {
        for (let dx = -4; dx <= 4; dx++) {
          if (dx * dx + dy * dy > 16) continue;
          const px = Math.round(cx + dx);
          const py = Math.round(cy + dy);
          if (px < 0 || px >= gw || py < 0 || py >= gh) continue;
          sum += img[((py * canvas.width + (x0 + px)) << 2) + 3] / 255;
          cnt++;
        }
      }
      const val = cnt > 0 ? sum / cnt : 0;
      rawSamples[g][s] = val;
      if (val > maxPerSample[s]) maxPerSample[s] = val;
    }
  }

  // Normalize density across NIGHT_GLYPHS
  let maxDens = 0.001;
  for (let g = 0; g < GLYPH_COUNT; g++) {
    if (rawDensities[g] > maxDens) maxDens = rawDensities[g];
  }

  // Pack RGBA32F texture of size (width=2, height=55):
  // texel(0, g) = (s0, s1, s2, s3)
  // texel(1, g) = (s4, s5, normDensity, maskBits)
  // maskBits bitflags:
  //   1: nightBase (0..38)
  //   2: aniso (39..48)
  //   4: foliage
  //   8: moon
  //  16: moonAura
  //  32: skyDim
  //  64: skyBright
  for (let g = 0; g < GLYPH_COUNT; g++) {
    const ch = ALL_GLYPHS[g];
    let mask = 0;
    if (g < NIGHT_GLYPHS.length) {
      mask |= 1;
      if (FOLIAGE_SET.has(ch)) mask |= 4;
      if (MOON_SET.has(ch)) mask |= 8;
      if (MOON_AURA_SET.has(ch)) mask |= 16;
      if (SKY_DIM_SET.has(ch)) mask |= 32;
      if (SKY_BRIGHT_SET.has(ch)) mask |= 64;
    } else if (g < NIGHT_GLYPHS.length + ANISO_GLYPHS.length) {
      mask |= 2;
    } else {
      mask |= 4; // EXTRA_FOLIAGE_GLYPHS
    }

    const base0 = (g * 2 + 0) * 4;
    shapesData[base0 + 0] = rawSamples[g][0] / maxPerSample[0];
    shapesData[base0 + 1] = rawSamples[g][1] / maxPerSample[1];
    shapesData[base0 + 2] = rawSamples[g][2] / maxPerSample[2];
    shapesData[base0 + 3] = rawSamples[g][3] / maxPerSample[3];

    const base1 = (g * 2 + 1) * 4;
    shapesData[base1 + 0] = rawSamples[g][4] / maxPerSample[4];
    shapesData[base1 + 1] = rawSamples[g][5] / maxPerSample[5];
    shapesData[base1 + 2] = rawDensities[g] / maxDens;
    shapesData[base1 + 3] = mask;
  }

  return { canvas, shapesData };
}

/* ── Procedural 2.5D Botanical Meadow Mesh (~17k Triangles) ── */
interface BloomAnchor {
  rootX: number;
  rootY: number;
  crownX: number;
  crownY: number;
  radius: number;
  color: [number, number, number];
}

// Vertex stride: 14 floats
// [0..1] aPos (x, y)
// [2..3] aRoot (rx, ry)
// [4..7] aParam (tAlongStem, height, depth, kindFlag: 0=foliage, 1=petal, 2=center)
// [8..10] aColor (r, g, b)
// [11..13] aNormal (nx, ny, nz)
const VERT_STRIDE = 14;

function buildMeadowGeometry(aspect: number) {
  const rand = mulberry32(20260409);
  const verts: number[] = [];
  const anchors: BloomAnchor[] = [];

  const pushVert = (
    px: number,
    py: number,
    rx: number,
    ry: number,
    tStem: number,
    height: number,
    depth: number,
    kind: number,
    col: [number, number, number],
    nx: number,
    ny: number,
    nz: number
  ) => {
    verts.push(px, py, rx, ry, tStem, height, depth, kind, col[0], col[1], col[2], nx, ny, nz);
  };

  const pushTri = (
    p0: [number, number],
    p1: [number, number],
    p2: [number, number],
    rx: number,
    ry: number,
    t0: number,
    t1: number,
    t2: number,
    height: number,
    depth: number,
    kind: number,
    c0: [number, number, number],
    c1: [number, number, number],
    c2: [number, number, number],
    n0: [number, number, number],
    n1: [number, number, number],
    n2: [number, number, number]
  ) => {
    pushVert(p0[0], p0[1], rx, ry, t0, height, depth, kind, c0, n0[0], n0[1], n0[2]);
    pushVert(p1[0], p1[1], rx, ry, t1, height, depth, kind, c1, n1[0], n1[1], n1[2]);
    pushVert(p2[0], p2[1], rx, ry, t2, height, depth, kind, c2, n2[0], n2[1], n2[2]);
  };

  // Curved grass blade / main stem ribbon
  const addCurvedBlade = (
    rx: number,
    ry: number,
    height: number,
    lean: number,
    baseHalfW: number,
    tipHalfW: number,
    segs: number,
    depth: number,
    cBase: [number, number, number],
    cTip: [number, number, number]
  ) => {
    let prevL: [number, number] = [rx - baseHalfW, ry];
    let prevR: [number, number] = [rx + baseHalfW, ry];
    let prevT = 0;
    let prevCol = cBase;

    for (let s = 1; s <= segs; s++) {
      const t = s / segs;
      const cx = rx + lean * t * t;
      const cy = ry - height * t;
      const hw = baseHalfW + (tipHalfW - baseHalfW) * Math.pow(t, 0.85);
      const curL: [number, number] = [cx - hw, cy];
      const curR: [number, number] = [cx + hw, cy];
      const curCol = mix3(cBase, cTip, t);
      const nL: [number, number, number] = [-0.45, -0.2, 0.87];
      const nR: [number, number, number] = [0.45, -0.2, 0.87];

      pushTri(prevL, prevR, curR, rx, ry, prevT, prevT, t, height, depth, 0, prevCol, prevCol, curCol, nL, nR, nR);
      pushTri(prevL, curR, curL, rx, ry, prevT, t, t, height, depth, 0, prevCol, curCol, curCol, nL, nR, nL);

      prevL = curL;
      prevR = curR;
      prevT = t;
      prevCol = curCol;
    }
  };

  // Sculpted 2.5D petal (2 segments: base -> mid bulge -> rounded tip)
  const addPetal = (
    cx: number,
    cy: number,
    rx: number,
    ry: number,
    stemH: number,
    depth: number,
    ang: number,
    len: number,
    wid: number,
    squashY: number,
    cInner: [number, number, number],
    cMid: [number, number, number],
    cTip: [number, number, number],
    cupTilt: number
  ) => {
    const ca = Math.cos(ang);
    const sa = Math.sin(ang);
    const px = -sa;
    const py = ca;

    const pt = (along: number, side: number): [number, number] => [
      cx + ca * along + px * side,
      cy + (sa * along + py * side) * squashY,
    ];

    const pBase = pt(len * 0.04, 0);
    const pMidL = pt(len * 0.56, -wid * 0.52);
    const pMidR = pt(len * 0.56, wid * 0.52);
    const pTopL = pt(len * 0.88, -wid * 0.34);
    const pTopR = pt(len * 0.88, wid * 0.34);
    const pTip = pt(len, 0);

    const nBase: [number, number, number] = [ca * 0.15, sa * 0.15, 0.98];
    const nL: [number, number, number] = [ca * 0.45 - px * cupTilt, sa * 0.45 - py * cupTilt, 0.72];
    const nR: [number, number, number] = [ca * 0.45 + px * cupTilt, sa * 0.45 + py * cupTilt, 0.72];
    const nTip: [number, number, number] = [ca * 0.65, sa * 0.65, 0.68];

    pushTri(pBase, pMidL, pMidR, rx, ry, 1, 1, 1, stemH, depth, 1, cInner, cMid, cMid, nBase, nL, nR);
    pushTri(pMidL, pTopL, pTopR, rx, ry, 1, 1, 1, stemH, depth, 1, cMid, cTip, cTip, nL, nL, nR);
    pushTri(pMidL, pTopR, pMidR, rx, ry, 1, 1, 1, stemH, depth, 1, cMid, cTip, cMid, nL, nR, nR);
    pushTri(pTopL, pTip, pTopR, rx, ry, 1, 1, 1, stemH, depth, 1, cTip, cTip, cTip, nL, nTip, nR);
  };

  // Flower center disc
  const addDisc = (
    cx: number,
    cy: number,
    rx: number,
    ry: number,
    stemH: number,
    depth: number,
    rad: number,
    squashY: number,
    segs: number,
    cCenter: [number, number, number],
    cRim: [number, number, number]
  ) => {
    const center: [number, number] = [cx, cy];
    const nC: [number, number, number] = [0, 0, 1];
    for (let i = 0; i < segs; i++) {
      const a0 = (i / segs) * Math.PI * 2;
      const a1 = ((i + 1) / segs) * Math.PI * 2;
      const p0: [number, number] = [cx + Math.cos(a0) * rad, cy + Math.sin(a0) * rad * squashY];
      const p1: [number, number] = [cx + Math.cos(a1) * rad, cy + Math.sin(a1) * rad * squashY];
      const n0: [number, number, number] = [Math.cos(a0) * 0.45, Math.sin(a0) * 0.45, 0.88];
      const n1: [number, number, number] = [Math.cos(a1) * 0.45, Math.sin(a1) * 0.45, 0.88];
      pushTri(center, p0, p1, rx, ry, 1, 1, 1, stemH, depth, 2, cCenter, cRim, cRim, nC, n0, n1);
    }
  };

  // Exact suho.studio palettes
  const FIELD_FAR: [number, number, number] = [0.20, 0.76, 0.98];
  const FIELD_MID: [number, number, number] = [0.16, 0.46, 0.99];
  const FIELD_NEAR: [number, number, number] = [0.11, 0.29, 1.0];
  const FIELD_TINT_A: [number, number, number] = [0.09, 0.31, 0.94];
  const FIELD_TINT_B: [number, number, number] = [0.18, 0.72, 0.97];
  const FIELD_CENTER: [number, number, number] = [0.90, 0.84, 0.49];

  const BLOOD_FAR: [number, number, number] = [0.95, 0.17, 0.24];
  const BLOOD_MID: [number, number, number] = [0.74, 0.08, 0.13];
  const BLOOD_NEAR: [number, number, number] = [0.58, 0.05, 0.09];
  const BLOOD_BASE: [number, number, number] = [0.05, 0.004, 0.008];

  const VIOLET_FAR: [number, number, number] = [0.851, 0.50, 1.0];
  const VIOLET_MID: [number, number, number] = [0.754, 0.428, 1.0];
  const VIOLET_NEAR: [number, number, number] = [0.692, 0.481, 1.0];

  const stemBase: [number, number, number] = [0.055, 0.155, 0.088];
  const bladeMid: [number, number, number] = [0.070, 0.265, 0.118];
  const bladeHi: [number, number, number] = [0.095, 0.330, 0.168];

  const addFlowerHead = (
    cx: number,
    cy: number,
    rx: number,
    ry: number,
    stemH: number,
    depth: number,
    radius: number,
    species: 0 | 1 | 2,
    accent: 'field' | 'blood' | 'violet',
    tilt: number
  ) => {
    const squashY = 1 - tilt * 0.42;
    const rotBase = rand() * Math.PI * 2;

    let cOuter: [number, number, number];
    let cMid: [number, number, number];
    let cInner: [number, number, number];
    let cCore: [number, number, number];

    if (accent === 'blood') {
      cOuter = BLOOD_FAR;
      cMid = BLOOD_MID;
      cInner = mix3(BLOOD_NEAR, BLOOD_BASE, 0.62);
      cCore = BLOOD_BASE;
    } else if (accent === 'violet') {
      cOuter = VIOLET_FAR;
      cMid = VIOLET_MID;
      cInner = mix3(VIOLET_NEAR, [0.10, 0.04, 0.20], 0.55);
      cCore = [0.10, 0.04, 0.20];
    } else {
      const k = clamp(depth, 0, 1);
      const basePigment = k < 0.5 ? mix3(FIELD_FAR, FIELD_MID, k * 2) : mix3(FIELD_MID, FIELD_NEAR, (k - 0.5) * 2);
      const tint = mix3(FIELD_TINT_A, FIELD_TINT_B, rand());
      cOuter = mix3(basePigment, tint, 0.35);
      cMid = mix3(basePigment, [0.05, 0.16, 0.52], 0.42);
      cInner = mix3(basePigment, [0.02, 0.06, 0.20], 0.74);
      cCore = mix3(FIELD_CENTER, cOuter, 0.45);
    }

    if (species === 1) {
      // Multi-ring layered rose ([9, 7, 6, 5] for hero crimson rose) with sculptural crevices between whorls
      const rings = accent === 'blood' ? [9, 7, 6, 5] : [6, 5, 4];
      for (let w = 0; w < rings.length; w++) {
        const count = rings[w];
        const ringFrac = 1 - w * (accent === 'blood' ? 0.22 : 0.27);
        const pLen = radius * ringFrac;
        const pWid = pLen * (accent === 'blood' ? 0.56 : 0.48);
        const wOff = rotBase + w * 0.52;
        const ringInner = mix3(cInner, cCore, 0.35 + w * 0.16);
        const ringMid = mix3(cMid, cInner, w * 0.12);
        const ringTip = mix3(cOuter, cMid, w * 0.08);
        for (let p = 0; p < count; p++) {
          const ang = wOff + (p / count) * Math.PI * 2 + (rand() - 0.5) * 0.18;
          addPetal(cx, cy, rx, ry, stemH, depth, ang, pLen, pWid, squashY, ringInner, ringMid, ringTip, 0.54);
        }
      }
      // Sculpted dark ribbed heart cavity matching suho.studio's crimson rose center
      addDisc(cx, cy - radius * 0.04, rx, ry, stemH, depth, radius * (accent === 'blood' ? 0.25 : 0.18), squashY, 12, cCore, cInner);
    } else if (species === 0) {
      // Slender-petal daisy / violet companion with airy black negative space between petals
      const count = accent === 'violet' ? 14 : 8 + Math.floor(rand() * 4);
      for (let p = 0; p < count; p++) {
        const ang = rotBase + (p / count) * Math.PI * 2 + (rand() - 0.5) * 0.14;
        const pLen = radius * (0.84 + rand() * 0.24);
        const pWid = radius * (accent === 'violet' ? 0.28 : 0.30);
        addPetal(cx, cy, rx, ry, stemH, depth, ang, pLen, pWid, squashY, cInner, cMid, cOuter, 0.44);
      }
      addDisc(cx, cy, rx, ry, stemH, depth, radius * 0.20, squashY, 10, cCore, cInner);
    } else {
      // Species 2: Airy wind-swept wildflower cluster / drooping bell blooms
      const florets = 4 + Math.floor(rand() * 3);
      for (let f = 0; f < florets; f++) {
        const fx = cx + (rand() - 0.5) * radius * 1.25;
        const fy = cy + (rand() - 0.35) * radius * 0.95;
        const fr = radius * (0.32 + rand() * 0.24);
        const petals = 4 + Math.floor(rand() * 3);
        for (let p = 0; p < petals; p++) {
          const ang = rotBase + (p / petals) * Math.PI * 2 + f * 0.55;
          addPetal(fx, fy, rx, ry, stemH, depth, ang, fr, fr * 0.42, squashY, cInner, cMid, cOuter, 0.42);
        }
      }
    }

    anchors.push({
      rootX: rx,
      rootY: ry,
      crownX: cx,
      crownY: cy,
      radius,
      color: cOuter,
    });
  };

  /* ── 7 Depth Rows (0 = far horizon .. 6 = near foreground) matching suho.studio "field" layout ── */
  const isDesktop = aspect >= 1.15;
  for (let row = 0; row < 7; row++) {
    const a = row / 6; // 0 far -> 1 near
    const plantCount = Math.round((isDesktop ? 3.5 : 2.6) + (isDesktop ? 42 : 28) * Math.pow(1 - a, 3.2));
    const yRow = 0.65 + a * 0.35; // settled y lifts by -0.145, rising vividly above the wooden table while keeping clean sky below the full-size Moon

    // Background grass tufts along horizon & mid rows (airy, dark forest-green)
    const tuftCount = Math.round(10 + (1 - a) * 18);
    for (let t = 0; t < tuftCount; t++) {
      const tx = ((t + rand() * 0.85) / tuftCount) * aspect;
      const ty = yRow + (rand() - 0.5) * 0.08;
      const bladesInTuft = a < 0.35 ? 2 : 3;
      for (let b = 0; b < bladesInTuft; b++) {
        const bh = (0.07 + rand() * 0.13) * (0.65 + a * 0.55);
        const lean = (rand() - 0.44) * 0.06 + (a < 0.4 && tx > aspect * 0.52 ? 0.032 : 0);
        const wBase = 0.0012 + a * 0.0022;
        const cB = mix3(SKY_INK, stemBase, 0.45 + a * 0.32);
        const cT = mix3(SKY_INK, rand() > 0.45 ? bladeMid : bladeHi, 0.38 + (1 - a) * 0.36);
        addCurvedBlade(tx + (rand() - 0.5) * 0.014, ty, bh, lean, wBase, 0.0003, 5, a * 0.92, cB, cT);
      }
    }

    // Wildflower plants across the row
    for (let i = 0; i < plantCount; i++) {
      const rx = ((i + 0.15 + rand() * 0.7) / plantCount) * aspect;
      // Leave clean breathing space around the hero crimson rose on front rows
      if (row >= 3 && Math.abs(rx - aspect * 0.57) < 0.22) continue;

      const ry = yRow + (rand() - 0.5) * 0.065;
      const stemH = (0.10 + rand() * 0.12) * (0.72 + a * 0.48);
      const lean = (rand() - 0.46) * 0.045 + (rx > aspect * 0.54 ? 0.028 : 0);
      const stemW = 0.0010 + a * 0.0028;

      const segs = row >= 4 ? 10 : 6;
      const cStemB = mix3(SKY_INK, stemBase, 0.42 + a * 0.34);
      const cStemT = mix3(SKY_INK, bladeMid, 0.48 + a * 0.30);
      addCurvedBlade(rx, ry, stemH, lean, stemW, stemW * 0.32, segs, a, cStemB, cStemT);

      // Pair of subtle stem leaves on mid/near plants
      if (row >= 2 && rand() > 0.45) {
        const ly = ry - stemH * 0.42;
        const lx = rx + lean * 0.18;
        addCurvedBlade(lx, ly, stemH * 0.25, -0.025 - rand() * 0.018, stemW * 1.25, 0.0004, 4, a, cStemB, bladeHi);
        addCurvedBlade(lx, ly, stemH * 0.24, 0.025 + rand() * 0.018, stemW * 1.25, 0.0004, 4, a, cStemB, bladeHi);
      }

      const cx = rx + lean;
      const cy = ry - stemH;
      const rad = (0.021 + rand() * 0.020) * (0.76 + a * 0.78);
      const spPick = rand();
      const species: 0 | 1 | 2 = spPick < 0.36 ? 0 : spPick < 0.76 ? 2 : 1;
      const tilt = row < 3 ? 0.36 + rand() * 0.3 : 0.20 + rand() * 0.25;

      addFlowerHead(cx, cy, rx, ry, stemH, a, rad, species, 'field', tilt);
    }
  }

  /* ── Iconic Blue Drooping Accent Clusters (elevated clearly above the wooden table) ── */
  const blueAccents = [
    { x: aspect * 0.09, y: 0.59, h: 0.15, r: 0.054, sp: 2 as const },
    { x: aspect * 0.18, y: 0.64, h: 0.17, r: 0.048, sp: 2 as const },
    { x: aspect * 0.36, y: 0.61, h: 0.18, r: 0.058, sp: 1 as const },
    { x: aspect * 0.85, y: 0.60, h: 0.19, r: 0.064, sp: 2 as const },
  ];
  for (const ba of blueAccents) {
    addCurvedBlade(ba.x, ba.y + 0.24, ba.h + 0.24, 0.012, 0.0032, 0.001, 8, 0.72, stemBase, bladeMid);
    addFlowerHead(ba.x + 0.012, ba.y, ba.x, ba.y + 0.24, ba.h + 0.24, 0.72, ba.r, ba.sp, 'field', 0.22);
  }

  /* ── Companion Violet Flower blooming prominently above-left of the wooden table ── */
  {
    const vx = aspect * (isDesktop ? 0.27 : 0.25);
    const vy = isDesktop ? 0.66 : 0.69;
    addCurvedBlade(vx, 1.12, 1.12 - vy, -0.015, 0.0046, 0.0015, 12, 0.88, stemBase, bladeMid);
    addFlowerHead(vx - 0.015, vy, vx, 1.12, 1.12 - vy, 0.88, isDesktop ? 0.072 : 0.078, 0, 'violet', 0.16);
  }

  /* ── HERO FOREGROUND CRIMSON ROSE ("blood") elevated cleanly above the wooden tabletop ── */
  const heroX = aspect * (isDesktop ? 0.60 : 0.62);
  const heroRootY = 1.15;
  const heroCrownY = isDesktop ? 0.675 : 0.70;
  const heroStemH = heroRootY - heroCrownY;
  const heroRadius = isDesktop ? 0.156 : 0.142;

  // Curved 14-segment dark forest-green hero stem + 2 subtle leaves
  addCurvedBlade(heroX, heroRootY, heroStemH, 0.008, 0.0062, 0.0024, 14, 0.96, stemBase, bladeMid);
  addCurvedBlade(heroX + 0.002, heroRootY - heroStemH * 0.42, 0.095, -0.048, 0.007, 0.0008, 6, 0.94, stemBase, bladeHi);
  addCurvedBlade(heroX + 0.004, heroRootY - heroStemH * 0.36, 0.088, 0.045, 0.007, 0.0008, 6, 0.94, stemBase, bladeHi);

  addFlowerHead(heroX + 0.008, heroCrownY, heroX, heroRootY, heroStemH, 0.98, heroRadius, 1, 'blood', 0.08);

  /* ── Sparse Foreground Grass Blades framing the bottom edge (subtle dark forest-green) ── */
  const fgCount = isDesktop ? 26 : 16;
  for (let i = 0; i < fgCount; i++) {
    const gx = ((i + rand() * 0.8) / fgCount) * aspect;
    // Keep the crimson hero bloom uncluttered
    if (Math.abs(gx - heroX) < 0.14) continue;
    const gy = 1.04 + rand() * 0.08;
    const gh = 0.10 + rand() * 0.18;
    const lean = (rand() - 0.45) * 0.045;
    addCurvedBlade(
      gx,
      gy,
      gh,
      lean,
      0.0038 + rand() * 0.0022,
      0.0005,
      7,
      0.99,
      mix3(SKY_INK, stemBase, 0.65),
      mix3(SKY_INK, bladeMid, 0.58)
    );
  }

  return {
    vertices: new Float32Array(verts),
    vertexCount: verts.length / VERT_STRIDE,
    triangleCount: Math.floor(verts.length / VERT_STRIDE / 3),
    anchors,
  };
}

/* ═══════════════════════════════════════════════════════════════════════════
   GLSL ES 3.00 SHADERS
   ═══════════════════════════════════════════════════════════════════════════ */

const QUAD_VS = `#version 300 es
precision highp float;
const vec2 POS[3] = vec2[3](vec2(-1.0, -1.0), vec2(3.0, -1.0), vec2(-1.0, 3.0));
out vec2 vUv;
void main() {
  vec2 p = POS[gl_VertexID];
  vUv = p * 0.5 + 0.5;
  gl_Position = vec4(p, 0.0, 1.0);
}
`;

/* ── PASS 1: SKY (Night sky, dust band, 2-layer stars, 2 async meteors, cratered moon + aura, 5 cyan fireflies) ── */
const SKY_FS = `#version 300 es
precision highp float;
in vec2 vUv;
out vec4 fragColor;

uniform float uTime;
uniform float uAspect;
uniform float uHorizon;
uniform vec3 uMoon; // (x, y, radius) in scene coords x in [0, uAspect], y in [0, 1]

const vec3 SKY_INK = vec3(0.009, 0.016, 0.032);

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float vnoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
  for (int i = 0; i < 5; i++) {
    v += a * vnoise(p);
    p = rot * p * 2.03 + vec2(7.1, 3.7);
    a *= 0.5;
  }
  return v;
}

vec3 starTemp(float h) {
  if (h < 0.25) return vec3(1.0, 0.83, 0.67);
  if (h < 0.72) return vec3(0.88, 0.93, 1.0);
  return vec3(0.58, 0.75, 1.0);
}

vec3 starLayer(vec2 p, float spacing, float time, float aboveGround, bool anchors) {
  vec2 cell = floor(p / spacing);
  vec2 f = fract(p / spacing) - 0.5;
  float h = hash21(cell + (anchors ? 71.3 : 19.7));
  float clump = vnoise(p * (anchors ? 3.1 : 7.7) + vec2(4.2, 1.9));
  float thresh = anchors ? 0.84 : 0.74;
  if (h < thresh - clump * 0.09) return vec3(0.0);

  vec2 jitter = (vec2(hash21(cell + 3.1), hash21(cell + 17.9)) - 0.5) * 0.68;
  vec2 d = (f - jitter) * spacing;
  float dist = length(d);

  float seed = hash21(cell + 43.2);
  float shimmer = 0.62 + 0.38 * sin(time * (0.42 + seed * 0.82) + seed * 24.0)
                       * (0.75 + 0.25 * sin(time * 1.61 + seed * 11.0));

  float coreR = anchors ? 0.0046 : 0.0026;
  float glow = exp(-dist / coreR);
  float crossSpike = 0.0;
  if (anchors && h > 0.93) {
    crossSpike = exp(-abs(d.x) / 0.0014) * exp(-abs(d.y) / 0.015)
               + exp(-abs(d.y) / 0.0014) * exp(-abs(d.x) / 0.015);
    crossSpike *= 0.52;
  }

  float lum = (glow + crossSpike) * shimmer * aboveGround * (anchors ? 1.15 : 0.72);
  return starTemp(hash21(cell + 89.1)) * lum;
}

vec3 meteorTrack(vec2 p, float time, float period, float seedOff, float aboveGround) {
  float cycle = floor(time / period);
  float localT = mod(time, period);
  float dur = 0.72 + hash21(vec2(cycle, seedOff)) * 0.70;
  if (localT > dur) return vec3(0.0);

  float prog = localT / dur;
  float env = sin(prog * 3.14159265);
  vec2 start = vec2(
    uAspect * (0.28 + hash21(vec2(cycle + 1.3, seedOff)) * 0.65),
    0.04 + hash21(vec2(cycle + 5.7, seedOff)) * 0.24
  );
  vec2 dir = normalize(vec2(-0.82 - hash21(vec2(cycle, seedOff + 3.1)) * 0.35, 0.42 + hash21(vec2(cycle, seedOff + 9.2)) * 0.28));
  vec2 head = start + dir * (prog * 0.42);
  vec2 rel = p - head;
  float along = dot(rel, -dir);
  float perp = abs(dot(rel, vec2(-dir.y, dir.x)));

  float trail = step(0.0, along) * exp(-along * 18.0) * exp(-perp * 390.0);
  float core = exp(-length(rel) * 260.0);
  vec3 col = mix(vec3(0.72, 0.86, 1.0), vec3(1.0, 0.91, 0.76), smoothstep(0.0, 0.14, along));
  return col * (trail * 0.9 + core * 1.4) * env * aboveGround;
}

void main() {
  // Scene coords: x in [0, uAspect], y in [0, 1] (0 = top, 1 = bottom)
  vec2 p = vec2(vUv.x * uAspect, 1.0 - vUv.y);
  float ground = mix(0.97, 0.43, uHorizon);
  float aboveGround = 1.0 - smoothstep(ground - 0.02, ground + 0.10, p.y);

  vec3 col = SKY_INK;

  // Subtle diagonal Milky-Way / night-cloud dust band (kept whisper-quiet against pitch-black #020408 sky)
  vec2 bandUv = vec2(p.x * 1.15 + p.y * 0.85, p.y * 1.65 - p.x * 0.55);
  float bandShape = exp(-pow((p.y - (0.32 - p.x * 0.10)) * 3.8, 2.0));
  float dust = fbm(bandUv * 2.2 + vec2(uTime * 0.008, -uTime * 0.003));
  float wisp = fbm(p * vec2(2.6, 4.2) + vec2(uTime * 0.014, 0.0));
  float dustIntensity = (bandShape * smoothstep(0.42, 0.82, dust) * 0.72 + smoothstep(0.56, 0.88, wisp) * 0.38)
                      * aboveGround * mix(0.20, 1.0, uHorizon);
  col += vec3(0.055, 0.073, 0.115) * dustIntensity * 0.62;

  // 2-layer starfield
  vec2 moonVec = p - uMoon.xy;
  float moonDist = length(moonVec);
  float outsideMoon = smoothstep(uMoon.z * 0.96, uMoon.z * 1.08, moonDist);
  col += starLayer(p, 0.046, uTime, aboveGround, false) * outsideMoon;
  col += starLayer(p, 0.135, uTime, aboveGround, true) * outsideMoon;

  // 2 asynchronous meteor streaks
  col += meteorTrack(p, uTime + 3.2, 11.3, 1.7, aboveGround) * outsideMoon;
  col += meteorTrack(p, uTime + 11.8, 18.7, 9.4, aboveGround) * outsideMoon;

  // Cratered 3D Lunar Moon + atmospheric aureole
  if (moonDist < uMoon.z) {
    vec2 m = moonVec / uMoon.z;
    float nz = sqrt(max(0.0, 1.0 - dot(m, m)));
    vec3 N = normalize(vec3(m.x, m.y, nz));

    // Highland / maria fBm albedo
    float highland = smoothstep(0.26, 0.74, fbm(m * 3.1 + vec2(11.0, 7.0)));
    float albedo = mix(0.30, 0.88, highland);

    // 7 procedural lunar craters (dark basin + subtly lit rim)
    const vec3 CRATERS[7] = vec3[7](
      vec3(-0.34, -0.18, 0.22),
      vec3( 0.24, -0.32, 0.18),
      vec3(-0.14,  0.34, 0.24),
      vec3( 0.36,  0.14, 0.16),
      vec3(-0.52,  0.16, 0.14),
      vec3( 0.04, -0.06, 0.15),
      vec3( 0.18,  0.46, 0.13)
    );
    for (int i = 0; i < 7; i++) {
      float cd = length(m - CRATERS[i].xy) / CRATERS[i].z;
      float basin = 1.0 - smoothstep(0.0, 0.85, cd);
      float rim = exp(-pow((cd - 0.95) * 5.2, 2.0));
      albedo = albedo * (1.0 - basin * 0.34) + rim * 0.12;
    }

    // Oblique sunlight from left-upper-left matching crescent highlight + faint earthshine
    vec3 L = normalize(vec3(-0.63, -0.32, 0.78));
    // Crescent directional bias emphasizing lower-left lit limb & crisp top-right lunar rim
    vec3 Lcres = normalize(vec3(-0.88, 0.18, 0.26));
    vec3 Lrim = normalize(vec3(0.42, -0.86, 0.14));
    float diffMain = max(0.0, dot(N, Lcres));
    float diffSoft = max(0.0, dot(N, L));
    float diffRim = pow(max(0.0, dot(N, Lrim)), 2.8) * smoothstep(0.35, 0.95, length(m));

    float light = 0.11 * pow(nz, 0.45) + pow(diffMain, 1.85) * 0.98 + diffSoft * 0.16 + diffRim * 0.56;
    vec3 moonPigment = mix(vec3(0.48, 0.57, 0.72), vec3(1.0, 0.97, 0.87), highland);
    // Softly calm moon when user is reading contact form (horizon ~ 0)
    float readCalm = mix(0.76, 1.0, uHorizon);
    col = mix(SKY_INK, moonPigment * albedo * light * 1.28 * readCalm, smoothstep(uMoon.z, uMoon.z * 0.96, moonDist));
  } else {
    float shell = moonDist - uMoon.z;
    float haloNoise = 0.75 + 0.25 * vnoise(p * 6.5 + vec2(uTime * 0.04, -uTime * 0.02));
    float aureole = exp(-shell * 52.0) * 0.10;
    float atmosphere = exp(-shell * 16.0) * 0.026 * haloNoise;
    vec3 auraCol = mix(vec3(0.42, 0.57, 0.90), vec3(0.70, 0.82, 1.0), exp(-shell * 28.0));
    col += auraCol * (aureole + atmosphere) * aboveGround;
  }

  // 5 Cyan Pulsing Fireflies across lower meadow when horizon rises
  float ffLit = smoothstep(0.18, 0.62, uHorizon);
  if (ffLit > 0.001) {
    for (int i = 0; i < 5; i++) {
      float fi = float(i);
      float fx = mod(uTime * (0.041 + fi * 0.0075) + fi * 0.37, uAspect + 0.16) - 0.08;
      float fy = 0.63 + fract(fi * 0.273 + 0.11) * 0.34 + sin(uTime * 0.63 + fi * 1.7) * 0.017;
      float pulse = pow(0.5 + 0.5 * sin(uTime * 1.55 + fi * 1.93), 3.0);
      float fd = length(p - vec2(fx, fy));
      float glow = exp(-fd * 115.0) * 1.15 + exp(-fd * 38.0) * 0.24;
      col += vec3(0.68, 0.95, 1.0) * glow * pulse * ffLit;
    }
  }

  fragColor = vec4(col, 1.0);
}
`;

/* ── PASS 2: FIELD (Procedural 2.5D Botanical Mesh with Travelling Wind Front + Cursor Parting) ── */
const FIELD_VS = `#version 300 es
precision highp float;

layout(location = 0) in vec2 aPos;
layout(location = 1) in vec2 aRoot;
layout(location = 2) in vec4 aParam; // (tStem, height, depth, kind)
layout(location = 3) in vec3 aColor;
layout(location = 4) in vec3 aNormal;

uniform float uTime;
uniform float uAspect;
uniform float uLift;
uniform float uBloom;
uniform float uStir;
uniform float uGust;
uniform vec2 uPointer;
uniform vec2 uPointerVel;
uniform vec3 uMoon;

out vec3 vColor;
out vec3 vNormal;
out vec2 vScenePos;
out float vDepth;
out float vKind;

float windNoise(float x) {
  float i = floor(x);
  float f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  float a = fract(sin(i * 127.1) * 43758.5453);
  float b = fract(sin((i + 1.0) * 127.1) * 43758.5453);
  return mix(a, b, f);
}

float windNoise2(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = fract(sin(dot(i, vec2(127.1, 311.7))) * 43758.5453);
  float b = fract(sin(dot(i + vec2(1.0, 0.0), vec2(127.1, 311.7))) * 43758.5453);
  float c = fract(sin(dot(i + vec2(0.0, 1.0), vec2(127.1, 311.7))) * 43758.5453);
  float d = fract(sin(dot(i + vec2(1.0, 1.0), vec2(127.1, 311.7))) * 43758.5453);
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

// Exact suho.studio travelling wind front windAt(time, root)
float windAt(float time, vec2 root) {
  vec2 airUv = root * vec2(1.3, 0.74) + vec2(-time * 0.085, time * 0.022);
  float air = windNoise2(airUv);
  float calm = 0.72 + 0.46 * smoothstep(0.22, 0.78, windNoise(time * 0.058 + 11.0));
  float front = time * 0.46 - root.x * 1.58 - root.y * 0.62 + (air - 0.5) * 1.35;
  float gust = smoothstep(0.30, 0.82, windNoise(front * 0.34 + 4.0));
  float body = 0.072 + 0.062 * sin(front * 1.28);
  return calm * (gust * body + 0.017 * sin(front * 0.6 + 2.0))
       + 0.022 * sin(time * 0.071 + 1.2)
       + 0.012 * sin(time * 0.031)
       + 0.009 * (air - 0.5);
}

void main() {
  float t = aParam.x;
  float height = aParam.y;
  float depth = aParam.z;
  float kind = aParam.w;

  float lag = mix(0.05, 0.42, depth);
  float wStem = windAt(uTime - lag, aRoot) + uStir * 0.055 + uGust * 0.09;

  // Gentle, light cursor-driven directional sway + whisper-soft proximity parting
  vec2 rootLifted = vec2(aRoot.x, aRoot.y + uLift);
  vec2 crownLifted = vec2(aRoot.x, aRoot.y - height + uLift);
  vec2 midLifted = mix(rootLifted, crownLifted, 0.65);
  vec2 toCrown = crownLifted - uPointer;
  float crownDist = min(length(toCrown), length(midLifted - uPointer));
  float nearField = exp(-crownDist * 4.8);
  float closePart = exp(-crownDist * 6.8);
  float velMag = length(uPointerVel);

  // Subtle light sway following cursor direction + gentle parting
  float cursorSwayX = uPointerVel.x * nearField * 0.22 + clamp(toCrown.x, -0.25, 0.25) * closePart * 0.075;
  float cursorLiftY = uPointerVel.y * nearField * 0.07 + clamp(toCrown.y, -0.18, 0.18) * closePart * 0.025;
  float amount = wStem + cursorSwayX;

  // Sunrise botanical rise: stems emerge bent/curved from below, then straighten upright as light hits
  float plantSign = sign(sin(aRoot.x * 39.7 + aRoot.y * 23.1) + 0.001);
  float rowLag = (1.0 - depth) * 0.16;
  float stemStraight = smoothstep(0.04 + rowLag * 0.5, 0.68 + rowLag * 0.5, uBloom);
  float stemDroop = (1.0 - stemStraight) * (1.0 - stemStraight);
  vec2 droopBend = vec2(
    plantSign * height * 0.36 * stemDroop * t * t,
    height * 0.48 * stemDroop * t * t
  );

  // Quadratic stem bend + subtle arc drop + light vertical follow + sunrise stem straightening
  vec2 bend = vec2(
    height * amount * t * t * 1.85,
    height * amount * amount * t * t * t * 0.66 + height * cursorLiftY * t * t * 0.55
  ) + droopBend;
  vec2 pos = aPos + bend;

  // Crown wind lag (0.32s) + sunrise upward bud-to-bloom unfurling + light cursor nod + delicate petal flutter
  if (kind > 0.5) {
    float rowDelay = (1.0 - depth) * 0.20;
    float bloomLocal = smoothstep(0.24 + rowDelay, 0.94 + rowDelay * 0.3, uBloom);
    float bloomOpen = bloomLocal * bloomLocal * (3.0 - 2.0 * bloomLocal);
    float bloomElastic = bloomOpen * (1.0 + 0.055 * sin(bloomOpen * 3.14159));

    float headWind = windAt(uTime - lag - 0.32, aRoot) + cursorSwayX * 0.42 + uGust * 0.06;
    float droopHeadTilt = plantSign * 0.68 * stemDroop;
    float headAngle = clamp(headWind * 0.85, -0.38, 0.38) + droopHeadTilt;
    vec2 crownCenter = vec2(aRoot.x, aRoot.y - height) + bend;
    vec2 rel = pos - crownCenter;

    // Folded upward bud -> wide open blossom as sunlight hits (petals spread outward & open up)
    float foldWidth = mix(0.24, 1.0, bloomElastic);
    float foldCupY = mix(rel.y * 0.48 - abs(rel.x) * 0.68, rel.y, bloomElastic);
    rel = vec2(rel.x * foldWidth, foldCupY);

    float ca = cos(headAngle);
    float sa = sin(headAngle);
    rel = vec2(rel.x * ca - rel.y * sa, rel.x * sa + rel.y * ca);
    if (kind < 1.5) {
      float excite = 1.0 + nearField * min(velMag * 0.85, 0.75);
      float flutter = sin(uTime * (2.6 + nearField * 1.1) + aPos.x * 26.0 + aPos.y * 19.0) * 0.006 * excite * (0.35 + depth * 0.65) * bloomOpen;
      rel += vec2(flutter, flutter * 0.45);
    }
    pos = crownCenter + rel;
  }

  // Apply smooth vertical meadow lift (garden rises gracefully from below into the light)
  pos.y += uLift + (1.0 - stemStraight) * (0.05 + depth * 0.08);

  vColor = aColor;
  vNormal = aNormal;
  vScenePos = pos;
  vDepth = depth;
  vKind = kind;

  vec2 ndc = vec2(pos.x / uAspect * 2.0 - 1.0, 1.0 - pos.y * 2.0);
  gl_Position = vec4(ndc, 0.0, 1.0);
}
`;

const FIELD_FS = `#version 300 es
precision highp float;

in vec3 vColor;
in vec3 vNormal;
in vec2 vScenePos;
in float vDepth;
in float vKind;

uniform vec3 uMoon;
uniform float uHorizon;

out vec4 fragColor;

const vec3 SKY_INK = vec3(0.009, 0.016, 0.032);

void main() {
  vec3 N = normalize(vNormal);
  vec3 toMoon = normalize(vec3(uMoon.xy - vScenePos, 0.55));
  float diffuse = max(0.0, dot(N, toMoon));
  float lunarRim = pow(diffuse, 3.5) * (0.42 + 0.32 * uHorizon);

  vec3 col = vColor;
  if (vKind < 0.5) {
    // Foliage: subtle moonlight + atmospheric blend into SKY_INK to avoid neon green
    col *= (0.34 + 0.62 * diffuse) + lunarRim * 0.28;
    col = mix(SKY_INK, col, mix(0.48, 0.74, vDepth));
  } else {
    // Petals & centers: velvety directional moonlight + crisp specular lunar rim
    col *= (0.24 + 0.78 * diffuse);
    col += vec3(0.75, 0.86, 1.0) * lunarRim * (vKind < 1.5 ? 0.20 : 0.08);
    // Subtle depth haze for distant meadow rows
    col = mix(SKY_INK, col, mix(0.64, 1.0, vDepth));
  }

  fragColor = vec4(col, 1.0);
}
`;

/* ── PASS 2B: CLICK FLOWER BURST (56 petals + pollen streaks drifting downwind) ── */
const BURST_VS = `#version 300 es
precision highp float;

layout(location = 0) in vec4 aSeed; // (angle, speed, size, isPollen)

uniform float uAspect;
uniform float uAge;
uniform vec2 uOrigin;

out float vAlpha;
out float vIsPollen;

void main() {
  float prog = clamp(uAge / 1.45, 0.0, 1.0);
  float ang = aSeed.x;
  float spd = aSeed.y;
  float isPollen = aSeed.w;

  // Drift outward + downwind right-upward
  vec2 vel = vec2(cos(ang) * spd, sin(ang) * spd * 0.85);
  vec2 drift = vec2(0.11 * prog * prog, -0.05 * prog + 0.04 * prog * prog);
  vec2 pos = uOrigin + vel * (1.0 - exp(-prog * 3.4)) * 0.28 + drift;

  vAlpha = (1.0 - prog) * smoothstep(0.0, 0.08, prog);
  vIsPollen = isPollen;

  vec2 ndc = vec2(pos.x / uAspect * 2.0 - 1.0, 1.0 - pos.y * 2.0);
  gl_Position = vec4(ndc, 0.0, 1.0);
  gl_PointSize = aSeed.z * (1.0 - prog * 0.55);
}
`;

const BURST_FS = `#version 300 es
precision highp float;
in float vAlpha;
in float vIsPollen;
uniform vec3 uBurstColor;
out vec4 fragColor;

void main() {
  vec2 c = gl_PointCoord - 0.5;
  float d = length(c);
  if (d > 0.5) discard;
  float glow = smoothstep(0.5, 0.05, d);
  vec3 col = mix(uBurstColor, vec3(0.95, 0.94, 0.82), vIsPollen * 0.55);
  fragColor = vec4(col * glow * vAlpha * 1.4, glow * vAlpha);
}
`;

const DRAW_FS = `#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D uDrawTex;
out vec4 fragColor;
void main() {
  vec4 d = texture(uDrawTex, vec2(vUv.x, 1.0 - vUv.y));
  if (d.a < 0.01) discard;
  fragColor = vec4(d.rgb * 0.58, d.a * 0.82);
}
`;

/* ── PASS 3: CELLS (6-point shape match vs 55-glyph atlas + 8x8 Bayer + 4-neighbor contrast + temporal hysteresis) ── */
const CELLS_FS = `#version 300 es
precision highp float;

in vec2 vUv;

layout(location = 0) out vec4 outColor;
layout(location = 1) out vec4 outMeta; // R = glyphIndex/255, G = presence, B = peak, A = 1

uniform sampler2D uScene;
uniform sampler2D uShapes;     // 2 x 55 RGBA32F
uniform sampler2D uPrevMeta;   // previous frame outMeta for temporal hysteresis
uniform vec2 uGrid;            // (cols, rows)
uniform float uAspect;
uniform float uHorizon;
uniform vec3 uMoon;
uniform float uHistory;        // 0 on first frame, 1 after
uniform float uMoving;         // 0..1 scroll stir factor

const vec2 SHAPE_PTS[6] = vec2[6](
  vec2(0.34, 0.22),
  vec2(0.66, 0.16),
  vec2(0.34, 0.53),
  vec2(0.66, 0.47),
  vec2(0.34, 0.84),
  vec2(0.66, 0.78)
);

// Recursive 8x8 Bayer dither matrix
float bayer2(vec2 a) {
  a = floor(a);
  return fract(a.x * 0.5 + a.y * a.y * 0.75);
}
float bayer4(vec2 a) { return bayer2(0.5 * a) * 0.25 + bayer2(a); }
float bayer8(vec2 a) { return bayer4(0.5 * a) * 0.25 + bayer2(a); }

float lumaPeak(vec3 c) {
  return max(max(c.r, c.g), c.b);
}

void main() {
  vec2 cell = floor(vUv * uGrid);
  vec2 cellOriginUv = cell / uGrid;
  vec2 cellSpanUv = 1.0 / uGrid;

  // Sample 6 spatial shape points inside this cell from scene FBO (4*cols x 6*rows)
  float sVal[6];
  vec3 avgCol = vec3(0.0);
  vec3 peakCol = vec3(0.0);
  float peak = 0.0;

  for (int i = 0; i < 6; i++) {
    // Flip Y inside cell so SHAPE_PTS.y = 0 is top of glyph cell
    vec2 su = cellOriginUv + vec2(SHAPE_PTS[i].x, 1.0 - SHAPE_PTS[i].y) * cellSpanUv;
    vec3 c = texture(uScene, su).rgb;
    float p = lumaPeak(c);
    sVal[i] = p;
    avgCol += c;
    if (p > peak) {
      peak = p;
      peakCol = c;
    }
  }
  avgCol /= 6.0;

  // Cardinal 4-neighbor average for subtractive directional contrast (definition)
  vec2 centerUv = (cell + 0.5) / uGrid;
  float nL = lumaPeak(texture(uScene, centerUv - vec2(cellSpanUv.x, 0.0)).rgb);
  float nR = lumaPeak(texture(uScene, centerUv + vec2(cellSpanUv.x, 0.0)).rgb);
  float nD = lumaPeak(texture(uScene, centerUv - vec2(0.0, cellSpanUv.y)).rgb);
  float nU = lumaPeak(texture(uScene, centerUv + vec2(0.0, cellSpanUv.y)).rgb);
  float neighborAvg = (nL + nR + nD + nU) * 0.25;
  float relief = peak / max(neighborAvg, 0.012);
  float definition = clamp(pow(relief, 0.34), 0.78, 1.0);

  // Previous frame hysteresis
  vec4 prev = texelFetch(uPrevMeta, ivec2(cell), 0);
  float prevGlyph = floor(prev.r * 255.0 + 0.5);
  float prevPresent = prev.g;

  // Presence gate with temporal hysteresis
  float gate = 0.07 - 0.019 * step(0.5, prevPresent) * uHistory;
  if (peak < gate) {
    outColor = vec4(0.0, 0.0, 0.0, 1.0);
    outMeta = vec4(0.0, 0.0, peak, 1.0);
    return;
  }

  // Scene coordinates of cell center for context classification
  vec2 sceneP = vec2(centerUv.x * uAspect, 1.0 - centerUv.y);
  float ground = mix(0.97, 0.43, uHorizon);
  float moonDist = length(sceneP - uMoon.xy);
  bool moonCell = moonDist < uMoon.z;
  float moonAura = exp(-max(0.0, moonDist - uMoon.z) * 18.0);

  vec3 repCol = mix(avgCol, peakCol, 0.58);
  // Ruby hue preservation so crimson petals stay saturated even at dark folds
  float ruby = smoothstep(0.08, 0.35, repCol.r - max(repCol.g, repCol.b));
  repCol = mix(repCol, peakCol, ruby * 0.35);

  bool foliageCell = repCol.g > max(repCol.r, repCol.b) * 1.14 && repCol.g > 0.08;
  bool saturatedBloom = (repCol.r - max(repCol.g, repCol.b) > 0.10)
                     || (repCol.b - max(repCol.r, repCol.g) > 0.14);
  bool skyCell = !moonCell && sceneP.y < ground && !saturatedBloom && !foliageCell;

  // Select allowed context mask bit:
  // 1: nightBase, 2: aniso, 4: foliage, 8: moon, 16: moonAura, 32: skyDim, 64: skyBright
  int requiredMask = 1;
  if (foliageCell) {
    requiredMask = 4;
  } else if (moonCell) {
    requiredMask = 8;
  } else if (skyCell && peak > 0.52) {
    // Allow bright hand-drawn luminous writing strokes in the sky to use crisp full ASCII shapes
    requiredMask = 1;
  } else if (skyCell && moonAura > 0.18 && peak > 0.09) {
    requiredMask = 16;
  } else if (skyCell && uHorizon > 0.94 && peak < 0.15) {
    requiredMask = 2;
  } else if (skyCell) {
    requiredMask = peak < 0.24 ? 32 : 64;
  }

  // Target visual density with 8x8 Bayer ordered dither
  float dither = (bayer8(cell) - 0.47) * 0.055;
  float density = moonCell
    ? clamp(pow(peak, 0.80) * 0.96 + dither * 0.65, 0.07, 0.96)
    : clamp(mix(0.24, 0.88, pow(peak, 0.72)) * definition + dither, 0.04, 1.0);

  // Normalize 6 shape samples to [0, 1] relative to cell peak
  float normS[6];
  float invPeak = 1.0 / max(peak, 0.001);
  for (int i = 0; i < 6; i++) {
    normS[i] = clamp(sVal[i] * invPeak, 0.0, 1.0);
  }

  // Search matching glyph across the 55-glyph shape table
  int bestIdx = 1;
  float bestScore = 1e9;
  float hystMul = mix(1.0, mix(mix(0.72, 0.90, smoothstep(0.12, 0.50, peak)), 1.0, uMoving), uHistory);

  for (int g = 1; g < 55; g++) {
    vec4 s03 = texelFetch(uShapes, ivec2(0, g), 0);
    vec4 s4d = texelFetch(uShapes, ivec2(1, g), 0);
    int mask = int(s4d.w + 0.5);
    if ((mask & requiredMask) == 0) continue;

    float d0 = s03.x - normS[0];
    float d1 = s03.y - normS[1];
    float d2 = s03.z - normS[2];
    float d3 = s03.w - normS[3];
    float d4 = s4d.x - normS[4];
    float d5 = s4d.y - normS[5];
    float shapeErr = d0 * d0 + d1 * d1 + d2 * d2 + d3 * d3 + d4 * d4 + d5 * d5;
    float densErr = abs(s4d.z - density);

    float dist = shapeErr * 0.42 + densErr * densErr * 2.4;
    if (float(g) == prevGlyph && prevPresent > 0.5) {
      dist *= hystMul;
    }
    if (dist < bestScore) {
      bestScore = dist;
      bestIdx = g;
    }
  }

  outColor = vec4(repCol, 1.0);
  outMeta = vec4((float(bestIdx) + 0.5) / 255.0, 1.0, peak, 1.0);
}
`;

/* ── PASS 4: PRINT (Crisp 20x32 Glyph Atlas Blit + 2.4s Arrival Stagger + Crimson/Violet Boost + SKY_INK) ── */
const PRINT_FS = `#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uCellColor;
uniform sampler2D uCellMeta;
uniform sampler2D uAtlas;
uniform vec2 uGrid;
uniform float uReveal; // 0..1 over 2400ms arrival

const vec3 SKY_INK = vec3(0.009, 0.016, 0.032);
const float GLYPH_COUNT_F = 55.0;

float hashCell(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

void main() {
  vec2 gridPos = vUv * uGrid;
  vec2 cell = floor(gridPos);
  vec2 local = fract(gridPos);

  vec4 meta = texelFetch(uCellMeta, ivec2(cell), 0);
  if (meta.g < 0.5) {
    fragColor = vec4(SKY_INK, 1.0);
    return;
  }

  // 2400ms per-cell hash stagger arrival reveal
  float stagger = hashCell(cell) * 0.65;
  float arrival = smoothstep(stagger, stagger + 0.35, uReveal);
  if (arrival <= 0.001) {
    fragColor = vec4(SKY_INK, 1.0);
    return;
  }

  float glyphIdx = floor(meta.r * 255.0);
  vec2 atlasUv = vec2((glyphIdx + local.x) / GLYPH_COUNT_F, 1.0 - local.y);
  float ink = texture(uAtlas, atlasUv).a;

  vec3 col = texelFetch(uCellColor, ivec2(cell), 0).rgb;

  // Color lift + exact crimson & violet hue polish matching suho.studio print shader
  float luma = dot(col, vec3(0.2126, 0.7152, 0.0722));
  float passionRed = smoothstep(0.08, 0.38, col.r - max(col.g, col.b));
  float violetBloom = smoothstep(0.06, 0.32, min(col.r, col.b) - col.g);

  col = mix(vec3(luma), col, 1.22 + violetBloom * 0.24 + passionRed * 0.22);
  col *= mix(vec3(1.0), vec3(1.0, 0.26, 0.34), passionRed * 0.58);
  col *= mix(vec3(1.0), vec3(0.58, 0.52, 1.0), violetBloom * 0.35);
  // Crisp luminance response so thin monospace strokes pop cleanly over #020408 without washing out dark folds
  col = pow(max(col, vec3(0.0)), vec3(0.94)) * 1.12;

  vec3 finalCol = mix(SKY_INK, col, clamp(ink * arrival, 0.0, 1.0));
  fragColor = vec4(finalCol, 1.0);
}
`;

/* ── WebGL2 Compilation Helpers ── */
function compileShader(gl: WebGL2RenderingContext, type: number, src: string) {
  const sh = gl.createShader(type);
  if (!sh) throw new Error('Could not create shader');
  gl.shaderSource(sh, src);
  gl.compileShader(sh);
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    const log = gl.getShaderInfoLog(sh);
    gl.deleteShader(sh);
    throw new Error(`Shader compile error: ${log}`);
  }
  return sh;
}

function createProgram(gl: WebGL2RenderingContext, vsSrc: string, fsSrc: string) {
  const vs = compileShader(gl, gl.VERTEX_SHADER, vsSrc);
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, fsSrc);
  const prog = gl.createProgram();
  if (!prog) throw new Error('Could not create program');
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  gl.deleteShader(vs);
  gl.deleteShader(fs);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    const log = gl.getProgramInfoLog(prog);
    gl.deleteProgram(prog);
    throw new Error(`Program link error: ${log}`);
  }
  return prog;
}

function makeTexture(
  gl: WebGL2RenderingContext,
  width: number,
  height: number,
  internalFormat: number,
  format: number,
  type: number,
  filter: number,
  data: ArrayBufferView | null = null
) {
  const tex = gl.createTexture()!;
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filter);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filter);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texImage2D(gl.TEXTURE_2D, 0, internalFormat, width, height, 0, format, type, data);
  return tex;
}

/* ═══════════════════════════════════════════════════════════════════════════
   MOUNTABLE WEBGL2 ASCII NIGHT RENDERER CLASS
   ═══════════════════════════════════════════════════════════════════════════ */

interface ActiveBurst {
  originX: number;
  originY: number;
  color: [number, number, number];
  startTime: number;
}

interface DrawSegment {
  x0: number;
  y0: number;
  x1: number;
  y1: number;
  createdAt: number;
  hue: string;
}

export class AsciiNightEngine {
  private canvas: HTMLCanvasElement;
  private section: HTMLElement;
  private readingEl: HTMLElement | null;
  private cameraEl: HTMLElement | null;
  private gl: WebGL2RenderingContext;
  private reduced: boolean;

  private progSky: WebGLProgram;
  private progField: WebGLProgram;
  private progBurst: WebGLProgram;
  private progDraw: WebGLProgram;
  private progCells: WebGLProgram;
  private progPrint: WebGLProgram;

  private emptyVao: WebGLVertexArrayObject;
  private fieldVao: WebGLVertexArrayObject;
  private fieldVbo: WebGLBuffer;
  private burstVao: WebGLVertexArrayObject;
  private burstVbo: WebGLBuffer;

  private atlasTex: WebGLTexture;
  private shapesTex: WebGLTexture;
  private drawCanvas: HTMLCanvasElement;
  private drawCtx: CanvasRenderingContext2D | null;
  private drawTex: WebGLTexture;
  private strokes: DrawSegment[] = [];
  private drawDirty = false;

  private sceneFbo: WebGLFramebuffer | null = null;
  private sceneTex: WebGLTexture | null = null;
  private cellFbos: [WebGLFramebuffer | null, WebGLFramebuffer | null] = [null, null];
  private cellColorTex: [WebGLTexture | null, WebGLTexture | null] = [null, null];
  private cellMetaTex: [WebGLTexture | null, WebGLTexture | null] = [null, null];
  private ping = 0;
  private hasHistory = false;

  private cols = 182;
  private rows = 71;
  private vw = 1440;
  private vh = 900;
  private aspect = 1.6;
  private vertexCount = 0;
  private triangleCount = 0;
  private anchors: BloomAnchor[] = [];

  private visible = false;
  private raf = 0;
  private startMs = performance.now();
  private arrivalStartMs: number | null = null;
  private autoBloom = false;
  private bloomStartMs: number | null = null;
  private bloomCompleteFired = false;
  private onBloomComplete?: () => void;
  private prevFrameMs = performance.now();
  private prevHorizon = 0;
  private stir = 0;
  private windGust = 0;
  private pointer = { x: -10, y: -10 };
  private pointerTarget = { x: -10, y: -10 };
  private pointerVel = { x: 0, y: 0 };
  private pointerActive = false;
  private isPointerDown = false;
  private isDraggingDraw = false;
  private downPos = { x: 0, y: 0 };
  private lastDrawPos = { x: 0, y: 0 };
  private dragDistPx = 0;
  private activeStrokeHue = '#bfe8ff';
  private bursts: ActiveBurst[] = [];

  private io: IntersectionObserver;
  private bloomIo: IntersectionObserver | null = null;
  private onResizeBound: () => void;
  private onPointerDownBound: (e: PointerEvent) => void;
  private onPointerMoveBound: (e: PointerEvent) => void;
  private onPointerUpBound: (e: PointerEvent) => void;
  private onPointerLeaveBound: () => void;

  constructor(
    canvas: HTMLCanvasElement,
    section: HTMLElement,
    readingEl: HTMLElement | null,
    cameraEl: HTMLElement | null,
    reduced: boolean,
    options?: { autoBloom?: boolean; onBloomComplete?: () => void }
  ) {
    this.canvas = canvas;
    this.section = section;
    this.readingEl = readingEl;
    this.cameraEl = cameraEl;
    this.reduced = reduced;
    this.autoBloom = Boolean(options?.autoBloom);
    this.onBloomComplete = options?.onBloomComplete;

    const gl = canvas.getContext('webgl2', {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: 'high-performance',
    });
    if (!gl) throw new Error('WebGL2 unavailable');
    this.gl = gl;

    // Compile all 6 shader programs
    this.progSky = createProgram(gl, QUAD_VS, SKY_FS);
    this.progField = createProgram(gl, FIELD_VS, FIELD_FS);
    this.progBurst = createProgram(gl, BURST_VS, BURST_FS);
    this.progDraw = createProgram(gl, QUAD_VS, DRAW_FS);
    this.progCells = createProgram(gl, QUAD_VS, CELLS_FS);
    this.progPrint = createProgram(gl, QUAD_VS, PRINT_FS);

    // Offscreen 2D canvas & WebGL texture for drag-to-write luminous ASCII strokes
    this.drawCanvas = document.createElement('canvas');
    this.drawCanvas.width = 4;
    this.drawCanvas.height = 4;
    this.drawCtx = this.drawCanvas.getContext('2d');
    this.drawTex = makeTexture(gl, 4, 4, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, gl.LINEAR);

    this.emptyVao = gl.createVertexArray()!;

    // Glyph Atlas & Shape Table
    const { canvas: atlasCanvas, shapesData } = buildGlyphAtlasAndShapes();
    this.atlasTex = gl.createTexture()!;
    gl.bindTexture(gl.TEXTURE_2D, this.atlasTex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, atlasCanvas);

    this.shapesTex = makeTexture(gl, 2, GLYPH_COUNT, gl.RGBA32F, gl.RGBA, gl.FLOAT, gl.NEAREST, shapesData);

    // Meadow VAO + VBO
    this.fieldVao = gl.createVertexArray()!;
    this.fieldVbo = gl.createBuffer()!;

    // 56-particle click flower burst VAO + VBO (24 petal dots + 32 pollen streaks)
    const burstSeeds = new Float32Array(56 * 4);
    const bRand = mulberry32(99173);
    for (let i = 0; i < 56; i++) {
      const isPollen = i >= 24 ? 1 : 0;
      burstSeeds[i * 4 + 0] = (i / 56) * Math.PI * 2 + (bRand() - 0.5) * 0.4;
      burstSeeds[i * 4 + 1] = isPollen ? 0.35 + bRand() * 0.95 : 0.25 + bRand() * 0.65;
      burstSeeds[i * 4 + 2] = isPollen ? 4.5 + bRand() * 4.5 : 8.0 + bRand() * 6.5;
      burstSeeds[i * 4 + 3] = isPollen;
    }
    this.burstVao = gl.createVertexArray()!;
    this.burstVbo = gl.createBuffer()!;
    gl.bindVertexArray(this.burstVao);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.burstVbo);
    gl.bufferData(gl.ARRAY_BUFFER, burstSeeds, gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 16, 0);
    gl.bindVertexArray(null);

    this.resize();

    this.onResizeBound = () => this.resize();
    this.onPointerDownBound = (e: PointerEvent) => {
      if (!e.isPrimary || e.button !== 0) return;
      const target = e.target as HTMLElement | null;
      if (target && target.closest('input, textarea, button, a, label, [data-physics-icon]')) return;
      const rect = this.canvas.getBoundingClientRect();
      if (rect.height <= 0) return;
      if (e.pointerType === 'mouse' && this.prevHorizon > 0.12) {
        e.preventDefault();
      }
      const sx = (e.clientX - rect.left) / rect.height;
      const sy = (e.clientY - rect.top) / rect.height;
      this.isPointerDown = true;
      this.isDraggingDraw = false;
      this.dragDistPx = 0;
      this.downPos.x = e.clientX;
      this.downPos.y = e.clientY;
      this.lastDrawPos.x = sx;
      this.lastDrawPos.y = sy;
      this.pointerTarget.x = sx;
      this.pointerTarget.y = sy;
      this.pointerActive = true;

      // Pick a harmonious luminous ink color based on nearby flower / sky zone
      const lift = (1 - this.prevHorizon) * FIELD_LIFT - this.prevHorizon * FIELD_SETTLE;
      let strokeCol = '#d2f0ff'; // starlight cyan-white
      for (const a of this.anchors) {
        if (Math.hypot(sx - a.crownX, sy - (a.crownY + lift)) < Math.max(a.radius * 1.5, 0.14)) {
          const r = Math.min(255, Math.round(a.color[0] * 255 + 75));
          const g = Math.min(255, Math.round(a.color[1] * 255 + 75));
          const b = Math.min(255, Math.round(a.color[2] * 255 + 75));
          strokeCol = `rgb(${r},${g},${b})`;
          break;
        }
      }
      this.activeStrokeHue = strokeCol;
    };
    this.onPointerMoveBound = (e: PointerEvent) => {
      const rect = this.canvas.getBoundingClientRect();
      if (rect.height <= 0) return;
      const sx = (e.clientX - rect.left) / rect.height;
      const sy = (e.clientY - rect.top) / rect.height;

      if (!this.pointerActive) {
        this.pointer.x = sx;
        this.pointer.y = sy;
        this.pointerActive = true;
      }
      this.pointerTarget.x = sx;
      this.pointerTarget.y = sy;

      if (this.isPointerDown) {
        this.dragDistPx += Math.hypot(e.clientX - this.downPos.x, e.clientY - this.downPos.y);
        this.downPos.x = e.clientX;
        this.downPos.y = e.clientY;
        if (this.dragDistPx >= 6) {
          this.isDraggingDraw = true;
        }
        if (this.isDraggingDraw) {
          const distScene = Math.hypot(sx - this.lastDrawPos.x, sy - this.lastDrawPos.y);
          if (distScene >= 0.004) {
            const nowSec = (performance.now() - this.startMs) / 1000;
            this.strokes.push({
              x0: this.lastDrawPos.x,
              y0: this.lastDrawPos.y,
              x1: sx,
              y1: sy,
              createdAt: nowSec,
              hue: this.activeStrokeHue,
            });
            if (this.strokes.length > 1400) this.strokes.shift();
            this.lastDrawPos.x = sx;
            this.lastDrawPos.y = sy;
            this.drawDirty = true;
            this.windGust = Math.max(this.windGust, 0.08);
          }
        }
      }
    };
    this.onPointerUpBound = (e: PointerEvent) => {
      if (!this.isPointerDown) return;
      const wasDrag = this.isDraggingDraw;
      this.isPointerDown = false;
      this.isDraggingDraw = false;
      if (!wasDrag) {
        const rect = this.canvas.getBoundingClientRect();
        if (rect.height > 0) {
          const sx = (e.clientX - rect.left) / rect.height;
          const sy = (e.clientY - rect.top) / rect.height;
          this.triggerBurstAt(sx, sy);
        }
      }
    };
    this.onPointerLeaveBound = () => {
      this.pointerTarget.x = -10;
      this.pointerTarget.y = -10;
      this.pointerActive = false;
      this.isPointerDown = false;
      this.isDraggingDraw = false;
    };

    window.addEventListener('resize', this.onResizeBound);
    this.canvas.addEventListener('pointerdown', this.onPointerDownBound);
    window.addEventListener('pointermove', this.onPointerMoveBound, { passive: true });
    window.addEventListener('pointerup', this.onPointerUpBound, { passive: true });
    window.addEventListener('pointercancel', this.onPointerUpBound, { passive: true });
    document.addEventListener('pointerleave', this.onPointerLeaveBound);

    this.io = new IntersectionObserver(
      ([entry]) => {
        this.visible = entry.isIntersecting;
        if (this.visible && this.arrivalStartMs === null) {
          this.arrivalStartMs = performance.now();
        }
      },
      { rootMargin: '140px 0px' }
    );
    this.io.observe(this.section);

    if (this.autoBloom) {
      this.bloomIo = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting && this.bloomStartMs === null) {
            this.bloomStartMs = performance.now();
          }
        },
        { threshold: 0.35 }
      );
      this.bloomIo.observe(this.section);
    }

    if (this.reduced) {
      this.arrivalStartMs = performance.now() - 3000;
      this.bloomStartMs = performance.now() - 4000;
      this.renderFrame(performance.now());
      if (this.autoBloom && !this.bloomCompleteFired) {
        this.bloomCompleteFired = true;
        this.onBloomComplete?.();
      }
    } else {
      const tick = (now: number) => {
        if (this.visible) {
          this.renderFrame(now);
        }
        this.raf = requestAnimationFrame(tick);
      };
      this.raf = requestAnimationFrame(tick);
    }
  }

  private resize() {
    const gl = this.gl;
    const dpr = Math.min(1.5, window.devicePixelRatio || 1);
    const cssW = Math.max(1, this.canvas.clientWidth || window.innerWidth);
    const cssH = Math.max(1, this.canvas.clientHeight || window.innerHeight);

    this.vw = Math.round(cssW * dpr);
    this.vh = Math.round(cssH * dpr);
    this.aspect = cssW / cssH;
    this.canvas.width = this.vw;
    this.canvas.height = this.vh;

    // Exact suho.studio grid sizing (~12,922 cells at 1440x900)
    const cellSize = Math.max(6.5, Math.sqrt((cssW * cssH) / (1.6 * 13000)));
    this.cols = Math.max(40, Math.floor(cssW / cellSize));
    this.rows = Math.max(24, Math.floor(cssH / (1.6 * cellSize)));

    this.canvas.dataset.cells = String(this.cols * this.rows);

    // Rebuild meadow geometry for current aspect ratio
    const geo = buildMeadowGeometry(this.aspect);
    this.vertexCount = geo.vertexCount;
    this.triangleCount = geo.triangleCount;
    this.anchors = geo.anchors;
    this.canvas.dataset.triangles = String(this.triangleCount);

    gl.bindVertexArray(this.fieldVao);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.fieldVbo);
    gl.bufferData(gl.ARRAY_BUFFER, geo.vertices, gl.STATIC_DRAW);
    const stride = VERT_STRIDE * 4;
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, stride, 0);
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(1, 2, gl.FLOAT, false, stride, 8);
    gl.enableVertexAttribArray(2);
    gl.vertexAttribPointer(2, 4, gl.FLOAT, false, stride, 16);
    gl.enableVertexAttribArray(3);
    gl.vertexAttribPointer(3, 3, gl.FLOAT, false, stride, 32);
    gl.enableVertexAttribArray(4);
    gl.vertexAttribPointer(4, 3, gl.FLOAT, false, stride, 44);
    gl.bindVertexArray(null);

    this.rebuildTargets();
  }

  private rebuildTargets() {
    const gl = this.gl;
    // Cleanup previous FBOs
    if (this.sceneFbo) gl.deleteFramebuffer(this.sceneFbo);
    if (this.sceneTex) gl.deleteTexture(this.sceneTex);
    for (let i = 0; i < 2; i++) {
      if (this.cellFbos[i]) gl.deleteFramebuffer(this.cellFbos[i]);
      if (this.cellColorTex[i]) gl.deleteTexture(this.cellColorTex[i]);
      if (this.cellMetaTex[i]) gl.deleteTexture(this.cellMetaTex[i]);
    }

    // Scene FBO: 4*cols x 6*rows
    const sw = this.cols * 4;
    const sh = this.rows * 6;
    this.sceneTex = makeTexture(gl, sw, sh, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, gl.LINEAR);
    this.sceneFbo = gl.createFramebuffer()!;
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.sceneFbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, this.sceneTex, 0);

    // Sync offscreen drawing buffer size to scene FBO
    this.drawCanvas.width = sw;
    this.drawCanvas.height = sh;
    gl.bindTexture(gl.TEXTURE_2D, this.drawTex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, sw, sh, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    this.drawDirty = this.strokes.length > 0;

    // Ping-pong Cell FBOs: cols x rows with 2 color attachments (RGB Color + Glyph Meta)
    for (let i = 0; i < 2; i++) {
      this.cellColorTex[i] = makeTexture(gl, this.cols, this.rows, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, gl.NEAREST);
      this.cellMetaTex[i] = makeTexture(gl, this.cols, this.rows, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, gl.NEAREST);
      this.cellFbos[i] = gl.createFramebuffer()!;
      gl.bindFramebuffer(gl.FRAMEBUFFER, this.cellFbos[i]);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, this.cellColorTex[i], 0);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT1, gl.TEXTURE_2D, this.cellMetaTex[i], 0);
      gl.drawBuffers([gl.COLOR_ATTACHMENT0, gl.COLOR_ATTACHMENT1]);
    }

    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    this.hasHistory = false;
  }

  private triggerBurstAt(sx: number, sy: number) {
    const lift = (1 - this.prevHorizon) * FIELD_LIFT - this.prevHorizon * FIELD_SETTLE;
    let best: BloomAnchor | null = null;
    let bestD = 0.24;
    for (const a of this.anchors) {
      const d = Math.hypot(sx - a.crownX, sy - (a.crownY + lift));
      if (d < Math.max(a.radius * 1.4, bestD)) {
        bestD = d;
        best = a;
      }
    }
    const nowSec = (performance.now() - this.startMs) / 1000;
    this.windGust = 1.0;
    this.bursts.push({
      originX: best ? best.crownX : sx,
      originY: best ? best.crownY + lift : sy,
      color: best ? best.color : [0.28, 0.72, 1.0],
      startTime: nowSec,
    });
    if (this.bursts.length > 4) this.bursts.shift();
  }

  private renderFrame(nowMs: number) {
    const gl = this.gl;
    const dt = clamp((nowMs - this.prevFrameMs) / 1000, 0.001, 0.1);
    this.prevFrameMs = nowMs;
    const time = this.reduced ? 0 : (nowMs - this.startMs) / 1000;

    // Measure scroll-driven horizon, readingBottom, and fieldClip (exact suho.studio formulas)
    const canvasRect = this.canvas.getBoundingClientRect();
    const cameraRect = this.cameraEl?.getBoundingClientRect();
    const readingRect = this.readingEl?.getBoundingClientRect();

    let horizon = 0;
    let bloom = 1;
    let fieldClip = 0;

    if (this.autoBloom) {
      if (this.reduced) {
        horizon = 1;
        bloom = 1;
      } else if (this.bloomStartMs !== null) {
        const elapsed = Math.max(0, nowMs - this.bloomStartMs);
        // Slow upward rise (0 -> 1 over 1.85s) + stems straighten upright & buds bloom open (0.30s -> 2.55s)
        const riseT = clamp(elapsed / 1850, 0, 1);
        horizon = 1 - Math.pow(1 - riseT, 3);
        const bloomT = clamp((elapsed - 280) / 2250, 0, 1);
        bloom = smoothstep(0, 1, bloomT);

        if (elapsed >= 2580 && !this.bloomCompleteFired) {
          this.bloomCompleteFired = true;
          this.onBloomComplete?.();
        }
      } else {
        horizon = 0;
        bloom = 0;
      }
      this.canvas.dataset.horizon = horizon.toFixed(3);
      this.canvas.dataset.readingBottom = '0.000';
      this.canvas.dataset.fieldClip = '0.000';
    } else {
      if (cameraRect && cameraRect.height > 0) {
        horizon = smoothstep(0, 1, clamp((canvasRect.top + canvasRect.height - cameraRect.top) / cameraRect.height, 0, 1));
      } else {
        const secRect = this.section.getBoundingClientRect();
        const totalScroll = Math.max(1, this.section.offsetHeight - canvasRect.height);
        horizon = smoothstep(0, 1, clamp(-secRect.top / totalScroll, 0, 1));
      }

    if (this.visible) {
      // Ensure meadow stays fully visible and unclipped when scrolled to the bottom of the footer
    }
    const readingBottom = readingRect && canvasRect.height > 0 ? (readingRect.bottom - canvasRect.top) / canvasRect.height : 0;
    const fieldClipRaw = readingBottom <= 0.02 ? 0 : clamp(readingBottom + 1 / this.rows, 0, 1);
    fieldClip = horizon > 0.85 ? 0 : fieldClipRaw;
    bloom = smoothstep(0.06, 0.88, horizon);

      this.canvas.dataset.horizon = horizon.toFixed(3);
      this.canvas.dataset.readingBottom = clamp(readingBottom, 0, 1).toFixed(3);
      this.canvas.dataset.fieldClip = fieldClip.toFixed(3);
    }

    // Scroll stir & wind gust decay
    const dH = Math.abs(horizon - this.prevHorizon) / dt;
    this.prevHorizon = horizon;
    const targetStir = Math.min(1, 1.9 * dH);
    this.stir += (targetStir - this.stir) * (1 - Math.exp(-6 * dt));
    this.windGust *= Math.exp(-3.1 * dt); // ~0.32s gust decay

    // Exponential pointer smoothing (~3 rad/s)
    // Gentle pointer tracking + soft directional cursor velocity for light flower sway
    const pAlpha = 1 - Math.exp(-7 * dt);
    const prevPx = this.pointer.x;
    const prevPy = this.pointer.y;
    this.pointer.x += (this.pointerTarget.x - this.pointer.x) * pAlpha;
    this.pointer.y += (this.pointerTarget.y - this.pointer.y) * pAlpha;
    if (this.pointerActive && prevPx > -5 && this.pointerTarget.x > -5) {
      const instVx = clamp((this.pointer.x - prevPx) / dt, -1.15, 1.15);
      const instVy = clamp((this.pointer.y - prevPy) / dt, -1.15, 1.15);
      const vBlend = 1 - Math.exp(-7.5 * dt);
      this.pointerVel.x += (instVx - this.pointerVel.x) * vBlend;
      this.pointerVel.y += (instVy - this.pointerVel.y) * vBlend;
    } else {
      const decay = Math.exp(-5.0 * dt);
      this.pointerVel.x *= decay;
      this.pointerVel.y *= decay;
    }

    // Exact original full-size Moon positioned cleanly in upper sky so it NEVER merges with the elevated flower garden
    const moonX = this.aspect * (0.165 + 0.085 * horizon);
    const moonY = 0.26 - 0.11 * horizon;
    const moonR = 0.105 + 0.035 * horizon;
    const lift = (1 - horizon) * FIELD_LIFT - horizon * FIELD_SETTLE;

    const sw = this.cols * 4;
    const sh = this.rows * 6;

    /* ── PASS 1: SKY ── */
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.sceneFbo);
    gl.disable(gl.SCISSOR_TEST);
    gl.disable(gl.BLEND);
    gl.viewport(0, 0, sw, sh);
    gl.useProgram(this.progSky);
    gl.uniform1f(gl.getUniformLocation(this.progSky, 'uTime'), time);
    gl.uniform1f(gl.getUniformLocation(this.progSky, 'uAspect'), this.aspect);
    gl.uniform1f(gl.getUniformLocation(this.progSky, 'uHorizon'), horizon);
    gl.uniform3f(gl.getUniformLocation(this.progSky, 'uMoon'), moonX, moonY, moonR);
    gl.bindVertexArray(this.emptyVao);
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    /* ── PASS 2: MEADOW FIELD (clipped below [data-night-reading] via gl.SCISSOR_TEST) ── */
    if (horizon > 0.004 && fieldClip < 0.999) {
      const scissorH = Math.max(0, Math.floor((1 - fieldClip) * sh));
      if (scissorH > 0) {
        gl.enable(gl.SCISSOR_TEST);
        gl.scissor(0, 0, sw, scissorH);
        gl.useProgram(this.progField);
        gl.uniform1f(gl.getUniformLocation(this.progField, 'uTime'), time);
        gl.uniform1f(gl.getUniformLocation(this.progField, 'uAspect'), this.aspect);
        gl.uniform1f(gl.getUniformLocation(this.progField, 'uLift'), lift);
        gl.uniform1f(gl.getUniformLocation(this.progField, 'uBloom'), bloom);
        gl.uniform1f(gl.getUniformLocation(this.progField, 'uStir'), this.stir);
        gl.uniform1f(gl.getUniformLocation(this.progField, 'uGust'), this.windGust);
        gl.uniform2f(gl.getUniformLocation(this.progField, 'uPointer'), this.pointer.x, this.pointer.y);
        gl.uniform2f(gl.getUniformLocation(this.progField, 'uPointerVel'), this.pointerVel.x, this.pointerVel.y);
        gl.uniform3f(gl.getUniformLocation(this.progField, 'uMoon'), moonX, moonY, moonR);
        gl.uniform1f(gl.getUniformLocation(this.progField, 'uHorizon'), horizon);
        gl.bindVertexArray(this.fieldVao);
        gl.drawArrays(gl.TRIANGLES, 0, this.vertexCount);

        /* ── PASS 2B: ACTIVE CLICK FLOWER BURSTS ── */
        if (this.bursts.length > 0) {
          gl.enable(gl.BLEND);
          gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
          gl.useProgram(this.progBurst);
          gl.uniform1f(gl.getUniformLocation(this.progBurst, 'uAspect'), this.aspect);
          gl.bindVertexArray(this.burstVao);
          for (let i = this.bursts.length - 1; i >= 0; i--) {
            const b = this.bursts[i];
            const age = time - b.startTime;
            if (age > 1.45) {
              this.bursts.splice(i, 1);
              continue;
            }
            gl.uniform1f(gl.getUniformLocation(this.progBurst, 'uAge'), age);
            gl.uniform2f(gl.getUniformLocation(this.progBurst, 'uOrigin'), b.originX, b.originY);
            gl.uniform3f(gl.getUniformLocation(this.progBurst, 'uBurstColor'), b.color[0], b.color[1], b.color[2]);
            gl.drawArrays(gl.POINTS, 0, 56);
          }
          gl.disable(gl.BLEND);
        }
        gl.disable(gl.SCISSOR_TEST);
      }
    }

    /* ── PASS 2C: DRAG-TO-WRITE MILD QUICK-FADING ASCII GARDEN STROKES ── */
    if (this.strokes.length > 0 && this.drawCtx) {
      const HOLD_SEC = 0.35;
      const FADE_SEC = 1.85;
      const LIFE_SEC = HOLD_SEC + FADE_SEC;
      const ctx2d = this.drawCtx;

      // Prune expired strokes continuously as you write
      while (this.strokes.length > 0 && time - this.strokes[0].createdAt > LIFE_SEC) {
        this.strokes.shift();
      }

      ctx2d.clearRect(0, 0, sw, sh);
      if (this.strokes.length > 0) {
        ctx2d.lineCap = 'round';
        ctx2d.lineJoin = 'round';
        const baseW = Math.max(4.5, sh * 0.0125);

        for (let i = 0; i < this.strokes.length; i++) {
          const seg = this.strokes[i];
          const age = Math.max(0, time - seg.createdAt);
          const fadeT = age > HOLD_SEC ? clamp((age - HOLD_SEC) / FADE_SEC, 0, 1) : 0;
          const alpha = (1 - fadeT) * (1 - fadeT);
          const windDriftX = fadeT * fadeT * 0.032;
          const windDriftY = -fadeT * fadeT * 0.012;

          const x0 = ((seg.x0 + windDriftX) / this.aspect) * sw;
          const y0 = (seg.y0 + windDriftY) * sh;
          const x1 = ((seg.x1 + windDriftX) / this.aspect) * sw;
          const y1 = (seg.y1 + windDriftY) * sh;

          // Mild atmospheric outer glow
          ctx2d.globalAlpha = alpha * 0.16;
          ctx2d.strokeStyle = seg.hue;
          ctx2d.lineWidth = baseW * 1.9;
          ctx2d.beginPath();
          ctx2d.moveTo(x0, y0);
          ctx2d.lineTo(x1, y1);
          ctx2d.stroke();

          // Mild moonlit core stroke
          ctx2d.globalAlpha = alpha * 0.52;
          ctx2d.strokeStyle = '#a8d0ee';
          ctx2d.lineWidth = baseW * 0.9;
          ctx2d.beginPath();
          ctx2d.moveTo(x0, y0);
          ctx2d.lineTo(x1, y1);
          ctx2d.stroke();
        }
        ctx2d.globalAlpha = 1;

        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, this.drawTex);
        gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, gl.RGBA, gl.UNSIGNED_BYTE, this.drawCanvas);

        gl.enable(gl.BLEND);
        gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
        gl.useProgram(this.progDraw);
        gl.uniform1i(gl.getUniformLocation(this.progDraw, 'uDrawTex'), 0);
        gl.bindVertexArray(this.emptyVao);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        gl.disable(gl.BLEND);
        this.drawDirty = true;
      } else if (this.drawDirty) {
        this.drawDirty = false;
      }
    }

    /* ── PASS 3: CELLS (Shape-Matching ASCII Quantization + Temporal Hysteresis) ── */
    const nextPing = 1 - this.ping;
    gl.bindFramebuffer(gl.FRAMEBUFFER, this.cellFbos[nextPing]);
    gl.viewport(0, 0, this.cols, this.rows);
    gl.useProgram(this.progCells);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.sceneTex);
    gl.uniform1i(gl.getUniformLocation(this.progCells, 'uScene'), 0);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, this.shapesTex);
    gl.uniform1i(gl.getUniformLocation(this.progCells, 'uShapes'), 1);
    gl.activeTexture(gl.TEXTURE2);
    gl.bindTexture(gl.TEXTURE_2D, this.cellMetaTex[this.ping]);
    gl.uniform1i(gl.getUniformLocation(this.progCells, 'uPrevMeta'), 2);

    gl.uniform2f(gl.getUniformLocation(this.progCells, 'uGrid'), this.cols, this.rows);
    gl.uniform1f(gl.getUniformLocation(this.progCells, 'uAspect'), this.aspect);
    gl.uniform1f(gl.getUniformLocation(this.progCells, 'uHorizon'), horizon);
    gl.uniform3f(gl.getUniformLocation(this.progCells, 'uMoon'), moonX, moonY, moonR);
    gl.uniform1f(gl.getUniformLocation(this.progCells, 'uHistory'), this.hasHistory ? 1.0 : 0.0);
    gl.uniform1f(gl.getUniformLocation(this.progCells, 'uMoving'), clamp(this.stir * 1.4, 0, 1));

    gl.bindVertexArray(this.emptyVao);
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    this.ping = nextPing;
    this.hasHistory = true;

    /* ── PASS 4: PRINT (Full-Resolution Glyph Atlas Composite) ── */
    const revealElapsed = this.arrivalStartMs === null ? 2400 : nowMs - this.arrivalStartMs;
    const reveal = this.reduced ? 1.0 : clamp(revealElapsed / 2400, 0, 1);

    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, this.vw, this.vh);
    gl.useProgram(this.progPrint);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, this.cellColorTex[this.ping]);
    gl.uniform1i(gl.getUniformLocation(this.progPrint, 'uCellColor'), 0);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, this.cellMetaTex[this.ping]);
    gl.uniform1i(gl.getUniformLocation(this.progPrint, 'uCellMeta'), 1);
    gl.activeTexture(gl.TEXTURE2);
    gl.bindTexture(gl.TEXTURE_2D, this.atlasTex);
    gl.uniform1i(gl.getUniformLocation(this.progPrint, 'uAtlas'), 2);

    gl.uniform2f(gl.getUniformLocation(this.progPrint, 'uGrid'), this.cols, this.rows);
    gl.uniform1f(gl.getUniformLocation(this.progPrint, 'uReveal'), reveal);

    gl.bindVertexArray(this.emptyVao);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  public dispose() {
    cancelAnimationFrame(this.raf);
    window.removeEventListener('resize', this.onResizeBound);
    this.canvas.removeEventListener('pointerdown', this.onPointerDownBound);
    window.removeEventListener('pointermove', this.onPointerMoveBound);
    window.removeEventListener('pointerup', this.onPointerUpBound);
    window.removeEventListener('pointercancel', this.onPointerUpBound);
    document.removeEventListener('pointerleave', this.onPointerLeaveBound);
    this.io.disconnect();
    this.bloomIo?.disconnect();

    const gl = this.gl;
    gl.deleteProgram(this.progSky);
    gl.deleteProgram(this.progField);
    gl.deleteProgram(this.progBurst);
    gl.deleteProgram(this.progDraw);
    gl.deleteProgram(this.progCells);
    gl.deleteProgram(this.progPrint);
    gl.deleteVertexArray(this.emptyVao);
    gl.deleteVertexArray(this.fieldVao);
    gl.deleteBuffer(this.fieldVbo);
    gl.deleteVertexArray(this.burstVao);
    gl.deleteBuffer(this.burstVbo);
    gl.deleteTexture(this.atlasTex);
    gl.deleteTexture(this.shapesTex);
    gl.deleteTexture(this.drawTex);
    if (this.sceneFbo) gl.deleteFramebuffer(this.sceneFbo);
    if (this.sceneTex) gl.deleteTexture(this.sceneTex);
    for (let i = 0; i < 2; i++) {
      if (this.cellFbos[i]) gl.deleteFramebuffer(this.cellFbos[i]);
      if (this.cellColorTex[i]) gl.deleteTexture(this.cellColorTex[i]);
      if (this.cellMetaTex[i]) gl.deleteTexture(this.cellMetaTex[i]);
    }
  }
}

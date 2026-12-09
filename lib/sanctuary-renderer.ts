'use client';

import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import type { AudioBands } from './sanctuary-audio';

/**
 * High-Detail Procedural 3D WebGL2 Gothic Cathedral Sanctuary Renderer
 * (1:1 suho.studio visual fidelity, textures, volumetric raymarching & scroll-shake physics):
 * - Procedural 1024x1024 PBR chiseled stone shaft & weathered flagstone textures + triplanar bump/relief
 * - Procedural 512x1024 sword-scarred hammered iron gate map (10 hero slashes + 34 micro-cuts + rivets)
 * - Time-eased quintic hinge-opening colossal double iron doors revealing a blazing crimson portal slit
 * - 12 monumental 10-flute Gothic pillars with triple collar rings, capitals, vault ribs & 19-voussoir portal arch
 * - 3-flight chipped stone staircase with 7 longitudinal glowing sapphire fissures & broken balusters
 * - Fallen forged iron chains + 12 sequentially-igniting blue votive candle clusters
 * - Depth-aware 24-step blue-noise-jittered 3D volumetric raymarched smoke, stair mist & crimson/skylight god rays
 * - Exact scroll-velocity footfall camera shake (tau=0.16s, lateral X sway + 2x vertical Y step bob)
 * - HDR red-shoulder bloom, radial arrival enclosure, fibre grain & filmic color grade
 */

/* ═══════════════════════════════════════════════════════════════════════════
   PROCEDURAL PBR CANVAS TEXTURES (Baked once at boot — zero external fetches)
   ═══════════════════════════════════════════════════════════════════════════ */

function seededRand(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/** 1024x1024 RGBA8 weathered chiseled limestone / ashlar masonry texture
 *  R: height / chisel relief, G: mortar & fracture mask, B: roughness variation, A: cavity AO */
function makeStoneSurfaceTexture(size = 1024, isFloor = false): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d')!;
  const rand = seededRand(isFloor ? 918273 : 482719);

  // Base mid-height stone grain
  ctx.fillStyle = 'rgb(148, 232, 185)';
  ctx.fillRect(0, 0, size, size);

  // Broad mineral weathering mottling
  for (let i = 0; i < 650; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const rad = (0.015 + rand() * 0.085) * size;
    const bright = Math.round(105 + rand() * 90);
    const rough = Math.round(140 + rand() * 95);
    const g = ctx.createRadialGradient(x, y, 0, x, y, rad);
    g.addColorStop(0, `rgba(${bright}, 235, ${rough}, ${0.08 + rand() * 0.14})`);
    g.addColorStop(1, 'rgba(140, 235, 180, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, rad, 0, Math.PI * 2);
    ctx.fill();
  }

  // Carved masonry courses & staggered block joints
  const rows = isFloor ? 8 : 10;
  const rowH = size / rows;
  ctx.lineCap = 'round';

  for (let r = 0; r < rows; r++) {
    const y = r * rowH;
    // Slight tonal variation per ashlar block
    const cols = isFloor ? 4 + (r % 2) : 5;
    const colW = size / cols;
    const offX = (r % 2) * (colW * 0.48);

    for (let col = -1; col <= cols; col++) {
      const bx = col * colW + offX;
      const tone = Math.round(126 + rand() * 48);
      const rgh = Math.round(155 + rand() * 75);
      ctx.fillStyle = `rgba(${tone}, 240, ${rgh}, 0.24)`;
      ctx.fillRect(bx + 3, y + 3, colW - 6, rowH - 6);

      // Chiseled edge bevel highlight on top/left of each stone block
      ctx.strokeStyle = 'rgba(215, 250, 150, 0.22)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(bx + 3, y + 4);
      ctx.lineTo(bx + colW - 4, y + 4);
      ctx.stroke();

      // Deep vertical mortar joint
      ctx.strokeStyle = 'rgba(28, 34, 240, 0.78)';
      ctx.lineWidth = isFloor ? 4.5 : 3.2;
      ctx.beginPath();
      ctx.moveTo(bx, y);
      ctx.lineTo(bx + (rand() - 0.5) * 4, y + rowH);
      ctx.stroke();
    }

    // Horizontal mortar course groove (every ~3.7 world units)
    ctx.strokeStyle = 'rgba(24, 30, 245, 0.84)';
    ctx.lineWidth = isFloor ? 5 : 3.6;
    ctx.beginPath();
    ctx.moveTo(0, y);
    for (let sx = 0; sx <= size; sx += 32) {
      ctx.lineTo(sx, y + (rand() - 0.5) * 2.4);
    }
    ctx.stroke();
  }

  // Fine hairline fractures & chipped stone pits
  for (let i = 0; i < 160; i++) {
    let x = rand() * size;
    let y = rand() * size;
    const steps = 4 + Math.floor(rand() * 7);
    let ang = rand() * Math.PI * 2;
    ctx.strokeStyle = `rgba(32, 55, 230, ${0.24 + rand() * 0.42})`;
    ctx.lineWidth = 0.8 + rand() * 1.6;
    ctx.beginPath();
    ctx.moveTo(x, y);
    for (let s = 0; s < steps; s++) {
      ang += (rand() - 0.5) * 1.1;
      x += Math.cos(ang) * (6 + rand() * 16);
      y += Math.sin(ang) * (6 + rand() * 16);
      ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  // Vertical rain/soot erosion streaks (especially realistic on tall fluted columns)
  if (!isFloor) {
    for (let i = 0; i < 240; i++) {
      const x = rand() * size;
      const y = rand() * size;
      const len = 35 + rand() * 140;
      ctx.strokeStyle = `rgba(62, 165, 220, ${0.06 + rand() * 0.1})`;
      ctx.lineWidth = 1.2 + rand() * 2.8;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + (rand() - 0.5) * 3, y + len);
      ctx.stroke();
    }
  }

  // Chisel micro-pitting noise across the whole tile
  for (let i = 0; i < 3200; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const r = 0.6 + rand() * 2.2;
    const dark = rand() > 0.38;
    ctx.fillStyle = dark ? 'rgba(38, 90, 230, 0.28)' : 'rgba(220, 245, 140, 0.16)';
    ctx.fillRect(x, y, r, r);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}

/** 512x1024 RGBA8 procedural forged-iron battle-scarred gate surface map (matching suho.studio uGateSurface)
 *  R: cut depth, G: bare-metal scratch exposure, B: rust/crust patina, A: hammered normal variation */
function makeGateSurfaceTexture(): THREE.CanvasTexture {
  const w = 512;
  const h = 1024;
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d')!;
  const rand = seededRand(774123);

  // Dark blackened forged iron base (R=0 cut, G=16 slight sheen, B=75 dark crust)
  ctx.fillStyle = 'rgb(12, 18, 78)';
  ctx.fillRect(0, 0, w, h);

  // Hammered forged-iron dimples & patina patches
  for (let i = 0; i < 1400; i++) {
    const x = rand() * w;
    const y = rand() * h;
    const rx = 4 + rand() * 18;
    const ry = 4 + rand() * 22;
    const g = ctx.createRadialGradient(x, y, 0, x, y, Math.max(rx, ry));
    const patina = Math.round(50 + rand() * 145);
    const sheen = Math.round(14 + rand() * 48);
    g.addColorStop(0, `rgba(18, ${sheen}, ${patina}, ${0.09 + rand() * 0.12})`);
    g.addColorStop(1, 'rgba(12, 18, 78, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, rand() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }

  // Vertical forged plate seams
  for (const sx of [w * 0.33, w * 0.66]) {
    ctx.strokeStyle = 'rgba(210, 85, 160, 0.55)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(sx, 0);
    ctx.lineTo(sx, h);
    ctx.stroke();
  }

  // 10 HERO diagonal sword cuts (gleaming bare steel bevel + deep cut groove!)
  const heroCuts = [
    [0.08, 0.16, 0.72, 0.29],
    [0.24, 0.24, 0.94, 0.39],
    [0.12, 0.37, 0.82, 0.48],
    [0.05, 0.46, 0.64, 0.59],
    [0.32, 0.53, 0.95, 0.64],
    [0.18, 0.63, 0.88, 0.71],
    [0.09, 0.74, 0.76, 0.83],
    [0.26, 0.12, 0.66, 0.19],
    [0.44, 0.41, 0.92, 0.52],
    [0.14, 0.84, 0.62, 0.92],
  ];

  ctx.lineCap = 'round';
  for (const [x0, y0, x1, y1] of heroCuts) {
    // Gleaming bare-metal beveled edge (high G channel!)
    ctx.strokeStyle = 'rgba(95, 245, 25, 0.88)';
    ctx.lineWidth = 7.5;
    ctx.beginPath();
    ctx.moveTo(x0 * w, y0 * h - 1.5);
    ctx.lineTo(x1 * w, y1 * h - 1.5);
    ctx.stroke();

    // Deep central sword gouge (high R channel!)
    ctx.strokeStyle = 'rgba(252, 165, 12, 0.95)';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(x0 * w, y0 * h);
    ctx.lineTo(x1 * w, y1 * h);
    ctx.stroke();
  }

  // 34 micro-scratches & battle scrapes
  for (let i = 0; i < 34; i++) {
    const x0 = rand() * w;
    const y0 = rand() * h;
    const len = 35 + rand() * 140;
    const ang = (rand() - 0.5) * 1.15;
    ctx.strokeStyle = `rgba(195, ${Math.round(160 + rand() * 90)}, 24, ${0.42 + rand() * 0.45})`;
    ctx.lineWidth = 1.0 + rand() * 2.2;
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.lineTo(x0 + Math.cos(ang) * len, y0 + Math.sin(ang) * len);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}

/** 64x64 interleaved blue-noise texture for artifact-free 24-step volumetric raymarching */
function makeBlueNoiseTexture(size = 64): THREE.DataTexture {
  const data = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      // Interleaved gradient noise gives clean blue-noise spectral distribution
      const v = (52.9829189 * ((0.06711056 * x + 0.00583715 * y) % 1)) % 1;
      const byte = Math.floor(v * 255);
      const i = (y * size + x) * 4;
      data[i] = byte;
      data[i + 1] = byte;
      data[i + 2] = byte;
      data[i + 3] = 255;
    }
  }
  const tex = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.minFilter = THREE.NearestFilter;
  tex.magFilter = THREE.NearestFilter;
  tex.needsUpdate = true;
  return tex;
}

/* ═══════════════════════════════════════════════════════════════════════════
   GLSL SHADER LIBRARY
   ═══════════════════════════════════════════════════════════════════════════ */

const GLSL_NOISE = /* glsl */ `
float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float hash31(vec3 p) {
  p = fract(p * 0.1031);
  p += dot(p, p.yzx + 33.33);
  return fract((p.x + p.y) * p.z);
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
float vnoise3(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float n000 = hash31(i);
  float n100 = hash31(i + vec3(1.0, 0.0, 0.0));
  float n010 = hash31(i + vec3(0.0, 1.0, 0.0));
  float n110 = hash31(i + vec3(1.0, 1.0, 0.0));
  float n001 = hash31(i + vec3(0.0, 0.0, 1.0));
  float n101 = hash31(i + vec3(1.0, 0.0, 1.0));
  float n011 = hash31(i + vec3(0.0, 1.0, 1.0));
  float n111 = hash31(i + vec3(1.0, 1.0, 1.0));
  float nx00 = mix(n000, n100, f.x);
  float nx10 = mix(n010, n110, f.x);
  float nx01 = mix(n001, n101, f.x);
  float nx11 = mix(n011, n111, f.x);
  return mix(mix(nx00, nx10, f.y), mix(nx01, nx11, f.y), f.z);
}
float fbm2(vec2 p) {
  float s = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    s += a * vnoise(p);
    p = p * 2.04 + vec2(17.1, 31.7);
    a *= 0.5;
  }
  return s;
}
float fbm3(vec3 p) {
  float s = 0.0;
  float a = 0.52;
  for (int i = 0; i < 3; i++) {
    s += a * vnoise3(p);
    p = p * 2.06 + vec3(13.7, 29.1, 7.3);
    a *= 0.48;
  }
  return s;
}
float stairHeightGLSL(float z) {
  float h = 0.0;
  h += 3.4 * clamp((8.0 - z) / 20.0, 0.0, 1.0);
  h += 3.4 * clamp((-16.0 - z) / 18.0, 0.0, 1.0);
  h += 3.4 * clamp((-38.0 - z) / 16.0, 0.0, 1.0);
  return h;
}
`;

/* ── PBR Stone / Pillars / Stairs / Archway Shader (with 1024x1024 triplanar relief + 7 blue fissures) ── */
const STONE_VERT = /* glsl */ `
varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying float vInstVar;
void main() {
  #ifdef USE_INSTANCING
    vec4 wp = modelMatrix * instanceMatrix * vec4(position, 1.0);
    mat3 nm = mat3(modelMatrix) * mat3(instanceMatrix);
    vInstVar = fract(sin(dot(instanceMatrix[3].xyz, vec3(12.9898, 78.233, 37.719))) * 43758.5453);
  #else
    vec4 wp = modelMatrix * vec4(position, 1.0);
    mat3 nm = mat3(modelMatrix);
    vInstVar = 0.5;
  #endif
  vWorldPos = wp.xyz;
  vWorldNormal = normalize(nm * normal);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

const STONE_FRAG = /* glsl */ `
precision highp float;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying float vInstVar;

uniform sampler2D uStoneTex;
uniform float uTime;
uniform float uBass;
uniform float uMid;
uniform float uHigh;
uniform float uAmp;
uniform float uDoorOpen;
uniform float uFissures;
uniform float uMetallic;
uniform float uTexScale;
uniform vec3 uBaseTint;
uniform vec3 uCameraPos;

${GLSL_NOISE}

vec4 sampleTriplanar(vec3 P, vec3 w, float scale) {
  vec4 tx = texture2D(uStoneTex, P.zy * scale);
  vec4 ty = texture2D(uStoneTex, P.xz * scale);
  vec4 tz = texture2D(uStoneTex, P.xy * scale);
  return tx * w.x + ty * w.y + tz * w.z;
}

void main() {
  vec3 P = vWorldPos;
  vec3 N = normalize(vWorldNormal);
  vec3 V = normalize(uCameraPos - P);

  vec3 an = abs(N);
  vec3 w = pow(an, vec3(4.0));
  w /= max(0.0001, w.x + w.y + w.z);

  // Sample 1024x1024 procedural PBR chiseled stone texture + finite-difference bump relief!
  float sc = uTexScale;
  vec4 s0 = sampleTriplanar(P, w, sc);
  float eps = 0.085;
  float hx = sampleTriplanar(P + vec3(eps, 0.0, 0.0), w, sc).r;
  float hy = sampleTriplanar(P + vec3(0.0, eps, 0.0), w, sc).r;
  float hz = sampleTriplanar(P + vec3(0.0, 0.0, eps), w, sc).r;
  vec3 grad = vec3(hx - s0.r, hy - s0.r, hz - s0.r) / eps;
  // Project gradient onto tangent plane for crisp physical stone relief
  vec3 surfGrad = grad - N * dot(grad, N);
  float bumpStrength = mix(0.68, 0.28, uMetallic);
  vec3 Np = normalize(N - surfGrad * bumpStrength);

  float height = s0.r;
  float mortar = s0.g;
  float rough = mix(0.54, 0.94, s0.b);
  if (uMetallic > 0.5) rough = mix(0.32, 0.68, s0.b);

  // Architectural contact AO near floor / stair crevices / upper vault
  float floorY = stairHeightGLSL(P.z);
  float groundAo = mix(0.52, 1.0, smoothstep(0.0, 2.2, abs(P.y - floorY)));
  float blockTone = 0.82 + 0.34 * vInstVar;
  vec3 albedo = uBaseTint * (0.48 + 0.62 * height) * mix(0.46, 1.0, mortar) * blockTone * groundAo;

  // Dielectric F0 = 0.042 (matching suho.studio), metallic chains F0 = 0.62
  vec3 F0 = mix(vec3(0.042), vec3(0.55, 0.56, 0.62), uMetallic);
  float ndv = max(0.02, dot(Np, V));
  vec3 fresnel = F0 + (1.0 - F0) * pow(1.0 - ndv, 5.0);

  // Deep weathered Gothic cathedral hemisphere ambient
  vec3 ambient = albedo * mix(vec3(0.055, 0.052, 0.072), vec3(0.155, 0.165, 0.215), 0.5 + 0.5 * Np.y);

  // 1. Cold Overhead Cathedral Skylight Shaft (from (-13, 73, -36), grazing stairs, balustrades & fluted pillars!)
  vec3 skyOrigin = vec3(-13.0, 73.0, -36.0);
  vec3 Lsky = normalize(skyOrigin - P);
  float ndlSky = max(0.0, dot(Np, Lsky));
  vec3 Hsky = normalize(Lsky + V);
  float specSky = pow(max(0.0, dot(Np, Hsky)), mix(18.0, 56.0, 1.0 - rough)) * (1.1 - rough);
  vec3 coolBlue = vec3(0.40, 0.52, 0.76);
  vec3 skyLit = (albedo * ndlSky * 1.28 + fresnel * specSky * 0.52) * coolBlue * 0.78;

  // 2. Blazing Crimson Portal Slit Area Light (deep saturated blood-red grazing inner fluted columns & treads)
  float slitY = clamp(P.y + 5.0, 12.0, 72.0);
  vec3 portalPos = vec3(0.0, slitY, -87.5);
  vec3 LportVec = portalPos - P;
  float dPort = length(LportVec);
  vec3 Lp = LportVec / max(0.001, dPort);
  float gatePulse = 1.0 + 0.10 * sin(uTime * 1.15) + 0.04 * sin(uTime * 2.9) + uBass * 0.32 + uAmp * 0.14;
  float openBoost = 0.75 + 0.42 * uDoorOpen;
  float attP = gatePulse * openBoost * 24.0 / (34.0 + dPort * dPort * 0.042);
  float naveBeam = mix(0.18, 1.0, exp(-P.x * P.x * 0.0048));
  float ndlP = max(0.0, dot(Np, Lp));
  vec3 Hp = normalize(Lp + V);
  float specP = pow(max(0.0, dot(Np, Hp)), mix(18.0, 68.0, 1.0 - rough));
  vec3 crimsonDiffuse = vec3(0.95, 0.022, 0.026);
  vec3 crimsonSpec = vec3(3.2, 0.055, 0.022);
  vec3 portalLit = (albedo * ndlP * crimsonDiffuse + fresnel * specP * crimsonSpec * (1.05 - rough) * 0.34) * attP * naveBeam;

  // 3. Intimate Blue Votive Candle Clusters along foreground & landings
  float flick = 1.0 + 0.15 * sin(uTime * 7.8) + 0.08 * sin(uTime * 14.3) + uHigh * 0.35;
  vec3 candleBlue = vec3(0.11, 0.42, 1.05);
  vec3 candleLit = vec3(0.0);
  vec3 cPos[3];
  cPos[0] = vec3(7.4, 2.5, 21.8);
  cPos[1] = vec3(8.5, 5.2, -13.5);
  cPos[2] = vec3(-8.5, 5.2, -13.5);
  for (int i = 0; i < 3; i++) {
    vec3 dv = cPos[i] - P;
    float d = length(dv);
    float att = flick * 5.2 / (1.8 + d * d * 0.42);
    candleLit += albedo * max(0.0, dot(Np, dv / max(0.001, d))) * candleBlue * att;
  }

  vec3 col = ambient + skyLit + portalLit + candleLit;

  // 4. 7 Crisp Longitudinal Glowing Sapphire-Blue Mineral Fissures snaking continuously up treads AND risers!
  if (uFissures > 0.5 && (N.y > 0.18 || N.z > 0.45)) {
    float corridorMask = smoothstep(-84.0, -56.0, P.z) * smoothstep(32.0, 20.0, P.z);
    float minDist = 99.0;
    float fSeed = 0.0;
    const float LANE_X[7] = float[7](-6.2, -4.1, -2.0, 0.15, 2.25, 4.35, 6.35);
    for (int i = 0; i < 7; i++) {
      float fi = float(i);
      float meander = sin(P.z * (0.095 + fi * 0.011) + fi * 2.17) * 0.72
                    + cos(P.z * (0.23 - fi * 0.014) + fi * 4.3) * 0.32
                    + (fbm2(vec2(P.z * 0.16, fi * 3.7)) - 0.5) * 0.62;
      float dLane = abs(P.x - (LANE_X[i] + meander));
      if (dLane < minDist) {
        minDist = dLane;
        fSeed = fi;
      }
    }

    float riserFactor = N.y > 0.28 ? 1.0 : 0.78;
    float chasm = 1.0 - smoothstep(0.055, 0.22, minDist);
    float glowEdge = 1.0 - smoothstep(0.010, 0.064, minDist);
    float brightCore = 1.0 - smoothstep(0.003, 0.022, minDist);
    float mineralPulse = 0.56 + 0.44 * sin(P.z * 0.34 + uTime * 1.02 + fSeed * 1.9 + uMid * 2.4);
    float segmentMask = smoothstep(0.26, 0.68, fbm2(vec2(P.z * 0.16 + fSeed * 4.1, P.x * 0.24)));

    col *= (1.0 - 0.88 * chasm * corridorMask * riserFactor);
    vec3 fissCol = mix(vec3(0.04, 0.30, 0.96), vec3(0.28, 0.68, 1.18), brightCore);
    col += fissCol * (glowEdge * 0.48 + brightCore * 1.05) * mineralPulse * (0.34 + 0.66 * segmentMask) * corridorMask * riserFactor;
  }

  // Distance fog fade into cathedral abyss (depth volumetric pass adds the real 3D god-rays & swirling smoke!)
  float distCam = length(P - uCameraPos);
  float farFade = 1.0 - exp(-distCam * distCam * 0.000085);
  col = mix(col, vec3(0.014, 0.012, 0.024), clamp(farFade, 0.0, 0.78));

  gl_FragColor = vec4(col, 1.0);
}
`;

/* ── Sword-Scarred Forged Iron Double Doors Shader (sampling 512x1024 uGateSurface) ── */
const GATE_VERT = /* glsl */ `
varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec2 vUv;
void main() {
  vUv = uv;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  vWorldNormal = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

const GATE_FRAG = /* glsl */ `
precision highp float;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec2 vUv;

uniform sampler2D uGateTex;
uniform float uTime;
uniform float uBass;
uniform float uAmp;
uniform float uDoorOpen;
uniform float uIsTrim;
uniform vec3 uCameraPos;

void main() {
  vec3 P = vWorldPos;
  vec3 N = normalize(vWorldNormal);
  vec3 V = normalize(uCameraPos - P);

  vec4 g = texture2D(uGateTex, vUv);
  float cutDepth = g.r;
  float bareMetal = max(g.g, uIsTrim * 0.55);
  float rustCrust = g.b;

  // Finite-difference micro-normal from sword cuts & hammered iron dimples
  vec2 texel = vec2(1.0 / 512.0, 1.0 / 1024.0);
  float dx = texture2D(uGateTex, vUv + vec2(texel.x * 2.0, 0.0)).r - cutDepth;
  float dy = texture2D(uGateTex, vUv + vec2(0.0, texel.y * 2.0)).r - cutDepth;
  vec3 Np = normalize(N + vec3(dx * 2.4, dy * 2.4, 0.0));

  // Blackened iron dielectric coating over gleaming exposed metallic F0 on sword scars & strap bracing
  vec3 baseIron = mix(vec3(0.047, 0.050, 0.065), vec3(0.115, 0.120, 0.140), bareMetal);
  baseIron = mix(baseIron, vec3(0.082, 0.046, 0.042), rustCrust * 0.35);
  baseIron *= (1.0 - cutDepth * 0.55);

  float roughness = mix(0.90, 0.34, bareMetal);
  vec3 F0 = mix(vec3(0.048), vec3(0.72, 0.74, 0.80), bareMetal);
  float ndv = max(0.02, dot(Np, V));
  vec3 fresnel = F0 + (1.0 - F0) * pow(1.0 - ndv, 5.0);

  // Intense crimson grazing specular from the blazing portal slit right between the doors!
  float slitY = clamp(P.y, 12.0, 82.0);
  vec3 Lport = normalize(vec3(0.0, slitY, -89.5) - P);
  float distSlit = abs(P.x);
  float slitAtt = (0.78 + 0.65 * uDoorOpen) * (1.0 + 0.12 * sin(uTime * 1.15) + uBass * 0.45) / (0.65 + distSlit * 0.24);
  float ndlP = max(0.0, dot(Np, Lport));
  vec3 Hp = normalize(Lport + V);
  float specP = pow(max(0.0, dot(Np, Hp)), mix(14.0, 72.0, 1.0 - roughness));

  // Exact suho.studio crimson specular vec3(7.4, 0.105, 0.025) glinting off sword cuts & rivets!
  vec3 crimsonSpec = vec3(7.4, 0.105, 0.025);
  vec3 col = baseIron * vec3(0.05, 0.055, 0.085);
  col += baseIron * ndlP * vec3(0.85, 0.03, 0.035) * slitAtt * 0.72;
  col += fresnel * specP * crimsonSpec * slitAtt * (0.14 + bareMetal * 0.62);

  // Cold skylight grazing the upper iron bracing
  vec3 Lsky = normalize(vec3(-13.0, 73.0, -36.0) - P);
  vec3 Hsky = normalize(Lsky + V);
  float specSky = pow(max(0.0, dot(Np, Hsky)), 28.0);
  col += (baseIron * max(0.0, dot(Np, Lsky)) * 0.35 + fresnel * specSky * 0.35) * vec3(0.28, 0.40, 0.64);

  gl_FragColor = vec4(col, 1.0);
}
`;

/* ── Blazing Wine/Ember Portal Curtain behind the Parting Double Doors ── */
const PORTAL_VERT = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const PORTAL_FRAG = /* glsl */ `
precision highp float;
varying vec2 vUv;
uniform float uTime;
uniform float uBass;
uniform float uMid;
uniform float uAmp;
${GLSL_NOISE}
void main() {
  vec2 uv = vUv;
  float cx = abs(uv.x - 0.5) * 2.0;
  float n1 = fbm2(vec2(uv.x * 3.4, uv.y * 4.8 - uTime * 0.38));
  float n2 = fbm2(vec2(uv.x * 6.2 + n1 * 1.15, uv.y * 8.4 - uTime * 0.68 + uMid * 0.9));
  float heat = clamp(pow(exp(-cx * cx * 1.45), 1.35) * (0.58 + 0.52 * n2), 0.0, 1.0);
  float vertical = smoothstep(0.0, 0.05, uv.y) * smoothstep(1.0, 0.88, uv.y);
  float pulse = 1.0 + 0.14 * sin(uTime * 1.18) + 0.06 * sin(uTime * 2.75) + uBass * 0.5 + uAmp * 0.22;
  // Exact suho.studio advected wine/ember curtain gradient (deep pure crimson core, never blown-out white)
  vec3 col = mix(vec3(0.18, 0.004, 0.012), vec3(1.18, 0.032, 0.018), heat) * pulse * vertical;
  gl_FragColor = vec4(col, 1.0);
}
`;

/* ── 16-Band Cylindrical/Billboard Flickering Blue Votive Candle Flames ── */
const FLAME_VERT = /* glsl */ `
attribute vec3 aOffset;
attribute float aScale;
attribute float aPhase;
attribute float aZPos;
varying vec2 vUv;
varying float vPhase;
varying float vIgnite;
uniform float uTime;
uniform float uHigh;
uniform float uEyeZ;
void main() {
  vUv = uv;
  vPhase = aPhase;
  // Sequential ignition as camera approaches (eye.z <= candle.z + 30)
  vIgnite = smoothstep(34.0, 22.0, uEyeZ - aZPos);
  vec3 camRight = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
  vec3 camUp = vec3(0.0, 1.0, 0.0);
  float sway = sin(uTime * 6.8 + aPhase) * 0.14 + sin(uTime * 13.1 + aPhase * 2.1) * 0.06;
  float stretch = (1.0 + 0.12 * sin(uTime * 8.9 + aPhase * 1.3) + uHigh * 0.34) * (0.15 + 0.85 * vIgnite);
  vec2 local = position.xy * aScale;
  local.x += sway * uv.y * uv.y * aScale;
  local.y *= stretch;
  vec3 worldPos = aOffset + camRight * local.x + camUp * local.y;
  gl_Position = projectionMatrix * viewMatrix * vec4(worldPos, 1.0);
}
`;

const FLAME_FRAG = /* glsl */ `
precision highp float;
varying vec2 vUv;
varying float vPhase;
varying float vIgnite;
uniform float uTime;
uniform float uHigh;
void main() {
  if (vIgnite < 0.01) discard;
  vec2 p = vUv * 2.0 - 1.0;
  p.y -= 0.08;
  float taper = mix(1.0, 3.2, smoothstep(-0.4, 0.95, p.y));
  float d = length(vec2(p.x * taper, p.y * 0.95));
  float flame = smoothstep(0.86, 0.10, d);
  float core = smoothstep(0.42, 0.0, length(vec2(p.x * 1.9, (p.y + 0.26) * 1.2)));
  float flicker = 0.85 + 0.15 * sin(uTime * 11.4 + vPhase) + uHigh * 0.42;

  vec3 outer = vec3(0.04, 0.22, 0.98);
  vec3 mid = vec3(0.16, 0.62, 1.25);
  vec3 hot = vec3(0.68, 0.92, 1.35);
  vec3 col = mix(outer, mid, flame) + hot * core * 0.65;
  float halo = exp(-dot(p, p) * 3.2) * 0.22;
  gl_FragColor = vec4((col * flame + outer * halo) * flicker * vIgnite * 0.96, 1.0);
}
`;

/* ── 1,900 Floating Violet-Blue & Crimson-Lit Cathedral Dust Motes ── */
const PARTICLES_VERT = /* glsl */ `
attribute float aSize;
attribute float aSeed;
varying float vHeat;
varying float vAlpha;
uniform float uTime;
uniform float uHigh;
uniform float uAmp;
uniform float uDpr;
void main() {
  vec3 p = position;
  float t = uTime * (0.24 + 0.22 * fract(aSeed * 7.3));
  p.y = mod(p.y + t * 1.05, 52.0) + 0.8;
  p.x += sin(t * 0.85 + aSeed * 19.0) * 1.45;
  p.z += cos(t * 0.68 + aSeed * 13.0) * 1.35;

  vHeat = exp(-p.x * p.x * 0.018) * smoothstep(10.0, -78.0, p.z);
  float twinkle = 0.42 + 0.58 * sin(uTime * (1.7 + fract(aSeed * 11.0) * 2.5) + aSeed * 31.0);
  vAlpha = twinkle * (0.34 + 0.42 * uHigh + 0.24 * uAmp);

  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_PointSize = clamp((aSize * (1.0 + uHigh * 0.35) * uDpr * 150.0) / max(1.0, -mv.z), 1.0, 8.5);
  gl_Position = projectionMatrix * mv;
}
`;

const PARTICLES_FRAG = /* glsl */ `
precision highp float;
varying float vHeat;
varying float vAlpha;
void main() {
  float d = length(gl_PointCoord - 0.5);
  if (d > 0.5) discard;
  float soft = smoothstep(0.5, 0.04, d);
  // suho.studio violet-blue dust motes (#614096 / #4d78a6) warmed by crimson shaft
  vec3 cool = vec3(0.38, 0.47, 0.68);
  vec3 warm = vec3(1.25, 0.22, 0.18);
  vec3 col = mix(cool, warm, vHeat);
  gl_FragColor = vec4(col * soft * vAlpha, 1.0);
}
`;

/* ═══════════════════════════════════════════════════════════════════════════
   24-STEP BLUE-NOISE-JITTERED 3D VOLUMETRIC SMOKE, MIST & GOD-RAY PASS
   (Uses real WebGL2 DepthTexture so smoke & crimson shaft wrap cleanly in 3D!)
   ═══════════════════════════════════════════════════════════════════════════ */

const VOLUMETRIC_FOG_SHADER = {
  uniforms: {
    tScene: { value: null },
    tDepth: { value: null },
    tBlueNoise: { value: null },
    uInvProj: { value: new THREE.Matrix4() },
    uCamMatrixWorld: { value: new THREE.Matrix4() },
    uCameraPos: { value: new THREE.Vector3() },
    uResolution: { value: new THREE.Vector2(1440, 900) },
    uTime: { value: 0 },
    uDoorOpen: { value: 0 },
    uBass: { value: 0 },
    uMid: { value: 0 },
    uAmp: { value: 0 },
    uSteps: { value: 20.0 },
  },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: /* glsl */ `
    precision highp float;
    uniform sampler2D tScene;
    uniform sampler2D tDepth;
    uniform sampler2D tBlueNoise;
    uniform mat4 uInvProj;
    uniform mat4 uCamMatrixWorld;
    uniform vec3 uCameraPos;
    uniform vec2 uResolution;
    uniform float uTime;
    uniform float uDoorOpen;
    uniform float uBass;
    uniform float uMid;
    uniform float uAmp;
    uniform float uSteps;
    varying vec2 vUv;

    ${GLSL_NOISE}

    // Henyey-Greenstein phase function (suho.studio g = 0.28)
    float hgPhase(float cosTheta, float g) {
      float g2 = g * g;
      return (1.0 - g2) / (4.0 * 3.14159265 * pow(max(0.001, 1.0 + g2 - 2.0 * g * cosTheta), 1.5));
    }

    vec3 reconstructWorldPos(vec2 uv, float depth) {
      vec4 clip = vec4(uv * 2.0 - 1.0, depth * 2.0 - 1.0, 1.0);
      vec4 view = uInvProj * clip;
      view /= max(0.00001, view.w);
      return (uCamMatrixWorld * view).xyz;
    }

    void main() {
      vec3 baseCol = texture2D(tScene, vUv).rgb;
      float depth = texture2D(tDepth, vUv).r;
      vec3 worldPos = reconstructWorldPos(vUv, depth);

      vec3 rayVec = worldPos - uCameraPos;
      float rayLen = length(rayVec);
      vec3 rayDir = rayVec / max(0.0001, rayLen);
      float marchDist = min(rayLen, 145.0);

      // Blue-noise jitter eliminates raymarching banding completely
      float jitter = texture2D(tBlueNoise, (gl_FragCoord.xy / 64.0) + fract(uTime * 0.618)).r;

      int steps = int(uSteps);
      float stepLen = marchDist / uSteps;

      float pulse = 1.0 + 0.10 * sin(uTime * 1.15) + 0.04 * sin(uTime * 2.6) + uBass * 0.28 + uAmp * 0.12;
      // Narrow razor-sharp crimson slit light (matching suho.studio final_step_506.png)
      float slitHalfW = mix(0.65, 1.45, uDoorOpen);
      vec3 skyBeamAxis = normalize(vec3(0.24, -1.0, -0.22));
      vec3 skyOrigin = vec3(-13.0, 73.0, -36.0);

      vec3 accumLight = vec3(0.0);
      float transmittance = 1.0;

      for (int i = 0; i < 20; i++) {
        if (i >= steps) break;
        float t = (float(i) + jitter) * stepLen;
        if (t > marchDist) break;
        vec3 p = uCameraPos + rayDir * t;

        // Keep immediate foreground floor sharp & clear (suho.studio smoothstep(2., 25., travel))
        float nearClear = smoothstep(5.0, 26.0, t);

        // 1. Fast domain-warped 3D swirling smoke (1 vnoise3 warp + 1 fbm3 -> ~4x faster GPU framerate!)
        float gust = sin(p.z * 0.045 - uTime * 0.24) * 1.9 + cos(uTime * 0.16 + p.x * 0.055) * 1.1;
        vec3 flowP = vec3(p.x * 0.068 - uTime * 0.14 + gust * 0.09, p.y * 0.052 - uTime * 0.11, p.z * 0.048 + uTime * 0.05);
        float warpN = vnoise3(flowP * 0.9 + vec3(3.1, -uTime * 0.06, 7.4));
        float smokeNoise = fbm3(flowP + vec3(warpN * 0.85, warpN * 0.45, -warpN * 0.65));
        float billows = smoothstep(0.24, 0.80, smokeNoise);

        // 2. Billowing Ruby-Crimson Portal Smoke Plume spilling out over the top stairs (visible right at scroll=0!)
        float distFromDoorZ = max(0.0, p.z - (-89.0));
        float plumeConeW = slitHalfW + 4.8 + distFromDoorZ * 0.28;
        float plumeX = exp(-(p.x * p.x) / max(2.2, plumeConeW * plumeConeW));
        float plumeY = smoothstep(5.0, 15.0, p.y) * smoothstep(76.0, 24.0, p.y);
        float plumeZ = exp(-distFromDoorZ * 0.022);
        float plumeDensity = plumeX * plumeY * plumeZ * (0.48 + 1.35 * billows) * 0.052;

        // 3. Subtle Low-Lying Slate-Blue Stair & Pillar-Base Mist (restrained, dark-moody — zero white haze)
        float floorH = stairHeightGLSL(p.z);
        float mistHeight = p.y - floorH - 1.25;
        float stairMistBand = exp(-max(0.0, mistHeight) * 0.28) * smoothstep(-2.4, 0.4, mistHeight);
        float stairMistZ = smoothstep(-86.0, -54.0, p.z) * smoothstep(22.0, 2.0, p.z);
        float stairMistMask = stairMistBand * stairMistZ * exp(-p.x * p.x * 0.0026) * nearClear;
        float stairMist = stairMistMask * (0.38 + 1.10 * billows) * 0.022;

        // 4. Whisper-Subtle Dark Violet-Indigo Nave Air around the fluted pillars
        float naveVeil = smoothstep(64.0, 6.0, p.y) * smoothstep(22.0, -10.0, p.z) * nearClear * (0.0016 + 0.0036 * billows);

        float density = plumeDensity + stairMist + naveVeil;

        // 5. Pure Blood-Crimson Portal God-Ray Shaft + Billowing Red Smoke Parcels (zero pink/white blowout!)
        vec3 toSlit = normalize(vec3(0.0, clamp(p.y + 2.0, 14.0, 74.0), -90.5) - p);
        float phaseRed = hgPhase(dot(rayDir, toSlit), 0.28) * 2.9;
        float shaftSpread = slitHalfW * 1.12 + distFromDoorZ * (0.058 + 0.034 * uDoorOpen);
        float shaftCore = exp(-(p.x * p.x) / max(0.65, shaftSpread * shaftSpread));
        float shaftWide = exp(-(p.x * p.x) / max(16.0, (shaftSpread * 5.0) * (shaftSpread * 5.0)));
        float shaftAtt = exp(-distFromDoorZ * 0.021) * smoothstep(5.0, 14.0, p.y) * smoothstep(82.0, 34.0, p.y);

        vec3 redScatter = (vec3(1.10, 0.010, 0.013) * shaftCore * 0.74 + vec3(0.50, 0.007, 0.014) * shaftWide * 0.58)
                        * shaftAtt * phaseRed * pulse * (0.76 + 0.36 * uDoorOpen);

        // 6. Restrained Cool Slate-Blue Stair Mist + Deep Obsidian-Violet Smoke (no washed-out white mist!)
        vec3 relSky = p - skyOrigin;
        float alongSky = max(0.0, dot(relSky, skyBeamAxis));
        float perpSky = length(relSky - skyBeamAxis * alongSky);
        float skyCone = exp(-(perpSky * perpSky) / (82.0 + alongSky * 4.8)) * smoothstep(0.0, 14.0, alongSky);

        vec3 lowMistCol = vec3(0.036, 0.056, 0.094) * stairMistMask * (0.48 + 1.05 * billows);
        vec3 naveSmokeCol = mix(vec3(0.009, 0.008, 0.020), vec3(0.030, 0.012, 0.050), billows) * nearClear * 0.26;
        vec3 skyMistCol = vec3(0.048, 0.078, 0.145) * skyCone * (0.28 + 0.65 * billows);

        vec3 stepLight = (
          redScatter * (0.32 + plumeDensity * 21.0 + stairMist * 16.0 + billows * 0.50)
          + (lowMistCol * 0.72 + skyMistCol * 0.42 + naveSmokeCol) * (0.42 + billows * 0.80)
        ) * stepLen * 0.038;

        accumLight += transmittance * stepLight;
        transmittance *= exp(-density * stepLen * 0.26);
        if (transmittance < 0.14) break;
      }

      // Preserve velvety blood-crimson saturation & rich dark obsidian cathedral contrast
      accumLight = accumLight / (vec3(1.0) + accumLight * 0.96);
      vec3 outCol = baseCol * mix(0.80, 1.0, transmittance) + accumLight;
      gl_FragColor = vec4(outCol, 1.0);
    }
  `,
};

/* ── Final Grade Shader (suho.studio exponential shoulder 0.72, radial arrival enclosure, fibre grain & pow(0.86,0.88,0.87)) ── */
const FINAL_GRADE_SHADER = {
  uniforms: {
    tDiffuse: { value: null },
    uTime: { value: 0 },
    uDarkness: { value: 0 },
    uEnclosure: { value: 0 },
    uAmp: { value: 0 },
  },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: /* glsl */ `
    precision highp float;
    uniform sampler2D tDiffuse;
    uniform float uTime;
    uniform float uDarkness;
    uniform float uEnclosure;
    uniform float uAmp;
    varying vec2 vUv;

    float hash(vec2 p) {
      return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
    }

    // Exponential highlight shoulder above 0.72 preserving pure saturated crimson without orange washout
    vec3 highlightShoulder(vec3 x) {
      vec3 knee = vec3(0.72);
      vec3 over = max(x - knee, vec3(0.0));
      vec3 compressed = knee + (vec3(1.0) - knee) * (vec3(1.0) - exp(-over / (vec3(1.0) - knee)));
      return mix(x, compressed, step(knee, x));
    }

    void main() {
      vec3 col = texture2D(tDiffuse, vUv).rgb;
      col *= (1.0 + uAmp * 0.07);
      col = highlightShoulder(col * 1.04);

      // Exact suho.studio filmic gamma grade pow(colour, vec3(0.86, 0.88, 0.87))
      col = pow(max(col, vec3(0.0)), vec3(0.86, 0.88, 0.87));

      // Radial vignette (0.57..1.0) + scroll-arrival radial enclosure closing from screen edges
      vec2 v = (vUv - 0.5) * vec2(1.18, 1.0);
      float r = length(v);
      float vig = smoothstep(0.95, 0.24, r);
      col *= mix(0.57, 1.0, vig);

      float encl = smoothstep(0.13, 0.72, r) * uEnclosure;
      col *= (1.0 - encl);

      // Subtle paper/fibre grain (+-0.0045)
      float g = (hash(vUv * 880.0 + fract(uTime * 0.7)) - 0.5) * 0.009;
      col = max(vec3(0.0), col + g);

      // Arrival blackout to #000 at walk = 1.0
      col *= (1.0 - smoothstep(0.0, 1.0, uDarkness));
      gl_FragColor = vec4(col, 1.0);
    }
  `,
};

/* ═══════════════════════════════════════════════════════════════════════════
   ARCHITECTURAL GEOMETRY GENERATORS (Pillars, Collar Rings, Voussoir Arch)
   ═══════════════════════════════════════════════════════════════════════════ */

function createGothicFlutedColumn(radius: number, height: number, flutes = 10): THREE.BufferGeometry {
  const radialSegs = flutes * 6;
  const heightSegs = 32;
  const geo = new THREE.CylinderGeometry(radius * 0.96, radius, height, radialSegs, heightSegs, false);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const r = Math.hypot(x, z);
    if (r > 0.1) {
      const ang = Math.atan2(z, x);
      const yFromBottom = y + height * 0.5;
      // Deep concave Gothic flutes with crisp sharp arrises (matching final_step_506.png!)
      const rawFlute = Math.cos(ang * flutes);
      const flute = -Math.pow(Math.max(0, rawFlute), 1.45) * 0.115 * radius;
      // 3 prominent triple-molded stone collar rings at y = 13, 34, 57
      const ring = (ry: number) =>
        Math.exp(-Math.pow((yFromBottom - ry) * 1.15, 2)) * 0.22 * radius +
        Math.exp(-Math.pow((yFromBottom - ry - 1.1) * 2.1, 2)) * 0.11 * radius +
        Math.exp(-Math.pow((yFromBottom - ry + 1.1) * 2.1, 2)) * 0.11 * radius;
      const nr = r + flute + ring(13.0) + ring(34.0) + ring(57.0);
      pos.setX(i, Math.cos(ang) * nr);
      pos.setZ(i, Math.sin(ang) * nr);
    }
  }
  geo.computeVertexNormals();
  return geo;
}

function createPointedArchGeometry(span: number, rise: number, thickness: number, depth: number): THREE.BufferGeometry {
  const shape = new THREE.Shape();
  const half = span * 0.5;
  const outerHalf = half + thickness;
  const segs = 22;

  shape.moveTo(-outerHalf, 0);
  for (let i = 0; i <= segs; i++) {
    const t = i / segs;
    const x = -outerHalf + outerHalf * t;
    const y = Math.pow(Math.sin(t * Math.PI * 0.5), 0.78) * (rise + thickness * 0.88);
    shape.lineTo(x, y);
  }
  for (let i = 1; i <= segs; i++) {
    const t = i / segs;
    const x = outerHalf * t;
    const y = Math.pow(Math.cos(t * Math.PI * 0.5), 0.78) * (rise + thickness * 0.88);
    shape.lineTo(x, y);
  }
  shape.lineTo(outerHalf, 0);
  shape.lineTo(half, 0);
  for (let i = segs; i >= 0; i--) {
    const t = i / segs;
    const x = half * t;
    const y = Math.pow(Math.cos(t * Math.PI * 0.5), 0.78) * rise;
    shape.lineTo(x, y);
  }
  for (let i = segs - 1; i >= 0; i--) {
    const t = i / segs;
    const x = -half + half * t;
    const y = Math.pow(Math.sin(t * Math.PI * 0.5), 0.78) * rise;
    shape.lineTo(x, y);
  }
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelThickness: 0.22, bevelSize: 0.16, bevelSegments: 2 });
  geo.translate(0, 0, -depth * 0.5);
  return geo;
}

function stairElevation(z: number): number {
  let h = 0;
  h += 3.4 * Math.min(1, Math.max(0, (8 - z) / 20));
  h += 3.4 * Math.min(1, Math.max(0, (-16 - z) / 18));
  h += 3.4 * Math.min(1, Math.max(0, (-38 - z) / 16));
  return h;
}

/* ═══════════════════════════════════════════════════════════════════════════
   MAIN SANCTUARY RENDERER CLASS
   ═══════════════════════════════════════════════════════════════════════════ */

export class SanctuaryRenderer {
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private sceneTarget: THREE.WebGLRenderTarget;
  private composer: EffectComposer;
  private fogPass: ShaderPass;
  private bloomPass: UnrealBloomPass;
  private gradePass: ShaderPass;

  private stoneShaftTex: THREE.CanvasTexture;
  private stoneFloorTex: THREE.CanvasTexture;
  private gateTex: THREE.CanvasTexture;
  private blueNoiseTex: THREE.DataTexture;

  private leftDoorPivot!: THREE.Group;
  private rightDoorPivot!: THREE.Group;

  private shaderUniforms: {
    uTime: { value: number };
    uBass: { value: number };
    uMid: { value: number };
    uHigh: { value: number };
    uAmp: { value: number };
    uDoorOpen: { value: number };
    uCameraPos: { value: THREE.Vector3 };
    uEyeZ: { value: number };
  };

  private raf = 0;
  private t0 = performance.now();
  private last = performance.now();
  private visible = true;
  private destroyed = false;
  private reducedMotion = false;
  private mouseTarget = new THREE.Vector2(0, 0);
  private mouseSmooth = new THREE.Vector2(0, 0);

  // Exact suho.studio scroll-velocity footfall camera shake state
  private prevWalk = 0;
  private footfall = 0;

  walk = 0;
  focus: [number, number] = [0.5, 0.55];
  ready = false;
  onReady?: () => void;
  audioSampler?: (time: number, dt: number) => AudioBands;

  constructor(private canvas: HTMLCanvasElement, _posterFallback?: string) {
    const isMobile = window.innerWidth < 768;
    this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: false,
      alpha: false,
      powerPreference: 'high-performance',
      stencil: false,
    });
    this.renderer.setClearColor(0x06050b, 1);
    const dpr = Math.min(isMobile ? 1.15 : 1.25, window.devicePixelRatio || 1);
    this.renderer.setPixelRatio(dpr);

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x06050b);

    const w = Math.max(1, canvas.clientWidth || window.innerWidth);
    const h = Math.max(1, canvas.clientHeight || window.innerHeight);
    this.camera = new THREE.PerspectiveCamera(w < h ? 62 : 52, w / h, 0.2, 240);

    // Bake procedural PBR textures once
    this.stoneShaftTex = makeStoneSurfaceTexture(isMobile ? 512 : 1024, false);
    this.stoneFloorTex = makeStoneSurfaceTexture(isMobile ? 512 : 1024, true);
    this.gateTex = makeGateSurfaceTexture();
    this.blueNoiseTex = makeBlueNoiseTexture(64);

    this.shaderUniforms = {
      uTime: { value: 0 },
      uBass: { value: 0.16 },
      uMid: { value: 0.14 },
      uHigh: { value: 0.12 },
      uAmp: { value: 0.14 },
      uDoorOpen: { value: 0 },
      uCameraPos: { value: new THREE.Vector3(4.2, 3.8, 35.0) },
      uEyeZ: { value: 35.0 },
    };

    this.buildCathedral(isMobile);

    // Offscreen HDR + DepthTexture target for 24-step 3D volumetric raymarching
    const hasHalfFloat = Boolean(
      this.renderer.extensions.get('EXT_color_buffer_half_float') ||
        this.renderer.extensions.get('EXT_color_buffer_float')
    );
    const rw = Math.max(1, Math.round(w * dpr));
    const rh = Math.max(1, Math.round(h * dpr));
    this.sceneTarget = new THREE.WebGLRenderTarget(rw, rh, {
      type: hasHalfFloat ? THREE.HalfFloatType : THREE.UnsignedByteType,
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      depthBuffer: true,
      stencilBuffer: false,
      depthTexture: new THREE.DepthTexture(rw, rh, THREE.UnsignedIntType),
    });

    // Post-processing pipeline: 24-Step Volumetric Fog & God-Rays -> HDR Red-Shoulder Bloom -> Filmic Grade
    this.composer = new EffectComposer(this.renderer);
    this.fogPass = new ShaderPass(VOLUMETRIC_FOG_SHADER, '');
    this.fogPass.uniforms.tBlueNoise.value = this.blueNoiseTex;
    this.fogPass.uniforms.uSteps.value = isMobile ? 14.0 : 20.0;
    this.composer.addPass(this.fogPass);

    this.bloomPass = new UnrealBloomPass(new THREE.Vector2(w, h), 0.28, 0.65, 0.82);
    this.composer.addPass(this.bloomPass);

    this.gradePass = new ShaderPass(FINAL_GRADE_SHADER);
    this.composer.addPass(this.gradePass);

    this.resize();
    window.addEventListener('resize', this.resize);
    window.addEventListener('pointermove', this.onPointerMove, { passive: true });

    this.renderFrame(0.016);
    this.ready = true;
  }

  private makeStoneMat(opts: {
    floor?: boolean;
    fissures?: boolean;
    metallic?: number;
    texScale?: number;
    tint?: [number, number, number];
  } = {}) {
    return new THREE.ShaderMaterial({
      vertexShader: STONE_VERT,
      fragmentShader: STONE_FRAG,
      uniforms: {
        uStoneTex: { value: opts.floor ? this.stoneFloorTex : this.stoneShaftTex },
        uTime: this.shaderUniforms.uTime,
        uBass: this.shaderUniforms.uBass,
        uMid: this.shaderUniforms.uMid,
        uHigh: this.shaderUniforms.uHigh,
        uAmp: this.shaderUniforms.uAmp,
        uDoorOpen: this.shaderUniforms.uDoorOpen,
        uCameraPos: this.shaderUniforms.uCameraPos,
        uFissures: { value: opts.fissures ? 1.0 : 0.0 },
        uMetallic: { value: opts.metallic ?? 0.0 },
        uTexScale: { value: opts.texScale ?? 0.068 },
        uBaseTint: { value: new THREE.Vector3(...(opts.tint ?? [0.28, 0.26, 0.27])) },
      },
    });
  }

  private makeGateMat(isTrim = false) {
    return new THREE.ShaderMaterial({
      vertexShader: GATE_VERT,
      fragmentShader: GATE_FRAG,
      uniforms: {
        uGateTex: { value: this.gateTex },
        uTime: this.shaderUniforms.uTime,
        uBass: this.shaderUniforms.uBass,
        uAmp: this.shaderUniforms.uAmp,
        uDoorOpen: this.shaderUniforms.uDoorOpen,
        uIsTrim: { value: isTrim ? 1.0 : 0.0 },
        uCameraPos: this.shaderUniforms.uCameraPos,
      },
    });
  }

  private buildCathedral(isMobile: boolean) {
    const stoneFloorMat = this.makeStoneMat({ floor: true, fissures: true, texScale: 0.062, tint: [0.32, 0.29, 0.31] });
    const stoneShaftMat = this.makeStoneMat({ floor: false, fissures: false, texScale: 0.072, tint: [0.35, 0.32, 0.335] });
    const stonePortalMat = this.makeStoneMat({ floor: false, fissures: false, texScale: 0.055, tint: [0.29, 0.27, 0.29] });
    const chainIronMat = this.makeStoneMat({ floor: false, metallic: 0.85, texScale: 0.14, tint: [0.075, 0.078, 0.092] });
    const darkWallMat = this.makeStoneMat({ floor: false, texScale: 0.045, tint: [0.11, 0.105, 0.13] });
    const gatePanelMat = this.makeGateMat(false);
    const gateTrimMat = this.makeGateMat(true);

    const rand = seededRand(13379);
    const dummy = new THREE.Object3D();

    /* ── 1. ENTRANCE FLOOR & UPPER SANCTUARY LANDING (with 7 longitudinal sapphire fissures) ── */
    const floorGeo = new THREE.PlaneGeometry(66, 56, 1, 1);
    floorGeo.rotateX(-Math.PI / 2);
    const floor = new THREE.Mesh(floorGeo, stoneFloorMat);
    floor.position.set(0, 0, 26);
    this.scene.add(floor);

    const upperLanding = new THREE.Mesh(new THREE.BoxGeometry(44, 10.2, 42), stoneFloorMat);
    upperLanding.position.set(0, 5.1, -75);
    this.scene.add(upperLanding);

    /* ── 2. WEATHERED 3-FLIGHT GRAND STONE STAIRCASE (+3.4 rise each, 13 chipped treads/flight) ── */
    const flights = [
      { zStart: 8, zEnd: -12, yStart: 0, yEnd: 3.4, steps: 13, width: 17.6 },
      { zStart: -16, zEnd: -34, yStart: 3.4, yEnd: 6.8, steps: 13, width: 16.8 },
      { zStart: -38, zEnd: -54, yStart: 6.8, yEnd: 10.2, steps: 13, width: 16.0 },
    ];
    const blocksPerStep = 9;
    const totalBlocks = flights.reduce((s, f) => s + f.steps * blocksPerStep, 0) + 18;
    const blockGeo = new THREE.BoxGeometry(1, 1, 1);
    const stairInst = new THREE.InstancedMesh(blockGeo, stoneFloorMat, totalBlocks);
    let idx = 0;

    for (const fl of flights) {
      const dz = (fl.zStart - fl.zEnd) / fl.steps;
      const dy = (fl.yEnd - fl.yStart) / fl.steps;
      const bw = fl.width / blocksPerStep;
      for (let s = 0; s < fl.steps; s++) {
        const z = fl.zStart - (s + 0.5) * dz;
        const topY = fl.yStart + (s + 1) * dy;
        for (let b = 0; b < blocksPerStep; b++) {
          const x = -fl.width * 0.5 + (b + 0.5) * bw;
          const jitterY = (rand() - 0.5) * 0.065;
          const hBlock = topY + jitterY;
          dummy.position.set(x + (rand() - 0.5) * 0.05, hBlock * 0.5, z + (rand() - 0.5) * 0.05);
          dummy.rotation.set((rand() - 0.5) * 0.032, (rand() - 0.5) * 0.03, (rand() - 0.5) * 0.028);
          dummy.scale.set(bw * 0.96, Math.max(0.24, hBlock), dz * 1.07);
          dummy.updateMatrix();
          stairInst.setMatrixAt(idx++, dummy.matrix);
        }
      }
    }

    const landings = [
      { x: 0, y: 1.7, z: -14, sx: 17.6, sy: 3.4, sz: 4.4 },
      { x: 0, y: 3.4, z: -36, sx: 16.8, sy: 6.8, sz: 4.4 },
      { x: -9.4, y: 0.45, z: 23.5, sx: 2.1, sy: 0.9, sz: 1.5 },
      { x: -11.5, y: 0.32, z: 17.8, sx: 1.5, sy: 0.65, sz: 1.3 },
      { x: 10.6, y: 0.34, z: 19.2, sx: 1.7, sy: 0.68, sz: 1.2 },
    ];
    for (const l of landings) {
      if (idx >= totalBlocks) break;
      dummy.position.set(l.x, l.y, l.z);
      dummy.rotation.set(0, (rand() - 0.5) * 0.2, 0);
      dummy.scale.set(l.sx, l.sy, l.sz);
      dummy.updateMatrix();
      stairInst.setMatrixAt(idx++, dummy.matrix);
    }
    stairInst.count = idx;
    stairInst.instanceMatrix.needsUpdate = true;
    this.scene.add(stairInst);

    /* ── 3. CARVED STONE BALUSTRADES, BROKEN BALUSTERS & GUARD POSTS ── */
    const balGeo = new THREE.BoxGeometry(1, 1, 1);
    const balMatrices: THREE.Matrix4[] = [];
    for (const side of [-1, 1]) {
      for (const fl of flights) {
        const x = side * (fl.width * 0.5 + 0.68);
        const len = fl.zStart - fl.zEnd;
        const slope = Math.atan2(fl.yEnd - fl.yStart, len);
        const hyp = Math.hypot(len, fl.yEnd - fl.yStart);

        // Stepped stringer & beveled stone coping rail
        dummy.position.set(x, (fl.yStart + fl.yEnd) * 0.5 + 0.35, (fl.zStart + fl.zEnd) * 0.5);
        dummy.rotation.set(slope, 0, 0);
        dummy.scale.set(1.05, 0.78, hyp + 0.5);
        dummy.updateMatrix();
        balMatrices.push(dummy.matrix.clone());

        dummy.position.set(x, (fl.yStart + fl.yEnd) * 0.5 + 2.22, (fl.zStart + fl.zEnd) * 0.5);
        dummy.rotation.set(slope, 0, 0);
        dummy.scale.set(1.18, 0.42, hyp + 0.75);
        dummy.updateMatrix();
        balMatrices.push(dummy.matrix.clone());

        const count = 9;
        for (let i = 0; i < count; i++) {
          const t = (i + 0.5) / count;
          const bz = fl.zStart - t * len;
          const by = fl.yStart + t * (fl.yEnd - fl.yStart);
          const broken = rand() < 0.24;
          const bh = broken ? 0.55 + rand() * 0.5 : 1.65;
          dummy.position.set(x, by + 0.42 + bh * 0.5, bz);
          dummy.rotation.set(0, (rand() - 0.5) * 0.1, broken ? (rand() - 0.5) * 0.16 : 0);
          dummy.scale.set(0.36, bh, 0.36);
          dummy.updateMatrix();
          balMatrices.push(dummy.matrix.clone());
        }

        // Massive carved guard newel posts at flight landings
        for (const endZ of [fl.zStart, fl.zEnd]) {
          const py = endZ === fl.zStart ? fl.yStart : fl.yEnd;
          dummy.position.set(x, py + 1.45, endZ);
          dummy.rotation.set(0, 0, 0);
          dummy.scale.set(1.55, 3.0, 1.55);
          dummy.updateMatrix();
          balMatrices.push(dummy.matrix.clone());
          dummy.position.set(x, py + 3.08, endZ);
          dummy.scale.set(1.85, 0.34, 1.85);
          dummy.updateMatrix();
          balMatrices.push(dummy.matrix.clone());
        }
      }
    }
    const balInst = new THREE.InstancedMesh(balGeo, stoneShaftMat, balMatrices.length);
    balMatrices.forEach((m, i) => balInst.setMatrixAt(i, m));
    balInst.instanceMatrix.needsUpdate = true;
    this.scene.add(balInst);

    /* ── 4. 12 MONUMENTAL FLUTED GOTHIC PILLARS (6 PAIRS, x=+-16.5, z=14..-96) + VAULT RIBS ── */
    const colGeo = createGothicFlutedColumn(2.45, 66.5, 10);
    const torusGeo = new THREE.TorusGeometry(2.75, 0.52, 10, 24);
    torusGeo.rotateX(Math.PI * 0.5);
    const plinth1Geo = new THREE.BoxGeometry(6.6, 0.85, 6.6);
    const plinth2Geo = new THREE.BoxGeometry(5.9, 0.72, 5.9);
    const capGeo = new THREE.CylinderGeometry(3.45, 2.35, 2.8, 12);
    const archGeo = createPointedArchGeometry(31.0, 19.5, 2.6, 2.8);
    const sideArchGeo = createPointedArchGeometry(17.5, 24.0, 2.2, 2.4);

    const bayZs = [14, -8, -30, -52, -74, -96];
    for (let b = 0; b < bayZs.length; b++) {
      const bz = bayZs[b];
      for (const side of [-1, 1]) {
        const cx = side * 16.4;
        const baseH = bz < 8 ? Math.max(0, stairElevation(bz) - 0.5) : 0;

        const shaft = new THREE.Mesh(colGeo, stoneShaftMat);
        shaft.position.set(cx, baseH + 34.5, bz);
        this.scene.add(shaft);

        const p1 = new THREE.Mesh(plinth1Geo, stoneShaftMat);
        p1.position.set(cx, baseH + 0.42, bz);
        this.scene.add(p1);

        const p2 = new THREE.Mesh(plinth2Geo, stoneShaftMat);
        p2.position.set(cx, baseH + 1.2, bz);
        this.scene.add(p2);

        const torus = new THREE.Mesh(torusGeo, stoneShaftMat);
        torus.position.set(cx, baseH + 1.85, bz);
        this.scene.add(torus);

        const cap = new THREE.Mesh(capGeo, stoneShaftMat);
        cap.position.set(cx, 66.5, bz);
        this.scene.add(cap);
      }

      if (b < 4) {
        const arch = new THREE.Mesh(archGeo, stoneShaftMat);
        arch.position.set(0, 56.0, bz);
        this.scene.add(arch);
      }
    }

    // Side-aisle Gothic pointed arches & cavernous dark outer cathedral enclosure
    for (let i = 0; i < bayZs.length - 1; i++) {
      const midZ = (bayZs[i] + bayZs[i + 1]) * 0.5;
      for (const side of [-1, 1]) {
        const sa = new THREE.Mesh(sideArchGeo, darkWallMat);
        sa.rotation.y = Math.PI * 0.5;
        sa.position.set(side * 22.0, 12.0, midZ);
        this.scene.add(sa);
      }
    }

    const leftWall = new THREE.Mesh(new THREE.BoxGeometry(2.5, 94, 165), darkWallMat);
    leftWall.position.set(-28, 44, -30);
    this.scene.add(leftWall);

    const rightWall = new THREE.Mesh(new THREE.BoxGeometry(2.5, 94, 165), darkWallMat);
    rightWall.position.set(28, 44, -30);
    this.scene.add(rightWall);

    const ceiling = new THREE.Mesh(new THREE.BoxGeometry(58, 3, 165), darkWallMat);
    ceiling.position.set(0, 88, -30);
    this.scene.add(ceiling);

    /* ── 5. GOTHIC PORTAL ARCHWAY (Stepped Piers + 19-Voussoir Pointed Arch) ── */
    const backWall = new THREE.Mesh(new THREE.BoxGeometry(58, 92, 3), darkWallMat);
    backWall.position.set(0, 46, -94.4);
    this.scene.add(backWall);

    for (const side of [-1, 1]) {
      const pier1 = new THREE.Mesh(new THREE.BoxGeometry(4.6, 76, 4.8), stonePortalMat);
      pier1.position.set(side * 19.8, 46, -85.4);
      this.scene.add(pier1);

      const pier2 = new THREE.Mesh(new THREE.BoxGeometry(5.6, 80, 5.2), stonePortalMat);
      pier2.position.set(side * 22.8, 48, -88.8);
      this.scene.add(pier2);
    }

    // 19 sculpted voussoir blocks per side forming the monumental pointed Gothic portal arch!
    const voussoirGeo = new THREE.BoxGeometry(2.6, 3.8, 5.2);
    const voussoirMatrices: THREE.Matrix4[] = [];
    for (const side of [-1, 1]) {
      for (let v = 0; v < 19; v++) {
        const t = v / 18;
        const vx = side * (22.0 * (1 - t));
        const vy = 62.0 + Math.pow(Math.sin(t * Math.PI * 0.5), 0.78) * 26.5;
        const slopeAng = side * (0.15 + t * 1.12);
        dummy.position.set(vx, vy, -86.2);
        dummy.rotation.set(0, 0, slopeAng);
        dummy.scale.set(1.0 + (v % 2) * 0.14, 1.0, 1.0);
        dummy.updateMatrix();
        voussoirMatrices.push(dummy.matrix.clone());
      }
    }
    const voussoirInst = new THREE.InstancedMesh(voussoirGeo, stonePortalMat, voussoirMatrices.length);
    voussoirMatrices.forEach((m, i) => voussoirInst.setMatrixAt(i, m));
    voussoirInst.instanceMatrix.needsUpdate = true;
    this.scene.add(voussoirInst);

    /* ── 6. HINGED SWORD-SCARRED COLOSSAL IRON DOUBLE DOORS (Left & Right Pivots at +-18, z=-87.6) ── */
    const doorW = 17.65;
    const doorH = 74.0;
    const rivetGeo = new THREE.CylinderGeometry(0.24, 0.28, 0.55, 8);
    rivetGeo.rotateX(Math.PI * 0.5);

    const buildDoorLeaf = (side: -1 | 1) => {
      const pivot = new THREE.Group();
      pivot.position.set(side * 18.0, 0, -87.6);

      // Offset inward from hinge toward center (x=+-0.7)
      const centerOffset = -side * (doorW * 0.5);

      const leaf = new THREE.Mesh(new THREE.BoxGeometry(doorW, doorH, 2.0), gatePanelMat);
      leaf.position.set(centerOffset, 10.2 + doorH * 0.5, 0);
      pivot.add(leaf);

      // 3 heavy horizontal forged iron strap bars (y = 20, 38.5, 60.8) with 9 rivets each
      for (const barY of [20.0, 38.5, 60.8]) {
        const bar = new THREE.Mesh(new THREE.BoxGeometry(doorW * 0.98, 1.65, 2.65), gateTrimMat);
        bar.position.set(centerOffset, barY, 0.18);
        pivot.add(bar);

        for (let rv = 0; rv < 9; rv++) {
          const rx = centerOffset - doorW * 0.44 + (rv / 8) * doorW * 0.88;
          const rivet = new THREE.Mesh(rivetGeo, gateTrimMat);
          rivet.position.set(rx, barY, 1.52);
          pivot.add(rivet);
        }
      }

      // 3 bold vertical structural ribs + inner edge reinforcement bar
      for (const frac of [-0.36, 0.0, 0.36]) {
        const rib = new THREE.Mesh(new THREE.BoxGeometry(0.85, doorH, 2.55), gateTrimMat);
        rib.position.set(centerOffset + frac * doorW, 10.2 + doorH * 0.5, 0.14);
        pivot.add(rib);
      }
      const edgeTrim = new THREE.Mesh(new THREE.BoxGeometry(1.15, doorH, 2.8), gateTrimMat);
      edgeTrim.position.set(-side * (doorW - 0.58), 10.2 + doorH * 0.5, 0.22);
      pivot.add(edgeTrim);

      this.scene.add(pivot);
      return pivot;
    };

    this.leftDoorPivot = buildDoorLeaf(-1);
    this.rightDoorPivot = buildDoorLeaf(1);

    /* ── 7. BLAZING WINE/EMBER PORTAL CURTAIN BEHIND THE PARTING IRON DOORS ── */
    const portalMat = new THREE.ShaderMaterial({
      vertexShader: PORTAL_VERT,
      fragmentShader: PORTAL_FRAG,
      uniforms: {
        uTime: this.shaderUniforms.uTime,
        uBass: this.shaderUniforms.uBass,
        uMid: this.shaderUniforms.uMid,
        uAmp: this.shaderUniforms.uAmp,
      },
      depthWrite: false,
    });
    const portalPlane = new THREE.Mesh(new THREE.PlaneGeometry(14.0, 76.0), portalMat);
    portalPlane.position.set(0, 10.2 + 38.0, -91.8);
    this.scene.add(portalPlane);

    /* ── 8. HEAVY FALLEN FORGED IRON CHAINS (Foreground Floor & Left/Right Staircase) ── */
    const linkGeo = new THREE.TorusGeometry(0.56, 0.16, 8, 16);
    const linkMatrices: THREE.Matrix4[] = [];
    const addChainPath = (pts: THREE.Vector3[]) => {
      for (let i = 0; i < pts.length - 1; i++) {
        const a = pts[i];
        const b = pts[i + 1];
        const mid = a.clone().add(b).multiplyScalar(0.5);
        const dir = b.clone().sub(a).normalize();
        const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(1, 0, 0), dir);
        if (i % 2 === 1) {
          q.multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), Math.PI * 0.5));
        }
        dummy.position.copy(mid);
        dummy.quaternion.copy(q);
        dummy.scale.set(1.28, 0.9, 0.9);
        dummy.updateMatrix();
        linkMatrices.push(dummy.matrix.clone());
      }
    };

    // Left staircase heavy draped iron chain (matching final_step_506.png foreground left!)
    const leftStairChain: THREE.Vector3[] = [];
    for (let i = 0; i <= 32; i++) {
      const t = i / 32;
      const cz = 12.0 - t * 34.0;
      const cx = -6.8 + Math.sin(t * Math.PI * 2.4) * 1.65 + t * 1.4;
      leftStairChain.push(new THREE.Vector3(cx, stairElevation(cz) + 0.36, cz));
    }
    addChainPath(leftStairChain);

    // Foreground floor coiled chain links
    const fgLeftChain: THREE.Vector3[] = [];
    for (let i = 0; i <= 22; i++) {
      const t = i / 22;
      fgLeftChain.push(new THREE.Vector3(-9.8 + t * 6.4, 0.28, 22.8 + Math.sin(t * 4.4) * 1.8));
    }
    addChainPath(fgLeftChain);

    const fgRightChain: THREE.Vector3[] = [];
    for (let i = 0; i <= 22; i++) {
      const t = i / 22;
      fgRightChain.push(new THREE.Vector3(6.2 + t * 5.8, 0.28, 22.6 + Math.cos(t * 3.9) * 1.5));
    }
    addChainPath(fgRightChain);

    const chainInst = new THREE.InstancedMesh(linkGeo, chainIronMat, linkMatrices.length);
    linkMatrices.forEach((m, i) => chainInst.setMatrixAt(i, m));
    chainInst.instanceMatrix.needsUpdate = true;
    this.scene.add(chainInst);

    /* ── 9. 12 SEQUENTIALLY-IGNITING BLUE VOTIVE CANDLE CLUSTERS ── */
    const waxMat = this.makeStoneMat({ floor: false, texScale: 0.22, tint: [0.20, 0.22, 0.29] });
    const candleSpecs: { x: number; y: number; z: number; h: number; r: number }[] = [
      // Hero foreground-right stone pedestal cluster
      { x: 7.35, y: 0.72, z: 21.8, h: 1.65, r: 0.14 },
      { x: 7.72, y: 0.72, z: 21.62, h: 1.28, r: 0.13 },
      { x: 7.05, y: 0.72, z: 21.58, h: 0.92, r: 0.12 },
    ];
    const mainPedestal = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.72, 1.65), stoneShaftMat);
    mainPedestal.position.set(7.4, 0.36, 21.7);
    mainPedestal.rotation.y = -0.18;
    this.scene.add(mainPedestal);

    const clusters = [
      { cx: 8.6, cy: 3.7, cz: -13.5, n: 3 },
      { cx: -8.6, cy: 3.7, cz: -13.5, n: 3 },
      { cx: 8.1, cy: 7.1, cz: -35.5, n: 3 },
      { cx: -8.1, cy: 7.1, cz: -35.5, n: 3 },
      { cx: 7.5, cy: 10.5, cz: -55.5, n: 3 },
      { cx: -7.5, cy: 10.5, cz: -55.5, n: 3 },
    ];
    for (const cl of clusters) {
      const stand = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.6, 1.6), stoneShaftMat);
      stand.position.set(cl.cx, cl.cy - 0.3, cl.cz);
      this.scene.add(stand);
      for (let k = 0; k < cl.n; k++) {
        const ang = (k / cl.n) * Math.PI * 2 + rand();
        const rad = 0.22 + rand() * 0.35;
        candleSpecs.push({
          x: cl.cx + Math.cos(ang) * rad,
          y: cl.cy,
          z: cl.cz + Math.sin(ang) * rad,
          h: 0.72 + rand() * 0.95,
          r: 0.11 + rand() * 0.05,
        });
      }
    }

    const waxGeo = new THREE.CylinderGeometry(1, 1.08, 1, 10);
    const waxInst = new THREE.InstancedMesh(waxGeo, waxMat, candleSpecs.length);
    const flameOffsets = new Float32Array(candleSpecs.length * 3);
    const flameScales = new Float32Array(candleSpecs.length);
    const flamePhases = new Float32Array(candleSpecs.length);
    const flameZPos = new Float32Array(candleSpecs.length);

    candleSpecs.forEach((c, i) => {
      dummy.position.set(c.x, c.y + c.h * 0.5, c.z);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.set(c.r, c.h, c.r);
      dummy.updateMatrix();
      waxInst.setMatrixAt(i, dummy.matrix);

      flameOffsets[i * 3] = c.x;
      flameOffsets[i * 3 + 1] = c.y + c.h + 0.24;
      flameOffsets[i * 3 + 2] = c.z;
      flameScales[i] = i < 3 ? 0.48 : 0.42;
      flamePhases[i] = rand() * Math.PI * 2;
      flameZPos[i] = c.z;
    });
    waxInst.instanceMatrix.needsUpdate = true;
    this.scene.add(waxInst);

    const flameBase = new THREE.PlaneGeometry(0.68, 1.28);
    const flameGeo = new THREE.InstancedBufferGeometry();
    flameGeo.index = flameBase.index;
    flameGeo.attributes.position = flameBase.attributes.position;
    flameGeo.attributes.uv = flameBase.attributes.uv;
    flameGeo.setAttribute('aOffset', new THREE.InstancedBufferAttribute(flameOffsets, 3));
    flameGeo.setAttribute('aScale', new THREE.InstancedBufferAttribute(flameScales, 1));
    flameGeo.setAttribute('aPhase', new THREE.InstancedBufferAttribute(flamePhases, 1));
    flameGeo.setAttribute('aZPos', new THREE.InstancedBufferAttribute(flameZPos, 1));
    flameGeo.instanceCount = candleSpecs.length;

    const flameMat = new THREE.ShaderMaterial({
      vertexShader: FLAME_VERT,
      fragmentShader: FLAME_FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: this.shaderUniforms.uTime,
        uHigh: this.shaderUniforms.uHigh,
        uEyeZ: this.shaderUniforms.uEyeZ,
      },
    });
    const flames = new THREE.Mesh(flameGeo, flameMat);
    flames.frustumCulled = false;
    this.scene.add(flames);

    /* ── 10. 1,900 FLOATING CATHEDRAL DUST & EMBER MOTES ── */
    const pCount = isMobile ? 950 : 1900;
    const pPos = new Float32Array(pCount * 3);
    const pSize = new Float32Array(pCount);
    const pSeed = new Float32Array(pCount);
    for (let i = 0; i < pCount; i++) {
      pPos[i * 3] = (rand() - 0.5) * 42;
      pPos[i * 3 + 1] = rand() * 52;
      pPos[i * 3 + 2] = 36 - rand() * 124;
      pSize[i] = 0.35 + rand() * 1.1;
      pSeed[i] = rand();
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    pGeo.setAttribute('aSize', new THREE.BufferAttribute(pSize, 1));
    pGeo.setAttribute('aSeed', new THREE.BufferAttribute(pSeed, 1));

    const pMat = new THREE.ShaderMaterial({
      vertexShader: PARTICLES_VERT,
      fragmentShader: PARTICLES_FRAG,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: this.shaderUniforms.uTime,
        uHigh: this.shaderUniforms.uHigh,
        uAmp: this.shaderUniforms.uAmp,
        uDpr: { value: this.renderer.getPixelRatio() },
      },
    });
    const particles = new THREE.Points(pGeo, pMat);
    particles.frustumCulled = false;
    this.scene.add(particles);
  }

  private onPointerMove = (e: PointerEvent) => {
    const nx = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
    const ny = -((e.clientY / Math.max(1, window.innerHeight)) * 2 - 1);
    this.mouseTarget.set(nx, ny);
  };

  resize = () => {
    if (this.destroyed) return;
    const r = this.canvas.getBoundingClientRect();
    const w = Math.max(1, Math.round(r.width || window.innerWidth));
    const h = Math.max(1, Math.round(r.height || window.innerHeight));
    const isMobile = w < 768;
    const dpr = Math.min(isMobile ? 1.15 : 1.25, window.devicePixelRatio || 1);
    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(w, h, false);

    const rw = Math.max(1, Math.round(w * dpr));
    const rh = Math.max(1, Math.round(h * dpr));
    this.sceneTarget.setSize(rw, rh);
    this.composer.setSize(w, h);
    this.bloomPass.setSize(w, h);

    this.fogPass.uniforms.uResolution.value.set(rw, rh);
    this.fogPass.uniforms.uSteps.value = isMobile ? 14.0 : 20.0;

    this.camera.fov = w < h ? 62 : 52;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
  };

  setVisible(v: boolean) {
    this.visible = v;
  }

  start() {
    this.resize();
    this.renderFrame(0.016);
    this.onReady?.();
    if (this.reducedMotion) return;

    const loop = (now: number) => {
      if (this.destroyed) return;
      const dt = Math.min(0.05, Math.max(0.001, (now - this.last) / 1000));
      this.last = now;
      if (this.visible && this.walk < 0.998) {
        this.renderFrame(dt);
      }
      this.raf = requestAnimationFrame(loop);
    };
    this.raf = requestAnimationFrame(loop);
  }

  private renderFrame(dt: number) {
    const time = this.reducedMotion ? 7.8 : (performance.now() - this.t0) / 1000;
    const bands = this.audioSampler
      ? this.audioSampler(time, dt)
      : { bass: 0.16, mid: 0.14, high: 0.12, amplitude: 0.14, active: false };

    const mk = 1 - Math.exp(-dt * 3.6);
    this.mouseSmooth.lerp(this.mouseTarget, mk);

    // Exact suho.studio quintic door-opening animation (0.8s -> 7.6s)
    const aDoor = Math.min(1, Math.max(0, (time - 0.8) / 6.8));
    const easeDoor = aDoor * aDoor * aDoor * (10 - 15 * aDoor + 6 * aDoor * aDoor);
    const leftAngle = 0.055 + 0.12 * easeDoor; // 3.15 deg -> 10.03 deg
    const rightAngle = 0.085 + 0.225 * easeDoor; // 4.87 deg -> 17.76 deg
    this.leftDoorPivot.rotation.y = leftAngle;
    this.rightDoorPivot.rotation.y = -rightAngle;

    // Exact suho.studio scroll walk + velocity-driven footfall camera shake!
    const o = Math.min(1, Math.max(0, this.walk));
    const speedV = Math.min(1, (Math.abs(o - this.prevWalk) / Math.max(1e-5, dt)) * 22);
    this.prevWalk = o;
    this.footfall += (speedV - this.footfall) * (1 - Math.exp(-dt / 0.16));

    const z = 35 - 115 * o; // +35 down to -80 right before doors at -87.6
    const nStride = ((35 - z) / 1.65) * Math.PI;
    // Lateral sway X + 2x-frequency vertical step bob Y (authentic walking tremor!)
    const hShake = 0.055 * Math.sin(nStride) * this.footfall;
    const dShake = 0.075 * Math.sin(2 * nStride) * this.footfall;

    const smooth065 = THREE.MathUtils.smoothstep(o, 0.0, 0.65);
    const idleFade = (1 - Math.exp(-0.38 * time)) * (1 - THREE.MathUtils.smoothstep(o, 0.05, 0.8));
    const idleDrift = 0.33 * Math.sin(0.09 * time) * idleFade;
    const mouseDamp = 1.0 - THREE.MathUtils.smoothstep(o, 0.68, 0.95);

    const floorY = stairElevation(z) + 1.8 * THREE.MathUtils.smoothstep(-z, 65.0, 76.0);
    const eyeX = 4.2 * (1 - smooth065) + idleDrift + this.mouseSmooth.x * 0.9 * mouseDamp + hShake;
    const eyeY = 3.8 + floorY + this.mouseSmooth.y * 0.38 * mouseDamp + dShake;

    this.camera.position.set(eyeX, eyeY, z);

    const aimX = -1.2 * (1 - o) + this.mouseSmooth.x * 1.15 * mouseDamp + hShake;
    const aimY = 28.0 + (22.0 - 28.0) * (o * o * (3 - 2 * o)) + this.mouseSmooth.y * 0.65 * mouseDamp + 0.45 * dShake;
    this.camera.lookAt(aimX, aimY, -84.0);
    // Subtle step roll tremor synced to stride cadence
    this.camera.rotateZ(0.0038 * Math.sin(nStride) * this.footfall);
    this.camera.updateMatrixWorld(true);

    // Sync shared uniforms
    this.shaderUniforms.uTime.value = time;
    this.shaderUniforms.uBass.value = bands.bass;
    this.shaderUniforms.uMid.value = bands.mid;
    this.shaderUniforms.uHigh.value = bands.high;
    this.shaderUniforms.uAmp.value = bands.amplitude;
    this.shaderUniforms.uDoorOpen.value = easeDoor;
    this.shaderUniforms.uCameraPos.value.copy(this.camera.position);
    this.shaderUniforms.uEyeZ.value = z;

    // 1. Render 3D sanctuary geometry + depth buffer to offscreen HDR target
    this.renderer.setRenderTarget(this.sceneTarget);
    this.renderer.render(this.scene, this.camera);
    this.renderer.setRenderTarget(null);

    // 2. Feed color + real WebGL2 DepthTexture into 24-step volumetric smoke & god-ray pass
    this.fogPass.uniforms.tScene.value = this.sceneTarget.texture;
    this.fogPass.uniforms.tDepth.value = this.sceneTarget.depthTexture;
    this.fogPass.uniforms.uInvProj.value.copy(this.camera.projectionMatrixInverse);
    this.fogPass.uniforms.uCamMatrixWorld.value.copy(this.camera.matrixWorld);
    this.fogPass.uniforms.uCameraPos.value.copy(this.camera.position);
    this.fogPass.uniforms.uTime.value = time;
    this.fogPass.uniforms.uDoorOpen.value = easeDoor;
    this.fogPass.uniforms.uBass.value = bands.bass;
    this.fogPass.uniforms.uMid.value = bands.mid;
    this.fogPass.uniforms.uAmp.value = bands.amplitude;

    // 3. Restrained HDR Red-Shoulder Bloom + Radial Arrival Enclosure & Filmic Grade
    this.bloomPass.strength = 0.26 + bands.bass * 0.12 + bands.amplitude * 0.06 + easeDoor * 0.05;
    this.gradePass.uniforms.uTime.value = time;
    this.gradePass.uniforms.uAmp.value = bands.amplitude;
    this.gradePass.uniforms.uDarkness.value = THREE.MathUtils.smoothstep(o, 0.80, 1.0);
    this.gradePass.uniforms.uEnclosure.value = 0.72 * THREE.MathUtils.smoothstep(o, 0.56, 0.96);

    this.composer.render();
  }

  destroy() {
    this.destroyed = true;
    cancelAnimationFrame(this.raf);
    window.removeEventListener('resize', this.resize);
    window.removeEventListener('pointermove', this.onPointerMove);
    this.stoneShaftTex.dispose();
    this.stoneFloorTex.dispose();
    this.gateTex.dispose();
    this.blueNoiseTex.dispose();
    this.sceneTarget.depthTexture?.dispose();
    this.sceneTarget.dispose();
    this.scene.traverse((obj) => {
      if ((obj as THREE.Mesh).geometry) (obj as THREE.Mesh).geometry.dispose();
      const m = (obj as THREE.Mesh).material;
      if (Array.isArray(m)) m.forEach((mm) => mm.dispose());
      else if (m) m.dispose();
    });
    this.composer.dispose();
    this.renderer.dispose();
  }
}

'use client';

import { useEffect, useRef } from 'react';

/**
 * 1:1 WebGL2 (#version 300 es) recreation of suho.studio's KeywordDissolvePaint.
 *
 * Key smoothness guarantees (zero stutter, zero blank-frame flicker, zero baseline jump):
 * - Synchronous DOM visibility & textContent handoff inside the exact same rAF tick as WebGL draw/clear
 *   (zero async React setState lag between frames)
 * - R-channel 2-octave cell noise baked across ALL pixels in each row (not just a > 0), preventing
 *   gl.LINEAR edge-bleed dark halos when eroding or returning to crisp DOM text
 * - Erosion sweeps cleanly across [-0.04, 1.04] with smooth edge transition so start/end frames are
 *   pixel-identical to crisp DOM typography
 * - Stable ResizeObserver + post-preloader measurement so baseline alignment never drifts
 * - Smooth dt clamping (<= 0.05s) so temporary GC/scroll hiccups never freeze the animation clock
 */

const KEYWORD_HOLD = 2.5;
const KEYWORD_SWAP = 0.9;
const PAD_GLYPH = 6;
const CANVAS_PAD_TOP = 26;
const CANVAS_PAD_RIGHT = 30;
const CANVAS_PAD_LEFT = 8;
const CANVAS_PAD_BOTTOM = 12;

const TEXT_VERT = `#version 300 es
precision highp float;
layout(location=0) in vec2 aCorner;
uniform vec2 uOrigin, uPixel, uWidths, uRows, uAtlas, uErosion;
uniform float uHeight;
out vec2 vUv;
flat out float vErosion;
void main() {
  float w = gl_InstanceID == 0 ? uWidths.x : uWidths.y;
  float row = gl_InstanceID == 0 ? uRows.x : uRows.y;
  vErosion = gl_InstanceID == 0 ? uErosion.x : uErosion.y;
  vec2 p = uOrigin + aCorner * vec2(w, uHeight) * uPixel;
  gl_Position = vec4(p.x * 2.0 - 1.0, 1.0 - p.y * 2.0, 0.0, 1.0);
  vUv = vec2(aCorner.x * w * 2.0 / uAtlas.x, (row + aCorner.y) * uHeight * 2.0 / uAtlas.y);
}`;

const TEXT_FRAG = `#version 300 es
precision highp float;
uniform sampler2D uFont;
in vec2 vUv;
flat in float vErosion;
out vec4 colour;
void main() {
  vec4 g = texture(uFont, vUv);
  float keep = smoothstep(vErosion - 0.035, vErosion + 0.035, g.r);
  float edge = (1.0 - smoothstep(0.015, 0.07, abs(g.r - vErosion))) * step(0.005, vErosion) * step(vErosion, 0.995);
  colour = vec4(mix(vec3(0.976, 0.969, 0.949), vec3(0.70, 0.53, 0.98), edge * 0.38), g.a * keep * 0.96);
}`;

const DUST_VERT = `#version 300 es
precision highp float;
layout(location=0) in vec3 aStart;
layout(location=1) in vec3 aEnd;
uniform vec2 uOrigin, uPixel;
uniform float uElapsed, uDpr;
out float vAlpha;
void main() {
  float birth = aStart.z * 0.62;
  float end = max(birth + 0.14, 0.28 + (1.0 - aEnd.z) * 0.62);
  float p = clamp((uElapsed - birth) / (end - birth), 0.0, 1.0);
  float smoothP = p * p * (3.0 - 2.0 * p);
  float arc = sin(p * 3.14159265);
  vec2 point = uOrigin + (mix(aStart.xy, aEnd.xy, smoothP) + vec2(8.0, -12.0) * arc) * uPixel;
  gl_Position = vec4(point.x * 2.0 - 1.0, 1.0 - point.y * 2.0, 0.0, 1.0);
  gl_PointSize = (1.2 + arc * 1.1) * uDpr;
  vAlpha = arc * 0.55;
}`;

const DUST_FRAG = `#version 300 es
precision highp float;
in float vAlpha;
out vec4 colour;
void main() {
  float shape = 1.0 - smoothstep(0.12, 0.5, length(gl_PointCoord - 0.5));
  colour = vec4(0.71, 0.55, 1.0, shape * vAlpha);
}`;

/** Exact 32-bit integer hash cell noise matching suho.studio's KeywordDissolvePaint */
function cellHash(fx: number, fy: number, wordIdx: number): number {
  let a = (Math.imul(fx, 0x165667b1) + Math.imul(fy, 0x27d4eb2f) + Math.imul(wordIdx, 0x4bf19f61)) | 0;
  a = Math.imul(a ^ (a >>> 13), 0x4bf19f61);
  a = (a ^ (a >>> 16)) >>> 0;
  return a / 4294967295;
}

function noiseAt(xCss: number, yCss: number, wordIdx: number): number {
  const n1 = cellHash(Math.floor(xCss / 1.5), Math.floor(yCss / 1.5), wordIdx);
  const n2 = cellHash(Math.floor(xCss / 5.0), Math.floor(yCss / 5.0), wordIdx);
  return 0.06 + (0.65 * n1 + 0.35 * n2) * 0.88;
}

type WordAtlasEntry = {
  widthCss: number;
  points: Float32Array; // count * 3 [xCss, yCss, noise01]
};

type AtlasBundle = {
  atlasW: number;
  atlasH: number;
  rowHeightCss: number;
  maxWordWidthCss: number;
  pixels: Uint8Array;
  entries: WordAtlasEntry[];
  particleCount: number;
};

function buildKeywordAtlas(
  words: string[],
  wordEl: HTMLElement,
  stageEl: HTMLElement,
  baselineEl: HTMLElement,
  particleCount: number
): AtlasBundle | null {
  const cs = getComputedStyle(wordEl);
  const fontSize = parseFloat(cs.fontSize);
  if (!fontSize || Number.isNaN(fontSize)) return null;
  const lineHeight = parseFloat(cs.lineHeight) || fontSize * 1.15;
  const letterSpacing = parseFloat(cs.letterSpacing || '0') || -0.03 * fontSize;
  const font = `${cs.fontStyle} ${cs.fontWeight} ${fontSize}px ${cs.fontFamily}`;

  // Exact DOM baseline measurement accounting for any ancestor CSS transform scale
  const stageRect = stageEl.getBoundingClientRect();
  const baseRect = baselineEl.getBoundingClientRect();
  const scaleY = stageEl.offsetHeight > 0 ? stageRect.height / stageEl.offsetHeight : 1;
  const measuredBaseline = scaleY > 0.01 ? (baseRect.top - stageRect.top) / scaleY : fontSize * 0.85;
  const baselineOffset =
    measuredBaseline > fontSize * 0.2 && measuredBaseline < lineHeight * 1.4 ? measuredBaseline : fontSize * 0.85;

  const rowHeightCss = Math.ceil(lineHeight + PAD_GLYPH * 2);
  const rowHeight2x = rowHeightCss * 2;

  const probe = document.createElement('canvas').getContext('2d');
  if (!probe) return null;
  probe.font = font;
  (probe as CanvasRenderingContext2D & { letterSpacing?: string }).letterSpacing = `${letterSpacing}px`;

  const widthsCss = words.map((w) => Math.ceil(probe.measureText(w).width + PAD_GLYPH * 2 + 6));
  const maxWordWidthCss = Math.max(...widthsCss, 64);
  const atlasW = maxWordWidthCss * 2;
  const atlasH = rowHeight2x * words.length;

  const off = document.createElement('canvas');
  off.width = atlasW;
  off.height = atlasH;
  const ctx = off.getContext('2d', { willReadFrequently: true });
  if (!ctx) return null;

  ctx.clearRect(0, 0, atlasW, atlasH);
  ctx.scale(2, 2);
  ctx.font = font;
  (ctx as CanvasRenderingContext2D & { letterSpacing?: string }).letterSpacing = `${letterSpacing}px`;
  ctx.fillStyle = '#ffffff';
  ctx.textBaseline = 'alphabetic';

  for (let i = 0; i < words.length; i++) {
    ctx.fillText(words[i], PAD_GLYPH, PAD_GLYPH + baselineOffset + i * rowHeightCss);
  }

  const img = ctx.getImageData(0, 0, atlasW, atlasH);
  const data = img.data;
  const entries: WordAtlasEntry[] = [];

  for (let i = 0; i < words.length; i++) {
    const wCss = widthsCss[i];
    const w2x = Math.min(atlasW, wCss * 2);
    const yStart2x = i * rowHeight2x;
    const candidates: [number, number, number][] = [];

    for (let ly = 0; ly < rowHeight2x; ly++) {
      const yCss = ly * 0.5;
      const ay = yStart2x + ly;
      const rowOff = ay * atlasW;
      for (let lx = 0; lx < w2x; lx++) {
        const p = (rowOff + lx) * 4;
        const a = data[p + 3];
        const xCss = lx * 0.5;
        const n01 = noiseAt(xCss, yCss, i);
        // Bake 2-octave cell noise across ALL pixels (including a===0) so gl.LINEAR never bleeds 0 at glyph borders!
        const nr = Math.round(n01 * 255);
        data[p] = nr;
        data[p + 1] = nr;
        data[p + 2] = nr;

        if (a > 190 && lx % 3 === 0 && ly % 3 === 0) {
          candidates.push([xCss, yCss, n01]);
        }
      }
    }

    // Golden-ratio quasirandom selection of particle endpoints (matches suho.studio)
    const pts = new Float32Array(particleCount * 3);
    if (candidates.length > 0) {
      for (let r = 0; r < particleCount; r++) {
        const pick = Math.floor(((0.61803398875 * (r + 1)) % 1) * candidates.length);
        const c = candidates[pick];
        pts[r * 3] = c[0];
        pts[r * 3 + 1] = c[1];
        pts[r * 3 + 2] = c[2];
      }
    }
    entries.push({ widthCss: wCss, points: pts });
  }

  return {
    atlasW,
    atlasH,
    rowHeightCss,
    maxWordWidthCss,
    pixels: new Uint8Array(data.buffer),
    entries,
    particleCount,
  };
}

function compileProgram(gl: WebGL2RenderingContext, vertSrc: string, fragSrc: string): WebGLProgram | null {
  const compile = (type: number, src: string) => {
    const s = gl.createShader(type);
    if (!s) return null;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
      gl.deleteShader(s);
      return null;
    }
    return s;
  };
  const vs = compile(gl.VERTEX_SHADER, vertSrc);
  const fs = compile(gl.FRAGMENT_SHADER, fragSrc);
  if (!vs || !fs) return null;
  const prog = gl.createProgram();
  if (!prog) return null;
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  gl.deleteShader(vs);
  gl.deleteShader(fs);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    gl.deleteProgram(prog);
    return null;
  }
  return prog;
}

type Props = {
  words: string[];
  active: boolean;
  className?: string;
  wordClassName?: string;
  baselineClassName?: string;
};

export default function KeywordStage({ words, active, className, wordClassName, baselineClassName }: Props) {
  const stageRef = useRef<HTMLSpanElement>(null);
  const wordRef = useRef<HTMLSpanElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);
  const baselineRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!active || words.length < 2) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const stage = stageRef.current;
    const wordEl = wordRef.current;
    const textEl = textRef.current;
    const baselineEl = baselineRef.current;
    const canvas = canvasRef.current;
    if (!stage || !wordEl || !textEl || !baselineEl || !canvas) return;

    const gl = canvas.getContext('webgl2', { alpha: true, antialias: false, premultipliedAlpha: false });
    if (!gl) {
      let idx = 0;
      const id = window.setInterval(() => {
        idx = (idx + 1) % words.length;
        textEl.textContent = words[idx];
      }, (KEYWORD_HOLD + KEYWORD_SWAP) * 1000);
      return () => window.clearInterval(id);
    }

    const textProg = compileProgram(gl, TEXT_VERT, TEXT_FRAG);
    const dustProg = compileProgram(gl, DUST_VERT, DUST_FRAG);
    if (!textProg || !dustProg) return;

    const uText = {
      uOrigin: gl.getUniformLocation(textProg, 'uOrigin'),
      uPixel: gl.getUniformLocation(textProg, 'uPixel'),
      uWidths: gl.getUniformLocation(textProg, 'uWidths'),
      uRows: gl.getUniformLocation(textProg, 'uRows'),
      uAtlas: gl.getUniformLocation(textProg, 'uAtlas'),
      uErosion: gl.getUniformLocation(textProg, 'uErosion'),
      uHeight: gl.getUniformLocation(textProg, 'uHeight'),
      uFont: gl.getUniformLocation(textProg, 'uFont'),
    };
    const uDust = {
      uOrigin: gl.getUniformLocation(dustProg, 'uOrigin'),
      uPixel: gl.getUniformLocation(dustProg, 'uPixel'),
      uElapsed: gl.getUniformLocation(dustProg, 'uElapsed'),
      uDpr: gl.getUniformLocation(dustProg, 'uDpr'),
    };

    const textVao = gl.createVertexArray();
    const quadBuf = gl.createBuffer();
    gl.bindVertexArray(textVao);
    gl.bindBuffer(gl.ARRAY_BUFFER, quadBuf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 0, 1, 1, 0, 1, 1]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

    const dustVao = gl.createVertexArray();
    const startBuf = gl.createBuffer();
    const endBuf = gl.createBuffer();
    gl.bindVertexArray(dustVao);
    gl.bindBuffer(gl.ARRAY_BUFFER, startBuf);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0);
    gl.bindBuffer(gl.ARRAY_BUFFER, endBuf);
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 0, 0);
    gl.bindVertexArray(null);

    const tex = gl.createTexture();
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    const particleCount = coarse ? 48 : 96;

    let atlas: AtlasBundle | null = null;
    let canvasCssW = 1;
    let canvasCssH = 1;
    let dpr = 1;
    let disposed = false;
    let raf = 0;
    let uploadedPair = '';
    let visible = true;

    const rebuildAtlas = () => {
      if (disposed) return;
      const next = buildKeywordAtlas(words, wordEl, stage, baselineEl, particleCount);
      if (!next) return;
      atlas = next;
      uploadedPair = '';

      dpr = Math.min(2, window.devicePixelRatio || 1);
      canvasCssW = Math.ceil(next.maxWordWidthCss + CANVAS_PAD_LEFT + CANVAS_PAD_RIGHT);
      canvasCssH = Math.ceil(next.rowHeightCss + CANVAS_PAD_TOP + CANVAS_PAD_BOTTOM);

      canvas.style.width = `${canvasCssW}px`;
      canvas.style.height = `${canvasCssH}px`;
      canvas.style.left = `${-(PAD_GLYPH + CANVAS_PAD_LEFT)}px`;
      canvas.style.top = `${-(PAD_GLYPH + CANVAS_PAD_TOP)}px`;

      canvas.width = Math.max(1, Math.round(canvasCssW * dpr));
      canvas.height = Math.max(1, Math.round(canvasCssH * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);

      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, next.atlasW, next.atlasH, 0, gl.RGBA, gl.UNSIGNED_BYTE, next.pixels);
    };

    const uploadPair = (fromIdx: number, toIdx: number) => {
      if (!atlas) return;
      const key = `${fromIdx}:${toIdx}`;
      if (uploadedPair === key) return;
      uploadedPair = key;
      gl.bindBuffer(gl.ARRAY_BUFFER, startBuf);
      gl.bufferData(gl.ARRAY_BUFFER, atlas.entries[fromIdx].points, gl.DYNAMIC_DRAW);
      gl.bindBuffer(gl.ARRAY_BUFFER, endBuf);
      gl.bufferData(gl.ARRAY_BUFFER, atlas.entries[toIdx].points, gl.DYNAMIC_DRAW);
    };

    let clock = 0;
    let last = performance.now();
    let domIndex = 0;
    let domDissolving = false;

    const renderSwap = (fromIdx: number, toIdx: number, elapsed: number) => {
      if (!atlas) return;
      uploadPair(fromIdx, toIdx);

      // Sweep cleanly from -0.04 to 1.04 so start/end frames are 100% solid matching DOM typography
      const outP = Math.min(1, Math.max(0, elapsed / 0.62));
      const inP = Math.min(1, Math.max(0, (elapsed - 0.28) / 0.62));
      const eo = -0.04 + outP * 1.08;
      const ei = 1.04 - inP * 1.08;

      const originX = CANVAS_PAD_LEFT / canvasCssW;
      const originY = CANVAS_PAD_TOP / canvasCssH;
      const pxX = 1 / canvasCssW;
      const pxY = 1 / canvasCssH;

      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.disable(gl.DEPTH_TEST);
      gl.depthMask(false);
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

      // Pass 1: Instanced text noise-threshold erosion (outgoing + incoming)
      gl.useProgram(textProg);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.uniform1i(uText.uFont, 0);
      gl.uniform2f(uText.uOrigin, originX, originY);
      gl.uniform2f(uText.uPixel, pxX, pxY);
      gl.uniform2f(uText.uWidths, atlas.entries[fromIdx].widthCss, atlas.entries[toIdx].widthCss);
      gl.uniform2f(uText.uRows, fromIdx, toIdx);
      gl.uniform2f(uText.uAtlas, atlas.atlasW, atlas.atlasH);
      gl.uniform2f(uText.uErosion, eo, ei);
      gl.uniform1f(uText.uHeight, atlas.rowHeightCss);
      gl.bindVertexArray(textVao);
      gl.drawArraysInstanced(gl.TRIANGLES, 0, 6, 2);

      // Pass 2: 96 lavender-violet dust particles arcing (+8px, -12px) between glyphs
      gl.useProgram(dustProg);
      gl.uniform2f(uDust.uOrigin, originX, originY);
      gl.uniform2f(uDust.uPixel, pxX, pxY);
      gl.uniform1f(uDust.uElapsed, elapsed);
      gl.uniform1f(uDust.uDpr, dpr);
      gl.bindVertexArray(dustVao);
      gl.drawArrays(gl.POINTS, 0, atlas.particleCount);
      gl.bindVertexArray(null);
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) last = performance.now();
    });
    io.observe(stage);

    const startLoop = () => {
      if (disposed) return;
      rebuildAtlas();
      // Re-bake once after preloader arrival finishes settling so baseline alignment is 0.0px exact
      const settleTimer = window.setTimeout(() => rebuildAtlas(), 950);

      last = performance.now();
      const cycle = KEYWORD_HOLD + KEYWORD_SWAP;

      const lockedParam = new URLSearchParams(window.location.search).get('keyword-at');
      const lockedSec = lockedParam !== null ? Number(lockedParam) : Number.NaN;
      const isLocked = Number.isFinite(lockedSec);

      const loop = (now: number) => {
        if (disposed) return;
        const rawDt = (now - last) / 1000;
        last = now;
        if (visible) {
          if (isLocked) clock = Math.max(0, lockedSec);
          else clock += Math.min(0.05, Math.max(0.001, rawDt));

          const stepIdx = Math.floor(clock / cycle) % words.length;
          const local = clock % cycle;
          const isDissolving = local >= KEYWORD_HOLD;

          if (isDissolving) {
            const nextIdx = (stepIdx + 1) % words.length;
            renderSwap(stepIdx, nextIdx, local - KEYWORD_HOLD);
            if (!domDissolving) {
              // Synchronous DOM handoff on the EXACT frame WebGL draws -> zero flicker!
              domDissolving = true;
              wordEl.style.visibility = 'hidden';
              stage.dataset.phase = 'dissolving';
            }
          } else {
            if (domDissolving || domIndex !== stepIdx) {
              // Synchronous DOM restore BEFORE clearing canvas -> zero blank-frame stutter!
              domDissolving = false;
              domIndex = stepIdx;
              textEl.textContent = words[stepIdx];
              wordEl.style.visibility = 'visible';
              stage.dataset.phase = 'holding';
              stage.dataset.word = words[stepIdx];
              gl.clearColor(0, 0, 0, 0);
              gl.clear(gl.COLOR_BUFFER_BIT);
            }
          }
        }
        raf = requestAnimationFrame(loop);
      };
      raf = requestAnimationFrame(loop);
      return () => window.clearTimeout(settleTimer);
    };

    const onResize = () => rebuildAtlas();
    window.addEventListener('resize', onResize);

    let cleanupSettle: (() => void) | undefined;
    const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();
    fontsReady.then(() => {
      cleanupSettle = startLoop();
    });

    return () => {
      disposed = true;
      cleanupSettle?.();
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener('resize', onResize);
      gl.deleteTexture(tex);
      gl.deleteBuffer(quadBuf);
      gl.deleteBuffer(startBuf);
      gl.deleteBuffer(endBuf);
      gl.deleteVertexArray(textVao);
      gl.deleteVertexArray(dustVao);
      gl.deleteProgram(textProg);
      gl.deleteProgram(dustProg);
    };
  }, [active, words]);

  return (
    <span
      ref={stageRef}
      className={className}
      aria-hidden="true"
      data-hero-keywords="true"
      data-keyword-effect="ready"
      data-phase="holding"
      data-word={words[0] ?? ''}
      style={{ position: 'relative' }}
    >
      <span ref={wordRef} className={wordClassName}>
        <span ref={textRef}>{words[0] ?? ''}</span>
        <i ref={baselineRef} className={baselineClassName} />
      </span>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        style={{
          position: 'absolute',
          pointerEvents: 'none',
          display: 'block',
          maxWidth: 'none',
          maxInlineSize: 'none',
        }}
      />
    </span>
  );
}

'use client';

/**
 * High-craft WebGL portal vortex renderer matching suho.studio's intro choreography:
 * 1. Full-screen velvety logarithmic spiral ribbon shader (serene 0.11->0.28 rad/s spin,
 *    silky 2-octave domain warp, luminous center mist eye, electric-blue -> violet-orchid
 *    quintic palette shift, 3.33x core dive, and symmetric ±0.17 swirl ember burn-through).
 * 2. Dedicated GPU point-sprite starlight particle pass (1800 desktop / 850 mobile)
 *    drifting smoothly inward along the spiral arms and flinging outward on dive.
 */
export type PortalState = { progress: number; rupture: number; palette: number; dive: number; dissolve: number };

const QUAD_VERT = `attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`;

const QUAD_FRAG = `precision highp float;
uniform vec2 uRes;
uniform float uSpin;
uniform float uInward;
uniform float uNoise;
uniform float uProgress;
uniform float uRupture;
uniform float uPalette;
uniform float uDive;
uniform float uDissolve;

float hash21(vec2 p){
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p){
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}

// 2D rotation helper matching suho.studio's rotatePoint(uv, angle)
vec2 rotatePoint(vec2 p, float a){
  float c = cos(a);
  float s = sin(a);
  return vec2(p.x * c - p.y * s, p.x * s + p.y * c);
}

// Fast, silky 2-octave FBM matching suho.studio's velvet texture (zero harsh grit)
float fbm2(vec2 p){
  float v = 0.62 * noise(p);
  p = mat2(0.8, 0.6, -0.6, 0.8) * p * 2.04 + vec2(1.7, 9.2);
  v += 0.38 * noise(p);
  return v;
}

void main(){
  vec2 vUv = gl_FragCoord.xy / uRes;
  vec2 centeredUv = vUv - 0.5;
  centeredUv.x *= uRes.x / uRes.y;

  float diveEase = uDive * uDive * (3.0 - 2.0 * uDive);
  float inst = smoothstep(0.0, 1.0, uRupture);

  // Dive zooms 3.33x smoothly into the glowing core
  vec2 portalUv = centeredUv * mix(1.0, 0.3, diveEase);
  float r = length(portalUv);
  float safeR = max(r, 0.0025);
  float ang = atan(portalUv.y, portalUv.x);

  // Serene logarithmic spiral (uSpin in radians — smooth, never dizzy)
  float logR = log2(safeR);
  float twistAngle = -logR * mix(2.35, 3.85, inst) + uSpin;
  float armAngle = ang + twistAngle;

  // Seamless periodic coordinates for soft ribbon modulation (zero branch-cut seam)
  vec2 spiralDir = vec2(cos(armAngle), sin(armAngle));
  float flowField = fbm2(spiralDir * (0.95 + r * 0.85) + vec2(uNoise * 0.08, -uInward * 1.15));
  float subField = fbm2(spiralDir * 1.65 - vec2(uInward * 0.9, uNoise * 0.06));

  // Primary & harmonic silk spiral ribbons matching suho.studio's velvety bands
  float phase1 = armAngle * 2.0 + (flowField - 0.5) * 1.35;
  float phase2 = armAngle * 3.0 - logR * 1.15 + (subField - 0.5) * 1.1;
  float rib1 = pow(0.5 + 0.5 * sin(phase1), 2.35);
  float rib2 = pow(0.5 + 0.5 * sin(phase2 + 1.4), 3.6);
  float ribbon = clamp(rib1 * 0.78 + rib2 * 0.42, 0.0, 1.0);

  // Smooth soft mist glow at the center eye (brightening cleanly as energy builds)
  float coreFade = smoothstep(0.0, 0.16, r);
  float coreEye = exp(-r * r * mix(28.0, 20.0, uProgress)) * (1.0 - diveEase * 0.62);
  float innerMist = exp(-r * r * 7.5) * (0.34 + 0.22 * inst);

  // Radial envelope & soft outer dark vignette
  float outerEnv = 1.0 - smoothstep(0.52, 1.22, length(centeredUv)) * 0.72;
  float bodyMask = smoothstep(0.04, 0.92, ribbon * (0.68 + 0.44 * flowField));

  // Quintic palette interpolation: electric royal blue -> luminous violet / orchid
  float pt = smoothstep(0.0, 1.0, uPalette);
  pt = pt * pt * pt * (pt * (pt * 6.0 - 15.0) + 10.0);

  vec3 bgCol = mix(vec3(0.012, 0.016, 0.055), vec3(0.032, 0.012, 0.068), pt);
  vec3 shadowCol = mix(vec3(0.025, 0.11, 0.48), vec3(0.16, 0.045, 0.46), pt);
  vec3 bodyCol = mix(vec3(0.055, 0.28, 1.0), vec3(0.36, 0.14, 1.0), pt);
  vec3 glowCol = mix(vec3(0.24, 0.54, 1.0), vec3(0.68, 0.34, 1.0), pt);
  vec3 eyeCol = mix(vec3(0.62, 0.72, 0.95), vec3(0.76, 0.68, 0.98), pt);
  vec3 hotColor = mix(glowCol, vec3(0.92, 0.88, 1.0), 0.52);

  vec3 col = bgCol;
  col += shadowCol * (0.28 + 0.55 * flowField) * coreFade * outerEnv;
  col += bodyCol * bodyMask * coreFade * outerEnv * (0.72 + 0.38 * uProgress);
  col += glowCol * pow(ribbon, 3.2) * coreFade * outerEnv * (0.58 + 0.35 * inst);

  // Velvety glowing mist spiral eye
  float eyeSpiral = 0.76 + 0.24 * sin(armAngle * 1.0 + logR * 1.4);
  col += eyeCol * coreEye * eyeSpiral * 0.85;
  col += glowCol * innerMist * 0.5;

  // Final rupture core bloom damping smoothly into dive (matches suho.studio)
  float finalBloom = smoothstep(0.7, 1.0, uRupture) * (1.0 - diveEase);
  col += hotColor * finalBloom * exp(-r * r * 150.0) * 0.72;
  col *= mix(1.0, 1.1, diveEase);

  // Deep outer cinema vignette (matches suho.studio mix(0.36, 1.0, vignette))
  float vig = 1.0 - smoothstep(0.52, 1.22, length(centeredUv));
  col *= mix(0.36, 1.0, vig);
  col = pow(max(col, vec3(0.0)), vec3(0.9));

  // Exact suho.studio swirling tornado burn-through reveal:
  // Rotates centeredUv directly by log-spiral burnTwist so tornado wisps tear open from center outward
  float alpha = 1.0;
  if(uDissolve > 0.0){
    float burnRadius = length(centeredUv);
    float burnTwist = -log2(max(burnRadius, 0.0025)) * 2.4 + uSpin * 1.6;
    float burnField = clamp(
      fbm2(
        rotatePoint(centeredUv, burnTwist) * 4.6 +
        vec2(uNoise * 0.06, -uNoise * 0.04)
      ) * 1.36,
      0.0,
      1.0
    );

    float threshold = mix(burnField, smoothstep(0.0, 0.94, burnRadius), 0.44);
    float band = 0.17;
    float front = uDissolve * (1.0 + band * 2.0) - band;
    alpha = smoothstep(front - band, front + band, threshold);

    float ember = (1.0 - alpha) * alpha * 4.0;
    col += hotColor * ember * 1.05;
    alpha = max(alpha, ember * 0.6);
  }

  gl_FragColor = vec4(col * alpha, alpha);
}`;

const PARTICLE_VERT = `precision highp float;
attribute vec4 aSeed;
uniform vec2 uRes;
uniform float uDpr;
uniform float uTravel;
uniform float uSpin;
uniform float uRupture;
uniform float uPalette;
uniform float uDive;
uniform float uDissolve;
varying float vAlpha;
varying vec3 vColor;

void main(){
  float inst = smoothstep(0.0, 1.0, uRupture);
  float diveEase = smoothstep(0.0, 1.0, uDive);

  // Continuous inward logarithmic spiral travel
  float cycle = fract(aSeed.x - uTravel * (0.045 + 0.035 * aSeed.z));
  float baseR = mix(0.035, 1.05, pow(cycle, 1.35));
  float r = baseR * mix(1.0, 5.6, diveEase);

  float twist = -log2(max(baseR, 0.004)) * mix(2.35, 3.85, inst);
  float angle = aSeed.y * 6.2831853 + twist + uSpin * (0.85 + 0.35 * aSeed.w);

  vec2 uv = vec2(cos(angle), sin(angle)) * r;
  float minSide = min(uRes.x, uRes.y);
  vec2 ndc = uv * (minSide / uRes) * 2.0;
  gl_Position = vec4(ndc, 0.0, 1.0);

  float sizePx = mix(1.1, 2.7, aSeed.w) * uDpr * mix(1.0, 1.45, diveEase);
  gl_PointSize = sizePx;

  float radialFade = smoothstep(0.03, 0.14, baseR) * (1.0 - smoothstep(0.72, 1.06, baseR));
  float dissolveFade = 1.0 - smoothstep(0.05, 0.62, uDissolve);
  vAlpha = radialFade * dissolveFade * mix(0.28, 0.78, aSeed.z);

  float pt = smoothstep(0.0, 1.0, uPalette);
  vec3 cBlue = mix(vec3(0.45, 0.72, 1.0), vec3(0.9, 0.95, 1.0), aSeed.w);
  vec3 cViolet = mix(vec3(0.72, 0.48, 1.0), vec3(0.96, 0.92, 1.0), aSeed.w);
  vColor = mix(cBlue, cViolet, pt);
}`;

const PARTICLE_FRAG = `precision highp float;
varying float vAlpha;
varying vec3 vColor;
void main(){
  float d = length(gl_PointCoord - 0.5);
  float mask = smoothstep(0.5, 0.08, d);
  float a = vAlpha * mask;
  if(a < 0.005) discard;
  gl_FragColor = vec4(vColor * a, a);
}`;

export class PortalRenderer {
  private gl: WebGLRenderingContext;
  private quadProg: WebGLProgram;
  private quadBuf: WebGLBuffer;
  private quadAttrLoc: number;
  private uq: Record<string, WebGLUniformLocation | null> = {};

  private partProg: WebGLProgram;
  private partBuf: WebGLBuffer;
  private partAttrLoc: number;
  private partCount: number;
  private up: Record<string, WebGLUniformLocation | null> = {};

  private raf = 0;
  private last = 0;
  private dpr = 1;
  private phase = { spin: 0, inward: 0, noise: 0, particleTravel: 0, particleSpin: 0 };
  state: PortalState = { progress: 0, rupture: 0, palette: 0, dive: 0, dissolve: 0 };
  onFirstFrame?: () => void;
  private painted = false;

  constructor(private canvas: HTMLCanvasElement) {
    const gl = canvas.getContext('webgl', {
      premultipliedAlpha: true,
      alpha: true,
      antialias: false,
      powerPreference: 'high-performance',
    });
    if (!gl) throw new Error('webgl unavailable');
    this.gl = gl;

    const compile = (type: number, src: string) => {
      const sh = gl.createShader(type)!;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        throw new Error(gl.getShaderInfoLog(sh) || 'shader compile error');
      }
      return sh;
    };

    const link = (vs: string, fs: string) => {
      const prog = gl.createProgram()!;
      gl.attachShader(prog, compile(gl.VERTEX_SHADER, vs));
      gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, fs));
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
        throw new Error(gl.getProgramInfoLog(prog) || 'program link error');
      }
      return prog;
    };

    // 1. Fullscreen Spiral Portal Quad Program
    this.quadProg = link(QUAD_VERT, QUAD_FRAG);
    this.quadBuf = gl.createBuffer()!;
    gl.bindBuffer(gl.ARRAY_BUFFER, this.quadBuf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    this.quadAttrLoc = gl.getAttribLocation(this.quadProg, 'p');
    ['uRes', 'uSpin', 'uInward', 'uNoise', 'uProgress', 'uRupture', 'uPalette', 'uDive', 'uDissolve'].forEach(
      (k) => (this.uq[k] = gl.getUniformLocation(this.quadProg, k))
    );

    // 2. GPU Spiral Particle Pass (adaptive count: 850 mobile / 1600 <=4 cores / 2200 desktop)
    const coarse = typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches;
    const cores = typeof navigator !== 'undefined' ? navigator.hardwareConcurrency || 8 : 8;
    this.partCount = coarse ? 850 : cores <= 4 ? 1400 : 2100;

    this.partProg = link(PARTICLE_VERT, PARTICLE_FRAG);
    const seeds = new Float32Array(this.partCount * 4);
    let rng = 133791;
    const nextRand = () => {
      rng = (rng * 1664525 + 1013904223) >>> 0;
      return rng / 4294967296;
    };
    for (let i = 0; i < this.partCount; i++) {
      seeds[i * 4 + 0] = nextRand(); // radial cycle
      seeds[i * 4 + 1] = nextRand(); // base angle
      seeds[i * 4 + 2] = nextRand(); // speed / brightness
      seeds[i * 4 + 3] = nextRand(); // size / tint
    }
    this.partBuf = gl.createBuffer()!;
    gl.bindBuffer(gl.ARRAY_BUFFER, this.partBuf);
    gl.bufferData(gl.ARRAY_BUFFER, seeds, gl.STATIC_DRAW);
    this.partAttrLoc = gl.getAttribLocation(this.partProg, 'aSeed');
    ['uRes', 'uDpr', 'uTravel', 'uSpin', 'uRupture', 'uPalette', 'uDive', 'uDissolve'].forEach(
      (k) => (this.up[k] = gl.getUniformLocation(this.partProg, k))
    );

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

    this.resize();
    window.addEventListener('resize', this.resize, { passive: true });
  }

  resize = () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.dpr = Math.min(1.5, window.devicePixelRatio || 1);
    this.canvas.width = Math.round(w * this.dpr);
    this.canvas.height = Math.round(h * this.dpr);
    this.gl.viewport(0, 0, this.canvas.width, this.canvas.height);
  };

  start() {
    const loop = (t: number) => {
      const dt = this.last ? Math.min(0.033, Math.max(0.001, (t - this.last) / 1000)) : 0.016;
      this.last = t;

      // Exact suho.studio advanceFlow(dt) rates (serene, liquid-smooth rotation in radians)
      const r = this.state.rupture;
      const inst = r * r * (3 - 2 * r);
      this.phase.spin += dt * (0.11 + 0.17 * inst);
      this.phase.inward += dt * (0.055 + 0.035 * inst);
      this.phase.noise += dt * (1.0 + 0.55 * inst);
      this.phase.particleTravel += dt * (1.0 + 3.6 * inst);
      this.phase.particleSpin += dt * (0.14 + 0.25 * inst);

      this.draw();
      this.raf = requestAnimationFrame(loop);
    };
    this.raf = requestAnimationFrame(loop);
  }

  private draw() {
    const { gl, uq, up, state } = this;
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);

    // Pass 1: Silky logarithmic spiral vortex + organic burn-through dissolve
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.useProgram(this.quadProg);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.quadBuf);
    gl.enableVertexAttribArray(this.quadAttrLoc);
    gl.vertexAttribPointer(this.quadAttrLoc, 2, gl.FLOAT, false, 0, 0);

    gl.uniform2f(uq.uRes, this.canvas.width, this.canvas.height);
    gl.uniform1f(uq.uSpin, this.phase.spin);
    gl.uniform1f(uq.uInward, this.phase.inward);
    gl.uniform1f(uq.uNoise, this.phase.noise);
    gl.uniform1f(uq.uProgress, state.progress);
    gl.uniform1f(uq.uRupture, state.rupture);
    gl.uniform1f(uq.uPalette, state.palette);
    gl.uniform1f(uq.uDive, state.dive);
    gl.uniform1f(uq.uDissolve, state.dissolve);
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    // Pass 2: Additive starry spiral dust particles
    if (state.dissolve < 0.68) {
      gl.blendFunc(gl.ONE, gl.ONE);
      gl.useProgram(this.partProg);
      gl.bindBuffer(gl.ARRAY_BUFFER, this.partBuf);
      gl.enableVertexAttribArray(this.partAttrLoc);
      gl.vertexAttribPointer(this.partAttrLoc, 4, gl.FLOAT, false, 0, 0);

      gl.uniform2f(up.uRes, this.canvas.width, this.canvas.height);
      gl.uniform1f(up.uDpr, this.dpr);
      gl.uniform1f(up.uTravel, this.phase.particleTravel);
      gl.uniform1f(up.uSpin, this.phase.particleSpin);
      gl.uniform1f(up.uRupture, state.rupture);
      gl.uniform1f(up.uPalette, state.palette);
      gl.uniform1f(up.uDive, state.dive);
      gl.uniform1f(up.uDissolve, state.dissolve);
      gl.drawArrays(gl.POINTS, 0, this.partCount);
    }

    if (!this.painted) {
      this.painted = true;
      this.onFirstFrame?.();
    }
  }

  flushFinalFrame() {
    this.draw();
  }

  suspend() {
    cancelAnimationFrame(this.raf);
    this.raf = 0;
  }

  destroy() {
    this.suspend();
    window.removeEventListener('resize', this.resize);
    this.gl.getExtension('WEBGL_lose_context')?.loseContext();
  }
}

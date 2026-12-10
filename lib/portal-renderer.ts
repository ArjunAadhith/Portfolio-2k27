'use client';

/**
 * Portal vortex renderer for the intro sequence.
 * A log-spiral vortex with domain-warped fbm, dark funnel centre,
 * palette shift (blue -> violet), dive zoom and a dissolve burn front.
 */
export type PortalState = { progress: number; rupture: number; palette: number; dive: number; dissolve: number };

const VERT = `attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`;

const FRAG = `precision highp float;
uniform vec2 uRes;uniform float uSpin;uniform float uInward;uniform float uNoise;
uniform float uProgress;uniform float uRupture;uniform float uPalette;uniform float uDive;uniform float uDissolve;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return v;}
vec3 pal(float t,vec3 a,vec3 b){return mix(a,b,t);}
void main(){
 vec2 uv=(gl_FragCoord.xy-.5*uRes)/min(uRes.x,uRes.y);
 float dive=smoothstep(0.,1.,uDive);
 uv*=mix(1.,.3,dive);
 float r=length(uv);float ang=atan(uv.y,uv.x);
 float inst=smoothstep(0.,1.,uRupture);
 float twist=-log2(max(r,.0005))*mix(2.35,3.85,inst)+uSpin*6.2831;
 float a2=ang+twist;
 vec2 sp=vec2(cos(a2),sin(a2))*(.6+r*1.4);
 vec2 q=vec2(fbm(sp*1.6+vec2(uNoise*.12,0.)),fbm(sp*1.6+vec2(5.2,1.3)-uInward));
 float vapor=fbm(sp*2.2+q*1.8+vec2(0.,-uInward*2.));
 float arms=.5+.5*sin(a2*2.+vapor*3.);
 float density=smoothstep(.25,.95,vapor*.9+arms*.45);
 float funnel=smoothstep(.022,.13,r);
 float edgeR=.78+uProgress*.065+(fbm(vec2(cos(ang),sin(ang))*1.6+vec2(uNoise*.18,-uNoise*.11))-.5)*.12;
 float env=1.-smoothstep(edgeR*.55,edgeR*1.25,r);
 float pt=smoothstep(0.,1.,uPalette);pt=pt*pt*pt*(pt*(pt*6.-15.)+10.);
 vec3 body=pal(pt,vec3(.045,.27,1.08),vec3(.116,.155,1.063));
 vec3 glow=pal(pt,vec3(.1,.46,1.2),vec3(.696,.152,1.178));
 vec3 col=body*density*env*funnel*(.55+.6*uProgress);
 col+=glow*pow(density*env,3.)*.55;
 float core=exp(-r*r*mix(74.,43.,uProgress));
 col+=vec3(.75,.82,1.)*core*.85*funnel;
 // sparks drifting inward (seamless 2*PI periodic angular wrap — zero left-side branch cut)
 float angWrap=mod(a2,6.2831853)/6.2831853*44.;
 vec2 g=vec2(angWrap,log2(max(r,.001))*9.+uInward*14.);
 float s=h(floor(g));float sp2=step(.985,s)*smoothstep(.5,0.,length(fract(g)-.5));
 col+=mix(glow,vec3(1.),core*4.)*sp2*env*1.4;
 if(uRupture>.7){col+=glow*smoothstep(.7,1.,uRupture)*exp(-r*r*6.)*.6;}
 col*=1.-smoothstep(.45,1.25,r)*.85;
 col=pow(max(col,0.),vec3(.9));
 float alpha=1.;
 if(uDissolve>0.){
  float th=mix(r*1.2,fbm(sp*2.+3.),.56);
  float front=uDissolve*1.34-.17;
  alpha=smoothstep(front,front+.17,th);
  col+=vec3(.6,.4,1.)*(1.-alpha)*alpha*4.;
 }
 gl_FragColor=vec4(col*alpha,alpha);
}`;

export class PortalRenderer {
  private gl: WebGLRenderingContext;
  private prog: WebGLProgram;
  private u: Record<string, WebGLUniformLocation | null> = {};
  private raf = 0;
  private last = 0;
  private phase = { spin: 0, inward: 0, noise: 0 };
  private scale = 1;
  state: PortalState = { progress: 0, rupture: 0, palette: 0, dive: 0, dissolve: 0 };
  onFirstFrame?: () => void;
  private painted = false;

  constructor(private canvas: HTMLCanvasElement) {
    const gl = canvas.getContext('webgl', { premultipliedAlpha: true, alpha: true, antialias: false });
    if (!gl) throw new Error('webgl unavailable');
    this.gl = gl;
    const sh = (t: number, s: string) => {
      const o = gl.createShader(t)!;
      gl.shaderSource(o, s);
      gl.compileShader(o);
      if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o) || 'shader');
      return o;
    };
    const p = gl.createProgram()!;
    gl.attachShader(p, sh(gl.VERTEX_SHADER, VERT));
    gl.attachShader(p, sh(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(p);
    this.prog = p;
    gl.useProgram(p);
    const b = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(p, 'p');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    ['uRes', 'uSpin', 'uInward', 'uNoise', 'uProgress', 'uRupture', 'uPalette', 'uDive', 'uDissolve'].forEach(
      (k) => (this.u[k] = gl.getUniformLocation(p, k))
    );
    this.resize();
    window.addEventListener('resize', this.resize);
  }

  resize = () => {
    const w = window.innerWidth;
    const hh = window.innerHeight;
    const dpr = Math.min(1, window.devicePixelRatio || 1) * this.scale;
    this.canvas.width = Math.round(w * dpr);
    this.canvas.height = Math.round(hh * dpr);
    this.gl.viewport(0, 0, this.canvas.width, this.canvas.height);
  };

  start() {
    const loop = (t: number) => {
      const dt = this.last ? Math.min(0.05, (t - this.last) / 1000) : 0.016;
      this.last = t;
      const a = this.state.rupture * this.state.rupture * (3 - 2 * this.state.rupture);
      this.phase.spin += dt * (0.11 + 0.17 * a);
      this.phase.inward += dt * (0.055 + 0.035 * a);
      this.phase.noise += dt * (1 + 0.55 * a);
      this.draw();
      this.raf = requestAnimationFrame(loop);
    };
    this.raf = requestAnimationFrame(loop);
  }

  private draw() {
    const { gl, u, state } = this;
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform2f(u.uRes, this.canvas.width, this.canvas.height);
    gl.uniform1f(u.uSpin, this.phase.spin);
    gl.uniform1f(u.uInward, this.phase.inward);
    gl.uniform1f(u.uNoise, this.phase.noise);
    gl.uniform1f(u.uProgress, state.progress);
    gl.uniform1f(u.uRupture, state.rupture);
    gl.uniform1f(u.uPalette, state.palette);
    gl.uniform1f(u.uDive, state.dive);
    gl.uniform1f(u.uDissolve, state.dissolve);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (!this.painted) {
      this.painted = true;
      this.onFirstFrame?.();
    }
  }

  suspend() {
    cancelAnimationFrame(this.raf);
  }

  destroy() {
    this.suspend();
    window.removeEventListener('resize', this.resize);
    this.gl.getExtension('WEBGL_lose_context')?.loseContext();
  }
}

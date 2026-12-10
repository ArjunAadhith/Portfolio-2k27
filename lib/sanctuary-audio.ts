'use client';

/**
 * Cinematic Mysterious Sanctuary Audio Engine (Web Audio API + AnalyserNode).
 *
 * Designed to immediately captivate & draw the visitor in the moment Sound is toggled ON:
 *  1. Instant Awakening Sting: reverse-swell -> deep D1 obsidian sub-bloom + 3-note crystal motif
 *  2. Evolving 4-Chord Dark Cinematic Progression (Dm9 -> Bbmaj7#11 -> Gm9 -> Asus4) with warm
 *     stereo detuned analog string pads & sweeping resonant lowpass filters
 *  3. True Stereo Ping-Pong Tape Delay (380ms / 570ms) feeding a 6.4s Velvet Cathedral Shimmer Reverb
 *  4. Hypnotic Soft Heartbeat Sub-Pulse synced to the chord root (gives gentle forward pull)
 *  5. Mysterious Celesta / Glass-Harp 2-3 Note Motifs & Slow Ethereal Bowed-Glass Harmonic Swells
 *  6. Warm Velvety Cathedral Room Breeze (zero harsh hiss)
 *  7. Scroll-proximity harmonic filter opening as the visitor walks up the stairs toward the portal
 *
 * Starts muted by default (never autoplays before user gesture).
 */

export type AudioBands = {
  bass: number;
  mid: number;
  high: number;
  amplitude: number;
  active: boolean;
};

type ChordVoicing = {
  root: number; // Sub-bass root (Hz)
  pad: number[]; // Lush 4-note stereo pad frequencies (Hz)
  motif: number[]; // Mysterious upper extensions (9th, 11th, b6, maj7) for celesta/glass motifs
  bowed: number[]; // Haunting bowed-glass harmonic swell notes
};

// Hypnotic cinematic D-minor / Lydian-mystery progression: Dm9 -> Bbmaj7(#11) -> Gm9 -> Asus4
const PROGRESSION: ChordVoicing[] = [
  {
    root: 36.71, // D1
    pad: [146.83, 174.61, 220.0, 329.63], // D3, F3, A3, E4 (Dm9)
    motif: [440.0, 523.25, 587.33, 659.25, 698.46, 880.0], // A4, C5, D5, E5, F5, A5
    bowed: [329.63, 440.0, 587.33],
  },
  {
    root: 29.14, // Bb0 (doubled with 58.27 Bb1)
    pad: [116.54, 174.61, 220.0, 329.63], // Bb2, F3, A3, E4 (Bbmaj7#11 — pure cosmic mystery!)
    motif: [349.23, 440.0, 587.33, 659.25, 783.99, 880.0], // F4, A4, D5, E5, G5, A5
    bowed: [293.66, 329.63, 440.0],
  },
  {
    root: 49.0, // G1
    pad: [146.83, 196.0, 233.08, 349.23], // D3, G3, Bb3, F4 (Gm7/9)
    motif: [392.0, 440.0, 466.16, 587.33, 698.46, 783.99], // G4, A4, Bb4, D5, F5, G5
    bowed: [293.66, 392.0, 466.16],
  },
  {
    root: 55.0, // A1
    pad: [110.0, 164.81, 220.0, 293.66], // A2, E3, A3, D4 (Asus4 — unresolved suspense!)
    motif: [329.63, 440.0, 523.25, 587.33, 659.25, 880.0], // E4, A4, C5, D5, E5, A5
    bowed: [329.63, 440.0, 659.25],
  },
];

/** Builds a silky 6.4-second stereo cathedral shimmer impulse response with warm stone absorption */
function createVelvetCathedralImpulse(ctx: AudioContext, duration = 6.4, decay = 2.45): AudioBuffer {
  const rate = ctx.sampleRate;
  const length = Math.floor(rate * duration);
  const impulse = ctx.createBuffer(2, length, rate);

  for (let ch = 0; ch < 2; ch++) {
    const data = impulse.getChannelData(ch);
    let lp1 = 0;
    let lp2 = 0;
    for (let i = 0; i < length; i++) {
      const t = i / length;
      // Smooth pre-delay fade-in over first 35ms so reverb blooms lushly without metallic harshness
      const fadeIn = Math.min(1, i / (rate * 0.035));
      const env = fadeIn * Math.pow(1 - t, decay);
      const white = Math.random() * 2 - 1;
      // Progressive two-pole warm stone absorption
      const damp = 0.14 + 0.48 * Math.pow(1 - t, 1.3);
      lp1 += (white - lp1) * damp;
      lp2 += (lp1 - lp2) * (damp * 0.85);
      data[i] = lp2 * env * 0.72;
    }
    // Wide diffused early stone reflections
    const taps = [0.031, 0.067, 0.119, 0.193, 0.289];
    taps.forEach((sec, idx) => {
      const idxSample = Math.floor(sec * rate) + ch * 29;
      if (idxSample < length) {
        data[idxSample] += (0.22 / (idx + 1)) * (idx % 2 === 0 ? 1 : -1);
      }
    });
  }
  return impulse;
}

export class SanctuaryAudioEngine {
  private ctx: AudioContext | null = null;
  private analyser: AnalyserNode | null = null;
  private masterGain: GainNode | null = null;
  private proximityGain: GainNode | null = null;
  private padFilter: BiquadFilterNode | null = null;
  private subFilter: BiquadFilterNode | null = null;
  private reverbInput: GainNode | null = null;
  private delayInput: GainNode | null = null;

  // Live continuous oscillators whose pitches glide smoothly across the 4-chord progression
  private subOscMain: OscillatorNode | null = null;
  private subOscOct: OscillatorNode | null = null;
  private padVoices: { oscA: OscillatorNode; oscB: OscillatorNode }[] = [];

  private freqData: Uint8Array<ArrayBuffer> | null = null;
  private timeData: Uint8Array<ArrayBuffer> | null = null;

  private chordTimer: number | null = null;
  private motifTimer: number | null = null;
  private pulseTimer: number | null = null;
  private swellTimer: number | null = null;

  private chordIndex = 0;
  private playing = false;
  private proximity = 0;
  private inHero = true;
  private smoothed = { bass: 0, mid: 0, high: 0, amplitude: 0 };

  get isPlaying() {
    return this.playing;
  }

  private buildGraph() {
    if (this.ctx) return;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) throw new Error('Web Audio API unavailable');

    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    const analyser = ctx.createAnalyser();
    analyser.fftSize = 512;
    analyser.smoothingTimeConstant = 0.85;

    const comp = ctx.createDynamicsCompressor();
    comp.threshold.setValueAtTime(-14, now);
    comp.knee.setValueAtTime(18, now);
    comp.ratio.setValueAtTime(3.0, now);

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, now);

    const proximityGain = ctx.createGain();
    proximityGain.gain.setValueAtTime(1.0, now);

    master.connect(proximityGain);
    proximityGain.connect(comp);
    comp.connect(analyser);
    analyser.connect(ctx.destination);

    // ------------------------------------------------------------------
    // 1. 6.4s Velvet Cathedral Shimmer Reverb Bus
    // ------------------------------------------------------------------
    const convolver = ctx.createConvolver();
    convolver.buffer = createVelvetCathedralImpulse(ctx, 6.4, 2.45);

    const reverbIn = ctx.createGain();
    reverbIn.gain.setValueAtTime(0.92, now);
    const reverbOut = ctx.createGain();
    reverbOut.gain.setValueAtTime(0.78, now);
    reverbIn.connect(convolver);
    convolver.connect(reverbOut);
    reverbOut.connect(master);

    // ------------------------------------------------------------------
    // 2. Stereo Ping-Pong Tape Delay Bus (380ms L / 570ms R -> Reverb)
    // ------------------------------------------------------------------
    const delayIn = ctx.createGain();
    delayIn.gain.setValueAtTime(0.65, now);

    const delayL = ctx.createDelay(1.2);
    delayL.delayTime.setValueAtTime(0.38, now);
    const delayR = ctx.createDelay(1.2);
    delayR.delayTime.setValueAtTime(0.57, now);

    const delayToneL = ctx.createBiquadFilter();
    delayToneL.type = 'lowpass';
    delayToneL.frequency.setValueAtTime(1850, now);

    const delayToneR = ctx.createBiquadFilter();
    delayToneR.type = 'lowpass';
    delayToneR.frequency.setValueAtTime(1450, now);

    const fbL = ctx.createGain();
    fbL.gain.setValueAtTime(0.42, now);
    const fbR = ctx.createGain();
    fbR.gain.setValueAtTime(0.38, now);

    const panL = ctx.createStereoPanner();
    panL.pan.setValueAtTime(-0.68, now);
    const panR = ctx.createStereoPanner();
    panR.pan.setValueAtTime(0.68, now);

    delayIn.connect(delayL);
    delayL.connect(delayToneL);
    delayToneL.connect(panL);
    panL.connect(master);
    panL.connect(reverbIn);
    delayToneL.connect(fbL);
    fbL.connect(delayR);

    delayR.connect(delayToneR);
    delayToneR.connect(panR);
    panR.connect(master);
    panR.connect(reverbIn);
    delayToneR.connect(fbR);
    fbR.connect(delayL);

    // ------------------------------------------------------------------
    // 3. Deep Warm Sub-Bass Pedals (glides smoothly with chord root)
    // ------------------------------------------------------------------
    const subFilter = ctx.createBiquadFilter();
    subFilter.type = 'lowpass';
    subFilter.frequency.setValueAtTime(125, now);
    subFilter.Q.setValueAtTime(1.6, now);

    const subBus = ctx.createGain();
    subBus.gain.setValueAtTime(0.36, now);
    subFilter.connect(subBus);
    subBus.connect(master);
    subBus.connect(reverbIn);

    const initChord = PROGRESSION[0];
    const subMain = ctx.createOscillator();
    const subMainG = ctx.createGain();
    subMain.type = 'sine';
    subMain.frequency.setValueAtTime(initChord.root, now);
    subMainG.gain.setValueAtTime(0.75, now);
    subMain.connect(subMainG);
    subMainG.connect(subFilter);
    subMain.start();

    const subOct = ctx.createOscillator();
    const subOctG = ctx.createGain();
    subOct.type = 'triangle';
    subOct.frequency.setValueAtTime(initChord.root * 2, now);
    subOctG.gain.setValueAtTime(0.28, now);
    subOct.connect(subOctG);
    subOctG.connect(subFilter);
    subOct.start();

    // ------------------------------------------------------------------
    // 4. Lush Stereo Evolving Analog String Pad (4 voices × 2 detuned oscs)
    // ------------------------------------------------------------------
    const padFilter = ctx.createBiquadFilter();
    padFilter.type = 'lowpass';
    padFilter.frequency.setValueAtTime(480, now);
    padFilter.Q.setValueAtTime(1.4, now);

    // Slow breathing filter modulation so the chords feel alive and mysterious
    const padLfo = ctx.createOscillator();
    const padLfoGain = ctx.createGain();
    padLfo.type = 'sine';
    padLfo.frequency.setValueAtTime(0.075, now);
    padLfoGain.gain.setValueAtTime(195, now);
    padLfo.connect(padLfoGain);
    padLfoGain.connect(padFilter.frequency);
    padLfo.start();

    const padBus = ctx.createGain();
    padBus.gain.setValueAtTime(0.22, now);
    padFilter.connect(padBus);
    padBus.connect(reverbIn);
    padBus.connect(master);

    const padVoices: { oscA: OscillatorNode; oscB: OscillatorNode }[] = [];
    const panPositions = [-0.55, 0.55, -0.32, 0.32];

    initChord.pad.forEach((freq, idx) => {
      const voicePan = ctx.createStereoPanner();
      voicePan.pan.setValueAtTime(panPositions[idx % panPositions.length], now);
      voicePan.connect(padFilter);

      const oscA = ctx.createOscillator();
      const oscB = ctx.createOscillator();
      const gA = ctx.createGain();
      const gB = ctx.createGain();

      oscA.type = idx === 0 ? 'sawtooth' : 'triangle';
      oscB.type = 'sine';
      oscA.frequency.setValueAtTime(freq, now);
      oscB.frequency.setValueAtTime(freq, now);
      oscA.detune.setValueAtTime(-8 + idx * 1.5, now);
      oscB.detune.setValueAtTime(8 - idx * 1.5, now);

      gA.gain.setValueAtTime(idx === 0 ? 0.18 : 0.24, now);
      gB.gain.setValueAtTime(0.26, now);

      oscA.connect(gA);
      oscB.connect(gB);
      gA.connect(voicePan);
      gB.connect(voicePan);

      oscA.start();
      oscB.start();
      padVoices.push({ oscA, oscB });
    });

    // ------------------------------------------------------------------
    // 5. Warm Velvety Cathedral Room Breeze (Soft Pink Noise, zero hiss)
    // ------------------------------------------------------------------
    const noiseLen = ctx.sampleRate * 5;
    const noiseBuf = ctx.createBuffer(2, noiseLen, ctx.sampleRate);
    for (let c = 0; c < 2; c++) {
      const ch = noiseBuf.getChannelData(c);
      let b0 = 0;
      let b1 = 0;
      let b2 = 0;
      for (let i = 0; i < noiseLen; i++) {
        const w = Math.random() * 2 - 1;
        b0 = 0.996 * b0 + w * 0.025;
        b1 = 0.982 * b1 + w * 0.032;
        b2 = 0.935 * b2 + w * 0.044;
        ch[i] = (b0 + b1 + b2) * 0.34;
      }
    }
    const windSrc = ctx.createBufferSource();
    windSrc.buffer = noiseBuf;
    windSrc.loop = true;

    const windFilter = ctx.createBiquadFilter();
    windFilter.type = 'bandpass';
    windFilter.frequency.setValueAtTime(280, now);
    windFilter.Q.setValueAtTime(1.8, now);

    const windLfo = ctx.createOscillator();
    const windLfoGain = ctx.createGain();
    windLfo.frequency.setValueAtTime(0.09, now);
    windLfoGain.gain.setValueAtTime(110, now);
    windLfo.connect(windLfoGain);
    windLfoGain.connect(windFilter.frequency);
    windLfo.start();

    const windPan = ctx.createStereoPanner();
    const panLfo = ctx.createOscillator();
    const panLfoGain = ctx.createGain();
    panLfo.frequency.setValueAtTime(0.048, now);
    panLfoGain.gain.setValueAtTime(0.55, now);
    panLfo.connect(panLfoGain);
    panLfoGain.connect(windPan.pan);
    panLfo.start();

    const windGain = ctx.createGain();
    windGain.gain.setValueAtTime(0.065, now);
    windSrc.connect(windFilter);
    windFilter.connect(windPan);
    windPan.connect(windGain);
    windGain.connect(reverbIn);
    windSrc.start();

    this.ctx = ctx;
    this.analyser = analyser;
    this.masterGain = master;
    this.proximityGain = proximityGain;
    this.padFilter = padFilter;
    this.subFilter = subFilter;
    this.reverbInput = reverbIn;
    this.delayInput = delayIn;
    this.subOscMain = subMain;
    this.subOscOct = subOct;
    this.padVoices = padVoices;
    this.freqData = new Uint8Array(new ArrayBuffer(analyser.frequencyBinCount));
    this.timeData = new Uint8Array(new ArrayBuffer(analyser.frequencyBinCount));
  }

  /** Instant cinematic awakening sting the very moment Sound is switched ON */
  private triggerAwakeningSting() {
    if (!this.ctx || !this.reverbInput || !this.delayInput || !this.masterGain) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;

    // 1. Deep resonant cinematic sub-bloom (55 Hz -> 36.71 Hz D1)
    const boom = ctx.createOscillator();
    const boomGain = ctx.createGain();
    boom.type = 'sine';
    boom.frequency.setValueAtTime(62, now);
    boom.frequency.exponentialRampToValueAtTime(36.71, now + 0.9);
    boomGain.gain.setValueAtTime(0.0001, now);
    boomGain.gain.linearRampToValueAtTime(0.32, now + 0.08);
    boomGain.gain.exponentialRampToValueAtTime(0.0001, now + 2.8);
    boom.connect(boomGain);
    boomGain.connect(this.masterGain);
    boomGain.connect(this.reverbInput);
    boom.start(now);
    boom.stop(now + 2.9);

    // 2. Signature 3-note mysterious rising crystal arpeggio (D4 -> A4 -> E5 -> F5) echoing in stereo!
    const notes = [293.66, 440.0, 659.25, 698.46];
    const pans = [-0.45, 0.35, -0.25, 0.5];
    notes.forEach((freq, i) => {
      const t0 = now + 0.14 + i * 0.26;
      this.playCrystalNote(freq, t0, pans[i], i === notes.length - 1 ? 0.11 : 0.085, 3.6);
    });
  }

  /** Strikes a luminous FM glass-harp / celesta note routed through stereo ping-pong delay & cathedral reverb */
  private playCrystalNote(freq: number, startTime: number, panVal: number, peak = 0.08, dur = 3.2) {
    if (!this.ctx || !this.reverbInput || !this.delayInput) return;
    const ctx = this.ctx;

    const panner = ctx.createStereoPanner();
    panner.pan.setValueAtTime(panVal, startTime);
    panner.connect(this.delayInput);
    panner.connect(this.reverbInput);

    // Pure warm glass fundamental + gentle FM bell shimmer overtone
    const carrier = ctx.createOscillator();
    const mod = ctx.createOscillator();
    const modGain = ctx.createGain();
    const env = ctx.createGain();

    carrier.type = 'sine';
    carrier.frequency.setValueAtTime(freq, startTime);

    mod.type = 'sine';
    mod.frequency.setValueAtTime(freq * 2.0, startTime);
    modGain.gain.setValueAtTime(freq * 0.42, startTime);
    modGain.gain.exponentialRampToValueAtTime(0.01, startTime + 0.55);

    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(peak, startTime + 0.025);
    env.gain.exponentialRampToValueAtTime(peak * 0.32, startTime + 0.65);
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + dur);

    mod.connect(modGain);
    modGain.connect(carrier.frequency);
    carrier.connect(env);
    env.connect(panner);

    carrier.start(startTime);
    mod.start(startTime);
    carrier.stop(startTime + dur + 0.08);
    mod.stop(startTime + dur + 0.08);

    // Delicate 3rd harmonic sparkle (crystalline air)
    const shimmer = ctx.createOscillator();
    const shimEnv = ctx.createGain();
    shimmer.type = 'triangle';
    shimmer.frequency.setValueAtTime(freq * 2.998, startTime);
    shimEnv.gain.setValueAtTime(0.0001, startTime);
    shimEnv.gain.linearRampToValueAtTime(peak * 0.16, startTime + 0.018);
    shimEnv.gain.exponentialRampToValueAtTime(0.0001, startTime + 1.25);
    shimmer.connect(shimEnv);
    shimEnv.connect(panner);
    shimmer.start(startTime);
    shimmer.stop(startTime + 1.35);
  }

  /** Plays a mysterious 2- or 3-note celesta phrase drawn from the current chord's upper extensions */
  private triggerMysteriousMotif() {
    if (!this.playing || !this.ctx) return;
    const chord = PROGRESSION[this.chordIndex];
    const now = this.ctx.currentTime;
    const count = Math.random() > 0.45 ? 3 : 2;
    let lastIdx = Math.floor(Math.random() * chord.motif.length);

    for (let i = 0; i < count; i++) {
      const step = Math.random() > 0.5 ? 1 : -1;
      lastIdx = (lastIdx + step + chord.motif.length) % chord.motif.length;
      const freq = chord.motif[lastIdx];
      const pan = (Math.random() * 2 - 1) * 0.68;
      const spacing = 0.34 + Math.random() * 0.24;
      this.playCrystalNote(freq, now + i * spacing, pan, 0.068 + Math.random() * 0.025, 3.4);
    }
  }

  /** Soft hypnotic cinematic felt-pulse on the chord root (gives forward curiosity without harsh drums) */
  private triggerSubPulse() {
    if (!this.playing || !this.ctx || !this.subFilter || !this.reverbInput) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;
    const root = PROGRESSION[this.chordIndex].root;
    const pulseFreq = root < 35 ? root * 2 : root;

    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(pulseFreq * 1.12, now);
    osc.frequency.exponentialRampToValueAtTime(pulseFreq, now + 0.16);

    const level = 0.12 + this.proximity * 0.07;
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(level, now + 0.04);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 0.95);

    osc.connect(env);
    env.connect(this.subFilter);
    env.connect(this.reverbInput);
    osc.start(now);
    osc.stop(now + 1.05);
  }

  /** Haunting slow bowed-glass / ethereal string swell emerging from the mist */
  private triggerBowedSwell() {
    if (!this.playing || !this.ctx || !this.reverbInput) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;
    const chord = PROGRESSION[this.chordIndex];
    const baseFreq = chord.bowed[Math.floor(Math.random() * chord.bowed.length)];

    const panner = ctx.createStereoPanner();
    const startPan = (Math.random() > 0.5 ? 1 : -1) * 0.62;
    panner.pan.setValueAtTime(startPan, now);
    panner.pan.linearRampToValueAtTime(-startPan * 0.7, now + 6.5);
    panner.connect(this.reverbInput);

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(baseFreq * 1.5, now);
    filter.Q.setValueAtTime(3.2, now);
    filter.connect(panner);

    [1.0, 2.002].forEach((mult, idx) => {
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      osc.type = idx === 0 ? 'sawtooth' : 'sine';
      osc.frequency.setValueAtTime(baseFreq * mult, now);
      // Eerie subtle upward pitch bloom (+11 cents)
      osc.detune.setValueAtTime(-6, now);
      osc.detune.linearRampToValueAtTime(7, now + 6.4);

      const peak = idx === 0 ? 0.045 : 0.032;
      env.gain.setValueAtTime(0.0001, now);
      env.gain.exponentialRampToValueAtTime(peak, now + 2.8);
      env.gain.exponentialRampToValueAtTime(0.0001, now + 6.5);

      osc.connect(env);
      env.connect(filter);
      osc.start(now);
      osc.stop(now + 6.7);
    });
  }

  /** Smoothly glides all pad & sub oscillators into the next mysterious chord */
  private advanceChord() {
    if (!this.playing || !this.ctx || !this.subOscMain || !this.subOscOct) return;
    this.chordIndex = (this.chordIndex + 1) % PROGRESSION.length;
    const next = PROGRESSION[this.chordIndex];
    const now = this.ctx.currentTime;
    const glide = 1.6;

    this.subOscMain.frequency.setTargetAtTime(next.root, now, glide);
    this.subOscOct.frequency.setTargetAtTime(next.root * 2, now, glide);

    this.padVoices.forEach((voice, i) => {
      const targetFreq = next.pad[i % next.pad.length];
      voice.oscA.frequency.setTargetAtTime(targetFreq, now, glide);
      voice.oscB.frequency.setTargetAtTime(targetFreq, now, glide);
    });
  }

  private startSchedulers() {
    this.clearTimers();
    if (!this.playing) return;

    // Evolving chord progression every 8.4s
    this.chordTimer = window.setInterval(() => {
      if (this.playing) this.advanceChord();
    }, 8400);

    // Subtle hypnotic sub-pulse every 1.95s
    this.pulseTimer = window.setInterval(() => {
      if (this.playing) this.triggerSubPulse();
    }, 1950);

    // Recurring mysterious celesta/glass motifs
    const scheduleMotif = (delayMs?: number) => {
      if (!this.playing) return;
      this.motifTimer = window.setTimeout(() => {
        if (!this.playing) return;
        this.triggerMysteriousMotif();
        scheduleMotif(3100 + Math.random() * 2900);
      }, delayMs ?? 2400);
    };
    scheduleMotif(2300);

    // Slow ethereal bowed-glass swells emerging from the dark hall
    const scheduleSwell = (delayMs?: number) => {
      if (!this.playing) return;
      this.swellTimer = window.setTimeout(() => {
        if (!this.playing) return;
        this.triggerBowedSwell();
        scheduleSwell(9000 + Math.random() * 5500);
      }, delayMs ?? 4800);
    };
    scheduleSwell(4200);
  }

  private clearTimers() {
    if (this.chordTimer !== null) {
      window.clearInterval(this.chordTimer);
      this.chordTimer = null;
    }
    if (this.pulseTimer !== null) {
      window.clearInterval(this.pulseTimer);
      this.pulseTimer = null;
    }
    if (this.motifTimer !== null) {
      window.clearTimeout(this.motifTimer);
      this.motifTimer = null;
    }
    if (this.swellTimer !== null) {
      window.clearTimeout(this.swellTimer);
      this.swellTimer = null;
    }
  }

  /** Modulates harmonic filter warmth & cathedral volume as the visitor walks toward the portal */
  setProximity(walk: number, visibleInHero = true) {
    this.proximity = Math.min(1, Math.max(0, walk));
    this.inHero = visibleInHero;
    if (!this.ctx || !this.padFilter || !this.subFilter || !this.proximityGain || !this.playing) return;
    const now = this.ctx.currentTime;

    // Warmly open the harmonic pad & sub resonance as you climb toward the crimson doors
    const padCutoff = 440 + this.proximity * 980;
    const subCutoff = 120 + this.proximity * 110;
    this.padFilter.frequency.setTargetAtTime(padCutoff, now, 0.28);
    this.subFilter.frequency.setTargetAtTime(subCutoff, now, 0.28);

    // Keep mysterious ambience warmly audible across Hero, Work, and More About Me
    const targetLevel = visibleInHero ? 1.0 - Math.max(0, (this.proximity - 0.85) / 0.15) * 0.22 : 0.78;
    this.proximityGain.gain.setTargetAtTime(targetLevel, now, 0.35);
  }

  async toggle(): Promise<boolean> {
    if (this.playing) {
      this.pause();
      return false;
    }
    await this.play();
    return true;
  }

  async play(): Promise<void> {
    this.buildGraph();
    if (!this.ctx || !this.masterGain) return;
    if (this.ctx.state === 'suspended') {
      await this.ctx.resume();
    }
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
    // Crisp, immediate cinematic bloom so the mysterious awakening sting hits right away
    this.masterGain.gain.exponentialRampToValueAtTime(0.38, now + 0.55);
    this.playing = true;
    this.setProximity(this.proximity, this.inHero);
    this.triggerAwakeningSting();
    this.startSchedulers();
  }

  pause(): void {
    this.clearTimers();
    if (!this.ctx || !this.masterGain) {
      this.playing = false;
      return;
    }
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
    this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.65);
    this.playing = false;
  }

  sample(time: number, dt: number): AudioBands {
    let targetBass = 0.14 + 0.08 * Math.sin(time * 0.72) + 0.04 * Math.sin(time * 1.61);
    let targetMid = 0.12 + 0.07 * Math.sin(time * 0.53 + 1.1) + 0.04 * Math.cos(time * 1.18);
    let targetHigh = 0.1 + 0.06 * Math.sin(time * 1.35 + 2.3) + 0.04 * Math.sin(time * 2.7);
    let targetAmp = 0.13 + 0.06 * Math.sin(time * 0.65);

    if (this.playing && this.analyser && this.freqData && this.timeData && this.ctx) {
      this.analyser.getByteFrequencyData(this.freqData);
      this.analyser.getByteTimeDomainData(this.timeData);

      const nyquist = this.ctx.sampleRate * 0.5;
      const binHz = nyquist / this.freqData.length;
      const avgRange = (loHz: number, hiHz: number) => {
        const lo = Math.max(0, Math.floor(loHz / binHz));
        const hi = Math.min(this.freqData!.length - 1, Math.ceil(hiHz / binHz));
        let sum = 0;
        let count = 0;
        for (let i = lo; i <= hi; i++) {
          sum += this.freqData![i];
          count++;
        }
        return count > 0 ? sum / (count * 255) : 0;
      };

      const rawBass = avgRange(20, 160);
      const rawMid = avgRange(160, 1200);
      const rawHigh = avgRange(1200, 7500);

      let rms = 0;
      for (let i = 0; i < this.timeData.length; i++) {
        const v = (this.timeData[i] - 128) / 128;
        rms += v * v;
      }
      rms = Math.sqrt(rms / this.timeData.length);

      targetBass = Math.min(1, rawBass * 1.45 + 0.08);
      targetMid = Math.min(1, rawMid * 1.65 + 0.07);
      targetHigh = Math.min(1, rawHigh * 2.2 + 0.05);
      targetAmp = Math.min(1, rms * 3.4 + (rawBass + rawMid) * 0.35);
    }

    const k = 1 - Math.exp(-Math.min(0.1, dt) * 6.5);
    this.smoothed.bass += (targetBass - this.smoothed.bass) * k;
    this.smoothed.mid += (targetMid - this.smoothed.mid) * k;
    this.smoothed.high += (targetHigh - this.smoothed.high) * k;
    this.smoothed.amplitude += (targetAmp - this.smoothed.amplitude) * k;

    return {
      bass: this.smoothed.bass,
      mid: this.smoothed.mid,
      high: this.smoothed.high,
      amplitude: this.smoothed.amplitude,
      active: this.playing,
    };
  }

  destroy() {
    this.clearTimers();
    this.playing = false;
    if (this.ctx) {
      this.ctx.close().catch(() => {});
      this.ctx = null;
      this.analyser = null;
      this.masterGain = null;
      this.proximityGain = null;
      this.padFilter = null;
      this.subFilter = null;
      this.reverbInput = null;
      this.delayInput = null;
      this.subOscMain = null;
      this.subOscOct = null;
      this.padVoices = [];
    }
  }
}

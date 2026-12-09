'use client';

/**
 * Procedural Mysterious Cathedral Sound Engine (Web Audio API + AnalyserNode).
 *
 * Synthesizes a cavernous, haunting gothic atmosphere in real time (zero external files):
 *  1. 5.5s stereo algorithmic stone-cathedral convolution reverb
 *  2. Abyssal sub-bass pedal & slow portal heartbeat swell (drives uBass)
 *  3. Detuned E-Phrygian ghost choir / bowed-metal formant pad (drives uMid)
 *  4. Whispering stereo cathedral draft wind (filtered pink noise)
 *  5. Randomized distant ethereal glass/bell chimes echoing in stereo (drives uHigh)
 *  6. Scroll-proximity filter modulation as the visitor walks up the stairs toward the portal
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

// Haunting E Phrygian scale frequencies (Hz) for distant ethereal cathedral chimes
const MYSTERY_NOTES = [
  329.63, // E4
  349.23, // F4 (Phrygian flat-2 tension)
  392.0,  // G4
  493.88, // B4
  523.25, // C5
  659.25, // E5
  698.46, // F5
  783.99, // G5
  987.77, // B5
];

function createCathedralImpulse(ctx: AudioContext, duration = 5.4, decay = 2.7): AudioBuffer {
  const rate = ctx.sampleRate;
  const length = Math.floor(rate * duration);
  const impulse = ctx.createBuffer(2, length, rate);

  for (let ch = 0; ch < 2; ch++) {
    const data = impulse.getChannelData(ch);
    let lp = 0;
    for (let i = 0; i < length; i++) {
      const t = i / length;
      // Exponential tail with early stone-vault reflections
      const env = Math.pow(1 - t, decay);
      const white = Math.random() * 2 - 1;
      // Progressive high-frequency stone absorption
      const damp = 0.22 + 0.55 * (1 - t);
      lp += (white - lp) * damp;
      data[i] = lp * env * 0.65;
    }
    // Crisp early reflections from cathedral pillars
    const reflections = [0.028, 0.061, 0.112, 0.178, 0.265];
    reflections.forEach((sec, idx) => {
      const sampleIdx = Math.floor(sec * rate) + ch * 17;
      if (sampleIdx < length) {
        data[sampleIdx] += (0.34 / (idx + 1)) * (idx % 2 === 0 ? 1 : -1);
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
  private portalFilter: BiquadFilterNode | null = null;
  private reverbInput: GainNode | null = null;
  private freqData: Uint8Array<ArrayBuffer> | null = null;
  private timeData: Uint8Array<ArrayBuffer> | null = null;
  private chimeTimer: number | null = null;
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
    analyser.smoothingTimeConstant = 0.84;

    const comp = ctx.createDynamicsCompressor();
    comp.threshold.setValueAtTime(-16, now);
    comp.knee.setValueAtTime(14, now);
    comp.ratio.setValueAtTime(3.5, now);

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, now);

    const proximityGain = ctx.createGain();
    proximityGain.gain.setValueAtTime(1.0, now);

    master.connect(proximityGain);
    proximityGain.connect(comp);
    comp.connect(analyser);
    analyser.connect(ctx.destination);

    // Algorithmic stereo cathedral reverb bus
    const convolver = ctx.createConvolver();
    convolver.buffer = createCathedralImpulse(ctx, 5.4, 2.65);

    const reverbIn = ctx.createGain();
    reverbIn.gain.setValueAtTime(0.85, now);
    const reverbOut = ctx.createGain();
    reverbOut.gain.setValueAtTime(0.72, now);
    reverbIn.connect(convolver);
    convolver.connect(reverbOut);
    reverbOut.connect(master);

    // ------------------------------------------------------------------
    // 1. Abyssal Sub-Bass Portal Drone & Slow Heartbeat Swell (E1 + B1)
    // ------------------------------------------------------------------
    const portalFilter = ctx.createBiquadFilter();
    portalFilter.type = 'lowpass';
    portalFilter.frequency.setValueAtTime(135, now);
    portalFilter.Q.setValueAtTime(3.2, now);

    const subLfo = ctx.createOscillator();
    const subLfoGain = ctx.createGain();
    subLfo.frequency.setValueAtTime(0.085, now);
    subLfoGain.gain.setValueAtTime(52, now);
    subLfo.connect(subLfoGain);
    subLfoGain.connect(portalFilter.frequency);
    subLfo.start();

    const subBus = ctx.createGain();
    subBus.gain.setValueAtTime(0.46, now);
    portalFilter.connect(subBus);
    subBus.connect(master);
    subBus.connect(reverbIn);

    [
      { freq: 41.2, type: 'sine' as OscillatorType, gain: 0.72 },
      { freq: 41.58, type: 'triangle' as OscillatorType, gain: 0.32 }, // slow dark binaural beat
      { freq: 61.74, type: 'sine' as OscillatorType, gain: 0.34 },
      { freq: 82.41, type: 'sawtooth' as OscillatorType, gain: 0.14 },
    ].forEach((v) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = v.type;
      osc.frequency.setValueAtTime(v.freq, now);
      g.gain.setValueAtTime(v.gain, now);
      osc.connect(g);
      g.connect(portalFilter);
      osc.start();
    });

    // ------------------------------------------------------------------
    // 2. Haunting E-Phrygian Ghost Choir / Bowed Metal Formant Pad
    // ------------------------------------------------------------------
    const formant1 = ctx.createBiquadFilter();
    formant1.type = 'bandpass';
    formant1.frequency.setValueAtTime(380, now);
    formant1.Q.setValueAtTime(2.6, now);

    const formant2 = ctx.createBiquadFilter();
    formant2.type = 'bandpass';
    formant2.frequency.setValueAtTime(940, now);
    formant2.Q.setValueAtTime(3.4, now);

    const f1Lfo = ctx.createOscillator();
    const f1LfoGain = ctx.createGain();
    f1Lfo.frequency.setValueAtTime(0.062, now);
    f1LfoGain.gain.setValueAtTime(145, now);
    f1Lfo.connect(f1LfoGain);
    f1LfoGain.connect(formant1.frequency);
    f1Lfo.start();

    const f2Lfo = ctx.createOscillator();
    const f2LfoGain = ctx.createGain();
    f2Lfo.frequency.setValueAtTime(0.043, now);
    f2LfoGain.gain.setValueAtTime(280, now);
    f2Lfo.connect(f2LfoGain);
    f2LfoGain.connect(formant2.frequency);
    f2Lfo.start();

    const padBus = ctx.createGain();
    padBus.gain.setValueAtTime(0.24, now);
    formant1.connect(padBus);
    formant2.connect(padBus);
    padBus.connect(reverbIn);
    padBus.connect(master);

    // Mysterious Phrygian cluster: E2, B2, C3 (minor 6th), F3 (flat 2nd tension), G3
    [
      { freq: 82.41, detune: -6, type: 'sawtooth' as OscillatorType, gain: 0.22 },
      { freq: 123.47, detune: 5, type: 'triangle' as OscillatorType, gain: 0.28 },
      { freq: 130.81, detune: -4, type: 'sine' as OscillatorType, gain: 0.2 },
      { freq: 174.61, detune: 7, type: 'triangle' as OscillatorType, gain: 0.12 },
      { freq: 196.0, detune: -5, type: 'sawtooth' as OscillatorType, gain: 0.14 },
      { freq: 246.94, detune: 4, type: 'sine' as OscillatorType, gain: 0.18 },
    ].forEach((v) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = v.type;
      osc.frequency.setValueAtTime(v.freq, now);
      osc.detune.setValueAtTime(v.detune, now);
      g.gain.setValueAtTime(v.gain, now);
      osc.connect(g);
      g.connect(formant1);
      g.connect(formant2);
      osc.start();
    });

    // ------------------------------------------------------------------
    // 3. Eerie Cavernous Wind Draft (Stereo Filtered Pink Noise)
    // ------------------------------------------------------------------
    const noiseLen = ctx.sampleRate * 4;
    const noiseBuf = ctx.createBuffer(2, noiseLen, ctx.sampleRate);
    for (let c = 0; c < 2; c++) {
      const ch = noiseBuf.getChannelData(c);
      let b0 = 0;
      let b1 = 0;
      let b2 = 0;
      let b3 = 0;
      for (let i = 0; i < noiseLen; i++) {
        const w = Math.random() * 2 - 1;
        b0 = 0.997 * b0 + w * 0.029;
        b1 = 0.985 * b1 + w * 0.032;
        b2 = 0.95 * b2 + w * 0.048;
        b3 = 0.87 * b3 + w * 0.055;
        ch[i] = (b0 + b1 + b2 + b3 + w * 0.01) * 0.42;
      }
    }
    const windSrc = ctx.createBufferSource();
    windSrc.buffer = noiseBuf;
    windSrc.loop = true;

    const windFilter = ctx.createBiquadFilter();
    windFilter.type = 'bandpass';
    windFilter.frequency.setValueAtTime(420, now);
    windFilter.Q.setValueAtTime(3.2, now);

    const windLfo = ctx.createOscillator();
    const windLfoGain = ctx.createGain();
    windLfo.frequency.setValueAtTime(0.12, now);
    windLfoGain.gain.setValueAtTime(240, now);
    windLfo.connect(windLfoGain);
    windLfoGain.connect(windFilter.frequency);
    windLfo.start();

    const windPan = ctx.createStereoPanner();
    const panLfo = ctx.createOscillator();
    const panLfoGain = ctx.createGain();
    panLfo.frequency.setValueAtTime(0.055, now);
    panLfoGain.gain.setValueAtTime(0.55, now);
    panLfo.connect(panLfoGain);
    panLfoGain.connect(windPan.pan);
    panLfo.start();

    const windGain = ctx.createGain();
    windGain.gain.setValueAtTime(0.11, now);
    windSrc.connect(windFilter);
    windFilter.connect(windPan);
    windPan.connect(windGain);
    windGain.connect(reverbIn);
    windGain.connect(master);
    windSrc.start();

    this.ctx = ctx;
    this.analyser = analyser;
    this.masterGain = master;
    this.proximityGain = proximityGain;
    this.portalFilter = portalFilter;
    this.reverbInput = reverbIn;
    this.freqData = new Uint8Array(new ArrayBuffer(analyser.frequencyBinCount));
    this.timeData = new Uint8Array(new ArrayBuffer(analyser.frequencyBinCount));
  }

  /** Strikes a ghostly, stereo-panned ethereal bell/glass resonance into the cathedral reverb. */
  private triggerMysteriousChime() {
    if (!this.playing || !this.ctx || !this.reverbInput) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;
    const baseFreq = MYSTERY_NOTES[Math.floor(Math.random() * MYSTERY_NOTES.length)];
    const pan = (Math.random() * 2 - 1) * 0.72;

    const panner = ctx.createStereoPanner();
    panner.pan.setValueAtTime(pan, now);
    panner.connect(this.reverbInput);

    // Fundamental + subtle inharmonic glass overtone (2.756× gives a haunting metallic bell)
    [
      { ratio: 1.0, peak: 0.075, dur: 5.2 },
      { ratio: 2.003, peak: 0.028, dur: 3.8 },
      { ratio: 2.756, peak: 0.014, dur: 2.6 },
    ].forEach((partial) => {
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(baseFreq * partial.ratio, now);
      // Gentle pitch drift for eerie supernatural feel
      osc.frequency.exponentialRampToValueAtTime(baseFreq * partial.ratio * 0.994, now + partial.dur);

      const attack = 0.45 + Math.random() * 0.75;
      env.gain.setValueAtTime(0.0001, now);
      env.gain.exponentialRampToValueAtTime(partial.peak, now + attack);
      env.gain.exponentialRampToValueAtTime(0.0001, now + partial.dur);

      osc.connect(env);
      env.connect(panner);
      osc.start(now);
      osc.stop(now + partial.dur + 0.1);
    });
  }

  private scheduleNextChime(initialDelayMs?: number) {
    this.clearChimeTimer();
    if (!this.playing) return;
    const delay = initialDelayMs ?? 3200 + Math.random() * 4400;
    this.chimeTimer = window.setTimeout(() => {
      if (!this.playing) return;
      this.triggerMysteriousChime();
      this.scheduleNextChime();
    }, delay);
  }

  private clearChimeTimer() {
    if (this.chimeTimer !== null) {
      window.clearTimeout(this.chimeTimer);
      this.chimeTimer = null;
    }
  }

  /** Modulates portal resonance & cathedral volume as the visitor walks up the stairs or leaves Hero. */
  setProximity(walk: number, visibleInHero = true) {
    this.proximity = Math.min(1, Math.max(0, walk));
    this.inHero = visibleInHero;
    if (!this.ctx || !this.portalFilter || !this.proximityGain || !this.playing) return;
    const now = this.ctx.currentTime;
    // Open sub-bass portal filter slightly as camera approaches the blazing crimson doors
    const cutoff = 125 + this.proximity * 135;
    this.portalFilter.frequency.setTargetAtTime(cutoff, now, 0.25);
    // Softly duck ambience once visitor passes out of the Sanctuary Hero into About/Work
    const targetLevel = visibleInHero ? 1.0 - Math.max(0, (this.proximity - 0.85) / 0.15) * 0.55 : 0.28;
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
    this.masterGain.gain.exponentialRampToValueAtTime(0.32, now + 1.4);
    this.playing = true;
    this.setProximity(this.proximity, this.inHero);
    // Fire an immediate soft welcome chime 900ms after enabling sound
    this.scheduleNextChime(900);
  }

  pause(): void {
    this.clearChimeTimer();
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

      targetBass = Math.min(1, rawBass * 1.4 + 0.08);
      targetMid = Math.min(1, rawMid * 1.65 + 0.07);
      targetHigh = Math.min(1, rawHigh * 2.3 + 0.05);
      targetAmp = Math.min(1, rms * 3.5 + (rawBass + rawMid) * 0.35);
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
    this.clearChimeTimer();
    this.playing = false;
    if (this.ctx) {
      this.ctx.close().catch(() => {});
      this.ctx = null;
      this.analyser = null;
      this.masterGain = null;
      this.proximityGain = null;
      this.portalFilter = null;
      this.reverbInput = null;
    }
  }
}

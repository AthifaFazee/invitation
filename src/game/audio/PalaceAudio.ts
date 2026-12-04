/**
 * PalaceAudio — Procedural Royal Ambient Audio Engine
 * Uses the Web Audio API to create a serene, ethereal palace soundscape
 * with warm drones, gentle wind tones, and occasional soft chime plucks.
 * Requires user interaction before playing (browser autoplay compliant).
 */

class PalaceAudioEngine {
  private ctx: AudioContext | null = null;
  private isMuted: boolean = false;
  private masterGain: GainNode | null = null;
  private isInitialized: boolean = false;
  private isRunning: boolean = false;
  private chimeTimer: any = null;

  public init() {
    if (this.isInitialized) return;
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.35, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);
      this.isInitialized = true;
    } catch (e) {
      console.warn("Web Audio not supported in this environment", e);
    }
  }

  public async start() {
    if (!this.isInitialized) {
      this.init();
    }
    if (!this.ctx || !this.masterGain) return;

    if (this.ctx.state === 'suspended') {
      await this.ctx.resume();
    }

    if (this.isRunning) return;
    this.isRunning = true;

    this.startAmbientDrone();
    this.scheduleChimes();
  }

  private startAmbientDrone() {
    if (!this.ctx || !this.masterGain) return;

    // Harmonic frequencies for an ethereal Arabian / Eastern ambient chord
    // Root D3 (146.8 Hz), Fifth A3 (220 Hz), Octave D4 (293.6 Hz), Major 9th E4 (329.6 Hz)
    const freqs = [146.83, 220.00, 293.66, 329.63];

    freqs.forEach((freq, idx) => {
      if (!this.ctx || !this.masterGain) return;
      const osc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const gain = this.ctx.createGain();

      osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(450 + idx * 80, this.ctx.currentTime);

      // Low volume for gentle background presence
      gain.gain.setValueAtTime(0.04 / (idx + 1), this.ctx.currentTime);

      // Gentle LFO for warm breathing pulsation
      const lfo = this.ctx.createOscillator();
      const lfoGain = this.ctx.createGain();
      lfo.frequency.setValueAtTime(0.1 + idx * 0.05, this.ctx.currentTime);
      lfoGain.gain.setValueAtTime(0.015, this.ctx.currentTime);
      lfo.connect(gain.gain);
      lfo.start();

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);
      osc.start();
    });
  }

  private scheduleChimes() {
    const playNext = () => {
      if (!this.isRunning) return;
      this.playRandomChime();
      const nextDelay = 4000 + Math.random() * 6000;
      this.chimeTimer = setTimeout(playNext, nextDelay);
    };
    this.chimeTimer = setTimeout(playNext, 2000);
  }

  public playRandomChime() {
    if (!this.ctx || !this.masterGain || this.isMuted) return;

    // Pentatonic scale chime frequencies (D, F#, G, A, C#)
    const chimeFreqs = [587.33, 739.99, 880.0, 1108.73, 1174.66, 1479.98];
    const freq = chimeFreqs[Math.floor(Math.random() * chimeFreqs.length)];

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(freq, this.ctx.currentTime);
    filter.Q.setValueAtTime(4, this.ctx.currentTime);

    const now = this.ctx.currentTime;
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.08, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.5);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    osc.start(now);
    osc.stop(now + 2.6);
  }

  public playInteractionFeedback() {
    if (!this.ctx || !this.masterGain || this.isMuted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(880, now);
    osc.frequency.exponentialRampToValueAtTime(1320, now + 0.15);

    gain.gain.setValueAtTime(0.06, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.26);
  }

  /**
   * Realistic tactile footstep audio when stepping on marble, velvet carpet, or climbing stairs
   */
  public playFootstep(isStepUp: boolean = false) {
    if (!this.ctx || !this.masterGain || this.isMuted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    // Muffled carpet footstep / marble tap
    const baseFreq = isStepUp ? 135 : 105;
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(baseFreq, now);
    osc.frequency.exponentialRampToValueAtTime(50, now + 0.08);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(isStepUp ? 380 : 260, now);

    gain.gain.setValueAtTime(0.035, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);

    osc.start(now);
    osc.stop(now + 0.1);
  }

  /**
   * Stately dual-tone luxury wedding car chime horn
   */
  public playCarHorn() {
    if (!this.ctx || !this.masterGain || this.isMuted) return;
    const now = this.ctx.currentTime;
    
    // Dual tone European luxury limousine horn (F4: 349Hz, A4: 440Hz)
    const tones = [349.23, 440.0];
    tones.forEach((tone) => {
      if (!this.ctx || !this.masterGain) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(tone, now);

      gain.gain.setValueAtTime(0.05, now);
      gain.gain.exponentialRampToValueAtTime(0.04, now + 0.4);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.7);

      osc.connect(gain);
      gain.connect(this.masterGain);

      osc.start(now);
      osc.stop(now + 0.72);
    });
  }

  /**
   * Triumphant fireworks whoosh and explosive crackle sound
   */
  public playFireworksSound() {
    if (!this.ctx || !this.masterGain || this.isMuted) return;
    const now = this.ctx.currentTime;

    // Rising whoosh
    const whooshOsc = this.ctx.createOscillator();
    const whooshGain = this.ctx.createGain();
    whooshOsc.type = 'triangle';
    whooshOsc.frequency.setValueAtTime(200, now);
    whooshOsc.frequency.exponentialRampToValueAtTime(840, now + 0.32);

    whooshGain.gain.setValueAtTime(0.001, now);
    whooshGain.gain.exponentialRampToValueAtTime(0.07, now + 0.1);
    whooshGain.gain.exponentialRampToValueAtTime(0.001, now + 0.34);

    whooshOsc.connect(whooshGain);
    whooshGain.connect(this.masterGain);
    whooshOsc.start(now);
    whooshOsc.stop(now + 0.36);

    // Boom & crackle burst
    const boomTime = now + 0.32;
    const boomOsc = this.ctx.createOscillator();
    const boomGain = this.ctx.createGain();
    const boomFilter = this.ctx.createBiquadFilter();

    boomOsc.type = 'triangle';
    boomOsc.frequency.setValueAtTime(95, boomTime);
    boomOsc.frequency.exponentialRampToValueAtTime(32, boomTime + 0.45);

    boomFilter.type = 'lowpass';
    boomFilter.frequency.setValueAtTime(340, boomTime);

    boomGain.gain.setValueAtTime(0.12, boomTime);
    boomGain.gain.exponentialRampToValueAtTime(0.001, boomTime + 0.65);

    boomOsc.connect(boomFilter);
    boomFilter.connect(boomGain);
    boomGain.connect(this.masterGain);
    boomOsc.start(boomTime);
    boomOsc.stop(boomTime + 0.7);

    // Sparkle harmonic chimes
    [659.25, 880.0, 1174.66, 1567.98].forEach((f, idx) => {
      if (!this.ctx || !this.masterGain) return;
      const cOsc = this.ctx.createOscillator();
      const cGain = this.ctx.createGain();
      cOsc.type = 'sine';
      cOsc.frequency.setValueAtTime(f, boomTime + 0.07 * idx);
      cGain.gain.setValueAtTime(0.045, boomTime + 0.07 * idx);
      cGain.gain.exponentialRampToValueAtTime(0.001, boomTime + 0.07 * idx + 0.22);
      cOsc.connect(cGain);
      cGain.connect(this.masterGain);
      cOsc.start(boomTime + 0.07 * idx);
      cOsc.stop(boomTime + 0.07 * idx + 0.24);
    });
  }

  /**
   * Festive daff & dumbek rhythm for celebratory wedding dance moves
   */
  public playDanceBeat() {
    if (!this.ctx || !this.masterGain || this.isMuted) return;
    const now = this.ctx.currentTime;
    const pattern = [
      { t: 0, f: 80, g: 0.12, decay: 0.2 },
      { t: 0.2, f: 380, g: 0.08, decay: 0.09 },
      { t: 0.4, f: 380, g: 0.08, decay: 0.09 },
      { t: 0.6, f: 85, g: 0.11, decay: 0.22 },
      { t: 0.8, f: 440, g: 0.09, decay: 0.12 },
    ];
    pattern.forEach((note) => {
      if (!this.ctx || !this.masterGain) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = note.f < 150 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(note.f, now + note.t);
      gain.gain.setValueAtTime(note.g, now + note.t);
      gain.gain.exponentialRampToValueAtTime(0.001, now + note.t + note.decay);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now + note.t);
      osc.stop(now + note.t + note.decay + 0.05);
    });
  }

  public setMuted(muted: boolean) {
    this.isMuted = muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setValueAtTime(muted ? 0 : 0.35, this.ctx.currentTime);
    }
  }

  public toggleMute(): boolean {
    this.setMuted(!this.isMuted);
    return this.isMuted;
  }

  public getMuted(): boolean {
    return this.isMuted;
  }
}

export const palaceAudio = new PalaceAudioEngine();

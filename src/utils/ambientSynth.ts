// Web Audio API Synthesizer for Gym Ambient Noise
class AmbientGymSynth {
  private ctx: AudioContext | null = null;
  private mainGain: GainNode | null = null;
  private humOsc1: OscillatorNode | null = null;
  private humOsc2: OscillatorNode | null = null;
  private humGain: GainNode | null = null;
  private thumpTimer: any = null;
  private clinkTimer: any = null;
  private isPlaying: boolean = false;
  private isMuted: boolean = false;

  constructor() {
    // Lazy initialize to bypass build-time environment constraints
  }

  public start() {
    if (this.isPlaying) return;
    this.isPlaying = true;

    try {
      if (!this.ctx) {
        this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      }

      const ctx = this.ctx;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      // Main Gain Node
      this.mainGain = ctx.createGain();
      // Keep it subtle and low volume
      this.mainGain.gain.setValueAtTime(this.isMuted ? 0 : 0.08, ctx.currentTime);
      this.mainGain.connect(ctx.destination);

      // --- 1. ATMOSPHERIC LOW HUM / AIR CONDITIONING ---
      this.humOsc1 = ctx.createOscillator();
      this.humOsc2 = ctx.createOscillator();
      const humFilter = ctx.createBiquadFilter();
      this.humGain = ctx.createGain();

      this.humOsc1.type = 'sine';
      this.humOsc2.type = 'sine';
      // Low sub-bass frequencies to create an atmospheric, resonant rumble
      this.humOsc1.frequency.setValueAtTime(42, ctx.currentTime);
      this.humOsc2.frequency.setValueAtTime(42.6, ctx.currentTime);

      humFilter.type = 'lowpass';
      humFilter.frequency.setValueAtTime(70, ctx.currentTime);

      this.humGain.gain.setValueAtTime(0.3, ctx.currentTime);

      this.humOsc1.connect(this.humGain);
      this.humOsc2.connect(this.humGain);
      this.humGain.connect(humFilter);
      humFilter.connect(this.mainGain);

      this.humOsc1.start();
      this.humOsc2.start();

      // --- 2. TREADMILL RUNNER RHYTHM ---
      // Faint, repetitive sub-bass thumps simulating a runner or distant heavy bag impacts
      const playThump = () => {
        if (!this.isPlaying || this.isMuted || !this.ctx || !this.mainGain) return;
        try {
          const tCtx = this.ctx;
          const thumpOsc = tCtx.createOscillator();
          const thumpGain = tCtx.createGain();
          const thumpFilter = tCtx.createBiquadFilter();

          thumpOsc.type = 'sine';
          thumpOsc.frequency.setValueAtTime(48, tCtx.currentTime);
          thumpOsc.frequency.exponentialRampToValueAtTime(10, tCtx.currentTime + 0.3);

          thumpFilter.type = 'lowpass';
          thumpFilter.frequency.setValueAtTime(50, tCtx.currentTime);

          thumpGain.gain.setValueAtTime(0.001, tCtx.currentTime);
          thumpGain.gain.linearRampToValueAtTime(0.12, tCtx.currentTime + 0.03);
          thumpGain.gain.exponentialRampToValueAtTime(0.001, tCtx.currentTime + 0.3);

          thumpOsc.connect(thumpFilter);
          thumpFilter.connect(thumpGain);
          thumpGain.connect(this.mainGain);

          thumpOsc.start();
          thumpOsc.stop(tCtx.currentTime + 0.35);
        } catch (e) {
          // Silent fallback
        }
      };

      // Gentle jog rhythm (80 BPM = 750ms interval)
      this.thumpTimer = setInterval(playThump, 750);

      // --- 3. RANDOM METALLIC CLINKS (Iron Clanging) ---
      // Faint high-mid frequency resonance sounds that mimic a workout area of loading iron plates
      const playClink = () => {
        if (!this.isPlaying || this.isMuted || !this.ctx || !this.mainGain) {
          scheduleNextClink();
          return;
        }
        try {
          const cCtx = this.ctx;
          const clinkOsc1 = cCtx.createOscillator();
          const clinkOsc2 = cCtx.createOscillator();
          const clinkGain = cCtx.createGain();
          const clinkFilter = cCtx.createBiquadFilter();

          clinkOsc1.type = 'triangle';
          clinkOsc2.type = 'sine';

          // Randomize pitch each time so it doesn't sound synthesized or artificial
          const pitchBase = 900 + Math.random() * 500;
          clinkOsc1.frequency.setValueAtTime(pitchBase, cCtx.currentTime);
          clinkOsc2.frequency.setValueAtTime(pitchBase * 1.618, cCtx.currentTime); // Golden ratio detuning

          clinkFilter.type = 'bandpass';
          clinkFilter.frequency.setValueAtTime(1200, cCtx.currentTime);
          clinkFilter.Q.setValueAtTime(4, cCtx.currentTime);

          clinkGain.gain.setValueAtTime(0.001, cCtx.currentTime);
          // Extremely quiet and subtle
          const volumeScale = 0.005 + Math.random() * 0.008;
          clinkGain.gain.linearRampToValueAtTime(volumeScale, cCtx.currentTime + 0.015);
          clinkGain.gain.exponentialRampToValueAtTime(0.0001, cCtx.currentTime + 0.5);

          clinkOsc1.connect(clinkFilter);
          clinkOsc2.connect(clinkFilter);
          clinkFilter.connect(clinkGain);
          clinkGain.connect(this.mainGain);

          clinkOsc1.start();
          clinkOsc2.start();
          clinkOsc1.stop(cCtx.currentTime + 0.65);
          clinkOsc2.stop(cCtx.currentTime + 0.65);
        } catch (e) {
          // Silent fallback
        }
        scheduleNextClink();
      };

      const scheduleNextClink = () => {
        if (!this.isPlaying) return;
        // Schedule next faint clang randomly between 4 and 9 seconds
        const delay = 4000 + Math.random() * 5000;
        this.clinkTimer = setTimeout(playClink, delay);
      };

      scheduleNextClink();

    } catch (e) {
      console.warn("AmbientGymSynth error during start:", e);
    }
  }

  public stop() {
    this.isPlaying = false;
    if (this.thumpTimer) {
      clearInterval(this.thumpTimer);
      this.thumpTimer = null;
    }
    if (this.clinkTimer) {
      clearTimeout(this.clinkTimer);
      this.clinkTimer = null;
    }
    if (this.humOsc1) {
      try { this.humOsc1.stop(); } catch (e) {}
      this.humOsc1 = null;
    }
    if (this.humOsc2) {
      try { this.humOsc2.stop(); } catch (e) {}
      this.humOsc2 = null;
    }
    if (this.mainGain) {
      this.mainGain.disconnect();
      this.mainGain = null;
    }
    if (this.ctx) {
      try { this.ctx.close(); } catch (e) {}
      this.ctx = null;
    }
  }

  public setMuted(muted: boolean) {
    this.isMuted = muted;
    if (this.mainGain && this.ctx) {
      const targetGain = muted ? 0 : 0.08;
      // Smoothly ramp the volume to avoid pops/clicks
      this.mainGain.gain.setTargetAtTime(targetGain, this.ctx.currentTime, 0.15);
    }
  }

  public getIsPlaying(): boolean {
    return this.isPlaying;
  }
}

export const ambientGymSynth = new AmbientGymSynth();

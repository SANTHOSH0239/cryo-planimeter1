export class AudioManager {
  constructor() {
    this.ctx = null;
    this.soundEnabled = true;
    this.musicEnabled = false;
    this.ambientOsc = null;
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  setSoundEnabled(enabled) {
    this.soundEnabled = Boolean(enabled);
  }

  setMusicEnabled(enabled) {
    this.musicEnabled = Boolean(enabled);
    if (this.musicEnabled) {
      this.startAmbient();
    } else {
      this.stopAmbient();
    }
  }

  playTone(freq, duration = 0.08, type = 'sine', volume = 0.12) {
    if (!this.soundEnabled) return;
    this.ensureContext();
    if (!this.ctx) return;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
    gain.gain.setValueAtTime(volume, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    osc.stop(this.ctx.currentTime + duration);
  }

  playMove() { this.playTone(320, 0.04, 'sine', 0.05); }
  playBoundaryStart() { this.playTone(540, 0.1, 'triangle', 0.1); }
  playCapture() {
    this.playTone(620, 0.12, 'sine', 0.12);
    setTimeout(() => this.playTone(880, 0.16, 'sine', 0.12), 60);
  }
  playValve() { this.playTone(760, 0.15, 'triangle', 0.14); }
  playEMP() { this.playTone(180, 0.25, 'sawtooth', 0.12); }
  playFracture() { this.playTone(120, 0.22, 'sawtooth', 0.15); }
  playWin() {
    [523, 659, 784, 1046].forEach((f, i) => {
      setTimeout(() => this.playTone(f, 0.18, 'triangle', 0.14), i * 90);
    });
  }
  playGameOver() {
    [300, 220, 150].forEach((f, i) => {
      setTimeout(() => this.playTone(f, 0.2, 'sawtooth', 0.12), i * 120);
    });
  }

  startAmbient() {
    this.ensureContext();
    if (!this.ctx || this.ambientOsc) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = 65;
    gain.gain.value = 0.025;
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    this.ambientOsc = osc;
  }

  stopAmbient() {
    if (this.ambientOsc) {
      try { this.ambientOsc.stop(); } catch {}
      this.ambientOsc = null;
    }
  }
}

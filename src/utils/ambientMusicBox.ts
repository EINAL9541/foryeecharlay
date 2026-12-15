/**
 * Gentle Web Audio API music-box fallback used when no custom MP3 file
 * has been placed at `config.music.audioSrc` yet.
 */
export class AmbientMusicBox {
  private ctx: AudioContext | null = null;
  private timerId: number | null = null;
  private step = 0;

  // Warm Cmaj7 -> Am7 -> Fmaj7 -> G6 arpeggio (Hz)
  private readonly notes = [
    523.25, 659.25, 783.99, 987.77,
    440.0, 523.25, 659.25, 783.99,
    349.23, 440.0, 523.25, 659.25,
    392.0, 493.88, 659.25, 783.99,
  ];

  start(): void {
    if (this.timerId !== null || typeof window === 'undefined') return;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }

    this.playNote();
    this.timerId = window.setInterval(() => this.playNote(), 520);
  }

  stop(): void {
    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
    if (this.ctx && this.ctx.state === 'running') {
      void this.ctx.suspend();
    }
  }

  dispose(): void {
    this.stop();
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
    }
  }

  private playNote(): void {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const freq = this.notes[this.step % this.notes.length];
    this.step += 1;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.045, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.9);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + 0.95);
  }
}

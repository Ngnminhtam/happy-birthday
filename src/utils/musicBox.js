// Cute Web Audio API music box playing "Happy Birthday" without external audio files
class MusicBoxPlayer {
  constructor() {
    this.ctx = null;
    this.isPlaying = false;
    this.timer = null;
    this.noteIndex = 0;

    // [frequency in Hz, duration in ms]
    this.melody = [
      [261.63, 300], [261.63, 200], [293.66, 500], [261.63, 500], [349.23, 500], [329.63, 900],
      [261.63, 300], [261.63, 200], [293.66, 500], [261.63, 500], [392.0, 500], [349.23, 900],
      [261.63, 300], [261.63, 200], [523.25, 500], [440.0, 500], [349.23, 500], [329.63, 500], [293.66, 800],
      [466.16, 300], [466.16, 200], [440.0, 500], [349.23, 500], [392.0, 500], [349.23, 1100],
    ];
  }

  initContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  playTone(freq, durationMs) {
    if (!this.ctx || !this.isPlaying) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    // Soft music-box envelope
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.11, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.001, now + durationMs / 1000);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + durationMs / 1000 + 0.05);
  }

  scheduleNext() {
    if (!this.isPlaying) return;

    const [freq, duration] = this.melody[this.noteIndex];
    this.playTone(freq, duration);

    this.noteIndex = (this.noteIndex + 1) % this.melody.length;
    const pause = this.noteIndex === 0 ? 700 : 60;

    this.timer = setTimeout(() => {
      this.scheduleNext();
    }, duration + pause);
  }

  start() {
    this.initContext();
    if (!this.ctx || this.isPlaying) return;
    this.isPlaying = true;
    this.scheduleNext();
  }

  stop() {
    this.isPlaying = false;
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }
  }

  toggle() {
    if (this.isPlaying) {
      this.stop();
    } else {
      this.start();
    }
    return this.isPlaying;
  }
}

export const musicBox = new MusicBoxPlayer();

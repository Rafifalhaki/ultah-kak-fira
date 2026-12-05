/**
 * ============================================================
 * AUDIO ENGINE — Music Box "Selamat Ulang Tahun" + Tactile SFX
 * 100% Web Audio API (no external audio files required)
 * ============================================================
 */
class BirthdayMusicBox {
  constructor(options = {}) {
    this.masterVolume = options.masterVolume ?? 0.34;
    this.bpm = options.bpm ?? 96;
    this.loopDelayMs = options.loopDelayMs ?? 2200;

    this.ctx = null;
    this.masterGain = null;
    this.delayNode = null;
    this.delayFeedback = null;
    this.delayWet = null;

    this.isPlaying = false;
    this.isMuted = false;
    this.scheduledTimers = [];
    this.loopTimer = null;

    // Equal-temperament frequencies (Hz)
    this.NOTES = {
      Bb3: 233.08,
      C4: 261.63,
      D4: 293.66,
      E4: 329.63,
      F4: 349.23,
      G4: 392.0,
      A4: 440.0,
      Bb4: 466.16,
      C5: 523.25,
      D5: 587.33,
      E5: 659.25,
      F5: 698.46,
      G5: 783.99,
      A5: 880.0,
      Bb5: 932.33,
      C6: 1046.5,
      D6: 1174.66,
      E6: 1318.51,
      F6: 1396.91
    };

    // "Selamat Ulang Tahun / Happy Birthday" in warm F Major
    // Each entry: { note, beats, harmony?: string[] }
    this.MELODY = [
      // Phrase 1: Se-la-mat u-lang ta-hun
      { note: "C5", beats: 0.72 },
      { note: "C5", beats: 0.28 },
      { note: "D5", beats: 1.0, harmony: ["F4", "A4"] },
      { note: "C5", beats: 1.0 },
      { note: "F5", beats: 1.0, harmony: ["F4", "A4"] },
      { note: "E5", beats: 2.0, harmony: ["C4", "G4"] },

      // Phrase 2: Se-la-mat u-lang ta-hun
      { note: "C5", beats: 0.72 },
      { note: "C5", beats: 0.28 },
      { note: "D5", beats: 1.0, harmony: ["C4", "G4"] },
      { note: "C5", beats: 1.0 },
      { note: "G5", beats: 1.0, harmony: ["C4", "E4", "Bb4"] },
      { note: "F5", beats: 2.0, harmony: ["F4", "A4"] },

      // Phrase 3: Se-la-mat u-lang ta-hun ka-ka
      { note: "C5", beats: 0.72 },
      { note: "C5", beats: 0.28 },
      { note: "C6", beats: 1.0, harmony: ["F4", "A4"] },
      { note: "A5", beats: 1.0, harmony: ["F4"] },
      { note: "F5", beats: 1.0, harmony: ["Bb3", "D4"] },
      { note: "E5", beats: 1.0 },
      { note: "D5", beats: 2.0, harmony: ["Bb3", "F4"] },

      // Phrase 4: Se-la-mat u-lang ta-hun
      { note: "Bb5", beats: 0.72 },
      { note: "Bb5", beats: 0.28 },
      { note: "A5", beats: 1.0, harmony: ["F4", "C5"] },
      { note: "F5", beats: 1.0, harmony: ["A4"] },
      { note: "G5", beats: 1.0, harmony: ["C4", "Bb4"] },
      { note: "F5", beats: 2.8, harmony: ["F4", "A4", "C5"] }
    ];
  }

  ensureContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();

      // Master output gain
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(
        this.isMuted ? 0.0001 : this.masterVolume,
        this.ctx.currentTime
      );

      // Gentle dreamy echo/reverb-like delay for celesta/music-box warmth
      this.delayNode = this.ctx.createDelay(1.0);
      this.delayNode.delayTime.setValueAtTime(0.32, this.ctx.currentTime);

      const delayFilter = this.ctx.createBiquadFilter();
      delayFilter.type = "lowpass";
      delayFilter.frequency.setValueAtTime(2400, this.ctx.currentTime);

      this.delayFeedback = this.ctx.createGain();
      this.delayFeedback.gain.setValueAtTime(0.26, this.ctx.currentTime);

      this.delayWet = this.ctx.createGain();
      this.delayWet.gain.setValueAtTime(0.24, this.ctx.currentTime);

      this.delayNode.connect(delayFilter);
      delayFilter.connect(this.delayFeedback);
      this.delayFeedback.connect(this.delayNode);
      delayFilter.connect(this.delayWet);
      this.delayWet.connect(this.masterGain);

      this.masterGain.connect(this.ctx.destination);
    }

    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  /**
   * Play a single delicate music-box bell tine note
   */
  playMusicBoxNote(freq, startTime, durationSec, velocity = 0.26) {
    if (!this.ctx || !freq) return;

    const noteGain = this.ctx.createGain();
    noteGain.gain.setValueAtTime(0.0001, startTime);
    // Soft bell strike attack, natural exponential decay
    noteGain.gain.linearRampToValueAtTime(velocity, startTime + 0.014);
    noteGain.gain.exponentialRampToValueAtTime(
      velocity * 0.34,
      startTime + Math.min(0.28, durationSec * 0.45)
    );
    noteGain.gain.exponentialRampToValueAtTime(
      0.0001,
      startTime + Math.max(durationSec + 0.65, 1.05)
    );

    // Warm sine fundamental
    const osc1 = this.ctx.createOscillator();
    osc1.type = "sine";
    osc1.frequency.setValueAtTime(freq, startTime);

    // Subtle music-box crystalline overtone (2x harmonic, quiet)
    const osc2 = this.ctx.createOscillator();
    osc2.type = "triangle";
    osc2.frequency.setValueAtTime(freq * 2, startTime);

    const overtoneGain = this.ctx.createGain();
    overtoneGain.gain.setValueAtTime(0.11, startTime);
    overtoneGain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.22);

    // Tiny metallic chime shimmer (3x harmonic, very brief)
    const osc3 = this.ctx.createOscillator();
    osc3.type = "sine";
    osc3.frequency.setValueAtTime(freq * 3, startTime);

    const pingGain = this.ctx.createGain();
    pingGain.gain.setValueAtTime(0.035, startTime);
    pingGain.gain.exponentialRampToValueAtTime(0.0005, startTime + 0.09);

    osc1.connect(noteGain);
    osc2.connect(overtoneGain);
    overtoneGain.connect(noteGain);
    osc3.connect(pingGain);
    pingGain.connect(noteGain);

    noteGain.connect(this.masterGain);
    noteGain.connect(this.delayNode);

    const stopAt = startTime + Math.max(durationSec + 0.72, 1.15);
    osc1.start(startTime);
    osc2.start(startTime);
    osc3.start(startTime);
    osc1.stop(stopAt);
    osc2.stop(stopAt);
    osc3.stop(stopAt);
  }

  startMelody() {
    const ctx = this.ensureContext();
    if (!ctx) return;

    this.stopMelody();
    this.isPlaying = true;
    this.schedulePhraseLoop();
  }

  schedulePhraseLoop() {
    if (!this.isPlaying || !this.ctx) return;

    const beatSec = 60 / this.bpm;
    let cursor = this.ctx.currentTime + 0.12;

    for (const step of this.MELODY) {
      const dur = step.beats * beatSec;
      const freq = this.NOTES[step.note];
      this.playMusicBoxNote(freq, cursor, dur, 0.27);

      if (step.harmony && step.harmony.length) {
        step.harmony.forEach((hNote, idx) => {
          const hFreq = this.NOTES[hNote];
          this.playMusicBoxNote(hFreq, cursor + idx * 0.032, dur * 1.15, 0.095);
        });
      }

      cursor += dur;
    }

    const totalMs = (cursor - this.ctx.currentTime) * 1000 + this.loopDelayMs;
    this.loopTimer = window.setTimeout(() => {
      if (this.isPlaying) {
        this.schedulePhraseLoop();
      }
    }, totalMs);
  }

  stopMelody() {
    this.isPlaying = false;
    if (this.loopTimer) {
      clearTimeout(this.loopTimer);
      this.loopTimer = null;
    }
    this.scheduledTimers.forEach((t) => clearTimeout(t));
    this.scheduledTimers = [];
  }

  setMuted(muted) {
    this.isMuted = muted;
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setTargetAtTime(
      muted ? 0.0001 : this.masterVolume,
      now,
      0.06
    );
  }

  toggleMute() {
    this.ensureContext();
    this.setMuted(!this.isMuted);
    return this.isMuted;
  }

  /* ============================================================
     TACTILE MICRO SOUND EFFECTS
     ============================================================ */
  playGiftOpenChime() {
    const ctx = this.ensureContext();
    if (!ctx || this.isMuted) return;
    const now = ctx.currentTime + 0.02;
    const arpeggio = ["F4", "A4", "C5", "E5", "G5", "A5", "C6"];
    arpeggio.forEach((n, i) => {
      this.playMusicBoxNote(this.NOTES[n], now + i * 0.065, 0.9, 0.2);
    });
  }

  playCandlePuff() {
    const ctx = this.ensureContext();
    if (!ctx || this.isMuted) return;

    const now = ctx.currentTime;
    // Soft air puff (filtered noise)
    const bufferSize = Math.floor(ctx.sampleRate * 0.18);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(950, now);
    filter.Q.setValueAtTime(0.9, now);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.18, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.17);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    noise.start(now);

    // Gentle high sparkle note
    this.playMusicBoxNote(this.NOTES.A5, now + 0.03, 0.4, 0.11);
  }

  playAllCandlesWishChime() {
    const ctx = this.ensureContext();
    if (!ctx || this.isMuted) return;
    const now = ctx.currentTime + 0.04;
    const chord = ["F4", "A4", "C5", "E5", "G5", "C6", "F6"];
    chord.forEach((n, i) => {
      this.playMusicBoxNote(this.NOTES[n], now + i * 0.075, 1.5, 0.22);
    });
  }

  playCardFlipTick() {
    const ctx = this.ensureContext();
    if (!ctx || this.isMuted) return;
    const now = ctx.currentTime;
    this.playMusicBoxNote(this.NOTES.E6, now, 0.25, 0.085);
  }

  playEasterEggChime() {
    const ctx = this.ensureContext();
    if (!ctx || this.isMuted) return;
    const now = ctx.currentTime;
    const notes = ["C5", "E5", "G5", "C6", "E6", "G5", "C6"];
    notes.forEach((n, i) => {
      this.playMusicBoxNote(this.NOTES[n], now + i * 0.06, 0.55, 0.18);
    });
  }
}

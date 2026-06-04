// Web Audio API procedural synthesis for nostalgic, warm ambient sounds
// Generates vintage analog keys, soft chimes, and ambient chord pads
class AudioEngine {
  private ctx: AudioContext | null = null;
  private isEnabled = false;
  private ambientInterval: any = null;

  init() {
    if (this.ctx) return;
    try {
      this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      this.isEnabled = true;
    } catch (e) {
      console.warn("Web Audio API not supported in this frame.", e);
    }
  }

  toggle() {
    if (!this.ctx) {
      this.init();
    }
    if (this.ctx) {
      if (this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
      this.isEnabled = !this.isEnabled;
      if (this.isEnabled) {
        this.startAmbientMemoryLoop();
      } else {
        this.stopAmbientMemoryLoop();
      }
    }
    return this.isEnabled;
  }

  getActiveState() {
    return this.isEnabled;
  }

  // Create a nostalgic, soft triangle-wave synthesizer note with a resonant lowpass filter
  playSynthNote(freq: number, duration: number, volume = 0.15, attack = 0.5, release = 1.0) {
    if (!this.ctx || !this.isEnabled) return;
    if (this.ctx.state === 'suspended') return;

    try {
      const osc = this.ctx.createOscillator();
      const gainNode = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();

      // Soft tone (triangle or sine wave)
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

      // Lowpass filter for cozy warm feeling
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(800, this.ctx.currentTime);
      filter.Q.setValueAtTime(1, this.ctx.currentTime);

      gainNode.gain.setValueAtTime(0, this.ctx.currentTime);
      // Gentle fade in (attack)
      gainNode.gain.linearRampToValueAtTime(volume, this.ctx.currentTime + attack);
      // Let it play
      gainNode.gain.setValueAtTime(volume, this.ctx.currentTime + duration - release);
      // Slow warm decay (release)
      gainNode.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);

      osc.connect(filter);
      filter.connect(gainNode);
      gainNode.connect(this.ctx.destination);

      osc.start();
      osc.stop(this.ctx.currentTime + duration);
    } catch (err) {
      console.error(err);
    }
  }

  // Play a beautiful, glowing nostalgic major/minor chord (using MIDI notes)
  // E.g., Cmaj9: C (261.63), E (329.63), G (392.00), B (493.88), D (587.33)
  playWarmChord(notes: number[], duration = 4, volume = 0.1) {
    notes.forEach(freq => {
      // Slighly stagger notes for a human "strum" feeling
      const stagger = Math.random() * 0.15;
      setTimeout(() => {
        this.playSynthNote(freq, duration - stagger, volume, 0.8, 2.0);
      }, stagger * 1000);
    });
  }

  playNostalgicTick() {
    // Elegant wooden clock-like tick or chime
    if (!this.ctx || !this.isEnabled) return;
    this.playSynthNote(880, 0.3, 0.08, 0.01, 0.1);
    this.playSynthNote(1200, 0.15, 0.04, 0.005, 0.05);
  }

  playSoftStickerSound() {
    // Light pleasant bubble pop
    if (!this.ctx || !this.isEnabled) return;
    this.playSynthNote(523.25, 0.2, 0.12, 0.02, 0.1); // C5
    setTimeout(() => {
      this.playSynthNote(659.25, 0.25, 0.1, 0.02, 0.15); // E5
    }, 80);
  }

  playNotebookFlip() {
    // Soft organic card sound
    if (!this.ctx || !this.isEnabled) return;
    this.playSynthNote(329.63, 0.1, 0.15, 0.01, 0.05); // E4
    setTimeout(() => {
      this.playSynthNote(392.00, 0.15, 0.1, 0.01, 0.08); // G4
    }, 50);
  }

  // Generates automatic beautiful ambient background soundscapes
  startAmbientMemoryLoop() {
    this.stopAmbientMemoryLoop();
    if (!this.isEnabled) return;

    const chords = [
      [261.63, 329.63, 392.00, 493.88], // Cmaj7
      [349.23, 440.00, 523.25, 587.33], // Fmaj9
      [293.66, 349.23, 440.00, 523.25], // Dmin7
      [329.63, 392.00, 493.88, 587.33]  // Emin7
    ];
    let chordIndex = 0;

    const playNext = () => {
      if (!this.isEnabled) return;
      const currentChord = chords[chordIndex];
      this.playWarmChord(currentChord, 6.5, 0.07);

      // Randomly play a sparkling high note like a faint star
      if (Math.random() > 0.4) {
        const highNotes = [587.33, 659.25, 783.99, 880.00, 987.77];
        const randomHigh = highNotes[Math.floor(Math.random() * highNotes.length)];
        setTimeout(() => {
          this.playSynthNote(randomHigh, 3.5, 0.04, 1.2, 1.5);
        }, 1500 + Math.random() * 2000);
      }

      chordIndex = (chordIndex + 1) % chords.length;
    };

    playNext();
    this.ambientInterval = setInterval(playNext, 7000);
  }

  stopAmbientMemoryLoop() {
    if (this.ambientInterval) {
      clearInterval(this.ambientInterval);
      this.ambientInterval = null;
    }
  }
}

export const soundEngine = new AudioEngine();

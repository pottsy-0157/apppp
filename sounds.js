/**
 * Sound Effects Module
 * Plays sounds for interactions
 */

const Sounds = {
  // Simple synthesized beeps using Web Audio API to avoid loading external files
  ctx: new (window.AudioContext || window.webkitAudioContext)(),

  playTone(freq, type, duration) {
    if (this.ctx.state === "suspended") {
      this.ctx.resume();
    }
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

    gain.gain.setValueAtTime(0.1, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(
      0.01,
      this.ctx.currentTime + duration
    );

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start();
    osc.stop(this.ctx.currentTime + duration);
  },

  click() {
    this.playTone(600, "sine", 0.1);
  },

  success() {
    // High pitched happy sound
    this.playTone(800, "sine", 0.1);
    setTimeout(() => this.playTone(1200, "sine", 0.2), 100);
  },

  error() {
    // Low pitched buzz
    this.playTone(150, "sawtooth", 0.3);
  },

  timerComplete() {
    // Alarm sound
    this.playTone(880, "square", 0.2);
    setTimeout(() => this.playTone(880, "square", 0.2), 300);
    setTimeout(() => this.playTone(880, "square", 0.2), 600);
  },
};

// Attach to global window
window.Sounds = Sounds;

// Auto-attach to buttons
document.addEventListener("DOMContentLoaded", () => {
  document.body.addEventListener("click", (e) => {
    if (
      e.target.closest("button") ||
      e.target.closest(".btn") ||
      e.target.closest(".nav-item")
    ) {
      Sounds.click();
    }
  });
});

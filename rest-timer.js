/**
 * Rest Timer System
 * Handles the countdown timer between sets with visual and audio feedback.
 */

const RestTimer = {
  duration: 60, // Default duration in seconds
  timeLeft: 60,
  interval: null,
  overlay: null,
  timerDisplay: null,
  progressRing: null,
  audio: null,

  init() {
    if (this.overlay) return;

    // Create audio context for beep
    this.audio = new (window.AudioContext || window.webkitAudioContext)();

    // Create overlay HTML
    this.overlay = document.createElement("div");
    this.overlay.id = "rest-timer-overlay";
    this.overlay.innerHTML = `
      <div class="rest-timer-content">
        <h2>Resting</h2>
        
        <div class="timer-circle">
          <svg viewBox="0 0 100 100">
            <circle class="bg-ring" cx="50" cy="50" r="45"></circle>
            <circle class="progress-ring" cx="50" cy="50" r="45"></circle>
          </svg>
          <div class="timer-text">00:00</div>
        </div>

        <div class="timer-controls">
          <button class="btn-pill" data-time="30">+30s</button>
          <button class="btn-pill" data-time="-10">-10s</button>
        </div>

        <button class="btn btn-primary btn-block" id="skipRestBtn">Skip Rest</button>
      </div>
    `;

    document.body.appendChild(this.overlay);

    // Cache elements
    this.timerDisplay = this.overlay.querySelector(".timer-text");
    this.progressRing = this.overlay.querySelector(".progress-ring");

    // Calculate circumference for SVG animation
    const radius = 45;
    const circumference = 2 * Math.PI * radius;
    this.progressRing.style.strokeDasharray = `${circumference} ${circumference}`;
    this.progressRing.style.strokeDashoffset = circumference;
    this.circumference = circumference;

    // Event listeners
    this.overlay
      .querySelector("#skipRestBtn")
      .addEventListener("click", () => this.stop());

    this.overlay.querySelectorAll(".btn-pill").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const change = parseInt(e.target.dataset.time);
        this.addTime(change);
      });
    });
  },

  start(duration = 60) {
    this.init();
    this.duration = duration;
    this.timeLeft = duration;
    this.overlay.classList.add("active");

    this.updateDisplay();
    this.startInterval();
  },

  startInterval() {
    clearInterval(this.interval);
    this.interval = setInterval(() => {
      this.timeLeft--;
      this.updateDisplay();

      if (this.timeLeft <= 0) {
        this.complete();
      }
    }, 1000);
  },

  addTime(seconds) {
    this.timeLeft += seconds;
    if (this.timeLeft < 0) this.timeLeft = 0;
    this.updateDisplay();
  },

  updateDisplay() {
    const mins = Math.floor(this.timeLeft / 60);
    const secs = this.timeLeft % 60;
    this.timerDisplay.textContent = `${mins}:${secs
      .toString()
      .padStart(2, "0")}`;

    // Update ring
    const offset =
      this.circumference - (this.timeLeft / this.duration) * this.circumference;
    this.progressRing.style.strokeDashoffset = offset;
  },

  complete() {
    clearInterval(this.interval);
    this.playBeep();
    if (navigator.vibrate) navigator.vibrate([200, 100, 200]);

    this.overlay.classList.add("complete");
    setTimeout(() => this.stop(), 1000);
  },

  stop() {
    clearInterval(this.interval);
    this.overlay.classList.remove("active", "complete");
  },

  playBeep() {
    if (!this.audio) return;
    const osc = this.audio.createOscillator();
    const gain = this.audio.createGain();
    osc.connect(gain);
    gain.connect(this.audio.destination);
    osc.frequency.value = 880;
    gain.gain.value = 0.1;
    osc.start();
    setTimeout(() => osc.stop(), 200);
  },
};

window.RestTimer = RestTimer;

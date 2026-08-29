/* ═══════════════════════════════════════════
   🎀 Opening Screen
   Typing animation, cat with letter, door open
   ═══════════════════════════════════════════ */

const Opening = {
  overlay: null,
  btn: null,

  init() {
    this.overlay = document.getElementById('opening-overlay');
    this.btn = document.getElementById('opening-btn');
    if (!this.overlay) return;

    // Check if already seen
    if (StorageManager.hasSeenOpening()) {
      this.overlay.classList.add('hidden');
      this.showMainUI();
      return;
    }

    this.startSequence();
  },

  startSequence() {
    const lines = this.overlay.querySelectorAll('.typing-line');

    // Show lines one by one
    lines.forEach((line) => {
      const delay = parseInt(line.dataset.delay) || 0;
      setTimeout(() => {
        line.classList.add('visible');
      }, delay);
    });

    // Show button
    const btnDelay = parseInt(this.btn.dataset.delay) || 6000;
    setTimeout(() => {
      this.btn.classList.add('visible');
    }, btnDelay);

    // Button click
    this.btn.addEventListener('click', () => this.close());
  },

  close() {
    // Mark as seen
    StorageManager.markOpeningSeen();

    // Animate out
    this.overlay.classList.add('closing');

    // Trigger confetti
    setTimeout(() => {
      Effects.confetti(50);
      Effects.hearts(20);
    }, 300);

    setTimeout(() => {
      this.overlay.classList.add('hidden');
      this.showMainUI();
    }, 1000);
  },

  showMainUI() {
    // Show navbar & music player
    const navbar = document.getElementById('navbar');
    const musicPlayer = document.getElementById('spotify-mini-player');
    if (navbar) navbar.classList.add('visible');
    if (musicPlayer) musicPlayer.classList.add('visible');

    // Initialize background animations
    BgAnimations.init();
  }
};

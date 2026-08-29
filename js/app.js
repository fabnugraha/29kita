/* ═══════════════════════════════════════════
   🎀 App Controller
   Scroll reveal, navbar, effects, card tilt, sound effects
   ═══════════════════════════════════════════ */

// === SOUND EFFECTS SYNTHESIS (Web Audio API) ===
const SoundEffects = {
  ctx: null,

  initContext() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  },

  play(type) {
    try {
      this.initContext();
      if (!this.ctx) return;

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.connect(gain);
      gain.connect(this.ctx.destination);

      const now = this.ctx.currentTime;

      if (type === 'pop') {
        // Cute bubble pop sound
        osc.type = 'sine';
        osc.frequency.setValueAtTime(200, now);
        osc.frequency.exponentialRampToValueAtTime(800, now + 0.1);
        gain.gain.setValueAtTime(0.3, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.12);
        osc.start(now);
        osc.stop(now + 0.15);
      } else if (type === 'chime' || type === 'success') {
        // Sweet magical chime
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(523.25, now); // C5
        osc.frequency.setValueAtTime(659.25, now + 0.08); // E5
        osc.frequency.setValueAtTime(783.99, now + 0.16); // G5
        osc.frequency.exponentialRampToValueAtTime(1046.50, now + 0.3); // C6
        gain.gain.setValueAtTime(0.15, now);
        gain.gain.setValueAtTime(0.2, now + 0.08);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.4);
        osc.start(now);
        osc.stop(now + 0.45);
      } else if (type === 'paper' || type === 'rustle') {
        // Soft swish/paper noise sound
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(1200, now);
        osc.frequency.exponentialRampToValueAtTime(150, now + 0.25);
        gain.gain.setValueAtTime(0.1, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.28);
        osc.start(now);
        osc.stop(now + 0.3);
      } else if (type === 'gacha_spin') {
        // Shaking rattle/turn sound
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(80, now);
        osc.frequency.linearRampToValueAtTime(180, now + 0.2);
        osc.frequency.linearRampToValueAtTime(80, now + 0.4);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.linearRampToValueAtTime(0.02, now + 0.4);
        osc.start(now);
        osc.stop(now + 0.45);
      } else if (type === 'gacha_drop') {
        // Bounce drop sound
        osc.type = 'sine';
        osc.frequency.setValueAtTime(300, now);
        osc.frequency.exponentialRampToValueAtTime(150, now + 0.15);
        
        const osc2 = this.ctx.createOscillator();
        const gain2 = this.ctx.createGain();
        osc2.connect(gain2);
        gain2.connect(this.ctx.destination);
        osc2.type = 'sine';
        osc2.frequency.setValueAtTime(250, now + 0.15);
        osc2.frequency.exponentialRampToValueAtTime(120, now + 0.3);
        gain2.gain.setValueAtTime(0.15, now + 0.15);
        gain2.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
        osc2.start(now + 0.15);
        osc2.stop(now + 0.35);

        gain.gain.setValueAtTime(0.2, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.15);
        osc.start(now);
        osc.stop(now + 0.2);
      } else if (type === 'gacha_open') {
        // Fun pop open sound
        osc.type = 'sine';
        osc.frequency.setValueAtTime(150, now);
        osc.frequency.exponentialRampToValueAtTime(600, now + 0.1);
        gain.gain.setValueAtTime(0.3, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.15);
        
        const osc2 = this.ctx.createOscillator();
        const gain2 = this.ctx.createGain();
        osc2.connect(gain2);
        gain2.connect(this.ctx.destination);
        osc2.type = 'triangle';
        osc2.frequency.setValueAtTime(300, now);
        osc2.frequency.exponentialRampToValueAtTime(900, now + 0.12);
        gain2.gain.setValueAtTime(0.15, now);
        gain2.gain.exponentialRampToValueAtTime(0.01, now + 0.18);
        osc2.start(now);
        osc2.stop(now + 0.2);

        osc.start(now);
        osc.stop(now + 0.18);
      } else if (type === 'click') {
        // Cute quiet woodblock click
        osc.type = 'sine';
        osc.frequency.setValueAtTime(600, now);
        gain.gain.setValueAtTime(0.1, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
        osc.start(now);
        osc.stop(now + 0.06);
      }
    } catch (e) {
      console.warn("Sound play error:", e);
    }
  }
};


// === EFFECTS ENGINE ===
const Effects = {
  container: null,

  init() {
    this.container = document.getElementById('effects-container');
  },

  confetti(count = 30) {
    if (!this.container) return;
    const colors = ['#F4C2C2', '#E8A854', '#FFF3B0', '#B5EAD7', '#C8A27C', '#F8D7DA', '#D9B99B'];
    for (let i = 0; i < count; i++) {
      const el = document.createElement('div');
      el.style.cssText = `
        position: absolute;
        top: -10px;
        left: ${Math.random() * 100}%;
        width: ${Math.random() * 8 + 4}px;
        height: ${Math.random() * 8 + 4}px;
        background: ${colors[Math.floor(Math.random() * colors.length)]};
        border-radius: ${Math.random() > 0.5 ? '50%' : '2px'};
        animation: confettiFall ${Math.random() * 2 + 2}s linear forwards;
        animation-delay: ${Math.random() * 0.5}s;
        pointer-events: none;
      `;
      this.container.appendChild(el);
      setTimeout(() => el.remove(), 4000);
    }
  },

  hearts(count = 15) {
    if (!this.container) return;
    for (let i = 0; i < count; i++) {
      const el = document.createElement('div');
      const tx = (Math.random() - 0.5) * 200;
      const ty = -(Math.random() * 200 + 50);
      el.style.cssText = `
        position: absolute;
        top: 50%;
        left: 50%;
        font-size: ${Math.random() * 16 + 10}px;
        --tx: ${tx}px;
        --ty: ${ty}px;
        animation: heartExplode ${Math.random() * 1 + 0.8}s ease-out forwards;
        animation-delay: ${Math.random() * 0.3}s;
        pointer-events: none;
      `;
      el.textContent = Math.random() > 0.5 ? '❤️' : '💕';
      this.container.appendChild(el);
      setTimeout(() => el.remove(), 2500);
    }
  },

  sparkles(x, y, count = 8) {
    if (!this.container) return;
    for (let i = 0; i < count; i++) {
      const el = document.createElement('div');
      const angle = (i / count) * 360;
      const dist = Math.random() * 60 + 20;
      const tx = Math.cos(angle * Math.PI / 180) * dist;
      const ty = Math.sin(angle * Math.PI / 180) * dist;
      el.style.cssText = `
        position: absolute;
        left: ${x}px;
        top: ${y}px;
        font-size: ${Math.random() * 10 + 8}px;
        --tx: ${tx}px;
        --ty: ${ty}px;
        animation: heartExplode 0.8s ease-out forwards;
        pointer-events: none;
      `;
      el.textContent = '✨';
      this.container.appendChild(el);
      setTimeout(() => el.remove(), 1200);
    }
  },

  heartRain(count = 40) {
    if (!this.container) return;
    for (let i = 0; i < count; i++) {
      const el = document.createElement('div');
      el.style.cssText = `
        position: absolute;
        top: -20px;
        left: ${Math.random() * 100}%;
        font-size: ${Math.random() * 14 + 8}px;
        animation: rainHeart ${Math.random() * 3 + 2}s linear forwards;
        animation-delay: ${Math.random() * 2}s;
        pointer-events: none;
      `;
      el.textContent = ['❤️', '💕', '💖', '💗', '🩷'][Math.floor(Math.random() * 5)];
      this.container.appendChild(el);
      setTimeout(() => el.remove(), 6000);
    }
  },

  starRain(count = 30) {
    if (!this.container) return;
    for (let i = 0; i < count; i++) {
      const el = document.createElement('div');
      el.style.cssText = `
        position: absolute;
        top: -20px;
        left: ${Math.random() * 100}%;
        font-size: ${Math.random() * 14 + 8}px;
        animation: starRain ${Math.random() * 3 + 2}s linear forwards;
        animation-delay: ${Math.random() * 1.5}s;
        pointer-events: none;
      `;
      el.textContent = ['⭐', '✨', '🌟', '💫'][Math.floor(Math.random() * 4)];
      this.container.appendChild(el);
      setTimeout(() => el.remove(), 6000);
    }
  }
};

// === SCROLL REVEAL ===
const ScrollReveal = {
  observer: null,

  init() {
    const options = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    this.observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          // Don't unobserve so re-entry works for some elements
        }
      });
    }, options);

    document.querySelectorAll('.reveal, .reveal-scale, .reveal-left, .reveal-right').forEach(el => {
      this.observer.observe(el);
    });
  }
};

// === FORCE START AT TOP / HOME ===
if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual';
}

function resetToHomeTop() {
  if (window.location.hash) {
    try {
      history.replaceState(null, '', window.location.pathname + window.location.search);
    } catch (e) {}
  }
  window.scrollTo({
    top: 0,
    left: 0,
    behavior: 'instant'
  });
}

// Immediate scroll reset
resetToHomeTop();

window.addEventListener('beforeunload', () => {
  window.scrollTo(0, 0);
});

window.addEventListener('pageshow', () => {
  resetToHomeTop();
});

// === NAVBAR CONTROLLER ===
const NavController = {
  navbar: null,
  items: [],
  sections: [],

  init() {
    this.navbar = document.getElementById('navbar');
    if (!this.navbar) return;

    this.items = this.navbar.querySelectorAll('.nav-item');
    this.sections = document.querySelectorAll('main .section');

    // Force Home as initial active item
    this.setActive('home');

    // Click handlers
    this.items.forEach(item => {
      item.addEventListener('click', () => {
        if (typeof SoundEffects !== 'undefined') SoundEffects.play('click');
        const target = item.dataset.target;
        const section = document.getElementById(target);
        if (section) {
          section.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });

    // Scroll spy
    window.addEventListener('scroll', () => this.updateActive(), { passive: true });
  },

  setActive(targetId) {
    if (!this.items) return;
    this.items.forEach(item => {
      item.classList.toggle('active', item.dataset.target === targetId);
    });
  },

  updateActive() {
    let current = 'home';
    this.sections.forEach(section => {
      const rect = section.getBoundingClientRect();
      if (rect.top <= window.innerHeight / 2) {
        current = section.id;
      }
    });

    this.setActive(current || 'home');
  }
};

// === CARD TILT (3D) ===
const CardTilt = {
  init() {
    document.querySelectorAll('.card-tiltable').forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = (y - centerY) / centerY * -8;
        const rotateY = (x - centerX) / centerX * 8;
        card.style.transform = `perspective(600px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }
};

// === MOUSE FOLLOW SPARKLE ===
const MouseSparkle = {
  lastTime: 0,

  init() {
    document.addEventListener('mousemove', (e) => {
      const now = Date.now();
      if (now - this.lastTime < 150) return;
      this.lastTime = now;

      if (Math.random() > 0.7) {
        this.createSparkle(e.clientX, e.clientY);
      }
    });
  },

  createSparkle(x, y) {
    const el = document.createElement('div');
    el.style.cssText = `
      position: fixed;
      left: ${x}px;
      top: ${y}px;
      font-size: ${Math.random() * 8 + 6}px;
      pointer-events: none;
      z-index: 9999;
      animation: sparkle 0.8s ease-out forwards;
    `;
    el.textContent = ['✨', '⭐', '🌟'][Math.floor(Math.random() * 3)];
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 1000);
  }
};

// === APP INIT ===
document.addEventListener('DOMContentLoaded', () => {
  resetToHomeTop();
  Effects.init();
  Opening.init();
  if (typeof MusicPlayer !== 'undefined') MusicPlayer.init();
  NavController.init();
  ScrollReveal.init();
  CardTilt.init();
  MouseSparkle.init();

  // Initialize all section modules
  if (typeof AboutSection !== 'undefined') AboutSection.init();
  if (typeof NanaManual !== 'undefined') NanaManual.init();
  if (typeof DailySection !== 'undefined') DailySection.init();
  if (typeof PlaylistSection !== 'undefined') PlaylistSection.init();
  if (typeof ReasonsSection !== 'undefined') ReasonsSection.init();
  if (typeof LettersSection !== 'undefined') LettersSection.init();
  if (typeof BookSection !== 'undefined') BookSection.init();
  if (typeof GashaponSection !== 'undefined') GashaponSection.init();
  if (typeof EasterEggs !== 'undefined') EasterEggs.init();

  // ── Home Day Counter ──
  const relationshipStart = new Date('2021-09-29'); // Tanggal jadian (1.795 hari)
  const today = new Date();
  const diffTime = Math.abs(today - relationshipStart);
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
  const endVal = diffDays > 0 ? diffDays : 1795;

  const counterEl = document.getElementById('day-counter');
  if (counterEl) {
    const duration = 2000; // 2 seconds
    const startVal = 0;
    let startTime = null;

    function easeOutCubic(x) {
      return 1 - Math.pow(1 - x, 3);
    }

    function animateCount(timestamp) {
      if (!startTime) startTime = timestamp;
      const progressTime = timestamp - startTime;
      const progressPercent = Math.min(progressTime / duration, 1);
      
      const easedProgress = easeOutCubic(progressPercent);
      const currentVal = Math.floor(startVal + (endVal - startVal) * easedProgress);
      
      counterEl.textContent = currentVal.toLocaleString('id-ID');

      if (progressPercent < 1) {
        requestAnimationFrame(animateCount);
      } else {
        counterEl.textContent = endVal.toLocaleString('id-ID');
      }
    }

    counterEl.textContent = '0';
    requestAnimationFrame(animateCount);
  }
});

window.addEventListener('load', () => {
  resetToHomeTop();
});

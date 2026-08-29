/* ═══════════════════════════════════════════
   🎀 Easter Eggs
   Hidden surprises throughout the website
   ═══════════════════════════════════════════ */

const EasterEggs = {
  catClickCount: 0,
  discovered: [],

  init() {
    this.discovered = StorageManager.getEasterEggs();
    this.bindKeyboard();
    this.bindMoon();
    this.bindLogo();
    this.bindFooterCat();
  },

  trigger(type) {
    switch (type) {
      case 'cat_click':
        this.onCatClick5();
        break;
      case 'moon':
        this.onMoonClick();
        break;
      case 'heart_rain':
        this.onHeartRain();
        break;
      case 'logo_double':
        this.onLogoDouble();
        break;
    }
  },

  showMessage(msg) {
    if (typeof SoundEffects !== 'undefined') SoundEffects.play('chime');
    const toast = document.createElement('div');
    toast.style.cssText = `
      position: fixed;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%) scale(0);
      background: rgba(255, 255, 255, 0.95);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      border-radius: 24px;
      padding: 32px 48px;
      text-align: center;
      z-index: 4000;
      box-shadow: 0 16px 48px rgba(139, 94, 60, 0.2);
      font-family: var(--font-heading);
      font-size: 1.2rem;
      color: var(--coklat-kopi);
      transition: all 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55);
      max-width: 90%;
    `;
    toast.textContent = msg;
    document.body.appendChild(toast);

    setTimeout(() => {
      toast.style.transform = 'translate(-50%, -50%) scale(1)';
    }, 50);

    setTimeout(() => {
      toast.style.transform = 'translate(-50%, -50%) scale(0)';
      toast.style.opacity = '0';
      setTimeout(() => toast.remove(), 500);
    }, 3000);
  },

  markDiscovered(eggId) {
    StorageManager.addEasterEgg(eggId);
    this.discovered.push(eggId);
  },

  // Easter Egg 1: Click cat 5 times
  onCatClick5() {
    if (!this.discovered.includes('cat5')) {
      this.markDiscovered('cat5');
    }
    this.showMessage('Meong! 🐱 Kamu nemu rahasia! Kucing-kucing sayang kamu~ 😻');
    Effects.hearts(20);

    // Spawn many cats
    for (let i = 0; i < 8; i++) {
      setTimeout(() => {
        const cat = document.createElement('div');
        cat.style.cssText = `
          position: fixed;
          top: ${Math.random() * 80 + 10}%;
          left: ${Math.random() * 80 + 10}%;
          font-size: ${Math.random() * 20 + 20}px;
          z-index: 3500;
          animation: bounceIn 0.5s ease both, float 2s ease-in-out infinite;
          animation-delay: ${i * 0.1}s;
          pointer-events: none;
        `;
        cat.textContent = ['🐱', '😺', '😸', '😻', '🙀', '😹', '😽', '🐈'][i];
        document.body.appendChild(cat);
        setTimeout(() => cat.remove(), 4000);
      }, i * 200);
    }
  },

  // Easter Egg 2: Click moon → star rain
  bindMoon() {
    // Create a subtle moon element
    const moon = document.createElement('div');
    moon.id = 'easter-moon';
    moon.textContent = '🌙';
    moon.style.cssText = `
      position: fixed;
      top: 20px;
      left: 20px;
      font-size: 1.5rem;
      cursor: pointer;
      z-index: 100;
      opacity: 0.4;
      transition: all 0.3s ease;
    `;
    moon.addEventListener('mouseenter', () => { moon.style.opacity = '0.8'; moon.style.transform = 'scale(1.2)'; });
    moon.addEventListener('mouseleave', () => { moon.style.opacity = '0.4'; moon.style.transform = ''; });
    moon.addEventListener('click', () => this.onMoonClick());
    document.body.appendChild(moon);
  },

  onMoonClick() {
    if (!this.discovered.includes('moon')) {
      this.markDiscovered('moon');
      this.showMessage('✨ Bintang-bintang turun buat kamu! ✨');
    }
    Effects.starRain(40);
  },

  // Easter Egg 3: Keyboard shortcut → heart rain
  bindKeyboard() {
    const konamiLove = ['l', 'o', 'v', 'e'];
    let konamiIndex = 0;

    document.addEventListener('keydown', (e) => {
      // Type "love" for heart rain
      if (e.key.toLowerCase() === konamiLove[konamiIndex]) {
        konamiIndex++;
        if (konamiIndex === konamiLove.length) {
          konamiIndex = 0;
          this.onHeartRain();
        }
      } else {
        konamiIndex = 0;
      }

      // Press 's' for sparkle burst
      if (e.key === 's' && !e.ctrlKey && !e.metaKey &&
          document.activeElement.tagName !== 'INPUT' &&
          document.activeElement.tagName !== 'TEXTAREA') {
        // Small sparkle at random position
        Effects.sparkles(
          Math.random() * window.innerWidth,
          Math.random() * window.innerHeight,
          5
        );
      }
    });
  },

  onHeartRain() {
    if (!this.discovered.includes('heart_rain')) {
      this.markDiscovered('heart_rain');
      this.showMessage('💕 Hujan hati! Karena kamu layak dicintai~ 💕');
    }
    Effects.heartRain(50);
  },

  // Easter Egg 4: Double click footer/hero area
  bindLogo() {
    const hero = document.getElementById('home');
    if (hero) {
      hero.addEventListener('dblclick', () => this.onLogoDouble());
    }
  },

  onLogoDouble() {
    if (!this.discovered.includes('logo_double')) {
      this.markDiscovered('logo_double');
    }
    this.showMessage('🐱🌷 Kucing special muncul bawa bunga buat kamu! 🌷🐱');

    // Cat with flower animation
    const cat = document.createElement('div');
    cat.style.cssText = `
      position: fixed;
      bottom: 50%;
      left: 50%;
      transform: translate(-50%, 50%) scale(0);
      font-size: 4rem;
      z-index: 3500;
      text-align: center;
      transition: all 0.8s cubic-bezier(0.68, -0.55, 0.265, 1.55);
    `;
    cat.innerHTML = '🐱<br><span style="font-size:2rem;">🌷🌸🌺</span>';
    document.body.appendChild(cat);

    setTimeout(() => {
      cat.style.transform = 'translate(-50%, 50%) scale(1)';
    }, 100);

    Effects.confetti(40);

    setTimeout(() => {
      cat.style.transform = 'translate(-50%, 50%) scale(0)';
      cat.style.opacity = '0';
      setTimeout(() => cat.remove(), 800);
    }, 4000);
  },

  // Footer cat interaction
  bindFooterCat() {
    const footerCat = document.getElementById('footer-cat');
    if (footerCat) {
      let clicks = 0;
      footerCat.style.cursor = 'pointer';
      footerCat.addEventListener('click', () => {
        if (typeof SoundEffects !== 'undefined') SoundEffects.play('pop');
        clicks++;
        const faces = ['😺', '😸', '😹', '😻', '🙀', '😽', '😿', '😾', '🐱'];
        footerCat.textContent = faces[clicks % faces.length];
        Effects.sparkles(
          footerCat.getBoundingClientRect().left + footerCat.offsetWidth / 2,
          footerCat.getBoundingClientRect().top,
          4
        );
      });
    }
  }
};

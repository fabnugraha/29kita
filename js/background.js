/* ═══════════════════════════════════════════
   🎀 Background Animations
   Spawns floating particles: stars, hearts,
   paw prints, flowers, clouds, leaves, cats
   ═══════════════════════════════════════════ */

const BgAnimations = {
  layer: null,
  catClickCount: 0,
  intervalIds: [],

  init() {
    this.layer = document.getElementById('bg-layer');
    if (!this.layer) return;
    this.spawnInitialParticles();
    this.startIntervals();
  },

  spawnInitialParticles() {
    // Spawn static twinkling stars
    for (let i = 0; i < 25; i++) {
      this.createStar();
    }
    // A few floating clouds
    for (let i = 0; i < 3; i++) {
      setTimeout(() => this.createCloud(), i * 8000);
    }
  },

  startIntervals() {
    // Hearts floating up
    this.intervalIds.push(setInterval(() => this.createHeart(), 4000));
    // Paw prints appearing
    this.intervalIds.push(setInterval(() => this.createPawPrint(), 6000));
    // Leaves falling
    this.intervalIds.push(setInterval(() => this.createLeaf(), 7000));
    // Flowers
    this.intervalIds.push(setInterval(() => this.createFlower(), 9000));
    // Clouds
    this.intervalIds.push(setInterval(() => this.createCloud(), 20000));
    // Walking cat (random)
    this.scheduleWalkingCat();
    // Peeking cat
    this.schedulePeekingCat();
  },

  rand(min, max) {
    return Math.random() * (max - min) + min;
  },

  createElement(tag, className, styles, content) {
    const el = document.createElement(tag);
    el.className = `particle ${className}`;
    Object.assign(el.style, styles);
    if (content) el.textContent = content;
    return el;
  },

  createStar() {
    const size = this.rand(3, 6);
    const el = this.createElement('div', 'star', {
      width: size + 'px',
      height: size + 'px',
      borderRadius: '50%',
      background: 'rgba(232, 168, 84, 0.4)',
      left: this.rand(0, 100) + '%',
      top: this.rand(0, 100) + '%',
      animation: `starTwinkle ${this.rand(2, 5)}s ease-in-out infinite`,
      animationDelay: this.rand(0, 3) + 's',
    });
    this.layer.appendChild(el);
  },

  createHeart() {
    const el = this.createElement('div', 'heart', {
      left: this.rand(5, 95) + '%',
      bottom: '-20px',
      fontSize: this.rand(10, 18) + 'px',
      animation: `heartFloat ${this.rand(6, 12)}s linear forwards`,
    }, '♡');
    el.style.color = `hsl(${this.rand(0, 30)}, 80%, 75%)`;
    this.layer.appendChild(el);
    setTimeout(() => el.remove(), 13000);
  },

  createPawPrint() {
    const el = this.createElement('div', 'paw', {
      left: this.rand(5, 95) + '%',
      top: this.rand(10, 90) + '%',
      fontSize: this.rand(12, 20) + 'px',
      animation: `pawPrint ${this.rand(3, 5)}s ease forwards`,
      transform: `rotate(${this.rand(-30, 30)}deg)`,
    }, '🐾');
    this.layer.appendChild(el);
    setTimeout(() => el.remove(), 6000);
  },

  createLeaf() {
    const leaves = ['🍂', '🍃', '🌿'];
    const el = this.createElement('div', 'leaf', {
      left: this.rand(0, 100) + '%',
      top: '-20px',
      fontSize: this.rand(12, 20) + 'px',
      animation: `leafFall ${this.rand(8, 15)}s linear forwards`,
    }, leaves[Math.floor(Math.random() * leaves.length)]);
    this.layer.appendChild(el);
    setTimeout(() => el.remove(), 16000);
  },

  createFlower() {
    const flowers = ['🌸', '🌺', '🌼', '💮', '🌷'];
    const el = this.createElement('div', 'flower', {
      left: this.rand(5, 95) + '%',
      top: this.rand(10, 90) + '%',
      fontSize: this.rand(10, 16) + 'px',
      animation: `flowerSpin ${this.rand(5, 10)}s ease-in-out forwards`,
    }, flowers[Math.floor(Math.random() * flowers.length)]);
    this.layer.appendChild(el);
    setTimeout(() => el.remove(), 11000);
  },

  createCloud() {
    const el = this.createElement('div', 'cloud', {
      top: this.rand(5, 30) + '%',
      left: '-200px',
      fontSize: this.rand(30, 50) + 'px',
      animation: `cloudFloat ${this.rand(30, 60)}s linear forwards`,
    }, '☁️');
    this.layer.appendChild(el);
    setTimeout(() => el.remove(), 65000);
  },

  scheduleWalkingCat() {
    const delay = this.rand(15000, 40000);
    setTimeout(() => {
      this.createWalkingCat();
      this.scheduleWalkingCat();
    }, delay);
  },

  createWalkingCat() {
    const cats = ['🐱', '🐈', '😺', '😸'];
    const cat = document.createElement('div');
    cat.className = 'walking-cat';
    cat.textContent = cats[Math.floor(Math.random() * cats.length)];
    const goRight = Math.random() > 0.5;
    cat.style.animation = `${goRight ? 'catWalk' : 'catWalkFlip'} ${this.rand(8, 15)}s linear forwards`;
    if (!goRight) cat.style.transform = 'scaleX(-1)';
    cat.style.pointerEvents = 'auto';
    cat.style.cursor = 'pointer';

    cat.addEventListener('click', () => {
      if (typeof SoundEffects !== 'undefined') SoundEffects.play('pop');
      this.catClickCount++;
      cat.style.animation = 'none';
      cat.textContent = '😻';
      setTimeout(() => cat.remove(), 1000);

      if (this.catClickCount >= 5) {
        this.catClickCount = 0;
        this.triggerEasterEgg('cat_click');
      }
    });

    document.body.appendChild(cat);
    setTimeout(() => { if (cat.parentNode) cat.remove(); }, 16000);
  },

  schedulePeekingCat() {
    const delay = this.rand(20000, 50000);
    setTimeout(() => {
      this.createPeekingCat();
      this.schedulePeekingCat();
    }, delay);
  },

  createPeekingCat() {
    const cat = document.createElement('div');
    cat.className = 'peeking-cat';
    cat.textContent = '🐱';
    cat.style.left = this.rand(10, 80) + '%';

    cat.addEventListener('click', () => {
      if (typeof SoundEffects !== 'undefined') SoundEffects.play('pop');
      cat.textContent = '😻';
      this.catClickCount++;
      if (this.catClickCount >= 5) {
        this.catClickCount = 0;
        this.triggerEasterEgg('cat_click');
      }
    });

    document.body.appendChild(cat);
    setTimeout(() => cat.classList.add('peek'), 100);

    // Actions: sleep, yawn, or just peek
    const action = Math.random();
    if (action < 0.3) {
      // Yawn
      setTimeout(() => { cat.textContent = '🙀'; }, 2000);
      setTimeout(() => { cat.textContent = '😺'; }, 3000);
    } else if (action < 0.6) {
      // Sleep
      setTimeout(() => { cat.textContent = '😴'; }, 1500);
    }

    setTimeout(() => {
      cat.classList.remove('peek');
      setTimeout(() => cat.remove(), 1000);
    }, this.rand(4000, 7000));
  },

  triggerEasterEgg(type) {
    if (typeof EasterEggs !== 'undefined' && EasterEggs.trigger) {
      EasterEggs.trigger(type);
    }
  }
};

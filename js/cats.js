/* ═══════════════════════════════════════════
   🐱 Section 7: Anak-Anak Sayang
   Cat Photo Album with Card Carousel & Lightbox
   ═══════════════════════════════════════════ */

const CatsSection = {
  // ── DATA KUCING ──
  cats: [
    {
      photos: [
        'images/cats/mollie/1.jpg',
        'images/cats/mollie/2.jpg',
        'images/cats/mollie/3.jpg',
        'images/cats/mollie/4.jpg',
        'images/cats/mollie/5.jpg'
      ],
      name: 'Mollie',
      desc: 'Deskripsi tentang Mollie...'
    },
    {
      photos: [
        'images/cats/mowwie/1.jpg',
        'images/cats/mowwie/2.jpg',
        'images/cats/mowwie/3.jpg'
      ],
      name: 'Mowwie',
      desc: 'Deskripsi tentang Mowwie...'
    },
    {
      photos: [
        'images/cats/moccie/1.jpg',
        'images/cats/moccie/2.jpg',
        'images/cats/moccie/3.jpg'
      ],
      name: 'Moccie',
      desc: 'Deskripsi tentang Moccie...'
    },
    {
      photos: [
        'images/cats/moffie/1.jpg',
        'images/cats/moffie/2.jpg',
        'images/cats/moffie/3.jpg'
      ],
      name: 'Moffie',
      desc: 'Deskripsi tentang Moffie...'
    },
    {
      photos: [
        'images/cats/beti/1.jpg',
        'images/cats/beti/2.jpg',
        'images/cats/beti/3.jpg'
      ],
      name: 'Beti',
      desc: 'Deskripsi tentang Beti...'
    },
    {
      photos: [
        'images/cats/miko/1.jpg',
        'images/cats/miko/2.jpg',
        'images/cats/miko/3.jpg'
      ],
      name: 'Miko',
      desc: 'Deskripsi tentang Miko...'
    },
    {
      photos: [
        'images/cats/milo/1.jpg',
        'images/cats/milo/2.jpg',
        'images/cats/milo/3.jpg'
      ],
      name: 'Milo',
      desc: 'Deskripsi tentang Milo...'
    }
  ],

  // Carousel & Card states
  currentCatIdx: -1,
  currentPhotoIdx: 0,
  isAnimating: false,

  init() {
    // Initialize currentCardPhotoIdx for each cat
    this.cats.forEach(cat => {
      cat.currentCardPhotoIdx = 0;
    });

    this.renderGrid();
    this.initLightbox();
  },

  renderGrid() {
    const grid = document.getElementById('cats-grid');
    if (!grid) return;
    grid.innerHTML = '';

    const decos = ['🐾', '🤎', '🐟', '🧶', '🌸', '✨', '🐾'];
    const rotations = [-2, 1.5, -1, 2, -1.5, 1, -2.5];

    this.cats.forEach((cat, idx) => {
      const card = document.createElement('div');
      card.className = 'cat-card reveal-scale';
      card.style.setProperty('--card-rotate', rotations[idx % rotations.length] + 'deg');
      card.classList.add('delay-' + ((idx % 5) + 1));

      const decoEmoji = decos[idx % decos.length];
      const photoCount = cat.photos.length;
      const currentPhoto = cat.photos[cat.currentCardPhotoIdx] || '';

      let dotsHtml = '';
      if (photoCount > 1) {
        dotsHtml = `
          <div class="cat-card-dots" id="cat-card-dots-${idx}">
            ${cat.photos.map((_, pIdx) => `<span class="cat-card-dot ${pIdx === cat.currentCardPhotoIdx ? 'active' : ''}" data-cat="${idx}" data-p="${pIdx}"></span>`).join('')}
          </div>
          <button class="cat-card-nav cat-card-prev" data-cat="${idx}" title="Foto Sebelumnya">‹</button>
          <button class="cat-card-nav cat-card-next" data-cat="${idx}" title="Foto Berikutnya">›</button>
        `;
      }

      card.innerHTML = `
        <div class="cat-card-tape"></div>
        <div class="cat-card-deco">${decoEmoji}</div>
        <div class="cat-photo-frame" data-idx="${idx}">
          <img src="${currentPhoto}" alt="${cat.name}" class="cat-photo-img" id="cat-card-img-${idx}" onerror="this.closest('.cat-photo-frame').classList.add('no-photo')" />
          <div class="cat-photo-placeholder">
            <span class="placeholder-icon">🐱</span>
            <span class="placeholder-text">Foto ${cat.name}</span>
          </div>
          <div class="cat-photo-hover-overlay">
            <span>Perbesar 🔍</span>
          </div>
          ${photoCount > 1 ? `<div class="cat-photo-count" id="cat-card-count-${idx}">${cat.currentCardPhotoIdx + 1}/${photoCount} 📷</div>` : ''}
          ${dotsHtml}
        </div>
        <div class="cat-info">
          <h4 class="cat-name">${cat.name}</h4>
          <p class="cat-desc">${cat.desc}</p>
        </div>
        <div class="cat-card-paw">🐾</div>
      `;

      const frame = card.querySelector('.cat-photo-frame');
      const prevBtn = card.querySelector('.cat-card-prev');
      const nextBtn = card.querySelector('.cat-card-next');
      const dots = card.querySelectorAll('.cat-card-dot');

      // Click to open lightbox
      frame.addEventListener('click', (e) => {
        if (e.target.closest('.cat-card-nav') || e.target.closest('.cat-card-dot')) return;
        this.openLightbox(idx, cat.currentCardPhotoIdx);
      });

      // Mini slide controls on card
      if (prevBtn) {
        prevBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          this.slideCardPhoto(idx, -1);
        });
      }
      if (nextBtn) {
        nextBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          this.slideCardPhoto(idx, 1);
        });
      }
      dots.forEach(dot => {
        dot.addEventListener('click', (e) => {
          e.stopPropagation();
          const pIdx = parseInt(dot.dataset.p, 10);
          this.setCardPhoto(idx, pIdx);
        });
      });

      // Touch swipe support on card
      let touchStartX = 0;
      frame.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
      }, { passive: true });
      frame.addEventListener('touchend', (e) => {
        const diff = touchStartX - e.changedTouches[0].screenX;
        if (Math.abs(diff) > 40) {
          if (diff > 0) this.slideCardPhoto(idx, 1);
          else this.slideCardPhoto(idx, -1);
        }
      }, { passive: true });

      grid.appendChild(card);
    });
  },

  slideCardPhoto(catIdx, delta) {
    const cat = this.cats[catIdx];
    if (!cat || cat.photos.length <= 1) return;

    let newIdx = cat.currentCardPhotoIdx + delta;
    if (newIdx < 0) newIdx = cat.photos.length - 1;
    if (newIdx >= cat.photos.length) newIdx = 0;

    this.setCardPhoto(catIdx, newIdx);
  },

  setCardPhoto(catIdx, photoIdx) {
    const cat = this.cats[catIdx];
    if (!cat || photoIdx < 0 || photoIdx >= cat.photos.length) return;

    cat.currentCardPhotoIdx = photoIdx;

    const img = document.getElementById(`cat-card-img-${catIdx}`);
    const countEl = document.getElementById(`cat-card-count-${catIdx}`);
    const dotsContainer = document.getElementById(`cat-card-dots-${catIdx}`);

    if (img) {
      img.classList.add('card-img-swap');
      setTimeout(() => {
        img.src = cat.photos[photoIdx];
        img.classList.remove('card-img-swap');
      }, 150);
    }

    if (countEl) {
      countEl.textContent = `${photoIdx + 1}/${cat.photos.length} 📷`;
    }

    if (dotsContainer) {
      dotsContainer.querySelectorAll('.cat-card-dot').forEach((dot, i) => {
        dot.classList.toggle('active', i === photoIdx);
      });
    }

    if (typeof SoundEffects !== 'undefined') {
      SoundEffects.play('paper');
    }
  },

  initLightbox() {
    const overlay = document.getElementById('cat-lightbox');
    const closeBtn = document.getElementById('cat-lightbox-close');
    const prevBtn = document.getElementById('cat-lb-prev');
    const nextBtn = document.getElementById('cat-lb-next');
    if (!overlay) return;

    closeBtn.addEventListener('click', () => this.closeLightbox());

    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) this.closeLightbox();
    });

    prevBtn.addEventListener('click', () => this.prevPhoto());
    nextBtn.addEventListener('click', () => this.nextPhoto());

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
      if (!overlay.classList.contains('active')) return;
      if (e.key === 'Escape') this.closeLightbox();
      if (e.key === 'ArrowLeft') this.prevPhoto();
      if (e.key === 'ArrowRight') this.nextPhoto();
    });

    // Swipe support for mobile lightbox
    let touchStartX = 0;
    const content = document.querySelector('.cat-lightbox-content');
    if (content) {
      content.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
      }, { passive: true });
      content.addEventListener('touchend', (e) => {
        const diff = touchStartX - e.changedTouches[0].screenX;
        if (Math.abs(diff) > 50) {
          if (diff > 0) this.nextPhoto();
          else this.prevPhoto();
        }
      }, { passive: true });
    }
  },

  openLightbox(catIdx, photoIdx = 0) {
    const cat = this.cats[catIdx];
    if (!cat || cat.photos.length === 0) return;

    this.currentCatIdx = catIdx;
    this.currentPhotoIdx = photoIdx;

    const overlay = document.getElementById('cat-lightbox');
    const nameEl = document.getElementById('cat-lightbox-name');
    const descEl = document.getElementById('cat-lightbox-desc');

    nameEl.textContent = cat.name;
    descEl.textContent = cat.desc;

    this.renderThumbnails();
    this.showPhoto(photoIdx, 'none');

    overlay.classList.add('active');
    document.body.style.overflow = 'hidden';

    if (typeof Effects !== 'undefined') Effects.hearts(6);
    if (typeof SoundEffects !== 'undefined') SoundEffects.play('pop');
  },

  closeLightbox() {
    const overlay = document.getElementById('cat-lightbox');
    overlay.classList.remove('active');
    document.body.style.overflow = '';
    this.currentCatIdx = -1;

    if (typeof SoundEffects !== 'undefined') SoundEffects.play('paper');
  },

  showPhoto(idx, direction) {
    const cat = this.cats[this.currentCatIdx];
    if (!cat) return;

    const total = cat.photos.length;
    if (idx < 0 || idx >= total) return;

    const mainImg = document.getElementById('cat-lightbox-img');
    const counter = document.getElementById('cat-lb-counter');
    const prevBtn = document.getElementById('cat-lb-prev');
    const nextBtn = document.getElementById('cat-lb-next');

    // Update cat's card photo index to sync with lightbox selection
    cat.currentCardPhotoIdx = idx;
    this.setCardPhoto(this.currentCatIdx, idx);

    // Animate slide transition
    if (direction !== 'none' && !this.isAnimating) {
      this.isAnimating = true;
      const slideOut = direction === 'next' ? 'slide-out-left' : 'slide-out-right';
      const slideIn = direction === 'next' ? 'slide-in-right' : 'slide-in-left';

      mainImg.classList.add(slideOut);

      setTimeout(() => {
        mainImg.src = cat.photos[idx];
        mainImg.alt = `${cat.name} - Foto ${idx + 1}`;
        mainImg.classList.remove(slideOut);
        mainImg.classList.add(slideIn);

        setTimeout(() => {
          mainImg.classList.remove(slideIn);
          this.isAnimating = false;
        }, 300);
      }, 200);
    } else {
      mainImg.src = cat.photos[idx];
      mainImg.alt = `${cat.name} - Foto ${idx + 1}`;
    }

    this.currentPhotoIdx = idx;
    counter.textContent = `${idx + 1} / ${total}`;

    // Update nav button states
    prevBtn.classList.toggle('disabled', idx === 0);
    nextBtn.classList.toggle('disabled', idx === total - 1);

    // Update thumbnail highlights
    document.querySelectorAll('.cat-lb-thumb').forEach((t, i) => {
      t.classList.toggle('active', i === idx);
    });
  },

  prevPhoto() {
    if (this.isAnimating) return;
    if (this.currentPhotoIdx > 0) {
      this.showPhoto(this.currentPhotoIdx - 1, 'prev');
      if (typeof SoundEffects !== 'undefined') SoundEffects.play('paper');
    }
  },

  nextPhoto() {
    if (this.isAnimating) return;
    const cat = this.cats[this.currentCatIdx];
    if (!cat) return;
    if (this.currentPhotoIdx < cat.photos.length - 1) {
      this.showPhoto(this.currentPhotoIdx + 1, 'next');
      if (typeof SoundEffects !== 'undefined') SoundEffects.play('paper');
    }
  },

  renderThumbnails() {
    const cat = this.cats[this.currentCatIdx];
    const strip = document.getElementById('cat-lb-thumbs');
    if (!cat || !strip) return;
    strip.innerHTML = '';

    cat.photos.forEach((photo, i) => {
      const thumb = document.createElement('div');
      thumb.className = `cat-lb-thumb ${i === this.currentPhotoIdx ? 'active' : ''}`;
      thumb.innerHTML = `<img src="${photo}" alt="${cat.name} ${i + 1}" onerror="this.style.display='none'; this.parentElement.classList.add('no-thumb')" />`;
      thumb.addEventListener('click', () => {
        if (this.isAnimating || i === this.currentPhotoIdx) return;
        const dir = i > this.currentPhotoIdx ? 'next' : 'prev';
        this.showPhoto(i, dir);
      });
      strip.appendChild(thumb);
    });
  }
};

/* ═══════════════════════════════════════════
   🎀 Section 2: Hal yang Disukai Sayang
   Card grid with pop-up animation
   ═══════════════════════════════════════════ */

const LikesSection = {
  likes: [
    { emoji: '🍫', name: 'Coklat', desc: 'Semanis kamu, Sayang! Apalagi kalau coklat susu~ 🤤' },
    { emoji: '🐱', name: 'Kucing', desc: 'Gemes kayak kamu! Tapi kamu lebih gemes sih 😻' },
    { emoji: '🎵', name: 'Musik', desc: 'Playlist kita selalu bikin mood bagus~ 🎧' },
    { emoji: '🍜', name: 'Mie', desc: 'Comfort food yang selalu jadi andalan! 🍥' },
    { emoji: '🌧️', name: 'Hujan', desc: 'Rebahan + hujan + kamu = sempurna ☔' },
    { emoji: '📷', name: 'Foto', desc: 'Setiap momen sama kamu layak diabadikan 📸' },
    { emoji: '🎬', name: 'Film', desc: 'Marathon film bareng itu momen terbaik! 🍿' },
    { emoji: '🎮', name: 'Game', desc: 'Partner gaming terfavorit sedunia! 🕹️' },
    { emoji: '☁️', name: 'Tidur', desc: 'Mimpi indah ya, Sayang~ Aku jaga dari sini 💤' },
    { emoji: '☕', name: 'Kopi', desc: 'Secangkir latte di pagi hari itu healing banget ✨' },
    { emoji: '🧸', name: 'Boneka', desc: 'Koleksi bonekamu lucu-lucu semua! 🧡' },
    { emoji: '🌸', name: 'Bunga', desc: 'Cantik kayak kamu, tapi kamu lebih cantik 🌷' },
  ],

  popup: null,
  popupEmoji: null,
  popupText: null,
  overlay: null,

  init() {
    const grid = document.getElementById('likes-grid');
    this.popup = document.getElementById('like-popup');
    this.popupEmoji = document.getElementById('popup-emoji');
    this.popupText = document.getElementById('popup-text');

    if (!grid) return;

    this.likes.forEach((item, i) => {
      const card = document.createElement('div');
      card.className = 'like-card reveal-scale';
      card.style.transitionDelay = `${i * 0.05}s`;
      card.innerHTML = `
        <span class="like-emoji">${item.emoji}</span>
        <span class="like-name">${item.name}</span>
      `;
      card.addEventListener('click', () => this.showPopup(item));
      grid.appendChild(card);
    });

    // Re-observe new elements
    setTimeout(() => ScrollReveal.init(), 100);

    // Click outside to close popup
    document.addEventListener('click', (e) => {
      if (this.popup && this.popup.classList.contains('active') &&
          !this.popup.contains(e.target) &&
          !e.target.closest('.like-card')) {
        this.closePopup();
      }
    });
  },

  showPopup(item) {
    if (!this.popup) return;
    this.popupEmoji.textContent = item.emoji;
    this.popupText.textContent = item.desc;
    this.popup.classList.add('active');
    Effects.sparkles(window.innerWidth / 2, window.innerHeight / 2, 6);
    if (typeof SoundEffects !== 'undefined') SoundEffects.play('pop');
  },

  closePopup() {
    if (this.popup) this.popup.classList.remove('active');
    if (typeof SoundEffects !== 'undefined') SoundEffects.play('click');
  }
};

// Global close function
function closeLikePopup() {
  LikesSection.closePopup();
}

/* ═══════════════════════════════════════════
   🎀 Section 5: 100 Alasan Aku Sayang Kamu
   Random reason card machine with collection
   ═══════════════════════════════════════════ */

const ReasonsSection = {
  reasons: [
    "Senyummu selalu punya cara sendiri untuk membuat hariku lebih baik.",
    "Kamu selalu berhasil membuat aku bahagia dengan hal-hal sederhana.",
    "Kamu selalu menjadi dirimu sendiri dan itu yang membuatmu istimewa.",
    "Kamu selalu berusaha memahami aku meskipun terkadang sulit.",
    "Kamu membuat hal kecil terasa menjadi sesuatu yang berharga.",
    "Kamu selalu punya cara untuk membuat aku tertawa.",
    "Bersamamu aku bisa menjadi diri sendiri tanpa takut dihakimi.",
    "Kamu selalu mendengarkan cerita kecil maupun besar tentang hariku.",
    "Kamu peduli dengan hal-hal kecil yang bahkan orang lain tidak sadar.",
    "Kehadiranmu membuat hidupku terasa lebih berwarna.",
    "Kamu selalu memberi semangat ketika aku sedang lelah.",
    "Kamu selalu ada saat aku membutuhkan seseorang untuk bercerita.",
    "Caramu memperlakukan aku membuatku merasa sangat spesial.",
    "Kamu selalu membuat aku merasa dihargai.",
    "Senyummu adalah salah satu hal favoritku.",
    "Kamu adalah tempat ternyaman untuk aku pulang.",
    "Kamu membuatku percaya bahwa cinta yang tulus itu nyata.",
    "Kamu selalu menemani aku melewati banyak hal.",
    "Kamu menerima kekuranganku tanpa banyak mengeluh.",
    "Kamu tidak pernah memaksaku menjadi orang lain.",
    "Tatapanmu selalu berhasil membuat aku salah tingkah.",
    "Suaramu selalu menjadi suara yang ingin aku dengar.",
    "Cara kamu berbicara selalu membuat aku merasa nyaman.",
    "Hatimu yang baik membuat aku semakin sayang.",
    "Kamu selalu menjaga perasaanku.",
    "Kamu membuat aku merasa menjadi orang paling beruntung.",
    "Kamu adalah alasan aku sering tersenyum sendiri.",
    "Kamu membuat kenangan sederhana menjadi luar biasa.",
    "Kamu punya tempat spesial yang tidak bisa digantikan siapa pun.",
    "Cerita tentang kamu selalu menjadi cerita favoritku.",
    "Kamu selalu membuat suasana menjadi lebih menyenangkan.",
    "Kamu sabar menghadapi tingkah kecilku.",
    "Kamu selalu memilih untuk tetap bertahan bersamaku.",
    "Kamu membuat aku ingin menjadi versi terbaik dari diriku.",
    "Kamu adalah kebahagiaan kecil yang selalu aku syukuri.",
    "Kamu membuat aku merasa aman dan tenang.",
    "Kamu tahu cara terbaik untuk menghiburku.",
    "Kamu adalah orang yang paling sering aku rindukan.",
    "Waktu bersamamu selalu terasa terlalu cepat.",
    "Dari banyaknya orang, kamu tetap menjadi favoritku.",
    "Kamu punya cara unik untuk membuat aku bahagia.",
    "Kamu membuat aku percaya pada keajaiban kecil dalam hidup.",
    "Kamu membuat hari biasa terasa lebih istimewa.",
    "Kamu adalah bagian terbaik dari perjalanan hidupku.",
    "Kamu selalu membuat aku merasa dicintai.",
    "Kamu membuat masalah terasa lebih ringan.",
    "Perhatian kecil darimu selalu berarti besar.",
    "Kamu bukan hanya pasangan, tapi juga sahabat terbaikku.",
    "Kamu selalu menjadi alasan aku tersenyum.",
    "Kamu adalah rumah ternyaman untuk hatiku.",
    "Kamu tetap sabar meskipun aku kadang menyebalkan.",
    "Kamu membuat aku merasa sangat beruntung memilikimu.",
    "Kamu selalu membawa energi positif dalam hidupku.",
    "Kamu membuat aku semangat menjalani hari.",
    "Kamu memberikan warna baru dalam hidupku.",
    "Tidak ada yang bisa menggantikan posisi kamu di hatiku.",
    "Kamu membuat aku merasa cukup tanpa harus mencari yang lain.",
    "Kamu tahu kapan aku butuh ditemani.",
    "Cara kamu menunjukkan kasih sayang selalu membuatku bahagia.",
    "Kamu menerima aku dengan segala kekuranganku.",
    "Kamu adalah orang pertama yang ingin aku ceritakan sesuatu.",
    "Kamu selalu berhasil membuat aku kangen.",
    "Melihat namamu saja sudah bisa membuatku tersenyum.",
    "Pesan kecil darimu bisa memperbaiki hariku.",
    "Kamu membuat aku lebih kuat menghadapi banyak hal.",
    "Kamu selalu mencoba memahami perasaanku.",
    "Kehangatan hatimu membuat aku nyaman.",
    "Kamu selalu membuat aku merasa istimewa.",
    "Kamu adalah bagian paling indah dari hariku.",
    "Kamu membuat hidupku terasa lebih lengkap.",
    "Kamu membuat aku punya alasan untuk menunggu hari esok.",
    "Kamu selalu menjadi orang yang ingin aku temui.",
    "Kamu membuat aku bahagia dengan cara yang sederhana.",
    "Kamu selalu menyediakan tempat untukku di hatimu.",
    "Kamu membuat aku merasa tidak sendirian.",
    "Kamu adalah seseorang yang ingin selalu aku perjuangkan.",
    "Setiap momen bersamamu selalu punya cerita indah.",
    "Kamu selalu menjadi alasan aku bersyukur.",
    "Kamu adalah hadiah terindah yang pernah datang dalam hidupku.",
    "Kamu membuat dunia terasa lebih baik.",
    "Kamu adalah orang yang selalu ingin aku jaga.",
    "Kamu bisa membuatku tersenyum bahkan saat aku sedang sedih.",
    "Kamu selalu ada dalam pikiranku.",
    "Kamu membuat hatiku merasa tenang.",
    "Kamu membuat aku merasa pantas untuk dicintai.",
    "Kamu selalu menjadi sumber kebahagiaanku.",
    "Kamu adalah cerita yang tidak ingin aku akhiri.",
    "Kamu membuat setiap hari terasa lebih spesial.",
    "Kamu adalah pilihan yang selalu ingin aku pilih.",
    "Kamu adalah orang yang paling aku sayangi.",
    "Cara kamu mencintaiku selalu terasa berbeda dan istimewa.",
    "Kamu adalah tempat ternyaman untuk berbagi semua cerita.",
    "Kamu selalu berhasil mencuri perhatianku.",
    "Kamu mengajarkanku arti bahagia yang sederhana.",
    "Mengingatmu selalu membuat aku tersenyum.",
    "Kamu membawa warna baru dalam hidupku.",
    "Kamu selalu menjadi seseorang yang aku doakan.",
    "Kamu membuat hatiku merasa pulang.",
    "Dari banyaknya orang di dunia, hatiku tetap memilih kamu.",
    "Kamu adalah kamu, dan itu sudah lebih dari cukup."
  ],

  emojis: ['💕', '❤️', '🥰', '💖', '✨', '🌷', '💝', '🎀', '🦋', '☀️'],
  foundReasons: [],

  init() {
    this.foundReasons = StorageManager.getFoundReasons();
    this.updateProgress();
    this.renderCollection();

    // Click outside to close reasons modal
    const modal = document.getElementById('reasons-modal');
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) {
          closeReasonsModal();
        }
      });
    }

    // Press ESC to close reasons modal
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal && modal.classList.contains('active')) {
        closeReasonsModal();
      }
    });
  },

  getRandomUnfound() {
    const unfound = [];
    for (let i = 0; i < this.reasons.length; i++) {
      if (!this.foundReasons.includes(i)) unfound.push(i);
    }
    if (unfound.length === 0) return -1;
    return unfound[Math.floor(Math.random() * unfound.length)];
  },

  reveal() {
    const index = this.getRandomUnfound();

    if (index === -1) {
      const modal = document.getElementById('reasons-modal');
      const numEl = document.getElementById('popup-reason-number');
      const textEl = document.getElementById('popup-reason-text');
      const emojiEl = document.getElementById('popup-reason-emoji');
      
      if (modal) {
        numEl.textContent = '🎉 SELESAI!';
        textEl.textContent = 'Kamu sudah menemukan semua 100 alasan! Kamu luar biasa, Sayang! 💝';
        emojiEl.textContent = '🏆';
        modal.classList.add('active');
      }
      Effects.confetti(80);
      Effects.hearts(30);
      if (typeof SoundEffects !== 'undefined') SoundEffects.play('success');
      return;
    }

    this.openReason(index, true);
  },

  openReason(index, isNew = false) {
    if (isNew) {
      this.foundReasons = StorageManager.addReason(index);
      this.updateProgress();
      this.renderCollection();
      if (typeof SoundEffects !== 'undefined') SoundEffects.play('chime');
    } else {
      if (typeof SoundEffects !== 'undefined') SoundEffects.play('pop');
    }

    const modal = document.getElementById('reasons-modal');
    const numEl = document.getElementById('popup-reason-number');
    const textEl = document.getElementById('popup-reason-text');
    const emojiEl = document.getElementById('popup-reason-emoji');

    if (!modal) return;

    numEl.textContent = `Alasan #${index + 1}`;
    textEl.textContent = `"${this.reasons[index]}"`;
    emojiEl.textContent = this.emojis[Math.floor(Math.random() * this.emojis.length)];
    modal.classList.add('active');

    setTimeout(() => {
      Effects.confetti(25);
      Effects.hearts(10);
    }, 150);
  },

  updateProgress() {
    const count = this.foundReasons.length;
    const countEl = document.getElementById('reasons-count');
    const fillEl = document.getElementById('reasons-fill');
    if (countEl) countEl.textContent = count;
    if (fillEl) fillEl.style.width = `${(count / 100) * 100}%`;
  },

  renderCollection() {
    const grid = document.getElementById('collection-grid');
    if (!grid) return;
    grid.innerHTML = '';

    for (let i = 0; i < 100; i++) {
      const item = document.createElement('div');
      const isFound = this.foundReasons.includes(i);
      item.className = `collection-item ${isFound ? 'found' : 'locked'}`;
      item.textContent = i + 1;
      item.title = isFound ? this.reasons[i] : 'Klik untuk membuka Alasan ini! 💕';
      
      item.addEventListener('click', () => {
        this.openReason(i, !isFound);
      });
      
      grid.appendChild(item);
    }
  }
};

// Global function
function revealReason() {
  ReasonsSection.reveal();
}

function closeReasonsModal() {
  const modal = document.getElementById('reasons-modal');
  if (modal) modal.classList.remove('active');
  if (typeof SoundEffects !== 'undefined') SoundEffects.play('click');
}

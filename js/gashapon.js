/* ═══════════════════════════════════════════
   🎀 Section 7: Gashapon Machine
   Interactive capsule toy machine with 50 romantic quotes
   ═══════════════════════════════════════════ */

const GashaponSection = {
  isAnimating: false,
  currentItem: null,
  currentTrackIndex: null,

  capsuleColors: [
    '#F4C2C2', '#FFF3B0', '#B5EAD7', '#E8A854', '#D9B99B',
    '#C8A27C', '#F8D7DA', '#FFD6A5', '#CAFFBF', '#BDB2FF',
    '#FFC6FF', '#A0C4FF', '#FDFFB6'
  ],

  messages: [
    { cat: '❤️ Romantis', msg: 'Aku bersyukur semesta mempertemukan kita. 🤍' },
    { cat: '❤️ Romantis', msg: 'Rumah ternyaman buat aku itu kamu.' },
    { cat: '❤️ Romantis', msg: 'Kamu adalah bagian terbaik dari hariku.' },
    { cat: '❤️ Romantis', msg: 'Kalau disuruh memilih lagi, aku tetap pilih kamu.' },
    { cat: '❤️ Romantis', msg: 'Aku sayang kamu, lebih dari yang bisa dijelaskan kata-kata.' },
    { cat: '❤️ Romantis', msg: 'Makasih ya udah hadir di hidup aku.' },
    { cat: '❤️ Romantis', msg: 'Senyum kamu selalu berhasil bikin hariku lebih cerah.' },
    { cat: '❤️ Romantis', msg: 'Aku harap kamu selalu bahagia setiap hari.' },
    { cat: '❤️ Romantis', msg: 'Kamu adalah alasan kenapa aku percaya cinta itu nyata.' },
    { cat: '❤️ Romantis', msg: 'Peluk virtual buat kamu. 🫂' },
    { cat: '❤️ Romantis', msg: 'Jangan pernah ragu, kamu selalu spesial buat aku.' },
    { cat: '❤️ Romantis', msg: 'Aku suka semua hal tentang kamu, bahkan hal-hal kecil yang mungkin kamu nggak sadar.' },
    { cat: '❤️ Romantis', msg: 'Dunia terasa lebih hangat sejak kenal kamu.' },
    { cat: '❤️ Romantis', msg: 'Kamu adalah "selamat pulang" versi aku.' },
    { cat: '❤️ Romantis', msg: 'Semoga kita selalu punya banyak cerita baru.' },
    { cat: '❤️ Romantis', msg: 'Aku bangga punya kamu.' },
    { cat: '❤️ Romantis', msg: 'Kamu adalah doa yang dikabulkan.' },
    { cat: '❤️ Romantis', msg: 'Semoga hari ini memperlakukan kamu dengan baik.' },
    { cat: '❤️ Romantis', msg: 'Aku akan selalu jadi orang yang dukung kamu.' },
    { cat: '❤️ Romantis', msg: 'Kalau lagi capek, ingat ya... ada aku yang selalu nyemangatin kamu.' },
    { cat: '❤️ Romantis', msg: 'Kamu nggak perlu jadi sempurna buat aku sayang.' },
    { cat: '❤️ Romantis', msg: 'Aku suka cara kamu tertawa.' },
    { cat: '❤️ Romantis', msg: 'Aku suka cara kamu peduli sama orang lain.' },
    { cat: '❤️ Romantis', msg: 'Aku suka semua versi diri kamu.' },
    { cat: '❤️ Romantis', msg: 'Aku harap aku selalu jadi alasan kamu tersenyum.' },
    { cat: '❤️ Romantis', msg: 'Terima kasih sudah memilih bertahan bersamaku.' },
    { cat: '❤️ Romantis', msg: 'Kamu adalah kebetulan terindah yang pernah datang.' },
    { cat: '❤️ Romantis', msg: 'Setiap hari sama kamu selalu terasa spesial.' },
    { cat: '❤️ Romantis', msg: 'Aku nggak pernah bosan denger suara kamu.' },
    { cat: '❤️ Romantis', msg: 'Kamu adalah tempat paling nyaman untuk pulang.' },
    { cat: '❤️ Romantis', msg: 'Semoga semua mimpi kamu satu per satu jadi kenyataan.' },
    { cat: '❤️ Romantis', msg: 'Aku ingin selalu ada di setiap cerita bahagia kamu.' },
    { cat: '❤️ Romantis', msg: 'Kamu bikin kata "selamanya" terasa indah.' },
    { cat: '❤️ Romantis', msg: 'Aku jatuh cinta sama kamu, setiap hari.' },
    { cat: '❤️ Romantis', msg: 'Aku harap kita bisa terus tumbuh bersama.' },
    { cat: '❤️ Romantis', msg: 'Jangan lupa ya, ada seseorang yang selalu bangga sama kamu.' },
    { cat: '❤️ Romantis', msg: 'Kamu adalah favoritku, hari ini, besok, dan seterusnya.' },
    { cat: '❤️ Romantis', msg: 'Kalau lagi sedih, ingat aja... kamu sangat dicintai.' },
    { cat: '❤️ Romantis', msg: 'Aku suka semua hal kecil yang bikin kamu jadi diri sendiri.' },
    { cat: '❤️ Romantis', msg: 'Aku harap kamu selalu merasa dicintai.' },
    { cat: '❤️ Romantis', msg: 'Terima kasih sudah menjadi rumah untuk hati aku.' },
    { cat: '❤️ Romantis', msg: 'Kamu adalah ketenangan di tengah ramainya dunia.' },
    { cat: '❤️ Romantis', msg: 'Semoga aku selalu bisa jadi alasan kamu merasa aman.' },
    { cat: '❤️ Romantis', msg: 'Aku nggak butuh yang sempurna, aku cuma butuh kamu.' },
    { cat: '❤️ Romantis', msg: 'Kamu adalah cerita favorit yang nggak pernah bosan aku baca.' },
    { cat: '❤️ Romantis', msg: 'Semoga kita bisa bikin lebih banyak kenangan bersama.' },
    { cat: '❤️ Romantis', msg: 'Kamu itu hadiah terindah yang pernah aku terima.' },
    { cat: '❤️ Romantis', msg: 'Aku akan terus memilih kamu, setiap hari.' },
    { cat: '❤️ Romantis', msg: 'Selama ada kamu, semuanya terasa lebih mudah.' },
    { cat: '❤️ Romantis', msg: 'Aku sayang kamu, hari ini, besok, lusa, dan seterusnya. ❤️' }
  ],

  init() {
    this.renderDomeCapsules();
    this.renderCollection();

    const handle = document.getElementById('gashapon-handle');
    if (handle) {
      handle.addEventListener('click', (e) => {
        e.stopPropagation();
        this.pull();
      });
    }
  },

  renderDomeCapsules() {
    const dome = document.getElementById('dome-capsules');
    if (!dome) return;
    dome.innerHTML = '';
    for (let i = 0; i < 20; i++) {
      const cap = document.createElement('div');
      cap.className = 'mini-capsule';
      cap.style.background = this.capsuleColors[Math.floor(Math.random() * this.capsuleColors.length)];
      cap.style.animationDelay = `${Math.random() * 2}s`;
      dome.appendChild(cap);
    }
  },

  pull() {
    if (this.isAnimating) return;

    let drawn = StorageManager.load('gashapon_drawn', []);
    if (drawn.length >= this.messages.length) {
      drawn = [];
      StorageManager.save('gashapon_drawn', []);
    }

    const remaining = [];
    for (let i = 0; i < this.messages.length; i++) {
      if (!drawn.includes(i)) {
        remaining.push(i);
      }
    }

    if (remaining.length === 0) {
      drawn = [];
      StorageManager.save('gashapon_drawn', []);
      for (let i = 0; i < this.messages.length; i++) remaining.push(i);
    }

    const randomIndex = remaining[Math.floor(Math.random() * remaining.length)];
    this.currentTrackIndex = randomIndex;
    this.currentItem = this.messages[randomIndex];

    this.isAnimating = true;
    if (typeof SoundEffects !== 'undefined') SoundEffects.play('gacha_spin');

    // Hide result/card
    document.getElementById('gashapon-result').classList.remove('visible');
    document.getElementById('gashapon-card-wrapper').style.display = 'none';

    const color = this.capsuleColors[randomIndex % this.capsuleColors.length];

    // Animate
    const machine = document.getElementById('gashapon-machine');
    const lights = document.querySelectorAll('.machine-light');
    const handle = document.getElementById('gashapon-handle');

    handle.style.animation = 'handlePull 0.5s ease';

    setTimeout(() => {
      if (machine) machine.style.animation = 'machineShake 0.8s ease';
      lights.forEach(l => l.classList.add('blinking'));
    }, 300);

    setTimeout(() => {
      if (machine) machine.style.animation = '';
      if (handle) handle.style.animation = '';
      lights.forEach(l => l.classList.remove('blinking'));

      const result = document.getElementById('gashapon-result');
      const capsule = document.getElementById('result-capsule');
      if (capsule) {
        capsule.style.background = color;
        capsule.style.animation = 'capsuleDrop 0.8s ease both';
      }
      if (result) {
        result.classList.add('visible');
        result.style.display = 'flex';
      }

      if (typeof SoundEffects !== 'undefined') SoundEffects.play('gacha_drop');
      this.isAnimating = false;
    }, 1500);
  },

  openCapsuleResult() {
    if (this.currentTrackIndex === undefined || this.currentTrackIndex === null) return;
    const index = this.currentTrackIndex;
    const item = this.messages[index];

    if (typeof SoundEffects !== 'undefined') SoundEffects.play('pop');

    // Hide capsule
    document.getElementById('gashapon-result').classList.remove('visible');
    setTimeout(() => {
      document.getElementById('gashapon-result').style.display = 'none';
    }, 300);

    const cardWrapper = document.getElementById('gashapon-card-wrapper');
    const category = document.getElementById('gashapon-category');
    const message = document.getElementById('gashapon-message');

    if (category) category.textContent = `Kapsul #${index + 1}`;
    if (message) message.textContent = item.msg;

    if (cardWrapper) {
      cardWrapper.style.display = 'flex';
      cardWrapper.style.flexDirection = 'column';
      cardWrapper.style.alignItems = 'center';
    }

    // Save to drawn indices
    let drawn = StorageManager.load('gashapon_drawn', []);
    if (!drawn.includes(index)) {
      drawn.push(index);
      StorageManager.save('gashapon_drawn', drawn);
    }

    // Trigger sweet effects
    if (typeof Effects !== 'undefined') {
      Effects.confetti(30);
      Effects.hearts(15);
    }

    this.renderCollection();
  },

  resetState() {
    if (typeof SoundEffects !== 'undefined') SoundEffects.play('click');
    document.getElementById('gashapon-result').classList.remove('visible');
    document.getElementById('gashapon-result').style.display = 'none';
    document.getElementById('gashapon-card-wrapper').style.display = 'none';
    this.currentItem = null;
    this.currentTrackIndex = null;

    this.renderDomeCapsules();
  },

  renderCollection() {
    const drawn = StorageManager.load('gashapon_drawn', []);
    const count = document.getElementById('capsule-count');
    if (count) count.textContent = drawn.length;

    const grid = document.getElementById('capsule-collection-grid');
    if (!grid) return;
    grid.innerHTML = '';

    drawn.forEach((msgIndex) => {
      const item = this.messages[msgIndex];
      if (!item) return;

      const cap = document.createElement('div');
      cap.className = 'capsule-collected';
      cap.style.background = this.capsuleColors[msgIndex % this.capsuleColors.length];
      cap.title = item.msg;
      cap.textContent = '🍬';

      cap.addEventListener('click', () => {
        if (typeof SoundEffects !== 'undefined') SoundEffects.play('pop');
        const category = document.getElementById('gashapon-category');
        const message = document.getElementById('gashapon-message');
        const cardWrapper = document.getElementById('gashapon-card-wrapper');
        
        if (category) category.textContent = `Kapsul #${msgIndex + 1}`;
        if (message) message.textContent = item.msg;
        if (cardWrapper) {
          cardWrapper.style.display = 'flex';
          cardWrapper.style.flexDirection = 'column';
          cardWrapper.style.alignItems = 'center';
        }
        Effects.sparkles(window.innerWidth / 2, window.innerHeight / 2, 6);
      });

      grid.appendChild(cap);
    });
  }
};

// Global functions
function openCapsule() {
  GashaponSection.openCapsuleResult();
}

function resetGashapon() {
  GashaponSection.resetState();
}

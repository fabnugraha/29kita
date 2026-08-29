/* ═══════════════════════════════════════════
   📖 The Nana Manual — 5 Chapter Interactive Book
   ═══════════════════════════════════════════ */

const NanaManual = {
  currentChapter: 0,

  chapters: [
    /* ── CHAPTER 1: Things She Loves ── */
    {
      title: 'Things She Loves 💗',
      left: `
        <div class="manual-chapter-title-box">
          <span class="manual-chapter-title">💗 Things She Loves 💗</span>
        </div>

        <div class="manual-mini-cards">
          <div class="mini-card">
            <div class="mini-card-title">🎨 Favorite Color</div>
            <div class="mini-card-body"><span class="color-swatch-brown"></span> <strong>Brown</strong> 🤎<br><small>Pastel &amp; Vintage</small></div>
          </div>
          <div class="mini-card">
            <div class="mini-card-title">🌸 Favorite Flower</div>
            <div class="mini-card-body"><strong>Lily Tiger</strong> 🌷</div>
          </div>
          <div class="mini-card">
            <div class="mini-card-title">🐱 Favorite Animal</div>
            <div class="mini-card-body"><strong>Cats!</strong> 🐾</div>
          </div>
        </div>

        <div class="manual-two-col-grid">
          <div class="manual-card-box">
            <div class="manual-card-title">🎵 Favorite Artists</div>
            <ul class="manual-icon-list">
              <li><span class="list-dot">💜</span> BTS</li>
              <li><span class="list-dot">💜</span> Jungkook</li>
              <li><span class="list-dot">🎶</span> Laufey</li>
              <li><span class="list-dot">🎶</span> Gracie Abrams</li>
              <li><span class="list-dot">🎶</span> Clairo</li>
              <li><span class="list-dot">🎶</span> Lana Del Rey</li>
              <li><span class="list-dot">🎶</span> Oxlade</li>
              <li><span class="list-dot">🎶</span> The Weeknd</li>
            </ul>
          </div>

          <div class="manual-card-box">
            <div class="manual-card-title">👗 Favorite Style</div>
            <ul class="manual-icon-list">
              <li><span class="list-dot">👚</span> Crop top</li>
              <li><span class="list-dot">👗</span> Dress</li>
              <li><span class="list-dot">👕</span> Baju V-neck</li>
              <li><span class="list-dot">💇‍♀️</span> Poni kesayangan</li>
              <li><span class="list-dot">👠</span> Heels</li>
              <li><span class="list-dot">👜</span> Shoulder bag</li>
              <li><span class="list-dot">🤎</span> Neutral colors</li>
              <li><span class="list-dot">🌸</span> Pastel vibes</li>
              <li><span class="list-dot">🌿</span> Vintage vibes</li>
            </ul>
          </div>
        </div>

        <div class="manual-bottom-notes-row">
          <div class="manual-bear-note">
            <span class="bear-emoji">🧸</span>
            <span class="bear-text">little facts i love</span>
          </div>

          <div class="manual-taped-note">
            <div class="tape-strip top-center"></div>
            <ul>
              <li>Suka warna pastel juga</li>
              <li>Suka barang-barang warna coklat</li>
              <li>Suka pake croptop &amp; dress</li>
              <li>Suka shoulder bag</li>
              <li>Baju V-neck</li>
              <li>Poni kesayangan</li>
            </ul>
          </div>
        </div>
      `,
      right: `
        <div class="manual-right-header-banner">
          <span>More things she loves! 🐱</span>
        </div>

        <div class="manual-two-col-grid">
          <div class="manual-card-box">
            <div class="manual-card-title">☕ Favorite Drinks</div>
            <ul class="manual-icon-list compact">
              <li><span class="list-dot">🍵</span> Matcha</li>
              <li><span class="list-dot">🥛</span> Milo + gula 2 sendok</li>
              <li><span class="list-dot">☕</span> Kopi seduh (luwak, torabika cappuccino, creamy latte)</li>
              <li><span class="list-dot">🥛</span> Cimory yogurt (mangga)</li>
              <li><span class="list-dot">🍫</span> Chocolatos Matcha</li>
              <li><span class="list-dot">🍵</span> Susu Jahe</li>
              <li><span class="list-dot">☕</span> Es Kopi</li>
            </ul>
          </div>

          <div class="manual-card-box">
            <div class="manual-card-title">🍪 Favorite Snacks</div>
            <ul class="manual-icon-list compact">
              <li><span class="list-dot">💚</span> Pocky Greentea</li>
              <li><span class="list-dot">🍫</span> Fitbar</li>
              <li><span class="list-dot">🍫</span> Beng-beng</li>
              <li><span class="list-dot">🥛</span> Cimory Yogurt</li>
              <li><span class="list-dot">🥕</span> Vegetable Stick</li>
              <li><span class="list-dot">🍫</span> SilverQueen</li>
              <li><span class="list-dot">🧇</span> Waffle Choco Hazelnut</li>
            </ul>
          </div>
        </div>

        <div class="manual-card-box" style="margin-top: 10px;">
          <div class="manual-card-title">👨‍🍳 Favorite Restaurants / Orders</div>
          <ul class="manual-icon-list compact horizontal">
            <li><span class="list-dot">🧊</span> Mixue (choco cookies smoothie)</li>
            <li><span class="list-dot">🍗</span> Solaria (bistik ayam)</li>
            <li><span class="list-dot">🍜</span> Marugame</li>
            <li><span class="list-dot">🍣</span> Okinawa Sushi</li>
            <li><span class="list-dot">🍵</span> Pancong Regit (greentea)</li>
            <li><span class="list-dot">🍰</span> Red Velvet cake Mako</li>
            <li><span class="list-dot">🍳</span> Nasgor ayam geprek kantin</li>
          </ul>
        </div>

        <div class="manual-sticky-clip-note">
          <div class="pink-binder-clip">📌</div>
          <div class="clip-note-title">Fun little facts</div>
          <ul>
            <li>Suka bikin es dulu kalo mau nugas</li>
            <li>Suka nonton film</li>
            <li>Suka males solaattt</li>
            <li>Maless bangett mandiii (untung tetep cakep)</li>
            <li>Doyan banget dessertttt</li>
          </ul>
          <span class="bunny-sticker">🐰</span>
        </div>
      `
    },

    /* ── CHAPTER 2: Comfort Menu ── */
    {
      title: 'Comfort Menu 🍜',
      left: `
        <div class="manual-chapter-title-box">
          <span class="manual-chapter-title">🍜 Comfort Menu 🍜</span>
        </div>
        <p class="manual-subtitle-note">Nana's ultimate food &amp; drinks guide</p>

        <div class="manual-card-box">
          <div class="manual-card-title">🍲 Favorite Foods</div>
          <div class="menu-tags-grid">
            <span class="menu-tag">🍡 Mochi</span>
            <span class="menu-tag">🥟 Pangsit kuah</span>
            <span class="menu-tag">🍢 Bakso</span>
            <span class="menu-tag">🍜 Mie ayam</span>
            <span class="menu-tag">🍗 Ayam woku</span>
            <span class="menu-tag">🐟 Ikan cue</span>
            <span class="menu-tag">🍗 Ayam geprek</span>
            <span class="menu-tag">🥩 Dendeng</span>
            <span class="menu-tag">🍜 Indomie</span>
            <span class="menu-tag">🍚 Nasi goreng</span>
            <span class="menu-tag">🥚 Telur balado</span>
            <span class="menu-tag">🍖 Rica-rica</span>
          </div>
        </div>

        <div class="manual-card-box" style="margin-top:12px;">
          <div class="manual-card-title">🍫 Favorite Snacks</div>
          <div class="menu-tags-grid">
            <span class="menu-tag">💚 Pocky Greentea</span>
            <span class="menu-tag">🍫 Fitbar</span>
            <span class="menu-tag">🍫 Beng-beng</span>
            <span class="menu-tag">🥛 Cimory Yogurt</span>
            <span class="menu-tag">🥕 Vegetable Stick</span>
            <span class="menu-tag">🍪 Soft Cookies</span>
            <span class="menu-tag">🍫 SilverQueen</span>
            <span class="menu-tag">🧇 Waffle Choco Hazelnut</span>
          </div>
        </div>
      `,
      right: `
        <div class="manual-card-box">
          <div class="manual-card-title">🥤 Favorite Drinks</div>
          <ul class="manual-icon-list compact">
            <li><span class="list-dot">🍵</span> Matcha</li>
            <li><span class="list-dot">🥛</span> Milo + gula 2 sendok</li>
            <li><span class="list-dot">☕</span> Kopi seduh (luwak, torabika cappuccino, creamy latte)</li>
            <li><span class="list-dot">🥛</span> Cimory yogurt (mangga)</li>
            <li><span class="list-dot">🍫</span> Chocolatos Matcha</li>
            <li><span class="list-dot">🍵</span> Susu jahe</li>
            <li><span class="list-dot">☕</span> Es kopi</li>
            <li><span class="list-dot">🧋</span> Mixue</li>
          </ul>
        </div>

        <div class="manual-card-box" style="margin-top:12px;">
          <div class="manual-card-title">🏬 Favorite Restaurant Orders</div>
          <ul class="manual-icon-list compact">
            <li><span class="list-dot">🧊</span> Mixue (choco cookies smoothie)</li>
            <li><span class="list-dot">🍗</span> Solaria (bistik ayam)</li>
            <li><span class="list-dot">🍜</span> Marugame</li>
            <li><span class="list-dot">🍣</span> Okinawa Sushi</li>
            <li><span class="list-dot">🍵</span> Pancong Regit (greentea)</li>
            <li><span class="list-dot">🍰</span> Red Velvet cake Mako</li>
            <li><span class="list-dot">🍳</span> Nasgor ayam geprek kantin</li>
          </ul>
        </div>

        <div class="manual-sticky-note manual-sticky-yellow" style="margin-top:16px;">
          <p>🧁 <em>"Makanan enak + minuman dingin = mood Nana langsung 100%! 🍜✨"</em></p>
        </div>
      `
    },

    /* ── CHAPTER 3: Nana Being Nana ── */
    {
      title: 'Nana Being Nana 🐱',
      left: `
        <div class="manual-chapter-title-box">
          <span class="manual-chapter-title">🐱 Nana Being Nana 🐱</span>
        </div>
        <p class="manual-subtitle-note">Random habits &amp; funny facts about Nana</p>

        <div class="sticky-board">
          <div class="sticky-fact sticky-color-pink">
            <span class="sticky-icon">🧊</span>
            <div class="sticky-label">Before Studying</div>
            <p>"Harus bikin minuman/es dulu biar mood."</p>
          </div>
          <div class="sticky-fact sticky-color-yellow">
            <span class="sticky-icon">💇🏻‍♀️</span>
            <div class="sticky-label">Getting Ready</div>
            <p>"Nyatok rambutnya bisa lama."</p>
          </div>
          <div class="sticky-fact sticky-color-green">
            <span class="sticky-icon">🛵</span>
            <div class="sticky-label">Parking Skill</div>
            <p>"Still loading..."</p>
          </div>
          <div class="sticky-fact sticky-color-pink">
            <span class="sticky-icon">💬</span>
            <div class="sticky-label">Favorite Word</div>
            <p>"Mantep."</p>
          </div>
          <div class="sticky-fact sticky-color-yellow">
            <span class="sticky-icon">💪</span>
            <div class="sticky-label">Unexpected Strength</div>
            <p>"Bisa angkat galon sampai lantai 3."</p>
          </div>
          <div class="sticky-fact sticky-color-green">
            <span class="sticky-icon">👩🏻‍🍳</span>
            <div class="sticky-label">Achievement Unlocked</div>
            <p>"NANA UDAH BISA MASAK."</p>
          </div>
          <div class="sticky-fact sticky-color-pink">
            <span class="sticky-icon">🐱</span>
            <div class="sticky-label">Cat Person</div>
            <p>"Very serious about cats."</p>
          </div>
        </div>
      `,
      right: `
        <div class="sticky-board">
          <div class="sticky-fact sticky-color-yellow">
            <span class="sticky-icon">🎨</span>
            <div class="sticky-label">Creative Side</div>
            <p>"Jago gambar dan design (walaupun sering di bilang joki )"</p>
          </div>
          <div class="sticky-fact sticky-color-green">
            <span class="sticky-icon">📱</span>
            <div class="sticky-label">Screen Time</div>
            <p>"Bisa scroll TikTok berjam-jam."</p>
          </div>
          <div class="sticky-fact sticky-color-pink">
            <span class="sticky-icon">😴</span>
            <div class="sticky-label">Sleep Schedule</div>
            <p>"Sering tidur kemalaman, bangun kesiang."</p>
          </div>
          <div class="sticky-fact sticky-color-yellow">
            <span class="sticky-icon">🎤</span>
            <div class="sticky-label">Karaoke Mode</div>
            <p>"Suka nyanyi random tiba-tiba."</p>
          </div>
          <div class="sticky-fact sticky-color-green">
            <span class="sticky-icon">📸</span>
            <div class="sticky-label">Photo Rule</div>
            <p>"Foto harus dari angle yang bagus. Wajib."</p>
          </div>
          <div class="sticky-fact sticky-color-pink">
            <span class="sticky-icon">🧹</span>
            <div class="sticky-label">Cleaning Mode</div>
            <p>"Kalau udah mood, bersih-bersih total."</p>
          </div>
          <div class="sticky-fact sticky-color-yellow">
            <span class="sticky-icon">🤧</span>
            <div class="sticky-label">Drama Level</div>
            <p>"Bisa nangis gara-gara drakor."</p>
          </div>
          <div class="sticky-fact sticky-color-green">
            <span class="sticky-icon">🧠</span>
            <div class="sticky-label">Brain Power</div>
            <p>"Maless bangett mandiii (untung tetep cakep)"</p>
          </div>
        </div>
      `
    },

    /* ── CHAPTER 4: Absolutely Not ── */
    {
      title: 'Absolutely Not 🚫',
      left: `
        <div class="manual-chapter-title-box">
          <span class="manual-chapter-title">🚫 Absolutely Not 🚫</span>
        </div>
        <p class="manual-subtitle-note">Nana Not Approved List ❌</p>

        <div class="manual-card-box">
          <div class="manual-card-title">❌ Food &amp; Fruit Dislikes</div>
          <div class="not-grid">
            <div class="not-item">❌ Durian</div>
            <div class="not-item">❌ Boba</div>
            <div class="not-item">❌ Jeruk</div>
            <div class="not-item">❌ Sayur asem</div>
            <div class="not-item">❌ Pete &amp; jengkol</div>
            <div class="not-item">❌ Nangka</div>
            <div class="not-item">❌ Terong</div>
            <div class="not-item">❌ Pare</div>
          </div>
        </div>
      `,
      right: `
        <div class="manual-card-box">
          <div class="manual-card-title">🚫 Bugs, Fears &amp; Big No-Nos</div>
          <div class="not-grid">
            <div class="not-item">🚫 Kecoa</div>
            <div class="not-item">🚫 Badut</div>
            <div class="not-item">🚫 Laba-laba</div>
            <div class="not-item">🚫 Ketinggian</div>
            <div class="not-item warning">⚠️ Diomelin tanpa alasan</div>
            <div class="not-item warning">⚠️ Di-ghosting</div>
            <div class="not-item warning">⚠️ Dicuekin pas cerita</div>
            <div class="not-item warning">⚠️ Dibanding-bandingin</div>
          </div>
        </div>

        <div class="manual-sticky-note manual-sticky-pink" style="margin-top:20px; text-align:center;">
          <p style="font-size:0.95rem;">Please don't even try... hehe ♡ 🚫</p>
        </div>
      `
    },

    /* ── CHAPTER 5: Handle With Love ── */
    {
      title: 'Handle With Love 💌',
      left: `
        <div class="manual-chapter-title-box">
          <span class="manual-chapter-title">💌 Handle With Love 💌</span>
        </div>
        <p class="manual-subtitle-note">A boyfriend manual for loving Nana right ♡</p>

        <div class="handle-list">
          <div class="handle-item"><span class="heart-bullet">♡</span> Kalau dia lagi marah, jangan langsung dipaksa ngobrol.</div>
          <div class="handle-item"><span class="heart-bullet">♡</span> Kasih waktu dulu untuk menenangkan diri.</div>
          <div class="handle-item"><span class="heart-bullet">♡</span> Setelah itu tetap kembali dan ajak bicara baik-baik.</div>
          <div class="handle-item"><span class="heart-bullet">♡</span> Kalau lagi capek, extra patience required.</div>
          <div class="handle-item"><span class="heart-bullet">♡</span> Kalau lagi ngambek, bujuk dengan lembut.</div>
          <div class="handle-item"><span class="heart-bullet">♡</span> Sweet text usually helps.</div>
        </div>
      `,
      right: `
        <div class="handle-list">
          <div class="handle-item"><span class="heart-bullet">♡</span> Makanan manis juga bisa membantu.</div>
          <div class="handle-item"><span class="heart-bullet">♡</span> Kadang dia gengsi, jadi jangan selalu tunggu dia mulai duluan.</div>
          <div class="handle-item"><span class="heart-bullet">♡</span> Jangan membuat masalah kecil jadi lebih besar.</div>
          <div class="handle-item"><span class="heart-bullet">♡</span> Kalo abis nangis jadi laper</div>
          <div class="handle-item"><span class="heart-bullet">♡</span> Ingetin dia makan, minum, dan istirahat.</div>
          <div class="handle-item"><span class="heart-bullet">♡</span> Dengerin ceritanya sampai selesai, even kalau panjang.</div>
        </div>

        <div class="manual-sticky-note manual-sticky-green" style="margin-top:20px; text-align:center;">
          <p style="font-size:0.95rem; line-height:1.6;">She's not hard to love.<br>She just needs someone who stays. 🤎</p>
        </div>
      `
    }
  ],

  isAnimating: false,

  init() {
    const tabs = document.querySelectorAll('.manual-tab');
    const prevBtn = document.getElementById('manual-prev');
    const nextBtn = document.getElementById('manual-next');

    if (!tabs.length) return;

    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => this.goTo(i));
    });

    if (prevBtn) prevBtn.addEventListener('click', () => this.goTo(this.currentChapter - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => this.goTo(this.currentChapter + 1));

    // Keyboard nav
    document.addEventListener('keydown', (e) => {
      const section = document.getElementById('likes');
      if (!section || this.isAnimating) return;
      const rect = section.getBoundingClientRect();
      if (rect.top > window.innerHeight || rect.bottom < 0) return;
      if (e.key === 'ArrowLeft') this.goTo(this.currentChapter - 1);
      if (e.key === 'ArrowRight') this.goTo(this.currentChapter + 1);
    });

    this.renderInitial(0);
  },

  goTo(newIndex) {
    if (newIndex < 0 || newIndex >= this.chapters.length) return;
    if (newIndex === this.currentChapter || this.isAnimating) return;

    const oldIndex = this.currentChapter;
    const direction = newIndex > oldIndex ? 'forward' : 'backward';
    this.currentChapter = newIndex;

    this.animatePageFlip(oldIndex, newIndex, direction);

    if (typeof SoundEffects !== 'undefined') SoundEffects.play('pop');
  },

  renderInitial(index) {
    const ch = this.chapters[index];
    const leftPage = document.getElementById('manual-page-left');
    const rightPage = document.getElementById('manual-page-right');
    const tabs = document.querySelectorAll('.manual-tab');
    const prevBtn = document.getElementById('manual-prev');
    const nextBtn = document.getElementById('manual-next');

    if (!leftPage || !rightPage) return;

    tabs.forEach((t, i) => t.classList.toggle('active', i === index));
    if (prevBtn) prevBtn.disabled = (index === 0);
    if (nextBtn) nextBtn.disabled = (index === this.chapters.length - 1);

    leftPage.innerHTML = ch.left;
    rightPage.innerHTML = ch.right;
  },

  animatePageFlip(oldIndex, newIndex, direction) {
    this.isAnimating = true;

    const oldCh = this.chapters[oldIndex];
    const newCh = this.chapters[newIndex];
    const book = document.querySelector('.manual-book');
    const leftPage = document.getElementById('manual-page-left');
    const rightPage = document.getElementById('manual-page-right');
    const tabs = document.querySelectorAll('.manual-tab');
    const prevBtn = document.getElementById('manual-prev');
    const nextBtn = document.getElementById('manual-next');

    // Update active tab & nav buttons immediately
    tabs.forEach((t, i) => t.classList.toggle('active', i === newIndex));
    if (prevBtn) prevBtn.disabled = (newIndex === 0);
    if (nextBtn) nextBtn.disabled = (newIndex === this.chapters.length - 1);

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth <= 768;

    // Fallback for reduced motion or mobile view
    if (prefersReducedMotion || isMobile) {
      leftPage.style.opacity = '0';
      rightPage.style.opacity = '0';
      setTimeout(() => {
        leftPage.innerHTML = newCh.left;
        rightPage.innerHTML = newCh.right;
        leftPage.style.opacity = '1';
        rightPage.style.opacity = '1';
        this.isAnimating = false;
      }, 250);
      return;
    }

    // 3D Page Flip for Desktop
    const flipper = document.createElement('div');
    flipper.className = `manual-flipper flip-${direction}`;

    if (direction === 'forward') {
      flipper.innerHTML = `
        <div class="flipper-face flipper-front">${oldCh.right}</div>
        <div class="flipper-face flipper-back">${newCh.left}</div>
      `;
      // Update underlying right page immediately behind flipper
      rightPage.innerHTML = newCh.right;
    } else {
      flipper.innerHTML = `
        <div class="flipper-face flipper-front">${oldCh.left}</div>
        <div class="flipper-face flipper-back">${newCh.right}</div>
      `;
      // Update underlying left page immediately behind flipper
      leftPage.innerHTML = newCh.left;
    }

    book.appendChild(flipper);

    // Force reflow and start animation
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        flipper.classList.add('flipping');
      });
    });

    // Update opposite page halfway through flip
    setTimeout(() => {
      if (direction === 'forward') {
        leftPage.innerHTML = newCh.left;
      } else {
        rightPage.innerHTML = newCh.right;
      }
    }, 360);

    // Finish animation and cleanup after 740ms
    setTimeout(() => {
      leftPage.innerHTML = newCh.left;
      rightPage.innerHTML = newCh.right;
      if (flipper.parentNode) {
        flipper.parentNode.removeChild(flipper);
      }
      this.isAnimating = false;
    }, 740);
  }
};

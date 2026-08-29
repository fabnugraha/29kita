/* ═══════════════════════════════════════════
   🎀 Section 1: Tentang Sayang (A Tiny Book / Scrapbook)
   Interactive scrapbook open book page
   ═══════════════════════════════════════════ */

const AboutSection = {
  init() {
    const items = document.querySelectorAll('.identity-item');
    const avatar = document.querySelector('.avatar-container');
    const badge = document.querySelector('.profile-badge');

    // Add gentle sparkles on hovering list items
    items.forEach(item => {
      item.addEventListener('mouseenter', () => {
        const rect = item.getBoundingClientRect();
        if (typeof Effects !== 'undefined') {
          Effects.sparkles(rect.right - 20, rect.top + rect.height / 2, 3);
        }
      });

      item.addEventListener('click', () => {
        if (typeof SoundEffects !== 'undefined') {
          SoundEffects.play('pop');
        }
      });
    });

    // Avatar interaction
    if (avatar) {
      avatar.addEventListener('click', () => {
        if (typeof SoundEffects !== 'undefined') {
          SoundEffects.play('chime');
        }
        if (typeof Effects !== 'undefined') {
          const rect = avatar.getBoundingClientRect();
          Effects.hearts(5);
          Effects.sparkles(rect.left + rect.width / 2, rect.top + rect.height / 2, 6);
        }
      });
    }

    // Badge cute sound
    if (badge) {
      badge.addEventListener('click', () => {
        if (typeof SoundEffects !== 'undefined') {
          SoundEffects.play('pop');
        }
      });
    }

    // Add float animation to photo
    const photo = document.getElementById('about-photo');
    if (photo) {
      photo.classList.add('anim-float-slow');
    }
  }
};

/* ═══════════════════════════════════════════
   🎀 Section 4: Playlist
   Spotify playlist preview with exact URLs
   ═══════════════════════════════════════════ */

const PlaylistSection = {
  songs: [
    {
      title: "I GUESS I'M IN LOVE",
      artist: "Clinton Kane",
      emoji: "💕",
      color: "#F4C2C2",
      url: "https://open.spotify.com/intl-id/track/1dB1kzLOjTcmSHttRd8bnV?si=b1a9c0e72bc1410f"
    },
    {
      title: "Last Forever",
      artist: "LANY",
      emoji: "💖",
      color: "#E8A854",
      url: "https://open.spotify.com/intl-id/track/6wrotxeOoTKTADWIr9GXB7?si=a4a439f880164ac0"
    },
    {
      title: "2001x",
      artist: "Adrian Khalif",
      emoji: "✨",
      color: "#C8A27C",
      url: "https://open.spotify.com/intl-id/track/7EkTXoaED7peReoRytElSi?si=b68e8a08dc694fbf"
    },
    {
      title: "Berapa Kali Kita Akan Saling Memaafkan",
      artist: "Pamungkas",
      emoji: "🕊️",
      color: "#D9B99B",
      url: "https://open.spotify.com/intl-id/track/7c03QS94XIfcetKSNDhUdd?si=75324f4889744a73"
    },
    {
      title: "Senja Sudut Kota",
      artist: "Samuel Cipta",
      emoji: "🌇",
      color: "#E8A854",
      url: "https://open.spotify.com/intl-id/track/27JBYWc4xN7OY4NJQ68pni?si=a52658ae4eda47cc"
    },
    {
      title: "I'll Never Love Again - Extended Version",
      artist: "Lady Gaga",
      emoji: "🌹",
      color: "#8B5E3C",
      url: "https://open.spotify.com/intl-id/track/2fbJ5Msx8KoDKpyufH5YsU?si=c525a0ef31de4ebc"
    },
    {
      title: "You'll Be In My Heart",
      artist: "NIKI",
      emoji: "❤️",
      color: "#F8D7DA",
      url: "https://open.spotify.com/intl-id/album/7GZpa8xckIRPFIbT49B4zZ?si=e6deaf0c37564767"
    },
    {
      title: "Die With A Smile",
      artist: "Lady Gaga, Bruno Mars",
      emoji: "😊",
      color: "#EADBC8",
      url: "https://open.spotify.com/intl-id/track/2plbrEY59IikOBgBGLjaoe?si=e5f42e65185b4c15"
    },
    {
      title: "Die For You (with Ariana Grande) - Remix",
      artist: "The Weeknd, Ariana Grande",
      emoji: "🌙",
      color: "#B5EAD7",
      url: "https://open.spotify.com/intl-id/track/4JNdwEfqwFRiAeEISC8RU8?si=87966597c5c64689"
    },
    {
      title: "Risk It All",
      artist: "Bruno Mars",
      emoji: "💫",
      color: "#FFF3B0",
      url: "https://open.spotify.com/intl-id/track/5y2ijHECwFYWqcAHKTZgzD?si=5f35dcb2c1ca4329"
    },
    {
      title: "Easy",
      artist: "Mac Ayres",
      emoji: "🌿",
      color: "#C8A27C",
      url: "https://open.spotify.com/intl-id/track/58dSdjfEYNSxte1aNVxuNf?si=10a18e8313974239"
    },
    {
      title: "XXL",
      artist: "LANY",
      emoji: "🎵",
      color: "#E8A854",
      url: "https://open.spotify.com/intl-id/track/3l1grOhgJQG4E1E2MjfHWG?si=0c6c47c97f7147f9"
    }
  ],

  init() {
    this.renderTracks();
  },

  darken(hex) {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgb(${Math.max(0, r - 40)}, ${Math.max(0, g - 40)}, ${Math.max(0, b - 40)})`;
  },

  renderTracks() {
    const tbody = document.getElementById('spotify-tracks-body');
    if (!tbody) return;
    tbody.innerHTML = '';

    this.songs.forEach((song, i) => {
      const row = document.createElement('tr');
      row.className = 'spotify-row';
      
      row.innerHTML = `
        <td class="col-num">${i + 1}</td>
        <td class="col-title">
          <div class="track-title-wrapper">
            <div class="track-cover-mini" style="background: linear-gradient(135deg, ${song.color}, ${this.darken(song.color)});">
              ${song.emoji}
            </div>
            <div class="track-text">
              <span class="track-name-main">${song.title}</span>
              <span class="track-artist-sub">${song.artist}</span>
            </div>
          </div>
        </td>
        <td class="col-play">
          <a href="${song.url}" target="_blank" rel="noopener noreferrer" class="spotify-link-btn" title="Dengarkan ${song.title} di Spotify" onclick="event.stopPropagation();">
            🎧 Buka
          </a>
        </td>
      `;

      row.addEventListener('click', () => {
        window.open(song.url, '_blank', 'noopener,noreferrer');
      });

      tbody.appendChild(row);
    });
  }
};

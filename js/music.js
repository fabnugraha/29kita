/* ═══════════════════════════════════════════
   🎀 Music Player
   Spotify-style player controller with mock support
   ═══════════════════════════════════════════ */

const MusicPlayer = {
  isPlaying: false,
  currentTrack: 0,
  isMuted: false,
  volume: 0.5,
  audio: null,
  playlist: [],

  // Elements
  playerEl: null,
  coverEl: null,
  titleEl: null,
  artistEl: null,
  playBtn: null,
  progressBar: null,
  progressWrapper: null,
  timeCurrent: null,
  timeTotal: null,
  volumeSlider: null,
  muteIcon: null,

  // Mock playback variables (for empty urls)
  mockTimer: null,
  mockCurrentTime: 0,
  mockDuration: 180,

  init() {
    // Select elements
    this.playerEl = document.getElementById('spotify-mini-player');
    this.coverEl = document.getElementById('player-track-cover');
    this.titleEl = document.getElementById('player-track-title');
    this.artistEl = document.getElementById('player-track-artist');
    this.playBtn = document.getElementById('player-play-btn');
    this.progressBar = document.getElementById('player-progress-bar');
    this.progressWrapper = document.getElementById('player-progress-wrapper');
    this.timeCurrent = document.getElementById('player-time-current');
    this.timeTotal = document.getElementById('player-time-total');
    this.volumeSlider = document.getElementById('player-volume');
    this.muteIcon = document.getElementById('mute-icon');

    // Create real audio context
    this.audio = new Audio();
    this.audio.loop = false;
    this.audio.volume = this.volume;

    // Listeners for real Audio
    this.audio.addEventListener('ended', () => this.nextTrack());
    this.audio.addEventListener('timeupdate', () => {
      if (this.audio.duration) {
        this.updateProgressUI(this.audio.currentTime, this.audio.duration);
      }
    });
    this.audio.addEventListener('loadedmetadata', () => {
      if (this.timeTotal) {
        this.timeTotal.textContent = this.formatTime(this.audio.duration);
      }
    });

    // Progress scrub
    if (this.progressWrapper) {
      this.progressWrapper.addEventListener('click', (e) => this.seek(e));
    }

    // Set initial volume slider value
    if (this.volumeSlider) {
      this.volumeSlider.value = this.volume * 100;
    }
  },

  setPlaylist(list) {
    this.playlist = list;
    this.updateDisplay();
  },

  playTrack(index) {
    this.currentTrack = index;
    this.isPlaying = true;
    
    const track = this.playlist[this.currentTrack];
    if (!track) return;

    // Show the player if hidden
    if (this.playerEl) {
      this.playerEl.classList.add('visible');
    }

    // Clear any active mock timers
    if (this.mockTimer) {
      clearInterval(this.mockTimer);
      this.mockTimer = null;
    }

    // Attempt to load and play audio if URL is provided
    if (track.url) {
      this.audio.src = track.url;
      this.audio.play().catch(e => {
        console.warn("Audio play failed, falling back to mock", e);
        this.startMockPlayback(track);
      });
    } else {
      // Mock playback for placeholder tracks so the user sees progress bars moving
      this.startMockPlayback(track);
    }

    this.updateDisplay();
    if (typeof SoundEffects !== 'undefined') SoundEffects.play('pop');
  },

  startMockPlayback(track) {
    this.mockCurrentTime = 0;
    this.mockDuration = this.parseDuration(track.duration);
    
    if (this.timeTotal) {
      this.timeTotal.textContent = track.duration;
    }

    this.mockTimer = setInterval(() => {
      if (!this.isPlaying) return;
      this.mockCurrentTime++;
      
      if (this.mockCurrentTime >= this.mockDuration) {
        clearInterval(this.mockTimer);
        this.mockTimer = null;
        this.nextTrack();
      } else {
        this.updateProgressUI(this.mockCurrentTime, this.mockDuration);
      }
    }, 1000);
  },

  parseDuration(durationStr) {
    const parts = durationStr.split(':');
    if (parts.length === 2) {
      return parseInt(parts[0]) * 60 + parseInt(parts[1]);
    }
    return 180; // 3 mins default
  },

  toggle() {
    if (this.isPlaying) {
      this.pause();
    } else {
      this.play();
    }
  },

  play() {
    this.isPlaying = true;
    
    const track = this.playlist[this.currentTrack];
    if (track && track.url) {
      this.audio.play().catch(() => {});
    }

    if (this.playBtn) {
      this.playBtn.textContent = '⏸️';
    }

    if (this.coverEl) {
      this.coverEl.classList.add('spinning');
    }

    this.updateDisplay();
  },

  pause() {
    this.isPlaying = false;
    this.audio.pause();

    if (this.playBtn) {
      this.playBtn.textContent = '▶️';
    }

    if (this.coverEl) {
      this.coverEl.classList.remove('spinning');
    }

    this.updateDisplay();
  },

  prevTrack() {
    let index = this.currentTrack - 1;
    if (index < 0) index = this.playlist.length - 1;
    this.playTrack(index);
  },

  nextTrack() {
    let index = (this.currentTrack + 1) % this.playlist.length;
    this.playTrack(index);
  },

  setVolume(val) {
    this.volume = val / 100;
    this.audio.volume = this.volume;
    this.audio.muted = false;
    this.isMuted = false;
    
    if (this.muteIcon) {
      this.muteIcon.textContent = this.volume === 0 ? '🔇' : '🔊';
    }
  },

  toggleMute() {
    this.isMuted = !this.isMuted;
    this.audio.muted = this.isMuted;
    
    if (this.muteIcon) {
      this.muteIcon.textContent = this.isMuted ? '🔇' : '🔊';
    }

    if (this.volumeSlider) {
      this.volumeSlider.value = this.isMuted ? 0 : this.volume * 100;
    }
  },

  seek(e) {
    const rect = this.progressWrapper.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const width = rect.width;
    const percentage = clickX / width;
    
    const track = this.playlist[this.currentTrack];
    if (!track) return;

    if (track.url && this.audio.duration) {
      this.audio.currentTime = percentage * this.audio.duration;
    } else {
      // Mock seek
      this.mockCurrentTime = Math.floor(percentage * this.mockDuration);
      this.updateProgressUI(this.mockCurrentTime, this.mockDuration);
    }
  },

  formatTime(secs) {
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  },

  updateProgressUI(current, duration) {
    if (this.progressBar) {
      this.progressBar.style.width = `${(current / duration) * 100}%`;
    }
    if (this.timeCurrent) {
      this.timeCurrent.textContent = this.formatTime(current);
    }
  },

  updateDisplay() {
    const track = this.playlist[this.currentTrack];
    if (!track) return;

    if (this.titleEl) this.titleEl.textContent = track.title;
    if (this.artistEl) this.artistEl.textContent = track.artist;
    if (this.coverEl) {
      this.coverEl.textContent = track.emoji;
      this.coverEl.style.background = `linear-gradient(135deg, ${track.color}, #6B4226)`;
    }

    if (this.playBtn) {
      this.playBtn.textContent = this.isPlaying ? '⏸️' : '▶️';
    }

    // Refresh playlist tracks to highlight active row
    if (typeof PlaylistSection !== 'undefined' && PlaylistSection.renderTracks) {
      PlaylistSection.renderTracks();
    }
  }
};

// Global hooks for mini player functions in HTML
function togglePlay() {
  MusicPlayer.toggle();
}

function prevTrack() {
  MusicPlayer.prevTrack();
}

function nextTrack() {
  MusicPlayer.nextTrack();
}

function toggleMute() {
  MusicPlayer.toggleMute();
}

function setVolume(val) {
  MusicPlayer.setVolume(val);
}

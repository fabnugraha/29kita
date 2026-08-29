/* ═══════════════════════════════════════════
   🎀 SAYANG WEBSITE — Storage Manager
   ═══════════════════════════════════════════ */

const StorageManager = {
  PREFIX: 'sayang_',

  _key(name) {
    return this.PREFIX + name;
  },

  save(name, data) {
    try {
      localStorage.setItem(this._key(name), JSON.stringify(data));
    } catch (e) {
      console.warn('Storage save failed:', e);
    }
  },

  load(name, defaultValue = null) {
    try {
      const data = localStorage.getItem(this._key(name));
      return data ? JSON.parse(data) : defaultValue;
    } catch (e) {
      console.warn('Storage load failed:', e);
      return defaultValue;
    }
  },

  remove(name) {
    localStorage.removeItem(this._key(name));
  },

  // === Reasons (Section 5) ===
  getFoundReasons() {
    return this.load('reasons', []);
  },

  addReason(reasonIndex) {
    const reasons = this.getFoundReasons();
    if (!reasons.includes(reasonIndex)) {
      reasons.push(reasonIndex);
      this.save('reasons', reasons);
    }
    return reasons;
  },

  // === Letters (Section 6) ===
  getOpenedLetters() {
    return this.load('letters', []);
  },

  openLetter(letterIndex) {
    const letters = this.getOpenedLetters();
    if (!letters.includes(letterIndex)) {
      letters.push(letterIndex);
      this.save('letters', letters);
    }
    return letters;
  },

  // === Gashapon (Section 7) ===
  getGashaponCollection() {
    return this.load('gashapon', []);
  },

  addGashapon(item) {
    const collection = this.getGashaponCollection();
    collection.push({ ...item, timestamp: Date.now() });
    this.save('gashapon', collection);
    return collection;
  },

  // === Opening ===
  hasSeenOpening() {
    return this.load('opening_seen', false);
  },

  markOpeningSeen() {
    this.save('opening_seen', true);
  },

  // === Easter Eggs ===
  getEasterEggs() {
    return this.load('easter_eggs', []);
  },

  addEasterEgg(eggId) {
    const eggs = this.getEasterEggs();
    if (!eggs.includes(eggId)) {
      eggs.push(eggId);
      this.save('easter_eggs', eggs);
    }
    return eggs;
  },

  // === Calendar Diary ===
  getDiaryMemories() {
    return this.load('diary_memories', {});
  },

  saveDiaryMemory(dateStr, memoryData) {
    const memories = this.getDiaryMemories();
    memories[dateStr] = memoryData;
    this.save('diary_memories', memories);
    return memories;
  },

  deleteDiaryMemory(dateStr) {
    const memories = this.getDiaryMemories();
    if (memories[dateStr]) {
      delete memories[dateStr];
      this.save('diary_memories', memories);
    }
    return memories;
  },

  // === Reset ===
  resetAll() {
    const keys = Object.keys(localStorage).filter(k => k.startsWith(this.PREFIX));
    keys.forEach(k => localStorage.removeItem(k));
  }
};

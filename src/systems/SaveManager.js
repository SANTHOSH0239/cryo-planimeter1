const SAVE_KEY = 'cryo_planimeter_save';

const DEFAULT_SAVE = {
  highestUnlocked: 1,
  totalScore: 0,
  soundEnabled: true,
  musicEnabled: false,
  levels: {},
};

export class SaveManager {
  static load() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return structuredClone(DEFAULT_SAVE);
      const parsed = JSON.parse(raw);
      return {
        ...structuredClone(DEFAULT_SAVE),
        ...parsed,
        levels: parsed.levels || {},
      };
    } catch {
      return structuredClone(DEFAULT_SAVE);
    }
  }

  static save(data) {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(data));
    } catch (err) {
      console.warn('Failed to save progress to localStorage:', err);
    }
  }

  static recordLevelCompletion(levelId, score, stars) {
    const data = SaveManager.load();
    const prev = data.levels[levelId] || { completed: false, bestScore: 0, stars: 0 };

    data.levels[levelId] = {
      completed: true,
      bestScore: Math.max(prev.bestScore, score),
      stars: Math.max(prev.stars, stars),
    };

    if (levelId >= data.highestUnlocked && levelId < 6) {
      data.highestUnlocked = levelId + 1;
    }

    data.totalScore = Object.values(data.levels).reduce((sum, l) => sum + (l.bestScore || 0), 0);
    SaveManager.save(data);
    return data;
  }

  static reset() {
    const fresh = structuredClone(DEFAULT_SAVE);
    SaveManager.save(fresh);
    return fresh;
  }
}

import { LEVELS } from './levelData.js';

export class LevelManager {
  static getAllLevels() {
    return LEVELS;
  }

  static getLevelById(id) {
    return LEVELS.find((lvl) => lvl.id === id) || LEVELS[0];
  }
}

import { LevelManager } from '../src/levels/LevelManager.js';

export function runProgressionTests() {
  const results = [];
  const levels = LevelManager.getAllLevels();

  results.push({
    name: 'Exactly 6 levels configured',
    pass: levels.length === 6,
    detail: `found ${levels.length}`,
  });

  const progressiveTargets = levels.every((l, idx) => idx === 0 || l.targetPercentage > levels[idx - 1].targetPercentage);
  results.push({
    name: 'Target percentages increase progressively',
    pass: progressiveTargets,
    detail: levels.map((l) => l.targetPercentage).join('%, ') + '%',
  });

  return results;
}

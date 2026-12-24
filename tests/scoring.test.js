import { Scoring } from '../src/game/Scoring.js';

export function runScoringTests() {
  const results = [];

  const finalScore = Scoring.calculateFinalScore({
    baseScore: 1000,
    livesRemaining: 2,
    timeRemaining: 40,
    levelId: 1,
  });
  // 1000 + 500 + 300 + 200 = 2000
  results.push({
    name: 'Final score calculation',
    pass: finalScore === 2000,
    detail: `expected 2000, got ${finalScore}`,
  });

  const stars3 = Scoring.calculateStars(2000, { two: 1200, three: 1800 });
  const stars2 = Scoring.calculateStars(1400, { two: 1200, three: 1800 });
  const stars1 = Scoring.calculateStars(900, { two: 1200, three: 1800 });

  results.push({
    name: 'Star rating thresholds',
    pass: stars3 === 3 && stars2 === 2 && stars1 === 1,
    detail: `got ${stars3}, ${stars2}, ${stars1}`,
  });

  return results;
}

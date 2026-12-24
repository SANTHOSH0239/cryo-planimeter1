export class Scoring {
  static calculateFinalScore({ baseScore, livesRemaining, timeRemaining, levelId }) {
    const completionBonus = 500 * levelId;
    const livesBonus = Math.max(0, livesRemaining) * 150;
    const timeBonus = Math.max(0, Math.floor(timeRemaining)) * 5;
    return baseScore + completionBonus + livesBonus + timeBonus;
  }

  static calculateStars(finalScore, starThresholds = { two: 1500, three: 2500 }) {
    if (finalScore >= starThresholds.three) return 3;
    if (finalScore >= starThresholds.two) return 2;
    return 1;
  }
}

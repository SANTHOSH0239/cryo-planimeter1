import { LevelManager } from '../levels/LevelManager.js';

export class LevelSelection {
  constructor(app) {
    this.app = app;
  }

  render(container) {
    const levels = LevelManager.getAllLevels();
    const progress = this.app.getProgress();

    const cardsHtml = levels
      .map((lvl) => {
        const unlocked = lvl.id <= progress.highestUnlocked;
        const record = progress.levels[lvl.id] || { completed: false, bestScore: 0, stars: 0 };
        const starsStr = '★'.repeat(record.stars) + '☆'.repeat(3 - record.stars);

        return `
          <div class="level-card ${unlocked ? '' : 'locked'}">
            <div class="level-header">
              <span class="level-num">LEVEL ${lvl.id}</span>
              <span class="level-diff">${lvl.difficulty}</span>
            </div>
            <h3 class="level-name">${lvl.name}</h3>
            <p class="level-meta">${lvl.width}×${lvl.height} • Target: ${lvl.targetPercentage}%</p>
            <div class="level-stats">
              <span class="stars">${starsStr}</span>
              <span class="best-score">Best: ${record.bestScore}</span>
            </div>
            <button class="btn ${unlocked ? 'btn-primary' : 'btn-secondary'}" data-level="${lvl.id}" ${unlocked ? '' : 'disabled'}>
              ${unlocked ? (record.completed ? 'REPLAY' : 'START') : '🔒 LOCKED'}
            </button>
          </div>
        `;
      })
      .join('');

    container.innerHTML = `
      <div class="cryo-panel levels-panel">
        <h2 class="panel-title">SELECT CRYOGENIC VAULT</h2>
        <div class="levels-grid">${cardsHtml}</div>
        <div class="panel-actions">
          <button class="btn btn-secondary" id="btn-levels-menu">← BACK TO MENU</button>
        </div>
      </div>
    `;

    container.querySelectorAll('button[data-level]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = Number(btn.getAttribute('data-level'));
        this.app.startLevel(id);
      });
    });

    container.querySelector('#btn-levels-menu').addEventListener('click', () => {
      this.app.navigate('menu');
    });
  }
}

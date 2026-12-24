import { Game } from '../game/Game.js';
import { Scoring } from '../game/Scoring.js';
import { LevelManager } from '../levels/LevelManager.js';
import { InputManager } from '../systems/InputManager.js';
import { EffectsManager } from '../systems/EffectsManager.js';
import { SaveManager } from '../systems/SaveManager.js';
import { PauseMenu } from './PauseMenu.js';
import { GameOver } from './GameOver.js';
import { VictoryScreen } from './VictoryScreen.js';

export class GameHUD {
  constructor(app) {
    this.app = app;
    this.rafId = null;
    this.input = new InputManager();
    this.effects = new EffectsManager();
    this.game = null;
  }

  destroy() {
    if (this.rafId) cancelAnimationFrame(this.rafId);
    this.input.detach();
  }

  render(container, { levelId = 1 } = {}) {
    this.destroy();
    const level = LevelManager.getLevelById(levelId);

    container.innerHTML = `
      <div class="game-layout">
        <div class="hud-bar">
          <div class="hud-item"><span class="hud-label">LEVEL ${level.id}</span><span class="hud-val">${level.name}</span></div>
          <div class="hud-item"><span class="hud-label">SCORE</span><span class="hud-val" id="hud-score">0</span></div>
          <div class="hud-item"><span class="hud-label">TERRITORY</span><span class="hud-val" id="hud-territory">0% / ${level.targetPercentage}%</span></div>
          <div class="hud-item"><span class="hud-label">LIVES</span><span class="hud-val" id="hud-lives">${'♥'.repeat(level.lives)}</span></div>
          <div class="hud-item"><span class="hud-label">TIME</span><span class="hud-val" id="hud-time">${level.timeLimit}s</span></div>
          <div class="hud-item"><span class="hud-label">EMP</span><span class="hud-val" id="hud-emp">${level.empInterval > 0 ? level.empInterval + 's' : 'OFF'}</span></div>
          <div class="hud-actions">
            <button class="btn btn-secondary btn-sm" id="btn-hud-pause">❚❚</button>
            <button class="btn btn-secondary btn-sm" id="btn-hud-restart">↻</button>
            <button class="btn btn-secondary btn-sm" id="btn-hud-menu">☰</button>
          </div>
        </div>

        <div class="canvas-wrapper">
          <canvas id="game-canvas"></canvas>
          <div id="game-overlay" class="game-overlay hidden"></div>
        </div>

        <div class="mobile-controls">
          <div class="dpad">
            <button class="dpad-btn" id="dpad-up">▲</button>
            <div class="dpad-mid">
              <button class="dpad-btn" id="dpad-left">◀</button>
              <button class="dpad-btn dpad-action" id="dpad-action">●</button>
              <button class="dpad-btn" id="dpad-right">▶</button>
            </div>
            <button class="dpad-btn" id="dpad-down">▼</button>
          </div>
          <div class="controls-hint">Arrows/WASD to Move • Space/E or ● on Switch to Trace</div>
        </div>
      </div>
    `;

    const canvas = container.querySelector('#game-canvas');
    const ctx = canvas.getContext('2d');
    const overlay = container.querySelector('#game-overlay');

    const maxBoardPx = Math.min(window.innerWidth - 36, 520);
    const audio = this.app.audio;

    this.game = new Game(level, {
      onMove: () => audio.playMove(),
      onBoundaryStart: () => audio.playBoundaryStart(),
      onCapture: () => {
        audio.playCapture();
        const cs = this.game.grid.cellSize;
        this.effects.spawnBurst((this.game.player.x + 0.5) * cs, (this.game.player.y + 0.5) * cs, '#00f0ff', 16);
      },
      onValve: () => {
        audio.playValve();
        const cs = this.game.grid.cellSize;
        this.effects.spawnBurst((this.game.player.x + 0.5) * cs, (this.game.player.y + 0.5) * cs, '#3b82f6', 14);
      },
      onEMP: () => audio.playEMP(),
      onFracture: () => audio.playFracture(),
      onGameOver: (score) => {
        audio.playGameOver();
        GameOver.render(overlay, {
          score,
          onRestart: () => this.render(container, { levelId: level.id }),
          onLevels: () => {
            this.destroy();
            this.app.navigate('levels');
          },
        });
      },
      onWin: ({ score, capturedPercentage, elapsedTime, livesRemaining }) => {
        audio.playWin();
        const finalScore = Scoring.calculateFinalScore({
          baseScore: score,
          livesRemaining,
          timeRemaining: this.game.timeRemaining,
          levelId: level.id,
        });
        const stars = Scoring.calculateStars(finalScore, level.starThresholds);
        SaveManager.recordLevelCompletion(level.id, finalScore, stars);

        VictoryScreen.render(overlay, {
          level,
          finalScore,
          capturedPercentage,
          elapsedTime,
          stars,
          onNext: () => this.render(container, { levelId: level.id + 1 }),
          onReplay: () => this.render(container, { levelId: level.id }),
          onLevels: () => {
            this.destroy();
            this.app.navigate('levels');
          },
        });
      },
    });

    const cs = this.game.grid.computeCellSize(maxBoardPx);
    canvas.width = level.width * cs;
    canvas.height = level.height * cs;

    this.input.onMove = (dx, dy) => this.game.movePlayer(dx, dy);
    this.input.onAction = () => this.game.activateAction();
    this.input.onPause = () => togglePause();
    this.input.attach();
    this.input.bindMobileControls(container);

    const togglePause = () => {
      if (this.game.ended) return;
      this.game.togglePause();
      if (this.game.paused) {
        PauseMenu.render(overlay, {
          onResume: () => {
            this.game.togglePause();
            overlay.classList.add('hidden');
          },
          onRestart: () => this.render(container, { levelId: level.id }),
          onMenu: () => {
            this.destroy();
            this.app.navigate('menu');
          },
        });
      } else {
        overlay.classList.add('hidden');
      }
    };

    container.querySelector('#btn-hud-pause').addEventListener('click', togglePause);
    container.querySelector('#btn-hud-restart').addEventListener('click', () => this.render(container, { levelId: level.id }));
    container.querySelector('#btn-hud-menu').addEventListener('click', () => {
      this.destroy();
      this.app.navigate('menu');
    });

    const hudScore = container.querySelector('#hud-score');
    const hudTerritory = container.querySelector('#hud-territory');
    const hudLives = container.querySelector('#hud-lives');
    const hudTime = container.querySelector('#hud-time');
    const hudEmp = container.querySelector('#hud-emp');

    let lastTime = performance.now();
    const loop = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      this.game.update(dt);
      this.effects.update(dt);

      this.game.render(ctx, now);
      this.effects.render(ctx);

      hudScore.textContent = String(this.game.score);
      hudTerritory.textContent = `${this.game.capturedPercentage}% / ${level.targetPercentage}%`;
      hudLives.textContent = '♥'.repeat(Math.max(0, this.game.lives));
      hudTime.textContent = `${Math.ceil(this.game.timeRemaining)}s`;

      const empStatus = this.game.emp.getStatus();
      if (!empStatus.enabled) {
        hudEmp.textContent = 'OFF';
        hudEmp.style.color = 'var(--text-muted)';
      } else if (empStatus.activeLock) {
        hudEmp.textContent = `LOCK ${empStatus.countdown}s`;
        hudEmp.style.color = 'var(--emp-orange)';
      } else {
        hudEmp.textContent = `${empStatus.countdown}s`;
        hudEmp.style.color = 'var(--cyan-glow)';
      }

      this.rafId = requestAnimationFrame(loop);
    };

    this.rafId = requestAnimationFrame(loop);
  }
}

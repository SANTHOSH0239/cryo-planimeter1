import { Grid } from './Grid.js';
import { Player } from './Player.js';
import { Boundary } from './Boundary.js';
import { Territory } from './Territory.js';
import { FrostValve } from './FrostValve.js';
import { BoundarySwitch } from './BoundarySwitch.js';
import { EMPSystem } from './EMPSystem.js';
import { FrostFracture } from './FrostFracture.js';
import { Collision } from './Collision.js';

export class Game {
  constructor(levelConfig, callbacks = {}) {
    this.config = levelConfig;
    this.callbacks = callbacks;

    this.grid = new Grid(levelConfig.width, levelConfig.height);
    levelConfig.fractures.forEach((f) => {
      const cell = this.grid.getCell(f.x, f.y);
      if (cell) cell.fracture = true;
    });

    this.player = new Player(levelConfig.startPos.x, levelConfig.startPos.y);
    this.boundary = new Boundary();
    this.valves = levelConfig.valves.map((v) => new FrostValve(v));
    this.switches = levelConfig.switches.map((s) => new BoundarySwitch(s));
    this.emp = new EMPSystem(levelConfig.empInterval, levelConfig.empDuration);

    this.lastUsedSwitch = null;
    this.lives = levelConfig.lives;
    this.timeRemaining = levelConfig.timeLimit;
    this.elapsedTime = 0;
    this.score = 0;
    this.capturedPercentage = 0;
    this.paused = false;
    this.ended = false;
    this.warningFlash = 0;
    this.empFlash = 0;

    this.emp.onPulse = (lockedSw) => {
      this.empFlash = 0.6;
      if (lockedSw && this.boundary.active) {
        this.boundary.cancel();
      }
      if (this.callbacks.onEMP) this.callbacks.onEMP();
    };
  }

  togglePause() {
    if (this.ended) return;
    this.paused = !this.paused;
  }

  movePlayer(dx, dy) {
    if (this.paused || this.ended) return;

    const nx = this.player.x + dx;
    const ny = this.player.y + dy;
    if (!this.grid.inBounds(nx, ny)) return;

    if (Collision.isFracture(this.grid, nx, ny)) {
      this.handleFractureHit();
      return;
    }

    const moved = this.player.move(dx, dy, this.grid);
    if (!moved) return;

    if (this.callbacks.onMove) this.callbacks.onMove();

    // Check frost valve activation
    const valve = this.valves.find((v) => v.x === nx && v.y === ny);
    if (valve && valve.canActivate(this.valves)) {
      valve.activate();
      this.score += 200;
      if (this.callbacks.onValve) this.callbacks.onValve();
    }

    // Extend active boundary
    if (this.boundary.active) {
      const stepRes = this.boundary.addStep(nx, ny);
      if (stepRes.status === 'closed') {
        this.completeBoundary(stepRes.path);
      } else {
        // Also close if player steps onto any unlocked switch with >= 3 steps
        const sw = this.switches.find((s) => s.x === nx && s.y === ny);
        if (sw && sw.canInteract() && this.boundary.path.length >= 4) {
          this.completeBoundary(this.boundary.path);
        }
      }
    }

    this.checkWinCondition();
  }

  activateAction() {
    if (this.paused || this.ended) return;

    const sw = this.switches.find((s) => s.x === this.player.x && s.y === this.player.y);
    if (sw) {
      if (!sw.canInteract()) {
        if (this.callbacks.onLocked) this.callbacks.onLocked();
        return;
      }
      if (!this.boundary.active) {
        this.lastUsedSwitch = sw;
        sw.active = true;
        this.boundary.start(sw.x, sw.y);
        if (this.callbacks.onBoundaryStart) this.callbacks.onBoundaryStart();
      } else if (this.boundary.path.length >= 4) {
        this.completeBoundary(this.boundary.path);
      }
    }
  }

  completeBoundary(path) {
    const res = Territory.captureFromBoundary(this.grid, path);
    this.boundary.cancel();
    this.switches.forEach((s) => (s.active = false));

    if (res.newlyCaptured.length > 0) {
      this.score += res.newlyCaptured.length * 25;
      if (this.callbacks.onCapture) this.callbacks.onCapture(res.newlyCaptured.length);
    }
    this.capturedPercentage = res.percentage;
    this.checkWinCondition();
  }

  handleFractureHit() {
    this.lives -= 1;
    this.score = Math.max(0, this.score - 100);
    this.boundary.cancel();
    this.switches.forEach((s) => (s.active = false));
    this.player.resetToStart();
    this.warningFlash = 0.6;

    if (this.callbacks.onFracture) this.callbacks.onFracture();

    if (this.lives <= 0) {
      this.ended = true;
      if (this.callbacks.onGameOver) this.callbacks.onGameOver(this.score);
    }
  }

  checkWinCondition() {
    if (this.ended) return;
    const allValvesActive = this.valves.every((v) => v.activated);
    if (allValvesActive && this.capturedPercentage >= this.config.targetPercentage) {
      this.ended = true;
      if (this.callbacks.onWin) {
        this.callbacks.onWin({
          score: this.score,
          capturedPercentage: this.capturedPercentage,
          elapsedTime: Math.round(this.elapsedTime),
          livesRemaining: this.lives,
        });
      }
    }
  }

  update(dt) {
    if (this.paused || this.ended) return;

    this.elapsedTime += dt;
    this.timeRemaining = Math.max(0, this.timeRemaining - dt);
    if (this.timeRemaining === 0) {
      this.ended = true;
      if (this.callbacks.onGameOver) this.callbacks.onGameOver(this.score);
      return;
    }

    this.player.update(dt);
    this.valves.forEach((v) => v.update(dt));
    this.emp.update(dt, this.lastUsedSwitch);

    if (this.warningFlash > 0) this.warningFlash = Math.max(0, this.warningFlash - dt);
    if (this.empFlash > 0) this.empFlash = Math.max(0, this.empFlash - dt);
  }

  render(ctx, time = 0) {
    const cs = this.grid.cellSize;
    this.grid.render(ctx, time);
    FrostFracture.renderAll(ctx, this.grid, cs);
    this.switches.forEach((s) => s.render(ctx, cs, time));
    this.valves.forEach((v) => v.render(ctx, cs, time));
    this.boundary.render(ctx, cs, time);
    this.player.render(ctx, cs, this.boundary.active);

    if (this.warningFlash > 0) {
      ctx.fillStyle = `rgba(239, 68, 68, ${this.warningFlash * 0.45})`;
      ctx.fillRect(0, 0, this.grid.width * cs, this.grid.height * cs);
    }
    if (this.empFlash > 0) {
      ctx.fillStyle = `rgba(255, 140, 0, ${this.empFlash * 0.35})`;
      ctx.fillRect(0, 0, this.grid.width * cs, this.grid.height * cs);
    }
  }
}

export class BoundarySwitch {
  constructor({ id, x, y }) {
    this.id = id;
    this.x = x;
    this.y = y;
    this.locked = false;
    this.active = false;
  }

  canInteract() {
    return !this.locked;
  }

  setLocked(locked) {
    this.locked = Boolean(locked);
    if (this.locked) {
      this.active = false;
    }
  }

  render(ctx, cellSize, time = 0) {
    const cx = (this.x + 0.5) * cellSize;
    const cy = (this.y + 0.5) * cellSize;
    const half = cellSize * 0.28;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(Math.PI / 4);

    if (this.locked) {
      ctx.shadowColor = '#ff8c00';
      ctx.shadowBlur = 14;
      ctx.fillStyle = 'rgba(255, 140, 0, 0.35)';
      ctx.strokeStyle = '#ff8c00';
    } else if (this.active) {
      ctx.shadowColor = '#00f0ff';
      ctx.shadowBlur = 14;
      ctx.fillStyle = 'rgba(0, 240, 255, 0.45)';
      ctx.strokeStyle = '#00f0ff';
    } else {
      ctx.shadowColor = '#38bdf8';
      ctx.shadowBlur = 8;
      ctx.fillStyle = 'rgba(56, 189, 248, 0.22)';
      ctx.strokeStyle = '#7dd3fc';
    }

    ctx.lineWidth = 2;
    ctx.fillRect(-half, -half, half * 2, half * 2);
    ctx.strokeRect(-half, -half, half * 2, half * 2);

    ctx.restore();
  }
}

export class Boundary {
  constructor() {
    this.active = false;
    this.path = [];
  }

  start(x, y) {
    this.active = true;
    this.path = [{ x, y }];
  }

  cancel() {
    this.active = false;
    this.path = [];
  }

  hasPoint(x, y) {
    return this.path.some((p) => p.x === x && p.y === y);
  }

  addStep(x, y) {
    if (!this.active) return { status: 'inactive' };

    const last = this.path[this.path.length - 1];
    if (last && last.x === x && last.y === y) {
      return { status: 'same' };
    }

    // Check if closing loop by returning to start (with at least 4 cells for a valid loop)
    if (this.path.length >= 4 && this.path[0].x === x && this.path[0].y === y) {
      this.path.push({ x, y });
      return { status: 'closed', path: [...this.path] };
    }

    // Prevent immediate backtrack onto previous cell
    if (this.path.length >= 2) {
      const prev = this.path[this.path.length - 2];
      if (prev.x === x && prev.y === y) {
        return { status: 'backtrack_blocked' };
      }
    }

    // Self-intersection with earlier segment closes a sub-loop if >= 4
    const hitIndex = this.path.findIndex((p) => p.x === x && p.y === y);
    if (hitIndex !== -1) {
      const subLoop = this.path.slice(hitIndex);
      if (subLoop.length >= 4) {
        subLoop.push({ x, y });
        return { status: 'closed', path: subLoop };
      }
      return { status: 'invalid' };
    }

    this.path.push({ x, y });
    return { status: 'extended' };
  }

  render(ctx, cellSize, time = 0) {
    if (!this.active || this.path.length === 0) return;

    ctx.save();
    const glow = 10 + 4 * Math.sin(time * 0.008);
    ctx.shadowColor = '#00f0ff';
    ctx.shadowBlur = glow;
    ctx.strokeStyle = '#00f0ff';
    ctx.lineWidth = Math.max(3, cellSize * 0.14);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    ctx.beginPath();
    this.path.forEach((pt, idx) => {
      const cx = (pt.x + 0.5) * cellSize;
      const cy = (pt.y + 0.5) * cellSize;
      if (idx === 0) ctx.moveTo(cx, cy);
      else ctx.lineTo(cx, cy);
    });
    ctx.stroke();

    // Highlight nodes
    ctx.fillStyle = '#e0f2fe';
    this.path.forEach((pt) => {
      const cx = (pt.x + 0.5) * cellSize;
      const cy = (pt.y + 0.5) * cellSize;
      ctx.beginPath();
      ctx.arc(cx, cy, Math.max(2, cellSize * 0.08), 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.restore();
  }
}

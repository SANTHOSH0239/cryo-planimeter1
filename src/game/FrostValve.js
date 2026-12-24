export class FrostValve {
  constructor({ x, y, order = null }) {
    this.x = x;
    this.y = y;
    this.order = order; // null for any-order, or 1, 2, 3... for sequential
    this.activated = false;
    this.pulseAnim = 0;
  }

  canActivate(allValves) {
    if (this.activated) return false;
    if (this.order === null) return true;
    // All valves with smaller order must be activated first
    return allValves
      .filter((v) => v.order !== null && v.order < this.order)
      .every((v) => v.activated);
  }

  activate() {
    this.activated = true;
    this.pulseAnim = 1.0;
  }

  update(dt) {
    if (this.pulseAnim > 0) {
      this.pulseAnim = Math.max(0, this.pulseAnim - dt * 2.5);
    }
  }

  render(ctx, cellSize, time = 0) {
    const cx = (this.x + 0.5) * cellSize;
    const cy = (this.y + 0.5) * cellSize;
    const r = cellSize * 0.32;

    ctx.save();
    ctx.shadowColor = this.activated ? '#00f0ff' : '#3b82f6';
    ctx.shadowBlur = this.activated ? 16 : 8;

    // Outer valve ring
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fillStyle = this.activated ? 'rgba(0, 240, 255, 0.35)' : 'rgba(59, 130, 246, 0.25)';
    ctx.fill();
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = this.activated ? '#00f0ff' : '#3b82f6';
    ctx.stroke();

    // Inner valve cross
    ctx.beginPath();
    ctx.moveTo(cx - r * 0.5, cy);
    ctx.lineTo(cx + r * 0.5, cy);
    ctx.moveTo(cx, cy - r * 0.5);
    ctx.lineTo(cx, cy + r * 0.5);
    ctx.strokeStyle = this.activated ? '#e0f2fe' : '#93c5fd';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Sequential order label
    if (this.order !== null) {
      ctx.fillStyle = '#f0f9ff';
      ctx.font = `bold ${Math.max(10, Math.floor(cellSize * 0.32))}px Consolas, monospace`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(this.order), cx, cy - r * 0.95);
    }

    // Activation ripple
    if (this.pulseAnim > 0) {
      ctx.beginPath();
      ctx.arc(cx, cy, r * (1 + (1 - this.pulseAnim) * 0.9), 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(0, 240, 255, ${this.pulseAnim})`;
      ctx.lineWidth = 2;
      ctx.stroke();
    }

    ctx.restore();
  }
}

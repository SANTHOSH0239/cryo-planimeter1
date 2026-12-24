export class Player {
  constructor(startX = 0, startY = 0) {
    this.startX = startX;
    this.startY = startY;
    this.x = startX;
    this.y = startY;
    this.visualX = startX;
    this.visualY = startY;
    this.rotation = 0;
  }

  resetToStart() {
    this.x = this.startX;
    this.y = this.startY;
    this.visualX = this.startX;
    this.visualY = this.startY;
  }

  move(dx, dy, grid) {
    const nx = this.x + dx;
    const ny = this.y + dy;
    if (!grid.inBounds(nx, ny)) {
      return false;
    }
    this.x = nx;
    this.y = ny;
    this.rotation += (dx !== 0 ? dx : dy) * 0.6;
    return true;
  }

  update(dt) {
    const speed = Math.min(1, dt * 18);
    this.visualX += (this.x - this.visualX) * speed;
    this.visualY += (this.y - this.visualY) * speed;
  }

  render(ctx, cellSize, isDrawing = false) {
    const cx = (this.visualX + 0.5) * cellSize;
    const cy = (this.visualY + 0.5) * cellSize;
    const radius = cellSize * 0.36;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(this.rotation);

    // Outer cyan glow
    ctx.shadowColor = isDrawing ? '#00f0ff' : '#38bdf8';
    ctx.shadowBlur = isDrawing ? 16 : 10;

    // Wheel rim
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, Math.PI * 2);
    ctx.strokeStyle = isDrawing ? '#00f0ff' : '#38bdf8';
    ctx.lineWidth = Math.max(2.5, cellSize * 0.08);
    ctx.stroke();

    // Inner hub
    ctx.beginPath();
    ctx.arc(0, 0, radius * 0.38, 0, Math.PI * 2);
    ctx.fillStyle = '#e0f2fe';
    ctx.fill();

    // Spokes
    ctx.strokeStyle = '#7dd3fc';
    ctx.lineWidth = 1.5;
    for (let i = 0; i < 4; i++) {
      const angle = (i * Math.PI) / 2;
      ctx.beginPath();
      ctx.moveTo(Math.cos(angle) * radius * 0.38, Math.sin(angle) * radius * 0.38);
      ctx.lineTo(Math.cos(angle) * radius * 0.9, Math.sin(angle) * radius * 0.9);
      ctx.stroke();
    }

    ctx.restore();
  }
}

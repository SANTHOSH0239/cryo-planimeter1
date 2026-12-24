export class Grid {
  constructor(width = 8, height = 8) {
    this.width = width;
    this.height = height;
    this.cellSize = 40;
    this.cells = this.createCells(width, height);
  }

  createCells(width, height) {
    const grid = [];
    for (let y = 0; y < height; y++) {
      const row = [];
      for (let x = 0; x < width; x++) {
        row.push({
          x,
          y,
          captured: false,
          fracture: false,
          captureAnim: 0,
        });
      }
      grid.push(row);
    }
    return grid;
  }

  inBounds(x, y) {
    return x >= 0 && y >= 0 && x < this.width && y < this.height;
  }

  getCell(x, y) {
    if (!this.inBounds(x, y)) return null;
    return this.cells[y][x];
  }

  computeCellSize(maxPixelSize = 540) {
    const maxDim = Math.max(this.width, this.height);
    this.cellSize = Math.max(20, Math.floor(maxPixelSize / maxDim));
    return this.cellSize;
  }

  render(ctx, time = 0) {
    const cs = this.cellSize;
    const totalW = this.width * cs;
    const totalH = this.height * cs;

    // Dark navy cryogenic vault background
    ctx.fillStyle = '#050d1a';
    ctx.fillRect(0, 0, totalW, totalH);

    // Render cells
    for (let y = 0; y < this.height; y++) {
      for (let x = 0; x < this.width; x++) {
        const cell = this.cells[y][x];
        const px = x * cs;
        const py = y * cs;

        if (cell.captured) {
          // Frozen white-ice territory tile
          ctx.fillStyle = 'rgba(224, 242, 254, 0.85)';
          ctx.fillRect(px + 1, py + 1, cs - 2, cs - 2);

          ctx.strokeStyle = 'rgba(56, 189, 248, 0.55)';
          ctx.lineWidth = 1;
          ctx.strokeRect(px + 2.5, py + 2.5, cs - 5, cs - 5);
        } else {
          // Subtle dark lab floor tile
          ctx.fillStyle = (x + y) % 2 === 0 ? 'rgba(11, 25, 46, 0.7)' : 'rgba(8, 20, 38, 0.7)';
          ctx.fillRect(px, py, cs, cs);
        }
      }
    }

    // Glowing ice-blue grid lines
    const pulse = 0.25 + 0.08 * Math.sin(time * 0.002);
    ctx.strokeStyle = `rgba(56, 189, 248, ${pulse})`;
    ctx.lineWidth = 1;

    ctx.beginPath();
    for (let x = 0; x <= this.width; x++) {
      const px = x * cs + 0.5;
      ctx.moveTo(px, 0);
      ctx.lineTo(px, totalH);
    }
    for (let y = 0; y <= this.height; y++) {
      const py = y * cs + 0.5;
      ctx.moveTo(0, py);
      ctx.lineTo(totalW, py);
    }
    ctx.stroke();

    // Outer vault border
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2;
    ctx.strokeRect(1, 1, totalW - 2, totalH - 2);
  }
}

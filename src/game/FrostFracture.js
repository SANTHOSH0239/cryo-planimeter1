export class FrostFracture {
  static renderAll(ctx, grid, cellSize) {
    for (let y = 0; y < grid.height; y++) {
      for (let x = 0; x < grid.width; x++) {
        const cell = grid.cells[y][x];
        if (!cell.fracture) continue;

        const px = x * cellSize;
        const py = y * cellSize;

        ctx.save();
        ctx.fillStyle = 'rgba(239, 68, 68, 0.22)';
        ctx.fillRect(px + 1, py + 1, cellSize - 2, cellSize - 2);

        ctx.strokeStyle = '#ef4444';
        ctx.shadowColor = '#ef4444';
        ctx.shadowBlur = 8;
        ctx.lineWidth = 2;

        // Jagged fracture X / crack
        ctx.beginPath();
        ctx.moveTo(px + cellSize * 0.2, py + cellSize * 0.2);
        ctx.lineTo(px + cellSize * 0.5, py + cellSize * 0.45);
        ctx.lineTo(px + cellSize * 0.8, py + cellSize * 0.22);
        ctx.moveTo(px + cellSize * 0.22, py + cellSize * 0.8);
        ctx.lineTo(px + cellSize * 0.52, py + cellSize * 0.55);
        ctx.lineTo(px + cellSize * 0.8, py + cellSize * 0.78);
        ctx.stroke();

        ctx.restore();
      }
    }
  }
}

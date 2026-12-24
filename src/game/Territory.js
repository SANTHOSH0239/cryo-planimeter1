export class Territory {
  /**
   * Computes which cells are enclosed by a closed boundary path using exterior flood-fill.
   * Returns { newlyCaptured: Array<{x,y}>, totalCaptured: number, percentage: number }
   */
  static captureFromBoundary(grid, boundaryPath) {
    const w = grid.width;
    const h = grid.height;

    const isBoundary = Array.from({ length: h }, () => Array(w).fill(false));
    for (const pt of boundaryPath) {
      if (grid.inBounds(pt.x, pt.y)) {
        isBoundary[pt.y][pt.x] = true;
      }
    }

    // Flood fill from all grid edges that are not boundary cells
    const outside = Array.from({ length: h }, () => Array(w).fill(false));
    const queue = [];

    for (let x = 0; x < w; x++) {
      if (!isBoundary[0][x]) {
        outside[0][x] = true;
        queue.push([x, 0]);
      }
      if (!isBoundary[h - 1][x] && !outside[h - 1][x]) {
        outside[h - 1][x] = true;
        queue.push([x, h - 1]);
      }
    }
    for (let y = 0; y < h; y++) {
      if (!isBoundary[y][0] && !outside[y][0]) {
        outside[y][0] = true;
        queue.push([0, y]);
      }
      if (!isBoundary[y][w - 1] && !outside[y][w - 1]) {
        outside[y][w - 1] = true;
        queue.push([w - 1, y]);
      }
    }

    const dirs = [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
    ];

    let head = 0;
    while (head < queue.length) {
      const [cx, cy] = queue[head++];
      for (const [dx, dy] of dirs) {
        const nx = cx + dx;
        const ny = cy + dy;
        if (nx >= 0 && ny >= 0 && nx < w && ny < h) {
          if (!outside[ny][nx] && !isBoundary[ny][nx]) {
            outside[ny][nx] = true;
            queue.push([nx, ny]);
          }
        }
      }
    }

    const newlyCaptured = [];
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        if (!outside[y][x]) {
          const cell = grid.getCell(x, y);
          if (cell && !cell.fracture && !cell.captured) {
            cell.captured = true;
            newlyCaptured.push({ x, y });
          }
        }
      }
    }

    const stats = Territory.getStats(grid);
    return {
      newlyCaptured,
      totalCaptured: stats.capturedCount,
      percentage: stats.percentage,
    };
  }

  static getStats(grid) {
    let totalCapturable = 0;
    let capturedCount = 0;

    for (let y = 0; y < grid.height; y++) {
      for (let x = 0; x < grid.width; x++) {
        const cell = grid.cells[y][x];
        if (!cell.fracture) {
          totalCapturable++;
          if (cell.captured) capturedCount++;
        }
      }
    }

    const percentage = totalCapturable > 0
      ? Math.round((capturedCount / totalCapturable) * 100)
      : 0;

    return { totalCapturable, capturedCount, percentage };
  }
}

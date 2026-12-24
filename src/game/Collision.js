export class Collision {
  static isFracture(grid, x, y) {
    const cell = grid.getCell(x, y);
    return Boolean(cell && cell.fracture);
  }
}

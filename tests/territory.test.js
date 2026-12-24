import { Grid } from '../src/game/Grid.js';
import { Territory } from '../src/game/Territory.js';

export function runTerritoryTests() {
  const results = [];

  // Test 1: 3x3 square loop on 6x6 grid captures 9 cells (25%)
  {
    const grid = new Grid(6, 6);
    const path = [
      { x: 1, y: 1 }, { x: 2, y: 1 }, { x: 3, y: 1 },
      { x: 3, y: 2 }, { x: 3, y: 3 },
      { x: 2, y: 3 }, { x: 1, y: 3 },
      { x: 1, y: 2 }, { x: 1, y: 1 },
    ];
    const res = Territory.captureFromBoundary(grid, path);
    const pass = res.newlyCaptured.length === 9 && res.totalCaptured === 9 && res.percentage === 25;
    results.push({ name: '3x3 loop captures 9 cells (25%)', pass, detail: `got ${res.newlyCaptured.length} cells, ${res.percentage}%` });
  }

  // Test 2: Re-capturing same loop yields 0 newlyCaptured
  {
    const grid = new Grid(6, 6);
    const path = [
      { x: 1, y: 1 }, { x: 2, y: 1 }, { x: 3, y: 1 },
      { x: 3, y: 2 }, { x: 3, y: 3 },
      { x: 2, y: 3 }, { x: 1, y: 3 },
      { x: 1, y: 2 }, { x: 1, y: 1 },
    ];
    Territory.captureFromBoundary(grid, path);
    const res2 = Territory.captureFromBoundary(grid, path);
    const pass = res2.newlyCaptured.length === 0 && res2.totalCaptured === 9;
    results.push({ name: 'Duplicate capture yields 0 new cells', pass, detail: `got ${res2.newlyCaptured.length} new` });
  }

  // Test 3: Fracture inside loop is not captured
  {
    const grid = new Grid(6, 6);
    grid.getCell(2, 2).fracture = true;
    const path = [
      { x: 1, y: 1 }, { x: 2, y: 1 }, { x: 3, y: 1 },
      { x: 3, y: 2 }, { x: 3, y: 3 },
      { x: 2, y: 3 }, { x: 1, y: 3 },
      { x: 1, y: 2 }, { x: 1, y: 1 },
    ];
    const res = Territory.captureFromBoundary(grid, path);
    const pass = res.newlyCaptured.length === 8 && !grid.getCell(2, 2).captured;
    results.push({ name: 'Fracture cell inside loop is excluded', pass, detail: `got ${res.newlyCaptured.length} cells` });
  }

  return results;
}

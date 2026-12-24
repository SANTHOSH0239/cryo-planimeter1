export const LEVELS = [
  {
    id: 1,
    name: 'Frost Initiation',
    environment: 'Basic Cryogenic Storage Vault',
    difficulty: 'Easy',
    width: 8,
    height: 8,
    targetPercentage: 20,
    startPos: { x: 1, y: 1 },
    valves: [
      { x: 5, y: 4, order: null },
    ],
    switches: [
      { id: 'sw-1', x: 1, y: 1 },
    ],
    fractures: [
      { x: 3, y: 6 },
      { x: 6, y: 2 },
    ],
    empInterval: 0,
    empDuration: 0,
    timeLimit: 120,
    lives: 3,
    starThresholds: { two: 1200, three: 1800 },
    specialMechanics: 'Basic movement, boundary drawing, and first frost valve.',
  },
];

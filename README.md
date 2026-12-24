# CRYO PLANIMETER

A 2D Grid-Based Territory Capture Puzzle set inside a Cryogenic Science Laboratory / Frozen Storage Vault.

## Game Description
Players control a boundary wheel that navigates cryogenic grid vaults, activates frost valves and boundary switches, traces closed boundaries to capture exact territory percentages using a flood-fill algorithm, and manages periodic EMP pulses and brittle frost fractures.

## Features
- **6 Progressive Levels** from 8×8 to 18×18 grids with increasing territory targets (20% to 70%).
- **Accurate Territory Capture** using exterior flood-fill area detection.
- **Frost Valves** (including sequential 1→N activation in later vaults).
- **EMP Pulse System** that periodically locks the most recently used boundary switch with a live countdown.
- **Frost Fractures** that block unsafe movement and deduct lives on collision.
- **Scoring & 3-Star Rating** with `localStorage` persistence.
- **Web Audio API** synthesized cryogenic sound effects and optional ambient lab audio.
- **Responsive Desktop & Mobile Controls** (Arrow keys, WASD, Space/E, and on-screen D-pad).

## Technologies Used
- HTML5 & HTML5 Canvas API
- CSS3 (Responsive Glassmorphic Cryogenic Theme)
- Vanilla ES6+ JavaScript (ES Modules)
- Web Audio API & `localStorage`

## How to Run Locally
Because the project uses ES Modules (`<script type="module">`), serve the root directory over HTTP:

```bash
# Using Python 3
python -m http.server 8080

# Or using Node.js
npx serve .
```
Then open `http://localhost:8080` in your browser.

## Controls
- **Move:** `Arrow Keys` or `W A S D` (or on-screen D-pad on mobile)
- **Activate Switch / Close Boundary:** `Space` or `E` (or center `●` button)
- **Pause:** `Esc` or `P`

## Levels
1. **Frost Initiation** (8×8, Easy) — Capture 20%, 1 valve, 1 switch, no EMP.
2. **Valve Network** (10×10, Easy to Medium) — Capture 30%, 2 valves, 2 switches, basic fractures, first EMP.
3. **EMP Disturbance** (12×12, Medium) — Capture 40%, 3 valves, 3 switches, regular EMP.
4. **Fracture Maze** (14×14, Medium to Hard) — Capture 50%, 4 sequential valves, narrow fracture corridors.
5. **Frozen Circuit** (16×16, Hard) — Capture 60%, 5 sequential valves, 4 switches, 2 lives, timed.
6. **Cryo Master Vault** (18×18, Expert) — Capture 70%, 6 sequential valves, dense fracture maze, rapid EMP.

## Testing
Open `tests/run_tests.html` via your local HTTP server to execute the automated unit tests for:
- `tests/territory.test.js` (flood-fill capture, duplicate prevention, fracture exclusion)
- `tests/scoring.test.js` (final score & star rating thresholds)
- `tests/progression.test.js` (6-level configuration & progressive targets)

## Git Development Milestones
Developed across **20 genuine Git commits**, one per milestone, covering foundation, menu/navigation, grid renderer, player movement, boundary drawing, territory flood-fill, frost valves, boundary switches, EMP system, frost fractures, all 6 levels, scoring/progression, persistence, audio/effects polish, and final release.

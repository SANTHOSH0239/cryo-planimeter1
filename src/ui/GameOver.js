export class GameOver {
  static render(overlay, { score, onRestart, onLevels }) {
    overlay.classList.remove('hidden');
    overlay.innerHTML = `
      <div class="cryo-panel modal-panel">
        <h2 class="panel-title" style="color:var(--fracture-red);">GAME OVER</h2>
        <p class="modal-subtitle">Cryogenic containment failed.</p>
        <div class="result-box">
          <div>Final Score: <strong>${score}</strong></div>
        </div>
        <div class="menu-actions">
          <button class="btn btn-primary" id="gameover-restart">↻ RESTART LEVEL</button>
          <button class="btn btn-secondary" id="gameover-levels">☰ LEVEL SELECTION</button>
        </div>
      </div>
    `;
    overlay.querySelector('#gameover-restart').addEventListener('click', onRestart);
    overlay.querySelector('#gameover-levels').addEventListener('click', onLevels);
  }
}

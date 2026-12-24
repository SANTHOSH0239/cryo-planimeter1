export class PauseMenu {
  static render(overlay, { onResume, onRestart, onMenu }) {
    overlay.classList.remove('hidden');
    overlay.innerHTML = `
      <div class="cryo-panel modal-panel">
        <h2 class="panel-title">SYSTEM PAUSED</h2>
        <div class="menu-actions">
          <button class="btn btn-primary" id="pause-resume">▶ RESUME</button>
          <button class="btn btn-secondary" id="pause-restart">↻ RESTART LEVEL</button>
          <button class="btn btn-secondary" id="pause-menu">☰ MAIN MENU</button>
        </div>
      </div>
    `;
    overlay.querySelector('#pause-resume').addEventListener('click', onResume);
    overlay.querySelector('#pause-restart').addEventListener('click', onRestart);
    overlay.querySelector('#pause-menu').addEventListener('click', onMenu);
  }
}

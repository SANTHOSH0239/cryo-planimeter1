export class MainMenu {
  constructor(app) {
    this.app = app;
  }

  render(container) {
    const soundOn = this.app.isSoundEnabled();
    container.innerHTML = `
      <div class="cryo-panel menu-panel">
        <div class="logo-badge">CRYOGENIC VAULT // ARRAY 01</div>
        <h1 class="game-title">CRYO <span>PLANIMETER</span></h1>
        <p class="game-subtitle">Trace boundary wheels. Seal frost valves. Capture cryogenic territory.</p>

        <div class="menu-actions">
          <button class="btn btn-primary" id="btn-play">▶ PLAY GAME</button>
          <button class="btn btn-secondary" id="btn-levels">☰ LEVEL SELECTION</button>
          <button class="btn btn-secondary" id="btn-howto">? HOW TO PLAY</button>
          <button class="btn btn-secondary" id="btn-settings">⚙ SETTINGS</button>
          <button class="btn btn-toggle" id="btn-sound-toggle">
            ${soundOn ? '🔊 SOUND: ON' : '🔇 SOUND: OFF'}
          </button>
        </div>

        <div class="menu-footer">
          <span>6 Cryogenic Vaults</span>
          <span>•</span>
          <span>Grid Territory Puzzle</span>
        </div>
      </div>
    `;

    container.querySelector('#btn-play').addEventListener('click', () => {
      this.app.startNextUnlockedLevel();
    });
    container.querySelector('#btn-levels').addEventListener('click', () => {
      this.app.navigate('levels');
    });
    container.querySelector('#btn-howto').addEventListener('click', () => {
      this.app.navigate('howto');
    });
    container.querySelector('#btn-settings').addEventListener('click', () => {
      this.app.navigate('settings');
    });
    container.querySelector('#btn-sound-toggle').addEventListener('click', (e) => {
      const next = !this.app.isSoundEnabled();
      this.app.setSoundEnabled(next);
      e.currentTarget.textContent = next ? '🔊 SOUND: ON' : '🔇 SOUND: OFF';
    });
  }
}

export class SettingsModal {
  constructor(app) {
    this.app = app;
  }

  render(container) {
    const soundOn = this.app.isSoundEnabled();
    const musicOn = this.app.isMusicEnabled();
    container.innerHTML = `
      <div class="cryo-panel info-panel">
        <h2 class="panel-title">SYSTEM SETTINGS</h2>
        <div class="settings-list">
          <div class="setting-row">
            <span>Sound Effects</span>
            <button class="btn btn-toggle" id="set-sfx">${soundOn ? 'ON' : 'OFF'}</button>
          </div>
          <div class="setting-row">
            <span>Ambient Lab Audio</span>
            <button class="btn btn-toggle" id="set-music">${musicOn ? 'ON' : 'OFF'}</button>
          </div>
          <div class="setting-row danger-row">
            <span>Reset All Saved Progress</span>
            <button class="btn btn-danger" id="set-reset">RESET PROGRESS</button>
          </div>
        </div>
        <div id="reset-confirm-box" class="confirm-box hidden">
          <p>Are you sure? This will erase all unlocked levels, best scores, and stars.</p>
          <div class="confirm-actions">
            <button class="btn btn-danger" id="confirm-reset-yes">YES, RESET</button>
            <button class="btn btn-secondary" id="confirm-reset-no">CANCEL</button>
          </div>
        </div>
        <div class="panel-actions">
          <button class="btn btn-primary" id="btn-settings-back">← BACK TO MENU</button>
        </div>
      </div>
    `;

    container.querySelector('#set-sfx').addEventListener('click', (e) => {
      const next = !this.app.isSoundEnabled();
      this.app.setSoundEnabled(next);
      e.currentTarget.textContent = next ? 'ON' : 'OFF';
    });

    container.querySelector('#set-music').addEventListener('click', (e) => {
      const next = !this.app.isMusicEnabled();
      this.app.setMusicEnabled(next);
      e.currentTarget.textContent = next ? 'ON' : 'OFF';
    });

    const confirmBox = container.querySelector('#reset-confirm-box');
    container.querySelector('#set-reset').addEventListener('click', () => {
      confirmBox.classList.remove('hidden');
    });
    container.querySelector('#confirm-reset-no').addEventListener('click', () => {
      confirmBox.classList.add('hidden');
    });
    container.querySelector('#confirm-reset-yes').addEventListener('click', () => {
      this.app.resetProgress();
      confirmBox.classList.add('hidden');
    });

    container.querySelector('#btn-settings-back').addEventListener('click', () => {
      this.app.navigate('menu');
    });
  }
}

import { MainMenu } from './ui/MainMenu.js';
import { HowToPlay } from './ui/HowToPlay.js';
import { SettingsModal } from './ui/SettingsModal.js';

class CryoPlanimeterApp {
  constructor() {
    this.root = document.getElementById('app');
    this.currentScreen = 'menu';
    this.soundEnabled = true;
    this.musicEnabled = false;

    this.screens = {
      menu: new MainMenu(this),
      howto: new HowToPlay(this),
      settings: new SettingsModal(this),
    };

    this.navigate('menu');
  }

  isSoundEnabled() {
    return this.soundEnabled;
  }

  setSoundEnabled(val) {
    this.soundEnabled = Boolean(val);
  }

  isMusicEnabled() {
    return this.musicEnabled;
  }

  setMusicEnabled(val) {
    this.musicEnabled = Boolean(val);
  }

  resetProgress() {
    localStorage.removeItem('cryo_planimeter_save');
  }

  startNextUnlockedLevel() {
    this.navigate('levels');
  }

  navigate(screenName, params = {}) {
    this.currentScreen = screenName;
    if (this.screens[screenName]) {
      this.screens[screenName].render(this.root, params);
    } else {
      this.root.innerHTML = `
        <div class="cryo-panel info-panel">
          <h2 class="panel-title">${screenName.toUpperCase()}</h2>
          <p style="text-align:center;color:var(--text-muted);margin-bottom:16px;">Module initializing in upcoming milestone.</p>
          <div class="panel-actions">
            <button class="btn btn-primary" id="btn-fallback-menu">← BACK TO MENU</button>
          </div>
        </div>
      `;
      this.root.querySelector('#btn-fallback-menu')?.addEventListener('click', () => this.navigate('menu'));
    }
  }
}

window.addEventListener('DOMContentLoaded', () => {
  window.cryoApp = new CryoPlanimeterApp();
});

import { MainMenu } from './ui/MainMenu.js';
import { HowToPlay } from './ui/HowToPlay.js';
import { SettingsModal } from './ui/SettingsModal.js';
import { LevelSelection } from './ui/LevelSelection.js';
import { GameHUD } from './ui/GameHUD.js';
import { SaveManager } from './systems/SaveManager.js';
import { AudioManager } from './systems/AudioManager.js';

class CryoPlanimeterApp {
  constructor() {
    this.root = document.getElementById('app');
    this.currentScreen = 'menu';
    this.progress = SaveManager.load();
    this.audio = new AudioManager();
    this.audio.setSoundEnabled(this.progress.soundEnabled);
    this.audio.setMusicEnabled(this.progress.musicEnabled);

    this.screens = {
      menu: new MainMenu(this),
      levels: new LevelSelection(this),
      howto: new HowToPlay(this),
      settings: new SettingsModal(this),
      game: new GameHUD(this),
    };

    this.navigate('menu');
  }

  getProgress() {
    this.progress = SaveManager.load();
    return this.progress;
  }

  isSoundEnabled() {
    return this.progress.soundEnabled;
  }

  setSoundEnabled(val) {
    this.progress.soundEnabled = Boolean(val);
    SaveManager.save(this.progress);
  }

  isMusicEnabled() {
    return this.progress.musicEnabled;
  }

  setMusicEnabled(val) {
    this.progress.musicEnabled = Boolean(val);
    SaveManager.save(this.progress);
  }

  resetProgress() {
    this.progress = SaveManager.reset();
  }

  startNextUnlockedLevel() {
    const prog = this.getProgress();
    this.startLevel(prog.highestUnlocked || 1);
  }

  startLevel(levelId) {
    this.navigate('game', { levelId });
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

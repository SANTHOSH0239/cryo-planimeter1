// CRYO PLANIMETER - Main Entry Point

class CryoPlanimeterApp {
  constructor() {
    this.root = document.getElementById('app');
    this.currentScreen = 'menu';
    this.init();
  }

  init() {
    if (!this.root) {
      console.error('App root element #app not found');
      return;
    }
    this.root.innerHTML = `
      <div class="cryo-boot">
        <h1>CRYO PLANIMETER</h1>
        <p>Cryogenic Laboratory System Initialized.</p>
      </div>
    `;
  }
}

window.addEventListener('DOMContentLoaded', () => {
  window.cryoApp = new CryoPlanimeterApp();
});

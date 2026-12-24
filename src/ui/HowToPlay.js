export class HowToPlay {
  constructor(app) {
    this.app = app;
  }

  render(container) {
    container.innerHTML = `
      <div class="cryo-panel info-panel">
        <h2 class="panel-title">HOW TO PLAY</h2>
        <div class="howto-grid">
          <div class="howto-card">
            <h3>1. Move Boundary Wheel</h3>
            <p>Use <strong>Arrow Keys</strong>, <strong>WASD</strong>, or on-screen directional buttons to move along the cryogenic grid.</p>
          </div>
          <div class="howto-card">
            <h3>2. Switches &amp; Boundaries</h3>
            <p>Step onto a <strong>Boundary Switch</strong> (or press Space/E) to start tracing a cyan boundary. Return to a switch or close a loop to capture the enclosed cells!</p>
          </div>
          <div class="howto-card">
            <h3>3. Frost Valves</h3>
            <p>Activate all required <strong>Frost Valves</strong> (blue nodes). Some vaults require sequential or timed activation.</p>
          </div>
          <div class="howto-card">
            <h3>4. EMP Pulses &amp; Fractures</h3>
            <p><strong>EMP Pulses</strong> (orange) temporarily lock the most recently used switch. Avoid red <strong>Frost Fractures</strong>—touching one costs a life and cancels your active boundary.</p>
          </div>
        </div>
        <div class="panel-actions">
          <button class="btn btn-primary" id="btn-back-menu">← BACK TO MENU</button>
        </div>
      </div>
    `;

    container.querySelector('#btn-back-menu').addEventListener('click', () => {
      this.app.navigate('menu');
    });
  }
}

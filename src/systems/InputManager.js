export class InputManager {
  constructor() {
    this.onMove = null;
    this.onAction = null;
    this.onPause = null;
    this.boundKeyDown = this.handleKeyDown.bind(this);
  }

  attach() {
    window.addEventListener('keydown', this.boundKeyDown);
  }

  detach() {
    window.removeEventListener('keydown', this.boundKeyDown);
  }

  handleKeyDown(e) {
    const key = e.key.toLowerCase();
    let dx = 0;
    let dy = 0;

    if (key === 'arrowup' || key === 'w') dy = -1;
    else if (key === 'arrowdown' || key === 's') dy = 1;
    else if (key === 'arrowleft' || key === 'a') dx = -1;
    else if (key === 'arrowright' || key === 'd') dx = 1;
    else if (key === ' ' || key === 'e') {
      e.preventDefault();
      if (this.onAction) this.onAction();
      return;
    } else if (key === 'escape' || key === 'p') {
      e.preventDefault();
      if (this.onPause) this.onPause();
      return;
    }

    if (dx !== 0 || dy !== 0) {
      e.preventDefault();
      if (this.onMove) this.onMove(dx, dy);
    }
  }

  bindMobileControls(container) {
    if (!container) return;
    const map = {
      'dpad-up': [0, -1],
      'dpad-down': [0, 1],
      'dpad-left': [-1, 0],
      'dpad-right': [1, 0],
    };

    Object.entries(map).forEach(([id, [dx, dy]]) => {
      const btn = container.querySelector(`#${id}`);
      if (btn) {
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          if (this.onMove) this.onMove(dx, dy);
        });
      }
    });

    const actionBtn = container.querySelector('#dpad-action');
    if (actionBtn) {
      actionBtn.addEventListener('click', (e) => {
        e.preventDefault();
        if (this.onAction) this.onAction();
      });
    }
  }
}

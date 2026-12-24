export class VictoryScreen {
  static render(overlay, { level, finalScore, capturedPercentage, elapsedTime, stars, onNext, onReplay, onLevels }) {
    overlay.classList.remove('hidden');
    const starsStr = '★'.repeat(stars) + '☆'.repeat(3 - stars);
    const title = level.isFinal ? 'CRYO MASTER ACHIEVED!' : `LEVEL ${level.id} COMPLETE`;

    overlay.innerHTML = `
      <div class="cryo-panel modal-panel">
        <h2 class="panel-title">${title}</h2>
        <div class="victory-stars">${starsStr}</div>
        <div class="result-box">
          <div>Final Score: <strong>${finalScore}</strong></div>
          <div>Territory Captured: <strong>${capturedPercentage}%</strong> (Target ${level.targetPercentage}%)</div>
          <div>Time Taken: <strong>${elapsedTime}s</strong></div>
        </div>
        <div class="menu-actions">
          ${!level.isFinal ? '<button class="btn btn-primary" id="vic-next">NEXT LEVEL →</button>' : ''}
          <button class="btn btn-secondary" id="vic-replay">↻ REPLAY</button>
          <button class="btn btn-secondary" id="vic-levels">☰ LEVEL SELECTION</button>
        </div>
      </div>
    `;

    overlay.querySelector('#vic-next')?.addEventListener('click', onNext);
    overlay.querySelector('#vic-replay').addEventListener('click', onReplay);
    overlay.querySelector('#vic-levels').addEventListener('click', onLevels);
  }
}

export class EMPSystem {
  constructor(interval = 0, duration = 0) {
    this.interval = interval; // 0 means EMP disabled
    this.duration = duration;
    this.timeUntilPulse = interval;
    this.lockRemaining = 0;
    this.lockedSwitch = null;
    this.onPulse = null;
    this.onUnlock = null;
  }

  isEnabled() {
    return this.interval > 0 && this.duration > 0;
  }

  update(dt, lastUsedSwitch) {
    if (!this.isEnabled()) return;

    if (this.lockRemaining > 0) {
      this.lockRemaining = Math.max(0, this.lockRemaining - dt);
      if (this.lockRemaining === 0 && this.lockedSwitch) {
        this.lockedSwitch.setLocked(false);
        this.lockedSwitch = null;
        if (this.onUnlock) this.onUnlock();
      }
      return;
    }

    this.timeUntilPulse -= dt;
    if (this.timeUntilPulse <= 0) {
      this.timeUntilPulse = this.interval;
      if (lastUsedSwitch) {
        this.lockedSwitch = lastUsedSwitch;
        this.lockedSwitch.setLocked(true);
        this.lockRemaining = this.duration;
      }
      if (this.onPulse) this.onPulse(this.lockedSwitch);
    }
  }

  getStatus() {
    if (!this.isEnabled()) {
      return { enabled: false, activeLock: false, countdown: 0 };
    }
    if (this.lockRemaining > 0) {
      return { enabled: true, activeLock: true, countdown: Math.ceil(this.lockRemaining) };
    }
    return { enabled: true, activeLock: false, countdown: Math.ceil(this.timeUntilPulse) };
  }
}

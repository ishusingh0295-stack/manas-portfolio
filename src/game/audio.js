// Subtle aerospace telemetry & facility sound effects via Web Audio API
class FacilityAudio {
  constructor() {
    this.ctx = null;
    this.muted = false;
  }

  ensureContext() {
    if (this.muted) return null;
    if (!this.ctx && typeof window !== "undefined") {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  playTone(freq, endFreq, duration, type = "sine", gainVal = 0.08) {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(
      Math.max(20, endFreq),
      ctx.currentTime + duration
    );

    gain.gain.setValueAtTime(gainVal, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  }

  checkpoint() {
    this.playTone(660, 880, 0.14, "sine", 0.09);
  }

  landed() {
    this.playTone(523, 784, 0.25, "triangle", 0.11);
  }

  impact() {
    this.playTone(130, 48, 0.22, "sawtooth", 0.11);
  }
}

export const facilityAudio = new FacilityAudio();

// audio.js — WebAudio synthesized chimes, thuds and a soft atelier hum.
// Nothing starts until the first user gesture; every sound is generated,
// so the game ships zero audio files and makes zero network requests.

export class AtelierAudio {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.enabled = true;
    this.ambientNodes = null;
  }

  setEnabled(on) {
    this.enabled = !!on;
    if (!this.enabled) this.stopAmbient();
    if (this.master) this.master.gain.value = this.enabled ? 0.9 : 0;
  }

  ensureStarted() {
    if (this.ctx) {
      if (this.ctx.state === "suspended") this.ctx.resume();
      return true;
    }
    const Ctor = window.AudioContext || window.webkitAudioContext;
    if (!Ctor) return false;
    try {
      this.ctx = new Ctor();
    } catch (err) {
      return false;
    }
    this.master = this.ctx.createGain();
    this.master.gain.value = this.enabled ? 0.9 : 0;
    this.master.connect(this.ctx.destination);
    if (this.enabled) this.startAmbient();
    return true;
  }

  tone(freq, startOffset, duration, type, volume, glideTo) {
    if (!this.ctx || !this.enabled) return;
    const t0 = this.ctx.currentTime + startOffset;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type || "sine";
    osc.frequency.setValueAtTime(freq, t0);
    if (glideTo) osc.frequency.exponentialRampToValueAtTime(glideTo, t0 + duration);
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(volume || 0.18, t0 + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
    osc.connect(gain);
    gain.connect(this.master);
    osc.start(t0);
    osc.stop(t0 + duration + 0.05);
  }

  noiseBurst(duration, volume, lowpassFreq) {
    if (!this.ctx || !this.enabled) return;
    const rate = this.ctx.sampleRate;
    const buffer = this.ctx.createBuffer(1, Math.floor(rate * duration), rate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i += 1) {
      data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);
    }
    const source = this.ctx.createBufferSource();
    source.buffer = buffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = lowpassFreq || 700;
    const gain = this.ctx.createGain();
    gain.gain.value = volume || 0.12;
    source.connect(filter);
    filter.connect(gain);
    gain.connect(this.master);
    source.start();
  }

  found(foundSoFar) {
    // A rising pentatonic chime: each find rings a step higher.
    const scale = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.7, 1318.5, 1568.0];
    const base = scale[Math.min(foundSoFar, scale.length - 1)];
    this.tone(base, 0, 0.55, "sine", 0.22);
    this.tone(base * 2, 0.02, 0.4, "triangle", 0.08);
    this.tone(base * 1.5, 0.09, 0.45, "sine", 0.1);
  }

  mistake() {
    this.tone(196, 0, 0.28, "triangle", 0.16, 147);
    this.noiseBurst(0.12, 0.05, 500);
  }

  hint() {
    this.tone(1318.5, 0, 0.3, "sine", 0.1);
    this.tone(1760, 0.12, 0.4, "sine", 0.1);
    this.tone(2349.3, 0.24, 0.5, "sine", 0.07);
  }

  tick() {
    this.tone(1568, 0, 0.07, "square", 0.035);
  }

  win() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5, 1318.5];
    notes.forEach((freq, i) => this.tone(freq, i * 0.13, 0.7, "triangle", 0.16));
    this.noiseBurst(0.5, 0.03, 4000);
  }

  timeout() {
    this.tone(392, 0, 0.6, "triangle", 0.15, 330);
    this.tone(330, 0.35, 0.9, "triangle", 0.15, 262);
  }

  click() {
    this.tone(880, 0, 0.06, "triangle", 0.05);
  }

  startAmbient() {
    if (!this.ctx || this.ambientNodes) return;
    // Two detuned low sines through a slow breathing gain: lamplight hum.
    const gain = this.ctx.createGain();
    gain.gain.value = 0.016;
    const lfo = this.ctx.createOscillator();
    lfo.frequency.value = 0.08;
    const lfoGain = this.ctx.createGain();
    lfoGain.gain.value = 0.007;
    lfo.connect(lfoGain);
    lfoGain.connect(gain.gain);
    const oscA = this.ctx.createOscillator();
    oscA.type = "sine";
    oscA.frequency.value = 110;
    const oscB = this.ctx.createOscillator();
    oscB.type = "sine";
    oscB.frequency.value = 164.8;
    oscA.connect(gain);
    oscB.connect(gain);
    gain.connect(this.master);
    oscA.start();
    oscB.start();
    lfo.start();
    this.ambientNodes = { gain, lfo, oscA, oscB };
  }

  stopAmbient() {
    if (!this.ambientNodes) return;
    const nodes = this.ambientNodes;
    this.ambientNodes = null;
    try {
      nodes.oscA.stop();
      nodes.oscB.stop();
      nodes.lfo.stop();
      nodes.gain.disconnect();
    } catch (err) {
      // Already stopped; silence is the goal either way.
    }
  }
}

class SoundManager {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.ambientGain = null;
    this.cheerGain = null;
    this.isMuted = false;
    this.isInitialized = false;
  }

  init() {
    if (this.isInitialized) return;

    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioContext();

      // Master Gain Node
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(this.isMuted ? 0 : 0.4, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);

      // Create Ambient and Cheer Gain nodes
      this.ambientGain = this.ctx.createGain();
      this.ambientGain.gain.setValueAtTime(0, this.ctx.currentTime);
      this.ambientGain.connect(this.masterGain);

      this.cheerGain = this.ctx.createGain();
      this.cheerGain.gain.setValueAtTime(0, this.ctx.currentTime);
      this.cheerGain.connect(this.masterGain);

      this.isInitialized = true;
      this.setupAmbientNoise();
      this.setupCheerNoise();
    } catch (e) {
      console.warn("Web Audio API not supported in this browser:", e);
    }
  }

  // Generate White Noise Buffer
  createNoiseBuffer() {
    const bufferSize = this.ctx.sampleRate * 5; // 5 seconds of noise
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buffer;
  }

  setupAmbientNoise() {
    const noiseBuffer = this.createNoiseBuffer();
    const noiseNode = this.ctx.createBufferSource();
    noiseNode.buffer = noiseBuffer;
    noiseNode.loop = true;

    // Filter white noise to sound like crowd rumble/wind
    const lowpass = this.ctx.createBiquadFilter();
    lowpass.type = 'lowpass';
    lowpass.frequency.setValueAtTime(250, this.ctx.currentTime);

    const bandpass = this.ctx.createBiquadFilter();
    bandpass.type = 'bandpass';
    bandpass.frequency.setValueAtTime(150, this.ctx.currentTime);
    bandpass.Q.setValueAtTime(1.0, this.ctx.currentTime);

    // Dynamic wave shape to make it fluctuate like a crowd
    const osc = this.ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(0.2, this.ctx.currentTime); // 0.2Hz wave
    
    const oscGain = this.ctx.createGain();
    oscGain.gain.setValueAtTime(0.08, this.ctx.currentTime);

    // Connect nodes
    osc.connect(oscGain);
    oscGain.connect(this.ambientGain.gain); // Modulate ambient volume slightly
    
    noiseNode.connect(lowpass);
    lowpass.connect(bandpass);
    bandpass.connect(this.ambientGain);

    noiseNode.start(0);
    osc.start(0);
    
    // Fade in ambient rumble
    this.ambientGain.gain.linearRampToValueAtTime(0.15, this.ctx.currentTime + 3);
  }

  setupCheerNoise() {
    // We will generate crowd cheers on-demand to conserve performance
  }

  triggerCheer() {
    if (!this.isInitialized || this.isMuted) return;
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }

    try {
      const duration = 4.0;
      const now = this.ctx.currentTime;

      // Base noise source
      const noise = this.ctx.createBufferSource();
      noise.buffer = this.createNoiseBuffer();

      // Bandpass filters to simulate voices vocalizing
      const bandpass1 = this.ctx.createBiquadFilter();
      bandpass1.type = 'bandpass';
      bandpass1.frequency.setValueAtTime(450, now);
      bandpass1.Q.setValueAtTime(2.0, now);

      const bandpass2 = this.ctx.createBiquadFilter();
      bandpass2.type = 'bandpass';
      bandpass2.frequency.setValueAtTime(650, now);
      bandpass2.Q.setValueAtTime(1.5, now);

      const lowpass = this.ctx.createBiquadFilter();
      lowpass.type = 'lowpass';
      lowpass.frequency.setValueAtTime(1000, now);

      // Volume envelope
      const cheerGainNode = this.ctx.createGain();
      cheerGainNode.gain.setValueAtTime(0, now);
      cheerGainNode.gain.linearRampToValueAtTime(0.35, now + 0.6); // Rapid roar build-up
      cheerGainNode.gain.exponentialRampToValueAtTime(0.001, now + duration); // Long cheer decay

      // Connect nodes
      noise.connect(bandpass1);
      noise.connect(bandpass2);
      bandpass1.connect(lowpass);
      bandpass2.connect(lowpass);
      lowpass.connect(cheerGainNode);
      cheerGainNode.connect(this.masterGain);

      noise.start(now);
      noise.stop(now + duration);
    } catch (e) {
      console.warn("Failed to play synthesized cheer:", e);
    }
  }

  triggerWhistle() {
    if (!this.isInitialized || this.isMuted) return;
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }

    try {
      const now = this.ctx.currentTime;

      // Double oscillators for a piercing whistles sound
      const osc1 = this.ctx.createOscillator();
      const osc2 = this.ctx.createOscillator();
      
      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(1100, now);

      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(1120, now);

      // Tremolo/vibro module to sound like the spinning ball inside the whistle
      const modulator = this.ctx.createOscillator();
      const modGain = this.ctx.createGain();
      
      modulator.type = 'sawtooth';
      modulator.frequency.setValueAtTime(32, now); // 32Hz vibrate
      modGain.gain.setValueAtTime(25, now); // Pitch variation

      modulator.connect(modGain);
      modGain.connect(osc1.frequency);
      modGain.connect(osc2.frequency);

      // Volume envelope
      const whistleGain = this.ctx.createGain();
      whistleGain.gain.setValueAtTime(0, now);
      whistleGain.gain.linearRampToValueAtTime(0.2, now + 0.05);
      whistleGain.gain.linearRampToValueAtTime(0.15, now + 0.3);
      whistleGain.gain.exponentialRampToValueAtTime(0.001, now + 0.6);

      // Bandpass to smooth out harsh peaks
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1100, now);
      filter.Q.setValueAtTime(2.0, now);

      // Connect nodes
      osc1.connect(filter);
      osc2.connect(filter);
      filter.connect(whistleGain);
      whistleGain.connect(this.masterGain);

      modulator.start(now);
      osc1.start(now);
      osc2.start(now);

      modulator.stop(now + 0.6);
      osc1.stop(now + 0.6);
      osc2.stop(now + 0.6);
    } catch (e) {
      console.warn("Failed to play whistle sound:", e);
    }
  }

  triggerClick() {
    if (!this.isInitialized || this.isMuted) return;
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }

    try {
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      // Pitch drop: from 120Hz down to 20Hz (deep impact kick sound)
      osc.frequency.setValueAtTime(120, now);
      osc.frequency.exponentialRampToValueAtTime(20, now + 0.18);

      gain.gain.setValueAtTime(0.5, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);

      osc.connect(gain);
      gain.connect(this.masterGain);

      osc.start(now);
      osc.stop(now + 0.2);
    } catch (e) {
      console.warn("Failed to play sub kick sound:", e);
    }
  }

  setMute(isMuted) {
    this.isMuted = isMuted;
    if (this.masterGain && this.ctx) {
      const targetGain = isMuted ? 0 : 0.4;
      this.masterGain.gain.linearRampToValueAtTime(targetGain, this.ctx.currentTime + 0.5);
    }
  }
}

const soundManagerInstance = new SoundManager();
export default soundManagerInstance;

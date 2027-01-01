export class SubwayAudio {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private filter: BiquadFilterNode | null = null;
  private humGain: GainNode | null = null;
  private windGain: GainNode | null = null;
  private muted = false;
  private running = false;
  private clackTimer = 0;
  private heartTimer = 0;

  init(): void {
    if (this.ctx) {
      if (this.ctx.state === "suspended") this.ctx.resume().catch(() => {});
      return;
    }
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AC) return;
    try {
      const ctx = new AC();
      this.ctx = ctx;

      const filter = ctx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 14000;
      this.filter = filter;

      const master = ctx.createGain();
      master.gain.value = this.muted ? 0 : 0.42;
      this.master = master;

      filter.connect(master);
      master.connect(ctx.destination);

      // Fluorescent hum
      const humOsc = ctx.createOscillator();
      humOsc.type = "sawtooth";
      humOsc.frequency.value = 100;
      const humBP = ctx.createBiquadFilter();
      humBP.type = "bandpass";
      humBP.frequency.value = 180;
      humBP.Q.value = 4;
      const humGain = ctx.createGain();
      humGain.gain.value = 0.028;
      humOsc.connect(humBP);
      humBP.connect(humGain);
      humGain.connect(filter);
      humOsc.start();
      this.humGain = humGain;

      // Tunnel wind / rail rumble (filtered noise)
      const bufSize = ctx.sampleRate * 2;
      const noiseBuf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
      const data = noiseBuf.getChannelData(0);
      let last = 0;
      for (let i = 0; i < bufSize; i++) {
        const w = Math.random() * 2 - 1;
        last = (last + 0.03 * w) / 1.03;
        data[i] = last * 3.2;
      }
      const noise = ctx.createBufferSource();
      noise.buffer = noiseBuf;
      noise.loop = true;
      const windLP = ctx.createBiquadFilter();
      windLP.type = "bandpass";
      windLP.frequency.value = 135;
      windLP.Q.value = 1.2;
      const windGain = ctx.createGain();
      windGain.gain.value = 0.14;
      noise.connect(windLP);
      windLP.connect(windGain);
      windGain.connect(filter);
      noise.start();
      this.windGain = windGain;

      this.running = true;
    } catch {
      // AudioContext may be unavailable in headless mode
    }
  }

  setMuted(m: boolean): void {
    this.muted = m;
    if (this.master && this.ctx) {
      this.master.gain.setTargetAtTime(m ? 0 : 0.42, this.ctx.currentTime, 0.06);
    }
  }

  isMuted(): boolean {
    return this.muted;
  }

  update(dt: number, trainSpeed: number, tension: number, holdingBreath: boolean, lightsDim: number): void {
    if (!this.ctx || !this.running || this.muted) return;
    const now = this.ctx.currentTime;

    if (this.filter) {
      const targetFreq = holdingBreath ? 460 : 12000;
      this.filter.frequency.setTargetAtTime(targetFreq, now, 0.09);
    }
    if (this.humGain) {
      this.humGain.gain.setTargetAtTime(0.014 + lightsDim * 0.025, now, 0.08);
    }
    if (this.windGain) {
      this.windGain.gain.setTargetAtTime(0.06 + trainSpeed * 0.12 + tension * 0.08, now, 0.12);
    }

    // Rhythmic subway wheel clack-clack
    if (trainSpeed > 0.15) {
      this.clackTimer -= dt * (0.7 + trainSpeed * 0.9);
      if (this.clackTimer <= 0) {
        this.playClack();
        this.clackTimer = 1.45;
      }
    }

    // Heartbeat when tension > 0.25
    if (tension > 0.25) {
      this.heartTimer -= dt;
      if (this.heartTimer <= 0) {
        this.playHeartbeat(tension);
        this.heartTimer = Math.max(0.38, 1.05 - tension * 0.58);
      }
    }
  }

  private playClack(): void {
    if (!this.ctx || !this.filter) return;
    const now = this.ctx.currentTime;
    [0, 0.16].forEach((offset, idx) => {
      if (!this.ctx || !this.filter) return;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(idx === 0 ? 74 : 62, now + offset);
      osc.frequency.exponentialRampToValueAtTime(28, now + offset + 0.09);
      g.gain.setValueAtTime(0.11, now + offset);
      g.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.1);
      osc.connect(g);
      g.connect(this.filter);
      osc.start(now + offset);
      osc.stop(now + offset + 0.11);
    });
  }

  private playHeartbeat(intensity: number): void {
    if (!this.ctx || !this.master) return;
    const now = this.ctx.currentTime;
    [0, 0.17].forEach((offset, i) => {
      if (!this.ctx || !this.master) return;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(i === 0 ? 58 : 48, now + offset);
      osc.frequency.exponentialRampToValueAtTime(26, now + offset + 0.13);
      const amp = (i === 0 ? 0.24 : 0.16) * Math.min(1, intensity);
      g.gain.setValueAtTime(amp, now + offset);
      g.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.15);
      osc.connect(g);
      g.connect(this.master);
      osc.start(now + offset);
      osc.stop(now + offset + 0.16);
    });
  }

  playWhisperCue(): void {
    if (!this.ctx || !this.master || this.muted) return;
    const now = this.ctx.currentTime;
    const dur = 0.85;
    const buf = this.ctx.createBuffer(1, Math.floor(this.ctx.sampleRate * dur), this.ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.sin((i / d.length) * Math.PI);
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    const bp = this.ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.setValueAtTime(1400, now);
    bp.frequency.exponentialRampToValueAtTime(620, now + dur);
    bp.Q.value = 6;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.18, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + dur);
    src.connect(bp);
    bp.connect(g);
    g.connect(this.master);
    src.start(now);
  }

  playFuseClick(step: number, done: boolean): void {
    if (!this.ctx || !this.master || this.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = done ? "triangle" : "square";
    const base = done ? 520 : 240 + step * 75;
    osc.frequency.setValueAtTime(base, now);
    osc.frequency.exponentialRampToValueAtTime(done ? 780 : base * 1.35, now + 0.08);
    g.gain.setValueAtTime(done ? 0.18 : 0.12, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + (done ? 0.24 : 0.09));
    osc.connect(g);
    g.connect(this.master);
    osc.start(now);
    osc.stop(now + (done ? 0.26 : 0.1));
  }

  playSpark(): void {
    if (!this.ctx || !this.filter || this.muted) return;
    const now = this.ctx.currentTime;
    const dur = 0.14;
    const buf = this.ctx.createBuffer(1, Math.floor(this.ctx.sampleRate * dur), this.ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    const hp = this.ctx.createBiquadFilter();
    hp.type = "highpass";
    hp.frequency.value = 2600;
    const g = this.ctx.createGain();
    g.gain.value = 0.12;
    src.connect(hp);
    hp.connect(g);
    g.connect(this.filter);
    src.start(now);
  }

  playReliefChime(): void {
    if (!this.ctx || !this.master || this.muted) return;
    const now = this.ctx.currentTime;
    [392, 493.88, 587.33].forEach((freq, i) => {
      if (!this.ctx || !this.master) return;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + i * 0.07);
      g.gain.setValueAtTime(0.11, now + i * 0.07);
      g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.07 + 0.55);
      osc.connect(g);
      g.connect(this.master);
      osc.start(now + i * 0.07);
      osc.stop(now + i * 0.07 + 0.58);
    });
  }

  playDoorSlide(): void {
    if (!this.ctx || !this.master || this.muted) return;
    const now = this.ctx.currentTime;
    const dur = 0.45;
    const buf = this.ctx.createBuffer(1, Math.floor(this.ctx.sampleRate * dur), this.ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.sin((i / d.length) * Math.PI);
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    const bp = this.ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.setValueAtTime(900, now);
    bp.frequency.linearRampToValueAtTime(340, now + dur);
    const g = this.ctx.createGain();
    g.gain.value = 0.16;
    src.connect(bp);
    bp.connect(g);
    g.connect(this.master);
    src.start(now);
  }

  playHitShock(): void {
    if (!this.ctx || !this.master || this.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(145, now);
    osc.frequency.exponentialRampToValueAtTime(34, now + 0.42);
    g.gain.setValueAtTime(0.32, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
    osc.connect(g);
    g.connect(this.master);
    osc.start(now);
    osc.stop(now + 0.46);
  }

  playStep(): void {
    if (!this.ctx || !this.filter || this.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(95 + Math.random() * 18, now);
    osc.frequency.exponentialRampToValueAtTime(38, now + 0.06);
    g.gain.setValueAtTime(0.07, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.065);
    osc.connect(g);
    g.connect(this.filter);
    osc.start(now);
    osc.stop(now + 0.07);
  }

  private panOut(node: AudioNode, pan: number): void {
    if (!this.ctx || !this.master) return;
    const panner = this.ctx.createStereoPanner();
    panner.pan.value = Math.max(-1, Math.min(1, pan));
    node.connect(panner);
    panner.connect(this.master);
  }

  playGhostSting(kind: string, pan = 0): void {
    if (!this.ctx || !this.master || this.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = kind === "whisper" ? "sine" : "sawtooth";
    const start = kind === "crawler" ? 90 : kind === "hands" ? 210 : kind === "hanger" ? 160 : 280;
    osc.frequency.setValueAtTime(start, now);
    osc.frequency.exponentialRampToValueAtTime(kind === "whisper" ? 140 : 48, now + 0.55);
    g.gain.setValueAtTime(0.22, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.58);
    osc.connect(g);
    this.panOut(g, pan);
    osc.start(now);
    osc.stop(now + 0.6);

    if (kind === "whisper" || kind === "seated") {
      this.playWhisperCue();
    }
    if (kind === "hands") {
      this.playGlassKnock(pan);
    }
  }

  playGlassKnock(pan = 0): void {
    if (!this.ctx || !this.master || this.muted) return;
    const now = this.ctx.currentTime;
    [0, 0.12, 0.26].forEach((off) => {
      if (!this.ctx || !this.master) return;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(420, now + off);
      osc.frequency.exponentialRampToValueAtTime(180, now + off + 0.08);
      g.gain.setValueAtTime(0.16, now + off);
      g.gain.exponentialRampToValueAtTime(0.001, now + off + 0.09);
      osc.connect(g);
      this.panOut(g, pan);
      osc.start(now + off);
      osc.stop(now + off + 0.1);
    });
  }

  playBreathBehind(pan = 0): void {
    if (!this.ctx || !this.master || this.muted) return;
    const now = this.ctx.currentTime;
    const dur = 0.7;
    const buf = this.ctx.createBuffer(1, Math.floor(this.ctx.sampleRate * dur), this.ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) {
      const env = Math.sin((i / d.length) * Math.PI);
      d[i] = (Math.random() * 2 - 1) * env * 0.7;
    }
    const src = this.ctx.createBufferSource();
    src.buffer = buf;
    const bp = this.ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.value = 700;
    bp.Q.value = 2.4;
    const g = this.ctx.createGain();
    g.gain.value = 0.2;
    src.connect(bp);
    bp.connect(g);
    this.panOut(g, pan);
    src.start(now);
  }

  playFuseBuzz(): void {
    if (!this.ctx || !this.master || this.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(118, now);
    osc.frequency.linearRampToValueAtTime(132, now + 0.18);
    g.gain.setValueAtTime(0.08, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
    osc.connect(g);
    g.connect(this.master);
    osc.start(now);
    osc.stop(now + 0.21);
  }

  playPowerClunk(): void {
    if (!this.ctx || !this.master || this.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = "square";
    osc.frequency.setValueAtTime(70, now);
    osc.frequency.exponentialRampToValueAtTime(28, now + 0.28);
    g.gain.setValueAtTime(0.34, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.32);
    osc.connect(g);
    g.connect(this.master);
    osc.start(now);
    osc.stop(now + 0.34);

    [0.08, 0.16, 0.24, 0.32].forEach((off, i) => {
      if (!this.ctx || !this.master) return;
      const click = this.ctx.createOscillator();
      const cg = this.ctx.createGain();
      click.type = "triangle";
      click.frequency.value = 240 + i * 80;
      cg.gain.setValueAtTime(0.12, now + off);
      cg.gain.exponentialRampToValueAtTime(0.001, now + off + 0.1);
      click.connect(cg);
      cg.connect(this.master);
      click.start(now + off);
      click.stop(now + off + 0.11);
    });
  }

  playShockFail(): void {
    this.playHitShock();
    this.playSpark();
  }

  playJumpScare(): void {
    if (!this.ctx || !this.master || this.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(420, now);
    osc.frequency.exponentialRampToValueAtTime(70, now + 0.38);
    g.gain.setValueAtTime(0.38, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.42);
    osc.connect(g);
    g.connect(this.master);
    osc.start(now);
    osc.stop(now + 0.44);
    this.playHitShock();
  }

  playDoorCreak(): void {
    if (!this.ctx || !this.master || this.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(180, now);
    osc.frequency.linearRampToValueAtTime(90, now + 0.45);
    g.gain.setValueAtTime(0.12, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.48);
    osc.connect(g);
    g.connect(this.master);
    osc.start(now);
    osc.stop(now + 0.5);
  }
}

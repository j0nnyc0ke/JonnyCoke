// Jigsaw Horror Voice & Score Audio Engine
// Provides zero-latency, cross-browser, mobile-unlocked playback of remastered Tobin Bell voice lines
// and Beethoven's Moonlight Sonata using a shared unlocked Web Audio AudioContext so audio plays automatically.

export class JigsawVoiceEngine {
  private ctx: AudioContext | null = null;
  private buffers: Map<number, AudioBuffer> = new Map();
  private loadPromises: Map<number, Promise<AudioBuffer | null>> = new Map();
  private activeSource: AudioBufferSourceNode | null = null;
  private activeGain: GainNode | null = null;
  private activeHtmlAudio: HTMLAudioElement | null = null;

  // Moonlight Sonata Web Audio state (runs on the same unlocked AudioContext)
  private moonlightBuffer: AudioBuffer | null = null;
  private moonlightLoadPromise: Promise<AudioBuffer | null> | null = null;
  private moonlightSource: AudioBufferSourceNode | null = null;
  private moonlightGain: GainNode | null = null;
  private moonlightHtmlAudio: HTMLAudioElement | null = null;
  private moonlightPlaying: boolean = false;
  private moonlightVolume: number = 0.28;
  private moonlightMuted: boolean = false;

  private isUnlocked: boolean = false;
  private currentVolume: number = 0.95;

  constructor() {
    if (typeof window !== 'undefined') {
      this.initContext();
      this.preloadAllLines();
      this.preloadMoonlight();
    }
  }

  private initContext(): AudioContext | null {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        try {
          this.ctx = new AudioCtx();
        } catch (err) {
          console.warn('AudioContext initialization note:', err);
        }
      }
    }
    return this.ctx;
  }

  public getContext(): AudioContext | null {
    return this.initContext();
  }

  // Pre-load all 7 remastered Jigsaw voice lines
  public preloadAllLines() {
    for (let i = 0; i < 7; i++) {
      this.loadLineBuffer(i).catch(() => {});
    }
  }

  // Pre-load Beethoven's Moonlight Sonata into an AudioBuffer for zero-block autoplay
  public preloadMoonlight() {
    void this.loadMoonlightBuffer().catch(() => {});
  }

  private async decodeArrayBuffer(ctx: AudioContext, arrayBuf: ArrayBuffer): Promise<AudioBuffer> {
    return new Promise<AudioBuffer>((resolve, reject) => {
      try {
        const decodePromise = ctx.decodeAudioData(
          arrayBuf.slice(0),
          buf => resolve(buf),
          err => reject(err)
        );
        if (decodePromise && typeof decodePromise.then === 'function') {
          decodePromise.then(resolve).catch(reject);
        }
      } catch (e) {
        reject(e);
      }
    });
  }

  private async loadMoonlightBuffer(): Promise<AudioBuffer | null> {
    if (this.moonlightBuffer) {
      return this.moonlightBuffer;
    }
    if (this.moonlightLoadPromise) {
      return this.moonlightLoadPromise;
    }

    const promise = (async () => {
      const ctx = this.initContext();
      if (!ctx) return null;

      try {
        let resp = await fetch('./audio/moonlight_sonata.mp3');
        if (!resp.ok) {
          resp = await fetch('./audio/moonlight_sonata.ogg');
        }
        if (!resp.ok) {
          this.moonlightLoadPromise = null;
          return null;
        }
        const arrayBuf = await resp.arrayBuffer();
        const audioBuf = await this.decodeArrayBuffer(ctx, arrayBuf);
        this.moonlightBuffer = audioBuf;
        return audioBuf;
      } catch (err) {
        console.warn('Moonlight Sonata preload note:', err);
        this.moonlightLoadPromise = null;
        return null;
      }
    })();

    this.moonlightLoadPromise = promise;
    return promise;
  }

  private async loadLineBuffer(lineIdx: number): Promise<AudioBuffer | null> {
    if (this.buffers.has(lineIdx)) {
      return this.buffers.get(lineIdx)!;
    }
    if (this.loadPromises.has(lineIdx)) {
      return this.loadPromises.get(lineIdx)!;
    }

    const promise = (async () => {
      const ctx = this.initContext();
      if (!ctx) return null;

      const wavUrl = `./audio/jigsaw/line_${lineIdx}.wav`;
      const mp3Url = `./audio/jigsaw/line_${lineIdx}.mp3`;

      try {
        let resp = await fetch(wavUrl);
        if (!resp.ok) {
          resp = await fetch(mp3Url);
        }
        if (!resp.ok) {
          this.loadPromises.delete(lineIdx);
          return null;
        }

        const arrayBuf = await resp.arrayBuffer();
        const audioBuf = await this.decodeArrayBuffer(ctx, arrayBuf);
        this.buffers.set(lineIdx, audioBuf);
        return audioBuf;
      } catch (err) {
        console.warn(`Web Audio preload note for line_${lineIdx}:`, err);
        this.loadPromises.delete(lineIdx);
        return null;
      }
    })();

    this.loadPromises.set(lineIdx, promise);
    return promise;
  }

  // Guaranteed mobile & desktop unlock via user gesture (click / touch / key)
  public async unlock(): Promise<boolean> {
    const ctx = this.initContext();
    if (!ctx) return false;

    try {
      if (ctx.state === 'suspended') {
        await ctx.resume();
      }
      // Play a 1-sample silent sound to permanently unrestrict iOS Safari / Chrome audio
      const silentBuf = ctx.createBuffer(1, 1, 22050);
      const silentSrc = ctx.createBufferSource();
      silentSrc.buffer = silentBuf;
      silentSrc.connect(ctx.destination);
      silentSrc.start(0);
      this.isUnlocked = true;

      // Begin warming all buffers immediately
      this.preloadAllLines();
      this.preloadMoonlight();
      return true;
    } catch (err) {
      console.warn('Web Audio unlock note:', err);
      return false;
    }
  }

  public isReady(): boolean {
    return (this.isUnlocked && this.ctx?.state === 'running') || this.ctx?.state === 'running';
  }

  public isMoonlightPlaying(): boolean {
    return this.moonlightPlaying;
  }

  public async startMoonlight(
    volume: number = 0.28,
    playbackRate: number = 0.88,
    muted: boolean = false
  ): Promise<boolean> {
    this.moonlightVolume = Math.max(0, Math.min(1, volume));
    this.moonlightMuted = muted;

    if (this.moonlightPlaying && (this.moonlightSource || this.moonlightHtmlAudio)) {
      this.setMoonlightVolume(this.moonlightVolume);
      this.setMoonlightMuted(this.moonlightMuted);
      return true;
    }

    const ctx = this.initContext();
    if (ctx && ctx.state === 'suspended') {
      try {
        await ctx.resume();
      } catch {}
    }

    // Prefer unlocked Web Audio Buffer playback so async countdown transitions never get autoplay-blocked
    if (ctx && ctx.state === 'running') {
      let buffer = this.moonlightBuffer;
      if (!buffer) {
        buffer = await this.loadMoonlightBuffer();
      }
      if (buffer) {
        try {
          this.stopMoonlightSourcesOnly();
          const source = ctx.createBufferSource();
          source.buffer = buffer;
          source.loop = true;
          source.playbackRate.setValueAtTime(playbackRate, ctx.currentTime);

          const gainNode = ctx.createGain();
          gainNode.gain.setValueAtTime(
            this.moonlightMuted ? 0 : this.moonlightVolume,
            ctx.currentTime
          );

          source.connect(gainNode);
          gainNode.connect(ctx.destination);

          this.moonlightSource = source;
          this.moonlightGain = gainNode;
          this.moonlightPlaying = true;
          source.start(0);
          return true;
        } catch (err) {
          console.warn('Moonlight Web Audio start note:', err);
        }
      }
    }

    // Secondary fallback: HTMLAudioElement
    try {
      if (!this.moonlightHtmlAudio) {
        const audio = new Audio('./audio/moonlight_sonata.mp3');
        audio.loop = true;
        this.moonlightHtmlAudio = audio;
      }
      const audio = this.moonlightHtmlAudio;
      audio.playbackRate = playbackRate;
      audio.volume = this.moonlightMuted ? 0 : this.moonlightVolume;
      audio.muted = this.moonlightMuted;
      await audio.play();
      this.moonlightPlaying = true;
      return true;
    } catch (err) {
      console.warn('Moonlight HTMLAudio play note:', err);
      this.moonlightPlaying = false;
      return false;
    }
  }

  private stopMoonlightSourcesOnly() {
    if (this.moonlightSource) {
      try {
        this.moonlightSource.stop(0);
        this.moonlightSource.disconnect();
      } catch {}
      this.moonlightSource = null;
    }
    if (this.moonlightGain) {
      try {
        this.moonlightGain.disconnect();
      } catch {}
      this.moonlightGain = null;
    }
    if (this.moonlightHtmlAudio) {
      try {
        this.moonlightHtmlAudio.pause();
      } catch {}
    }
  }

  public pauseMoonlight() {
    this.stopMoonlightSourcesOnly();
    this.moonlightPlaying = false;
  }

  public stopMoonlight() {
    this.stopMoonlightSourcesOnly();
    if (this.moonlightHtmlAudio) {
      try {
        this.moonlightHtmlAudio.currentTime = 0;
      } catch {}
      this.moonlightHtmlAudio = null;
    }
    this.moonlightPlaying = false;
  }

  public setMoonlightVolume(volume: number) {
    this.moonlightVolume = Math.max(0, Math.min(1, volume));
    if (this.moonlightGain && this.ctx) {
      try {
        this.moonlightGain.gain.setValueAtTime(
          this.moonlightMuted ? 0 : this.moonlightVolume,
          this.ctx.currentTime
        );
      } catch {}
    }
    if (this.moonlightHtmlAudio) {
      try {
        this.moonlightHtmlAudio.volume = this.moonlightMuted ? 0 : this.moonlightVolume;
      } catch {}
    }
  }

  public setMoonlightMuted(muted: boolean) {
    this.moonlightMuted = muted;
    if (this.moonlightGain && this.ctx) {
      try {
        this.moonlightGain.gain.setValueAtTime(
          muted ? 0 : this.moonlightVolume,
          this.ctx.currentTime
        );
      } catch {}
    }
    if (this.moonlightHtmlAudio) {
      try {
        this.moonlightHtmlAudio.muted = muted;
        this.moonlightHtmlAudio.volume = muted ? 0 : this.moonlightVolume;
      } catch {}
    }
  }

  public stop() {
    if (this.activeSource) {
      try {
        this.activeSource.onended = null;
        this.activeSource.stop(0);
        this.activeSource.disconnect();
      } catch {}
      this.activeSource = null;
    }
    if (this.activeGain) {
      try {
        this.activeGain.disconnect();
      } catch {}
      this.activeGain = null;
    }
    if (this.activeHtmlAudio) {
      try {
        this.activeHtmlAudio.pause();
        this.activeHtmlAudio.currentTime = 0;
      } catch {}
      this.activeHtmlAudio = null;
    }
  }

  public setVolume(volume: number) {
    this.currentVolume = Math.max(0, Math.min(1.0, volume));
    if (this.activeGain && this.ctx) {
      try {
        this.activeGain.gain.setValueAtTime(this.currentVolume, this.ctx.currentTime);
      } catch {}
    }
    if (this.activeHtmlAudio) {
      try {
        this.activeHtmlAudio.volume = this.currentVolume;
      } catch {}
    }
  }

  public setSpeed(speed: number) {
    const rate = Math.max(0.5, Math.min(2.0, speed));
    if (this.activeSource && this.ctx) {
      try {
        this.activeSource.playbackRate.setValueAtTime(rate, this.ctx.currentTime);
      } catch {}
    }
    if (this.activeHtmlAudio) {
      try {
        this.activeHtmlAudio.playbackRate = rate;
      } catch {}
    }
  }

  // Play line with zero latency, explicit buffer attachment, and multi-tier fallback
  public async playLine(
    lineIdx: number,
    volume: number = 0.95,
    speed: number = 1.0,
    onStart?: () => void,
    onEnded?: () => void,
    onError?: () => void
  ): Promise<boolean> {
    this.stop();
    this.currentVolume = Math.max(0, Math.min(1.0, volume));

    const ctx = this.initContext();
    if (ctx && ctx.state === 'suspended') {
      try {
        await ctx.resume();
      } catch {}
    }

    // Try Web Audio API first if context is running or available
    if (ctx && ctx.state === 'running') {
      let buffer = this.buffers.get(lineIdx);
      if (!buffer) {
        buffer = (await this.loadLineBuffer(lineIdx)) || undefined;
      }

      if (buffer) {
        try {
          const source = ctx.createBufferSource();
          source.buffer = buffer;
          source.playbackRate.setValueAtTime(Math.max(0.5, Math.min(2.0, speed)), ctx.currentTime);

          // Sub-bass resonance filter for deep horror movie chest presence
          const bassBoost = ctx.createBiquadFilter();
          bassBoost.type = 'peaking';
          bassBoost.frequency.setValueAtTime(90, ctx.currentTime);
          bassBoost.Q.setValueAtTime(1.2, ctx.currentTime);
          bassBoost.gain.setValueAtTime(4.0, ctx.currentTime);

          const gainNode = ctx.createGain();
          gainNode.gain.setValueAtTime(this.currentVolume, ctx.currentTime);

          source.connect(bassBoost);
          bassBoost.connect(gainNode);
          gainNode.connect(ctx.destination);

          this.activeSource = source;
          this.activeGain = gainNode;

          source.onended = () => {
            this.activeSource = null;
            this.activeGain = null;
            if (onEnded) onEnded();
          };

          source.start(0);
          if (onStart) onStart();
          return true;
        } catch (e) {
          console.warn('Web Audio playback error, falling back to HTMLAudio:', e);
        }
      }
    }

    // Secondary fallback: HTMLAudioElement with authentic rendered audio
    try {
      const audioUrl = `./audio/jigsaw/line_${lineIdx}.mp3`;
      const audio = new Audio(audioUrl);
      audio.volume = this.currentVolume;
      audio.playbackRate = Math.max(0.5, Math.min(2.0, speed));

      audio.onended = () => {
        this.activeHtmlAudio = null;
        if (onEnded) onEnded();
      };

      audio.onerror = () => {
        this.activeHtmlAudio = null;
        if (onError) onError();
      };

      this.activeHtmlAudio = audio;
      const playPromise = audio.play();

      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            if (onStart) onStart();
          })
          .catch(err => {
            console.warn('HTMLAudio play blocked/failed:', err);
            this.activeHtmlAudio = null;
            if (onError) onError();
          });
      }
      return true;
    } catch (err) {
      console.warn('HTMLAudio constructor exception:', err);
      if (onError) onError();
      return false;
    }
  }
}

export const jigsawVoiceEngine = new JigsawVoiceEngine();

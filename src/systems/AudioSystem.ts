import Phaser from 'phaser';
import { AudioSettings } from '../types';
import { DEFAULT_AUDIO } from '../platform';

class AudioManager {
  private scene: Phaser.Scene | null = null;
  private currentBgm: Phaser.Sound.BaseSound | null = null;
  private currentBgmKey = '';
  private settings: AudioSettings = { ...DEFAULT_AUDIO };
  private unlocked = false;
  private ambientCtx: AudioContext | null = null;
  private ambientGain: GainNode | null = null;
  private ambientStarted = false;

  attachScene(scene: Phaser.Scene): void {
    this.scene = scene;
    const unlock = () => {
      this.unlocked = true;
      if (this.scene?.sound && 'context' in this.scene.sound) {
        const ctx = (this.scene.sound as Phaser.Sound.WebAudioSoundManager).context;
        if (ctx && ctx.state === 'suspended') {
          ctx.resume().catch(() => {});
        }
      }
      this.startAmbientBed();
      if (this.currentBgmKey && !this.currentBgm?.isPlaying) {
        this.playBgm(this.currentBgmKey, true);
      }
    };
    scene.input.once('pointerdown', unlock);
    scene.input.keyboard?.once('keydown', unlock);
  }

  setSettings(next: AudioSettings): void {
    this.settings = { ...next };
    this.applyVolumes();
  }

  getSettings(): AudioSettings {
    return { ...this.settings };
  }

  toggleMute(): AudioSettings {
    this.settings.muted = !this.settings.muted;
    this.applyVolumes();
    return this.getSettings();
  }

  private applyVolumes(): void {
    const mVol = this.settings.muted ? 0 : this.settings.musicVolume;
    if (this.currentBgm && 'setVolume' in this.currentBgm) {
      (this.currentBgm as Phaser.Sound.WebAudioSound).setVolume(mVol * 0.65);
    }
    if (this.ambientGain && this.ambientCtx) {
      const aVol = this.settings.muted ? 0 : this.settings.sfxVolume * 0.045;
      this.ambientGain.gain.setTargetAtTime(aVol, this.ambientCtx.currentTime, 0.1);
    }
  }

  private startAmbientBed(): void {
    if (this.ambientStarted) return;
    try {
      const soundMgr = this.scene?.sound as Phaser.Sound.WebAudioSoundManager | undefined;
      const ctx = soundMgr?.context;
      if (!ctx) return;
      this.ambientCtx = ctx;
      this.ambientStarted = true;

      // Soft filtered breeze & distant water ambience
      const bufferSize = ctx.sampleRate * 2;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      let lastOut = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        data[i] = (lastOut + 0.02 * white) / 1.02;
        lastOut = data[i];
        data[i] *= 2.2;
      }
      const src = ctx.createBufferSource();
      src.buffer = buffer;
      src.loop = true;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = 520;
      filter.Q.value = 0.7;

      const gain = ctx.createGain();
      gain.gain.value = this.settings.muted ? 0 : this.settings.sfxVolume * 0.045;
      this.ambientGain = gain;

      src.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      src.start();
    } catch {
      // Ignore if AudioContext unavailable
    }
  }

  playBgm(key: string, force = false): void {
    if (!this.scene) return;
    if (this.currentBgmKey === key && this.currentBgm?.isPlaying && !force) return;
    this.currentBgmKey = key;

    if (!this.scene.cache.audio.exists(key)) return;
    if (this.currentBgm) {
      try {
        this.currentBgm.stop();
        this.currentBgm.destroy();
      } catch {
        // Ignore
      }
      this.currentBgm = null;
    }

    const vol = this.settings.muted ? 0 : this.settings.musicVolume * 0.65;
    try {
      this.currentBgm = this.scene.sound.add(key, { loop: true, volume: vol });
      if (this.unlocked || !this.scene.sound.locked) {
        this.currentBgm.play();
      }
    } catch {
      // Audio locked until gesture
    }
  }

  stopBgm(): void {
    if (this.currentBgm) {
      try {
        this.currentBgm.stop();
        this.currentBgm.destroy();
      } catch {
        // Ignore
      }
      this.currentBgm = null;
    }
    this.currentBgmKey = '';
  }

  playSfx(key: string, volumeScale = 1.0, rate = 1.0): void {
    if (!this.scene || this.settings.muted) return;
    if (!this.scene.cache.audio.exists(key)) return;
    const vol = Math.min(1, this.settings.sfxVolume * volumeScale);
    if (vol <= 0.01) return;
    try {
      this.scene.sound.play(key, { volume: vol, rate });
    } catch {
      // Ignore before unlock
    }
  }
}

export const audioSystem = new AudioManager();

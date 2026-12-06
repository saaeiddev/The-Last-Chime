import Phaser from 'phaser';
import { LevelId, SaveData } from '../types';
import { loadSave, persistSave, setTouchControls, DEFAULT_SAVE } from '../platform';
import { audioSystem } from '../systems/AudioSystem';
import { LEVELS } from '../levels/levelData';

export class TitleScene extends Phaser.Scene {
  private saveData: SaveData = structuredClone(DEFAULT_SAVE);
  private _starting = false;
  private settingsModal: Phaser.GameObjects.Container | null = null;
  private chapterModal: Phaser.GameObjects.Container | null = null;
  private fireflies: Array<{ sprite: Phaser.GameObjects.Image; vx: number; vy: number; phase: number }> = [];
  private rayObjects: Phaser.GameObjects.Polygon[] = [];
  private elapsed = 0;

  constructor() {
    super('TitleScene');
  }

  init(): void {
    this._starting = false;
    this.fireflies = [];
    this.rayObjects = [];
    this.settingsModal = null;
    this.chapterModal = null;
    this.elapsed = 0;
  }

  create(): void {
    const { width, height } = this.scale;
    setTouchControls('none');
    audioSystem.attachScene(this);
    audioSystem.playBgm('bgm_forest');

    // Sync window.game state for title screen
    window.game = {
      state: {
        screen: 'title',
        score: 0,
        lives: 3,
        level: 1,
        glimmers: 0,
        echoSeeds: 0,
        bossHp: 0,
        bossMaxHp: 0,
        player: {
          x: 0,
          y: 0,
          vx: 0,
          vy: 0,
          grounded: true,
          gliding: false,
          grappling: false,
          groundPounding: false,
          facing: 1,
        },
      },
      sim: () => {},
      pause: () => {},
      resume: () => {},
      loadLevel: (levelId: LevelId) => this.launchLevel(levelId),
    };

    // Illustrated Key Art Backdrop
    const bg = this.add.image(width / 2, height / 2, 'title_keyart').setOrigin(0.5);
    const scaleX = width / bg.width;
    const scaleY = height / bg.height;
    bg.setScale(Math.max(scaleX, scaleY));

    // Gentle atmospheric vignette
    const vignette = this.add.graphics();
    vignette.fillGradientStyle(0x07101b, 0x07101b, 0x07101b, 0x07101b, 0.72, 0.72, 0.15, 0.15);
    vignette.fillRect(0, 0, width, 240);
    vignette.fillGradientStyle(0x07101b, 0x07101b, 0x07101b, 0x07101b, 0.05, 0.05, 0.78, 0.78);
    vignette.fillRect(0, height - 220, width, 220);

    // Volumetric sunbeams drifting gently
    for (let i = 0; i < 4; i++) {
      const rx = 280 + i * 240;
      const ray = this.add
        .polygon(rx, 0, [
          0, 0,
          120, 0,
          290, height,
          80, height,
        ], 0xffe49c, 0.065)
        .setOrigin(0, 0)
        .setBlendMode(Phaser.BlendModes.ADD);
      this.rayObjects.push(ray);
    }

    // Floating golden fireflies
    for (let i = 0; i < 24; i++) {
      const fx = Phaser.Math.Between(60, width - 60);
      const fy = Phaser.Math.Between(90, height - 80);
      const s = this.add
        .image(fx, fy, 'spark_dot')
        .setScale(Phaser.Math.FloatBetween(0.55, 1.35))
        .setAlpha(Phaser.Math.FloatBetween(0.35, 0.85))
        .setBlendMode(Phaser.BlendModes.ADD);
      this.fireflies.push({
        sprite: s,
        vx: Phaser.Math.FloatBetween(-12, 12),
        vy: Phaser.Math.FloatBetween(-16, -4),
        phase: Phaser.Math.FloatBetween(0, Math.PI * 2),
      });
    }

    // Live animated Tavi + Mote standing in the clearing
    const tavi = this.add.sprite(245, height - 92, 'tavi_idle_sheet', 0).setOrigin(0.5, 1).setScale(0.72);
    tavi.play('tavi_idle');
    const mote = this.add.sprite(330, height - 210, 'mote_fly_sheet', 0).setOrigin(0.5).setScale(0.32);
    mote.play('mote_fly');
    this.tweens.add({
      targets: mote,
      y: height - 228,
      duration: 1600,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut',
    });

    // Dawn Chime emblem silhouette glowing in top-center
    const chime = this.add.image(width / 2, 118, 'dawn_chime').setScale(0.21).setAlpha(0.95);
    this.tweens.add({
      targets: chime,
      y: 126,
      duration: 2400,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.easeInOut',
    });

    // Title Typography
    this.add
      .text(width / 2, 198, 'THE LAST CHIME OF', {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '20px',
        fontStyle: 'bold',
        color: '#88efe0',
        letterSpacing: 8,
      })
      .setOrigin(0.5)
      .setShadow(0, 2, '#060c14', 6, true, true);

    this.add
      .text(width / 2, 250, 'AURALIS', {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '74px',
        fontStyle: 'bold',
        color: '#fbe6a4',
      })
      .setOrigin(0.5)
      .setShadow(0, 5, '#070b14', 14, true, true);

    this.add
      .text(width / 2, 304, 'Awaken the Dawn Chimes • Silence the Hush', {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '18px',
        color: '#cde7e4',
      })
      .setOrigin(0.5)
      .setShadow(0, 2, '#070b14', 6, true, true);

    // Primary Start / Continue CTA & Secondary Buttons
    const startBtn = this.createFantasyButton(width / 2, 412, 270, 58, 'Start Adventure', () => {
      this.launchLevel(1);
    }, true);
    startBtn.setName('start-btn');

    const continueBtn = this.createFantasyButton(width / 2, 486, 250, 48, 'Chapters', () => {
      this.openChapterModal();
    });
    continueBtn.setName('chapters-btn');

    const soundBtn = this.createFantasyButton(width / 2, 552, 250, 48, 'Sound Settings', () => {
      this.openSettingsModal();
    });
    soundBtn.setName('sound-btn');

    // Bottom subtle controls hint
    this.add
      .text(width / 2, height - 34, 'Move: A/D or Arrows  •  Jump / Glide: Space  •  Strike: J  •  Echo Thread: K  •  Ground Pound: S', {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '14px',
        color: '#b9d8d3',
      })
      .setOrigin(0.5)
      .setShadow(0, 2, '#04080f', 5, true, true);

    // Hydrate saved state asynchronously without blocking initial boot
    loadSave().then((save) => {
      if (!this.scene.isActive('TitleScene')) return;
      this.saveData = save;
      audioSystem.setSettings(save.audio);
    });

    // Keyboard quick start
    this.input.keyboard?.on('keydown-ENTER', () => {
      if (!this.settingsModal && !this.chapterModal) this.launchLevel(1);
    });
    this.input.keyboard?.on('keydown-SPACE', () => {
      if (!this.settingsModal && !this.chapterModal) this.launchLevel(1);
    });
  }

  private createFantasyButton(
    x: number,
    y: number,
    w: number,
    h: number,
    label: string,
    onClick: () => void,
    primary = false
  ): Phaser.GameObjects.Container {
    const container = this.add.container(x, y).setDepth(20);
    const bgColor = primary ? 0x185b59 : 0x122234;
    const borderColor = primary ? 0xf5d47d : 0x4fd5c5;

    const plate = this.add
      .rectangle(0, 0, w, h, bgColor, 0.9)
      .setStrokeStyle(2, borderColor, 0.92);

    const innerRim = this.add
      .rectangle(0, 0, w - 8, h - 8)
      .setStrokeStyle(1, borderColor, 0.35);

    const txt = this.add
      .text(0, 0, label, {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: primary ? '23px' : '19px',
        fontStyle: 'bold',
        color: primary ? '#fff3cc' : '#dbf3ef',
      })
      .setOrigin(0.5)
      .setShadow(0, 2, '#050910', 4, true, true);

    container.add([plate, innerRim, txt]);
    plate.setInteractive({ useHandCursor: true });

    plate.on('pointerover', () => {
      plate.setFillStyle(primary ? 0x217a76 : 0x1b344d, 0.98);
      this.tweens.add({ targets: container, scale: 1.03, duration: 90, ease: 'Quad.easeOut' });
    });
    plate.on('pointerout', () => {
      plate.setFillStyle(bgColor, 0.9);
      this.tweens.add({ targets: container, scale: 1.0, duration: 90, ease: 'Quad.easeOut' });
    });
    plate.on('pointerdown', () => {
      audioSystem.playSfx('sfx_ui_click');
      onClick();
    });

    return container;
  }

  private launchLevel(levelId: LevelId): void {
    if (this._starting) return;
    this._starting = true;
    this.saveData.currentLevel = levelId;
    persistSave(this.saveData).catch(() => {});
    this.scene.start('GameScene', { levelId, saveData: this.saveData });
  }

  private openChapterModal(): void {
    if (this.chapterModal || this.settingsModal) return;
    const { width, height } = this.scale;
    const modal = this.add.container(width / 2, height / 2).setDepth(50);
    const dim = this.add.rectangle(0, 0, width, height, 0x050a12, 0.72).setInteractive();
    const panel = this.add.rectangle(0, 0, 560, 390, 0x0f1d2e, 0.96).setStrokeStyle(2, 0xf2cf74, 0.85);
    const title = this.add
      .text(0, -148, 'Select Chapter', {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '28px',
        fontStyle: 'bold',
        color: '#fbe6a4',
      })
      .setOrigin(0.5);

    modal.add([dim, panel, title]);

    const levelIds: LevelId[] = [1, 2, 3];
    levelIds.forEach((lid, idx) => {
      const def = LEVELS[lid];
      const by = -68 + idx * 78;
      const btn = this.createFantasyButton(0, by, 440, 56, `Ch. ${lid}: ${def.name}`, () => {
        modal.destroy();
        this.chapterModal = null;
        this.launchLevel(lid);
      }, lid === this.saveData.unlockedLevel);
      modal.add(btn);
    });

    const closeBtn = this.createFantasyButton(0, 152, 160, 40, 'Close', () => {
      modal.destroy();
      this.chapterModal = null;
    });
    modal.add(closeBtn);
    this.chapterModal = modal;
  }

  private openSettingsModal(): void {
    if (this.settingsModal || this.chapterModal) return;
    const { width, height } = this.scale;
    const modal = this.add.container(width / 2, height / 2).setDepth(50);
    const dim = this.add.rectangle(0, 0, width, height, 0x050a12, 0.72).setInteractive();
    const panel = this.add.rectangle(0, 0, 480, 340, 0x0f1d2e, 0.96).setStrokeStyle(2, 0x4fd5c5, 0.85);
    const title = this.add
      .text(0, -125, 'Sound Settings', {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '28px',
        fontStyle: 'bold',
        color: '#fbe6a4',
      })
      .setOrigin(0.5);

    const cur = audioSystem.getSettings();
    const musicTxt = this.add
      .text(0, -56, `Music Volume: ${Math.round(cur.musicVolume * 100)}%`, {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '19px',
        color: '#e0f4f1',
      })
      .setOrigin(0.5);
    const sfxTxt = this.add
      .text(0, 16, `Effects Volume: ${Math.round(cur.sfxVolume * 100)}%`, {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '19px',
        color: '#e0f4f1',
      })
      .setOrigin(0.5);

    const updateAudio = (patch: Partial<typeof cur>) => {
      const next = { ...audioSystem.getSettings(), ...patch };
      audioSystem.setSettings(next);
      this.saveData.audio = next;
      persistSave(this.saveData).catch(() => {});
      musicTxt.setText(`Music Volume: ${Math.round(next.musicVolume * 100)}%`);
      sfxTxt.setText(`Effects Volume: ${Math.round(next.sfxVolume * 100)}%`);
    };

    const mMinus = this.createFantasyButton(-150, -56, 46, 36, '-', () =>
      updateAudio({ musicVolume: Math.max(0, Math.round((audioSystem.getSettings().musicVolume - 0.15) * 100) / 100) })
    );
    const mPlus = this.createFantasyButton(150, -56, 46, 36, '+', () =>
      updateAudio({ musicVolume: Math.min(1, Math.round((audioSystem.getSettings().musicVolume + 0.15) * 100) / 100) })
    );
    const sMinus = this.createFantasyButton(-150, 16, 46, 36, '-', () =>
      updateAudio({ sfxVolume: Math.max(0, Math.round((audioSystem.getSettings().sfxVolume - 0.15) * 100) / 100) })
    );
    const sPlus = this.createFantasyButton(150, 16, 46, 36, '+', () =>
      updateAudio({ sfxVolume: Math.min(1, Math.round((audioSystem.getSettings().sfxVolume + 0.15) * 100) / 100) })
    );
    const muteBtn = this.createFantasyButton(0, 82, 200, 42, cur.muted ? 'Unmute Audio' : 'Mute Audio', () => {
      const next = audioSystem.toggleMute();
      this.saveData.audio = next;
      persistSave(this.saveData).catch(() => {});
      modal.destroy();
      this.settingsModal = null;
      this.openSettingsModal();
    });
    const closeBtn = this.createFantasyButton(0, 134, 150, 40, 'Done', () => {
      modal.destroy();
      this.settingsModal = null;
    });

    modal.add([dim, panel, title, musicTxt, sfxTxt, mMinus, mPlus, sMinus, sPlus, muteBtn, closeBtn]);
    this.settingsModal = modal;
  }

  update(_time: number, delta: number): void {
    const dt = Math.min(0.05, delta / 1000);
    this.elapsed += dt;
    const { width, height } = this.scale;

    for (let i = 0; i < this.rayObjects.length; i++) {
      this.rayObjects[i].setAlpha(0.05 + 0.025 * Math.sin(this.elapsed * 0.7 + i * 1.4));
    }

    for (const f of this.fireflies) {
      f.sprite.x += (f.vx + Math.sin(this.elapsed * 1.8 + f.phase) * 10) * dt;
      f.sprite.y += f.vy * dt;
      f.sprite.setAlpha(0.35 + 0.5 * (0.5 + 0.5 * Math.sin(this.elapsed * 3.1 + f.phase)));
      if (f.sprite.y < -20) {
        f.sprite.y = height + 10;
        f.sprite.x = Phaser.Math.Between(40, width - 40);
      }
    }
  }
}

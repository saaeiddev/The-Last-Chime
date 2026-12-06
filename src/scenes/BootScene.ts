import Phaser from 'phaser';

export class BootScene extends Phaser.Scene {
  private fontsLoaded = false;
  private loadDone = false;

  constructor() {
    super('BootScene');
  }

  preload(): void {
    const { width, height } = this.scale;

    // Stylized fantasy loading bar
    const bg = this.add.rectangle(width / 2, height / 2, width, height, 0x070d17);
    bg.setDepth(0);
    const title = this.add
      .text(width / 2, height / 2 - 48, 'Awakening Auralis...', {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '28px',
        color: '#f5dc96',
      })
      .setOrigin(0.5);

    const barFrame = this.add.rectangle(width / 2, height / 2 + 12, 360, 14, 0x132234).setStrokeStyle(2, 0x3ad6c5, 0.7);
    const barFill = this.add.rectangle(width / 2 - 176, height / 2 + 12, 4, 8, 0x4df0d4).setOrigin(0, 0.5);
    this.load.on('progress', (p: number) => {
      barFill.width = Math.max(4, 352 * p);
    });
    this.load.on('complete', () => {
      title.destroy();
      barFrame.destroy();
      barFill.destroy();
    });

    // Backgrounds
    this.load.image('title_keyart', 'assets/backgrounds/title_keyart.png');
    this.load.image('l1_sky', 'assets/backgrounds/l1_sky.png');
    this.load.image('l1_mid', 'assets/backgrounds/l1_mid.png');
    this.load.image('l2_sky', 'assets/backgrounds/l2_sky.png');
    this.load.image('l2_mid', 'assets/backgrounds/l2_mid.png');
    this.load.image('l3_sky', 'assets/backgrounds/l3_sky.png');
    this.load.image('l3_mid', 'assets/backgrounds/l3_mid.png');

    // Sprites & Props
    this.load.image('tavi_base', 'assets/sprites/tavi_base.png');
    this.load.image('tavi_glide', 'assets/sprites/tavi_glide.png');
    this.load.image('mote_base', 'assets/sprites/mote_base.png');
    this.load.image('glimmer', 'assets/sprites/glimmer.png');
    this.load.image('echo_seed', 'assets/sprites/echo_seed.png');
    this.load.image('dawn_chime', 'assets/sprites/dawn_chime.png');
    this.load.image('bounce_mushroom', 'assets/sprites/bounce_mushroom.png');
    this.load.image('echo_anchor', 'assets/sprites/echo_anchor.png');
    this.load.image('shrine_unlit', 'assets/sprites/shrine_unlit.png');
    this.load.image('shrine_lit', 'assets/sprites/shrine_lit.png');
    this.load.image('fragile_crystal', 'assets/sprites/fragile_crystal.png');
    this.load.image('platform_forest', 'assets/sprites/platform_forest.png');
    this.load.image('platform_stone', 'assets/sprites/platform_stone.png');
    this.load.image('platform_shrine', 'assets/sprites/platform_shrine.png');
    this.load.image('ground_forest', 'assets/sprites/ground_forest.png');
    this.load.image('ground_stone', 'assets/sprites/ground_stone.png');
    this.load.image('ground_shrine', 'assets/sprites/ground_shrine.png');
    this.load.image('glow_flower', 'assets/sprites/glow_flower.png');
    this.load.image('thorn_hazard', 'assets/sprites/thorn_hazard.png');
    this.load.image('pressure_plate', 'assets/sprites/pressure_plate.png');

    // Spritesheets (256x256 uniform cells on 2048x1024 sheets)
    this.load.spritesheet('tavi_idle_sheet', 'assets/sprites/tavi_idle_8x4.png', { frameWidth: 256, frameHeight: 256 });
    this.load.spritesheet('tavi_run_sheet', 'assets/sprites/tavi_run_8x4.png', { frameWidth: 256, frameHeight: 256 });
    this.load.spritesheet('tavi_jump_sheet', 'assets/sprites/tavi_jump_8x4.png', { frameWidth: 256, frameHeight: 256 });
    this.load.spritesheet('tavi_attack_sheet', 'assets/sprites/tavi_attack_8x4.png', { frameWidth: 256, frameHeight: 256 });
    this.load.spritesheet('mote_fly_sheet', 'assets/sprites/mote_fly_8x4.png', { frameWidth: 256, frameHeight: 256 });
    this.load.spritesheet('spriggan_walk_sheet', 'assets/sprites/spriggan_walk_8x4.png', { frameWidth: 256, frameHeight: 256 });
    this.load.spritesheet('wisp_float_sheet', 'assets/sprites/wisp_float_8x4.png', { frameWidth: 256, frameHeight: 256 });
    this.load.spritesheet('golem_walk_sheet', 'assets/sprites/golem_walk_8x4.png', { frameWidth: 256, frameHeight: 256 });
    this.load.spritesheet('boss_idle_sheet', 'assets/sprites/boss_idle_8x4.png', { frameWidth: 256, frameHeight: 256 });
    this.load.spritesheet('boss_slam_sheet', 'assets/sprites/boss_slam_8x4.png', { frameWidth: 256, frameHeight: 256 });

    // Audio
    this.load.audio('bgm_forest', 'assets/audio/bgm_forest.mp3');
    this.load.audio('bgm_cascades', 'assets/audio/bgm_cascades.mp3');
    this.load.audio('bgm_boss', 'assets/audio/bgm_boss.mp3');
    const sfxList = [
      'jump', 'double_jump', 'land', 'glimmer', 'echo_seed',
      'strike', 'ground_pound', 'echo_thread', 'bounce', 'hurt',
      'shrine', 'boss_slam', 'victory', 'ui_click',
    ];
    for (const s of sfxList) {
      this.load.audio(`sfx_${s}`, `assets/audio/sfx_${s}.wav`);
    }
  }

  create(): void {
    this.createProceduralTextures();
    this.createAnimations();
    this.loadDone = true;

    if (typeof document !== 'undefined' && document.fonts?.ready) {
      Promise.race([
        document.fonts.ready,
        new Promise<void>((r) => setTimeout(r, 800)),
      ]).then(() => {
        this.fontsLoaded = true;
        this.proceed();
      });
    } else {
      this.fontsLoaded = true;
      this.proceed();
    }
  }

  private proceed(): void {
    if (this.loadDone && this.fontsLoaded) {
      this.scene.start('TitleScene');
    }
  }

  private createProceduralTextures(): void {
    if (!this.textures.exists('soft_glow')) {
      const canvas = this.textures.createCanvas('soft_glow', 64, 64);
      if (canvas) {
        const ctx = canvas.getContext();
        const grad = ctx.createRadialGradient(32, 32, 2, 32, 32, 32);
        grad.addColorStop(0, 'rgba(255,255,255,1)');
        grad.addColorStop(0.4, 'rgba(130,255,235,0.45)');
        grad.addColorStop(1, 'rgba(130,255,235,0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 64, 64);
        canvas.refresh();
      }
    }
    if (!this.textures.exists('spark_dot')) {
      const canvas = this.textures.createCanvas('spark_dot', 16, 16);
      if (canvas) {
        const ctx = canvas.getContext();
        const grad = ctx.createRadialGradient(8, 8, 1, 8, 8, 8);
        grad.addColorStop(0, 'rgba(255,255,255,1)');
        grad.addColorStop(0.5, 'rgba(255,230,150,0.75)');
        grad.addColorStop(1, 'rgba(255,230,150,0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 16, 16);
        canvas.refresh();
      }
    }
  }

  private createAnimations(): void {
    const mk = (key: string, sheet: string, frames: number[], frameRate: number, repeat: number) => {
      if (this.anims.exists(key)) return;
      this.anims.create({
        key,
        frames: this.anims.generateFrameNumbers(sheet, { frames }),
        frameRate,
        repeat,
      });
    };

    // Curated clean frame sub-ranges from contact sheet inspection
    mk('tavi_idle', 'tavi_idle_sheet', [0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 18, 14, 10, 6, 2], 8, -1);
    mk('tavi_run', 'tavi_run_sheet', [5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16], 14, -1);
    mk('tavi_takeoff', 'tavi_jump_sheet', [3, 4, 5, 6, 7, 8, 9, 10], 14, 0);
    mk('tavi_fall', 'tavi_jump_sheet', [11, 12, 13, 14, 15, 16, 17, 18], 10, -1);
    mk('tavi_attack', 'tavi_attack_sheet', [5, 6, 7, 8, 9, 10, 11, 12], 18, 0);

    mk('mote_fly', 'mote_fly_sheet', [0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22], 12, -1);
    mk('spriggan_walk', 'spriggan_walk_sheet', [2, 4, 6, 8, 10, 12, 14, 16, 18, 20], 11, -1);
    mk('wisp_float', 'wisp_float_sheet', [0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22], 10, -1);
    mk('golem_walk', 'golem_walk_sheet', [2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22], 9, -1);

    mk('boss_idle', 'boss_idle_sheet', [0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22], 9, -1);
    mk('boss_telegraph', 'boss_slam_sheet', [4, 5, 6, 7, 8, 9, 10, 11, 12], 10, 0);
    mk('boss_slam_hit', 'boss_slam_sheet', [12, 13, 14, 15, 16, 17], 13, 0);
  }
}

import Phaser from 'phaser';
import { LEVELS } from '../levels/levelData';
import {
  AnchorDef,
  LevelDef,
  LevelId,
  SaveData,
  ScreenState,
} from '../types';
import {
  DEFAULT_SAVE,
  persistSave,
  pollHardwareGamepad,
  registerAutoSave,
  setTouchControls,
} from '../platform';
import { audioSystem } from '../systems/AudioSystem';
import { ScarfTrail } from '../systems/ScarfTrail';

interface PlatformRuntime {
  x: number;
  y: number;
  w: number;
  h: number;
  kind: 'solid' | 'falling' | 'moving' | 'gate';
  sprite: Phaser.GameObjects.TileSprite | Phaser.GameObjects.Image | Phaser.GameObjects.Rectangle;
  baseX: number;
  baseY: number;
  moveDx: number;
  moveDy: number;
  moveSpeed: number;
  phase: number;
  dx: number;
  dy: number;
  // falling state
  fallState: 'idle' | 'shaking' | 'fallen';
  fallTimer: number;
  // gate state
  gateId?: string;
  open: boolean;
}

interface EnemyRuntime {
  id: string;
  type: 'spriggan' | 'wisp' | 'golem';
  sprite: Phaser.GameObjects.Sprite;
  x: number;
  y: number;
  vx: number;
  baseY: number;
  patrolMinX: number;
  patrolMaxX: number;
  floatAmp: number;
  hp: number;
  alive: boolean;
  stunTimer: number;
  hurtTimer: number;
  phase: number;
}

interface CollectibleRuntime {
  id: string;
  type: 'glimmer' | 'echo_seed';
  sprite: Phaser.GameObjects.Image;
  glow: Phaser.GameObjects.Image;
  x: number;
  y: number;
  baseY: number;
  collected: boolean;
  phase: number;
}

interface VineRuntime {
  x: number;
  y: number;
  length: number;
  angle: number;
  angVel: number;
  gfx: Phaser.GameObjects.Graphics;
}

interface AnchorRuntime extends AnchorDef {
  sprite: Phaser.GameObjects.Image;
  glow: Phaser.GameObjects.Image;
  activated: boolean;
}

interface FragileRuntime {
  x: number;
  y: number;
  w: number;
  h: number;
  sprite: Phaser.GameObjects.Image;
  broken: boolean;
}

interface PlateRuntime {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  sprite: Phaser.GameObjects.Image;
  glow: Phaser.GameObjects.Image;
  targetGateId?: string;
  bossNode?: boolean;
  pressed: boolean;
  cooldown: number;
}

interface CheckpointRuntime {
  id: string;
  x: number;
  y: number;
  sprite: Phaser.GameObjects.Image;
  glow: Phaser.GameObjects.Image;
  lit: boolean;
}

interface FlowerRuntime {
  sprite: Phaser.GameObjects.Image;
  x: number;
  y: number;
  baseScale: number;
  swayVel: number;
  swayAngle: number;
}

interface ShockwaveRing {
  x: number;
  y: number;
  dir: number;
  speed: number;
  life: number;
  gfx: Phaser.GameObjects.Graphics;
}

interface TelegraphZone {
  x: number;
  y: number;
  w: number;
  timer: number;
  maxTimer: number;
  activeHazardTimer: number;
  kind: 'thorn' | 'debris';
  gfx: Phaser.GameObjects.Graphics;
  thornSprite?: Phaser.GameObjects.Image;
  debrisY?: number;
}

export class GameScene extends Phaser.Scene {
  private levelId: LevelId = 1;
  private levelDef!: LevelDef;
  private saveData: SaveData = structuredClone(DEFAULT_SAVE);
  private unsubAutoSave: () => void = () => {};

  // Core game state
  private screenState: ScreenState = 'playing';
  private lives = 3;
  private maxLives = 3;
  private glimmers = 0;
  private echoSeeds = 0;
  private score = 0;
  private checkpointPos = { x: 140, y: 670 };
  private elapsed = 0;

  // Player physics & state
  private tavi!: Phaser.GameObjects.Sprite;
  private scarfTrail!: ScarfTrail;
  private px = 140;
  private py = 670;
  private pvx = 0;
  private pvy = 0;
  private readonly pHalfW = 16;
  private readonly pHeight = 76;
  private facing = 1;
  private grounded = false;
  private groundedFrames = 0;
  private coyoteTimer = 0;
  private jumpBufferTimer = 0;
  private canDoubleJump = true;
  private gliding = false;
  private groundPounding = false;
  private groundPoundHover = 0;
  private attackTimer = 0;
  private attackCooldown = 0;
  private invulnTimer = 0;
  private hurtStunTimer = 0;
  private currentAnim = '';
  private attackHitIds = new Set<string>();
  private attackSlashGfx!: Phaser.GameObjects.Graphics;

  // Vine & Echo Thread state
  private attachedVine: VineRuntime | null = null;
  private vineLatchCooldown = 0;
  private grappleAnchor: AnchorRuntime | null = null;
  private grappleLen = 150;
  private grappleAngle = 0;
  private grappleAngVel = 0;
  private threadGfx!: Phaser.GameObjects.Graphics;

  // Companion Mote
  private mote!: Phaser.GameObjects.Sprite;
  private moteGlow!: Phaser.GameObjects.Image;
  private moteX = 100;
  private moteY = 620;

  // Parallax & Atmosphere
  private skyLayer!: Phaser.GameObjects.TileSprite;
  private midLayer!: Phaser.GameObjects.TileSprite;
  private particles: Array<{ img: Phaser.GameObjects.Image; vx: number; vy: number; phase: number }> = [];
  private waterfallGraphics: Phaser.GameObjects.Graphics[] = [];
  private secretCovers: Array<{ rect: Phaser.GameObjects.Rectangle; label: Phaser.GameObjects.Text; x: number; y: number; w: number; h: number }> = [];

  // Level Objects
  private platforms: PlatformRuntime[] = [];
  private enemies: EnemyRuntime[] = [];
  private collectibles: CollectibleRuntime[] = [];
  private bounces: Array<{ x: number; y: number; power: number; sprite: Phaser.GameObjects.Image }> = [];
  private vines: VineRuntime[] = [];
  private anchors: AnchorRuntime[] = [];
  private fragiles: FragileRuntime[] = [];
  private plates: PlateRuntime[] = [];
  private checkpoints: CheckpointRuntime[] = [];
  private flowers: FlowerRuntime[] = [];
  private exitGateSprite: { x: number; y: number; glow: Phaser.GameObjects.Image; label: Phaser.GameObjects.Text } | null = null;
  private shownTutorials = new Set<string>();

  // Boss Brambleback
  private bossActive = false;
  private bossDefeated = false;
  private bossSprite: Phaser.GameObjects.Sprite | null = null;
  private bossHp = 9;
  private bossMaxHp = 9;
  private bossState: 'idle' | 'telegraph_slam' | 'slam' | 'telegraph_thorns' | 'debris' | 'stunned' | 'defeated' = 'idle';
  private bossTimer = 1.6;
  private bossStunTimer = 0;
  private bossHurtFlash = 0;
  private bossShockwaves: ShockwaveRing[] = [];
  private bossTelegraphs: TelegraphZone[] = [];
  private dawnChimeObj: { x: number; y: number; sprite: Phaser.GameObjects.Image; glow: Phaser.GameObjects.Image; collected: boolean } | null = null;

  // Input
  private keys!: {
    a: Phaser.Input.Keyboard.Key;
    d: Phaser.Input.Keyboard.Key;
    s: Phaser.Input.Keyboard.Key;
    w: Phaser.Input.Keyboard.Key;
    left: Phaser.Input.Keyboard.Key;
    right: Phaser.Input.Keyboard.Key;
    down: Phaser.Input.Keyboard.Key;
    up: Phaser.Input.Keyboard.Key;
    space: Phaser.Input.Keyboard.Key;
    j: Phaser.Input.Keyboard.Key;
    k: Phaser.Input.Keyboard.Key;
    e: Phaser.Input.Keyboard.Key;
    p: Phaser.Input.Keyboard.Key;
    esc: Phaser.Input.Keyboard.Key;
    m: Phaser.Input.Keyboard.Key;
  };
  private prevJumpDown = false;
  private prevStrikeDown = false;
  private prevThreadDown = false;
  private prevInteractDown = false;
  private prevPauseDown = false;

  // HUD & Overlays (fixed to camera)
  private hudContainer!: Phaser.GameObjects.Container;
  private heartIcons: Phaser.GameObjects.Graphics[] = [];
  private glimmerText!: Phaser.GameObjects.Text;
  private seedText!: Phaser.GameObjects.Text;
  private chapterText!: Phaser.GameObjects.Text;
  private bossHudContainer!: Phaser.GameObjects.Container;
  private bossHpFill!: Phaser.GameObjects.Rectangle;
  private tutorialBanner!: Phaser.GameObjects.Container;
  private tutorialTitle!: Phaser.GameObjects.Text;
  private tutorialBody!: Phaser.GameObjects.Text;
  private tutorialTimer = 0;
  private interactPrompt!: Phaser.GameObjects.Text;
  private overlayContainer: Phaser.GameObjects.Container | null = null;
  private muteBtnText!: Phaser.GameObjects.Text;

  // Camera
  private camX = 0;
  private camY = 0;

  constructor() {
    super('GameScene');
  }

  init(data?: { levelId?: LevelId; saveData?: SaveData; carryGlimmers?: number }): void {
    this.levelId = data?.levelId ?? 1;
    this.levelDef = LEVELS[this.levelId];
    this.saveData = data?.saveData ? structuredClone(data.saveData) : structuredClone(DEFAULT_SAVE);
    this.screenState = 'playing';
    this.lives = this.maxLives;
    this.glimmers = data?.carryGlimmers ?? 0;
    this.echoSeeds = 0;
    this.score = this.glimmers * 10;
    this.elapsed = 0;

    this.px = this.levelDef.spawn.x;
    this.py = this.levelDef.spawn.y;
    this.checkpointPos = { ...this.levelDef.spawn };
    this.pvx = 0;
    this.pvy = 0;
    this.facing = 1;
    this.grounded = false;
    this.groundedFrames = 0;
    this.coyoteTimer = 0;
    this.jumpBufferTimer = 0;
    this.canDoubleJump = true;
    this.gliding = false;
    this.groundPounding = false;
    this.groundPoundHover = 0;
    this.attackTimer = 0;
    this.attackCooldown = 0;
    this.invulnTimer = 0;
    this.hurtStunTimer = 0;
    this.currentAnim = '';
    this.attackHitIds.clear();

    this.attachedVine = null;
    this.vineLatchCooldown = 0;
    this.grappleAnchor = null;

    this.platforms = [];
    this.enemies = [];
    this.collectibles = [];
    this.bounces = [];
    this.vines = [];
    this.anchors = [];
    this.fragiles = [];
    this.plates = [];
    this.checkpoints = [];
    this.flowers = [];
    this.particles = [];
    this.waterfallGraphics = [];
    this.secretCovers = [];
    this.shownTutorials.clear();
    this.exitGateSprite = null;

    this.bossActive = false;
    this.bossDefeated = false;
    this.bossSprite = null;
    this.bossHp = this.bossMaxHp;
    this.bossState = 'idle';
    this.bossTimer = 1.6;
    this.bossStunTimer = 0;
    this.bossHurtFlash = 0;
    this.bossShockwaves = [];
    this.bossTelegraphs = [];
    this.dawnChimeObj = null;
    this.overlayContainer = null;
    this.tutorialTimer = 0;

    this.prevJumpDown = false;
    this.prevStrikeDown = false;
    this.prevThreadDown = false;
    this.prevInteractDown = false;
    this.prevPauseDown = false;
  }

  create(): void {
    const { width, height } = this.scale;
    setTouchControls('gameplay');
    audioSystem.attachScene(this);
    audioSystem.setSettings(this.saveData.audio);
    audioSystem.playBgm(this.levelDef.bgmKey);

    this.cameras.main.setBounds(0, 0, this.levelDef.worldWidth, this.levelDef.worldHeight);
    this.camX = Math.max(0, this.px - width * 0.35);
    this.camY = Math.max(0, Math.min(this.levelDef.worldHeight - height, this.py - height * 0.58));
    this.cameras.main.scrollX = this.camX;
    this.cameras.main.scrollY = this.camY;

    this.buildParallaxAndAtmosphere();
    this.buildLevelEntities();
    this.buildPlayerAndMote();
    this.buildHud();
    this.bindInputs();

    this.unsubAutoSave = registerAutoSave(() => ({
      ...this.saveData,
      currentLevel: this.levelId,
    }));
    this.events.once('shutdown', () => {
      this.unsubAutoSave();
    });

    this.syncWindowGame();
    this.showTutorialBanner(this.levelDef.name, this.levelDef.subtitle, 3.2);
  }

  private buildParallaxAndAtmosphere(): void {
    const { width, height } = this.scale;

    // Sky layer (slow parallax)
    this.skyLayer = this.add
      .tileSprite(0, 0, width, height, this.levelDef.skyKey)
      .setOrigin(0, 0)
      .setScrollFactor(0)
      .setDepth(0);
    const skyTex = this.textures.get(this.levelDef.skyKey).getSourceImage();
    const skyScale = height / (skyTex?.height || 1024);
    this.skyLayer.setTileScale(skyScale, skyScale);

    // Midground parallax layer
    this.midLayer = this.add
      .tileSprite(0, 0, width, height, this.levelDef.midKey)
      .setOrigin(0, 0)
      .setScrollFactor(0)
      .setDepth(2)
      .setAlpha(0.92);
    const midTex = this.textures.get(this.levelDef.midKey).getSourceImage();
    const midScale = height / (midTex?.height || 1024);
    this.midLayer.setTileScale(midScale, midScale);

    // Smooth vertical gradient fog band at horizon (no hard top edge)
    const fogGfx = this.add.graphics().setScrollFactor(0).setDepth(3);
    fogGfx.fillGradientStyle(
      this.levelDef.fogTint,
      this.levelDef.fogTint,
      this.levelDef.fogTint,
      this.levelDef.fogTint,
      0,
      0,
      0.34,
      0.34
    );
    fogGfx.fillRect(0, height - 260, width, 260);

    // Volumetric light rays in world space
    for (let x = 220; x < this.levelDef.worldWidth; x += 680) {
      this.add
        .polygon(
          x,
          0,
          [0, 0, 140, 0, 340, this.levelDef.worldHeight, 90, this.levelDef.worldHeight],
          this.levelDef.ambientColor,
          0.055
        )
        .setOrigin(0, 0)
        .setBlendMode(Phaser.BlendModes.ADD)
        .setDepth(4);
    }

    // Animated Waterfalls (Level 2)
    for (const wf of this.levelDef.waterfalls) {
      this.add
        .rectangle(wf.x + wf.w / 2, wf.y + wf.h / 2, wf.w, wf.h, 0x4fd5e8, 0.28)
        .setDepth(3);
      const gfx = this.add.graphics().setDepth(3);
      gfx.setData('wf', wf);
      this.waterfallGraphics.push(gfx);
    }

    // Water Current visual streams
    for (const c of this.levelDef.currents) {
      this.add
        .rectangle(c.x + c.w / 2, c.y + c.h / 2, c.w, c.h, 0x5df2e6, 0.16)
        .setStrokeStyle(2, 0x99fff4, 0.35)
        .setDepth(5);
    }

    // Floating fireflies / glowing dust motes
    for (let i = 0; i < 42; i++) {
      const fx = Phaser.Math.Between(60, this.levelDef.worldWidth - 60);
      const fy = Phaser.Math.Between(80, this.levelDef.worldHeight - 100);
      const img = this.add
        .image(fx, fy, 'spark_dot')
        .setScale(Phaser.Math.FloatBetween(0.45, 1.15))
        .setAlpha(0.6)
        .setBlendMode(Phaser.BlendModes.ADD)
        .setDepth(24);
      this.particles.push({
        img,
        vx: Phaser.Math.FloatBetween(-10, 10),
        vy: Phaser.Math.FloatBetween(-14, -4),
        phase: Phaser.Math.FloatBetween(0, Math.PI * 2),
      });
    }
  }

  private buildLevelEntities(): void {
    // Platforms
    for (const p of this.levelDef.platforms) {
      if (p.kind === 'gate') {
        const rect = this.add
          .rectangle(p.x + p.w / 2, p.y + p.h / 2, p.w, p.h, 0x204d5c, 0.92)
          .setStrokeStyle(3, 0x57f0dd, 0.95)
          .setDepth(10);
        this.platforms.push({
          x: p.x,
          y: p.y,
          w: p.w,
          h: p.h,
          kind: 'gate',
          sprite: rect,
          baseX: p.x,
          baseY: p.y,
          moveDx: 0,
          moveDy: 0,
          moveSpeed: 0,
          phase: 0,
          dx: 0,
          dy: 0,
          fallState: 'idle',
          fallTimer: 0,
          gateId: p.gateId,
          open: false,
        });
        continue;
      }

      const texKey = this.levelDef.platformKey;
      const groundKey = texKey.replace('platform_', 'ground_');
      const srcImg = this.textures.get(texKey).getSourceImage();
      const texH = srcImg?.height || 256;
      const tileScale = texH === 128 ? 0.58 : 0.44;
      const dispH = Math.round(texH * tileScale);

      let sprite: Phaser.GameObjects.TileSprite | Phaser.GameObjects.Image;
      if (p.h <= 64) {
        sprite = this.add
          .image(p.x, p.y - 4, texKey)
          .setOrigin(0, 0)
          .setDisplaySize(p.w, Math.min(72, dispH))
          .setDepth(10);
      } else {
        sprite = this.add
          .tileSprite(p.x, p.y - 4, p.w, dispH, groundKey)
          .setOrigin(0, 0)
          .setDepth(10);
        sprite.setTileScale(tileScale, tileScale);

        const topCol = this.levelId === 1 ? 0x1b3326 : this.levelId === 2 ? 0x1c2c40 : 0x161d34;
        const midCol = this.levelId === 1 ? 0x11201a : this.levelId === 2 ? 0x121d2b : 0x0f1424;
        const botCol = 0x070b13;
        const earthGfx = this.add.graphics().setDepth(8);
        earthGfx.fillGradientStyle(topCol, topCol, midCol, midCol, 1, 1, 1, 1);
        earthGfx.fillRect(p.x, p.y + 32, p.w, Math.min(80, p.h - 32));
        if (p.h > 112) {
          earthGfx.fillGradientStyle(midCol, midCol, botCol, botCol, 1, 1, 1, 1);
          earthGfx.fillRect(p.x, p.y + 112, p.w, p.h - 112);
        }
      }

      if (p.kind === 'falling') {
        sprite.setTint(0xe8c796);
      }

      this.platforms.push({
        x: p.x,
        y: p.y,
        w: p.w,
        h: p.h,
        kind: p.kind ?? 'solid',
        sprite,
        baseX: p.x,
        baseY: p.y,
        moveDx: p.moveDx ?? 0,
        moveDy: p.moveDy ?? 0,
        moveSpeed: p.moveSpeed ?? 1,
        phase: 0,
        dx: 0,
        dy: 0,
        fallState: 'idle',
        fallTimer: 0,
        open: false,
      });
    }

    // Reactive Flowers
    for (const fl of this.levelDef.flowers) {
      const sprite = this.add
        .image(fl.x, fl.y + 6, 'glow_flower')
        .setOrigin(0.5, 1)
        .setScale(fl.scale ?? 0.34)
        .setDepth(12);
      this.flowers.push({
        sprite,
        x: fl.x,
        y: fl.y,
        baseScale: fl.scale ?? 0.34,
        swayVel: 0,
        swayAngle: 0,
      });
    }

    // Hazards (thorns)
    for (const h of this.levelDef.hazards) {
      const sp = this.add
        .image(h.x + h.w / 2, h.y + 8, 'thorn_hazard')
        .setOrigin(0.5, 1)
        .setDepth(13);
      sp.setScale((h.w + 26) / 300, (h.h + 18) / 170);
    }

    // Bounce Mushrooms
    for (const b of this.levelDef.bounces) {
      const sp = this.add
        .image(b.x, b.y + 6, 'bounce_mushroom')
        .setOrigin(0.5, 1)
        .setScale(0.24)
        .setDepth(12);
      this.bounces.push({ x: b.x, y: b.y, power: b.power ?? 780, sprite: sp });
    }

    // Fragile Crystal Slabs
    for (const f of this.levelDef.fragiles) {
      const sp = this.add
        .image(f.x + f.w / 2, f.y + f.h / 2, 'fragile_crystal')
        .setDisplaySize(f.w, f.h)
        .setDepth(11);
      this.fragiles.push({ ...f, sprite: sp, broken: false });
    }

    // Pressure Plates
    for (const pl of this.levelDef.plates) {
      const glow = this.add
        .image(pl.x, pl.y - 10, 'soft_glow')
        .setScale(1.4)
        .setTint(pl.bossNode ? 0xffd166 : 0x52f2df)
        .setAlpha(0.6)
        .setBlendMode(Phaser.BlendModes.ADD)
        .setDepth(11);
      const sp = this.add
        .image(pl.x, pl.y + 4, 'pressure_plate')
        .setOrigin(0.5, 1)
        .setScale(0.22)
        .setDepth(12);
      this.plates.push({
        id: pl.id,
        x: pl.x,
        y: pl.y,
        w: 66,
        h: 26,
        sprite: sp,
        glow,
        targetGateId: pl.targetGateId,
        bossNode: pl.bossNode,
        pressed: false,
        cooldown: 0,
      });
    }

    // Swinging Vines
    for (const v of this.levelDef.vines) {
      const gfx = this.add.graphics().setDepth(14);
      this.vines.push({
        x: v.x,
        y: v.y,
        length: v.length,
        angle: 0.25,
        angVel: 0,
        gfx,
      });
    }

    // Echo Thread Anchors
    for (const a of this.levelDef.anchors) {
      const glow = this.add
        .image(a.x, a.y, 'soft_glow')
        .setScale(1.7)
        .setTint(a.kind === 'pull' ? 0xf6cf6b : 0x45f2e0)
        .setBlendMode(Phaser.BlendModes.ADD)
        .setDepth(11);
      const sp = this.add
        .image(a.x, a.y, 'echo_anchor')
        .setScale(0.26)
        .setDepth(12);
      this.anchors.push({ ...a, sprite: sp, glow, activated: false });
    }

    // Checkpoint Shrines
    for (const cp of this.levelDef.checkpoints) {
      const glow = this.add
        .image(cp.x, cp.y - 42, 'soft_glow')
        .setScale(1.4)
        .setTint(0x4bf0d8)
        .setAlpha(0)
        .setBlendMode(Phaser.BlendModes.ADD)
        .setDepth(11);
      const sp = this.add
        .image(cp.x, cp.y + 2, 'shrine_unlit')
        .setOrigin(0.5, 1)
        .setScale(0.42)
        .setDepth(12);
      this.checkpoints.push({ id: cp.id, x: cp.x, y: cp.y, sprite: sp, glow, lit: false });
    }

    // Secret Covers (fade away when Mote & Tavi approach)
    for (const sc of this.levelDef.secretCovers) {
      const rect = this.add
        .rectangle(sc.x + sc.w / 2, sc.y + sc.h / 2, sc.w, sc.h, 0x0c1b18, 0.88)
        .setStrokeStyle(2, 0x3ec8b0, 0.35)
        .setDepth(22);
      const label = this.add
        .text(sc.x + sc.w / 2, sc.y + sc.h / 2, sc.hintText ?? 'Secret', {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: '18px',
          color: '#7be8d6',
        })
        .setOrigin(0.5)
        .setAlpha(0.5)
        .setDepth(23);
      this.secretCovers.push({ rect, label, ...sc });
    }

    // Collectibles (Glimmers & Echo Seeds)
    for (const c of this.levelDef.collectibles) {
      const isSeed = c.type === 'echo_seed';
      const glow = this.add
        .image(c.x, c.y, 'soft_glow')
        .setScale(isSeed ? 1.55 : 0.95)
        .setTint(isSeed ? 0x52ffe0 : 0xffdf7a)
        .setBlendMode(Phaser.BlendModes.ADD)
        .setAlpha(0.7)
        .setDepth(14);
      const sp = this.add
        .image(c.x, c.y, isSeed ? 'echo_seed' : 'glimmer')
        .setScale(isSeed ? 0.21 : 0.145)
        .setDepth(15);
      this.collectibles.push({
        id: c.id,
        type: c.type,
        sprite: sp,
        glow,
        x: c.x,
        y: c.y,
        baseY: c.y,
        collected: false,
        phase: Phaser.Math.FloatBetween(0, Math.PI * 2),
      });
    }

    // Enemies
    for (const e of this.levelDef.enemies) {
      const sheetKey =
        e.type === 'spriggan'
          ? 'spriggan_walk_sheet'
          : e.type === 'wisp'
            ? 'wisp_float_sheet'
            : 'golem_walk_sheet';
      const animKey =
        e.type === 'spriggan'
          ? 'spriggan_walk'
          : e.type === 'wisp'
            ? 'wisp_float'
            : 'golem_walk';
      const scale = e.type === 'spriggan' ? 0.54 : e.type === 'wisp' ? 0.56 : 0.68;
      const hp = e.type === 'golem' ? 3 : e.type === 'wisp' ? 2 : 1;

      const sp = this.add
        .sprite(e.x, e.y, sheetKey, 0)
        .setOrigin(0.5, e.type === 'wisp' ? 0.5 : 1)
        .setScale(scale)
        .setDepth(16);
      sp.play(animKey);
      this.enemies.push({
        id: e.id,
        type: e.type,
        sprite: sp,
        x: e.x,
        y: e.y,
        vx: e.type === 'golem' ? -55 : -85,
        baseY: e.y,
        patrolMinX: e.patrolMinX,
        patrolMaxX: e.patrolMaxX,
        floatAmp: e.floatAmp ?? 24,
        hp,
        alive: true,
        stunTimer: 0,
        hurtTimer: 0,
        phase: Phaser.Math.FloatBetween(0, Math.PI * 2),
      });
    }

    // Level Exit Gate (Levels 1 & 2)
    if (this.levelDef.exitGate) {
      const eg = this.levelDef.exitGate;
      const glow = this.add
        .image(eg.x, eg.y, 'soft_glow')
        .setScale(2.5)
        .setTint(0xf8de86)
        .setBlendMode(Phaser.BlendModes.ADD)
        .setDepth(11);
      this.add
        .image(eg.x, eg.y + 70, 'shrine_lit')
        .setOrigin(0.5, 1)
        .setScale(0.6)
        .setDepth(12);
      const label = this.add
        .text(eg.x, eg.y - 78, `${eg.label} [E]`, {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: '16px',
          fontStyle: 'bold',
          color: '#ffefbc',
          backgroundColor: '#0b1826cc',
          padding: { x: 10, y: 5 },
        })
        .setOrigin(0.5)
        .setDepth(18);
      this.exitGateSprite = { x: eg.x, y: eg.y, glow, label };
    }

    // Boss Brambleback (Level 3)
    if (this.levelDef.hasBoss && this.levelDef.bossArena) {
      const ba = this.levelDef.bossArena;
      this.bossSprite = this.add
        .sprite(ba.bossX, ba.bossY + 6, 'boss_idle_sheet', 0)
        .setOrigin(0.5, 1)
        .setScale(1.44)
        .setDepth(17);
      this.bossSprite.play('boss_idle');
    }
  }

  private buildPlayerAndMote(): void {
    this.scarfTrail = new ScarfTrail(this, this.px, this.py - 46, 17);

    this.tavi = this.add
      .sprite(this.px, this.py, 'tavi_idle_sheet', 0)
      .setOrigin(0.5, 1)
      .setScale(0.64 * 0.84)
      .setDepth(18);
    this.tavi.play('tavi_idle');
    this.currentAnim = 'tavi_idle';

    this.attackSlashGfx = this.add.graphics().setDepth(21);
    this.threadGfx = this.add.graphics().setDepth(20);

    // Mote companion
    this.moteX = this.px - 44;
    this.moteY = this.py - 84;
    this.moteGlow = this.add
      .image(this.moteX, this.moteY, 'soft_glow')
      .setScale(1.1)
      .setTint(0x6bf7e6)
      .setAlpha(0.55)
      .setBlendMode(Phaser.BlendModes.ADD)
      .setDepth(19);
    this.mote = this.add
      .sprite(this.moteX, this.moteY, 'mote_fly_sheet', 0)
      .setOrigin(0.5)
      .setScale(0.29)
      .setDepth(20);
    this.mote.play('mote_fly');
  }

  private buildHud(): void {
    const { width } = this.scale;
    this.hudContainer = this.add.container(0, 0).setDepth(100);

    // Top-left plate: Hearts + Glimmers + Echo Seeds
    const leftPlate = this.add
      .rectangle(16, 16, 290, 86, 0x09131f, 0.78)
      .setOrigin(0, 0)
      .setStrokeStyle(1.5, 0x4cd3c2, 0.65);
    this.hudContainer.add(leftPlate);

    this.heartIcons = [];
    for (let i = 0; i < this.maxLives; i++) {
      const hg = this.add.graphics();
      this.drawHeart(hg, 38 + i * 32, 40, true);
      this.heartIcons.push(hg);
      this.hudContainer.add(hg);
    }

    const glimmerIcon = this.add.image(162, 40, 'glimmer').setScale(0.11);
    this.glimmerText = this.add.text(182, 28, `${this.glimmers}`, {
      fontFamily: 'Spectral, Georgia, serif',
      fontSize: '20px',
      fontStyle: 'bold',
      color: '#ffe596',
    });

    const seedIcon = this.add.image(236, 40, 'echo_seed').setScale(0.11);
    this.seedText = this.add.text(254, 28, `${this.echoSeeds}/3`, {
      fontFamily: 'Spectral, Georgia, serif',
      fontSize: '20px',
      fontStyle: 'bold',
      color: '#7ff7e5',
    });

    this.chapterText = this.add.text(28, 68, `Ch. ${this.levelId}: ${this.levelDef.name}`, {
      fontFamily: 'Spectral, Georgia, serif',
      fontSize: '15px',
      color: '#cde7e2',
    });
    this.hudContainer.add([glimmerIcon, this.glimmerText, seedIcon, this.seedText, this.chapterText]);

    // Top-right Pause & Mute controls
    const pauseBg = this.add
      .rectangle(width - 118, 38, 92, 36, 0x0b1624, 0.82)
      .setStrokeStyle(1.5, 0x4cd3c2, 0.7)
      .setInteractive({ useHandCursor: true });
    const pauseTxt = this.add
      .text(width - 118, 38, 'Pause', {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '16px',
        fontStyle: 'bold',
        color: '#e6f5f2',
      })
      .setOrigin(0.5);
    pauseBg.on('pointerdown', () => {
      if (this.screenState === 'playing') this.pauseGame();
    });

    const muteBg = this.add
      .rectangle(width - 42, 38, 44, 36, 0x0b1624, 0.82)
      .setStrokeStyle(1.5, 0xf2cf74, 0.7)
      .setInteractive({ useHandCursor: true });
    this.muteBtnText = this.add
      .text(width - 42, 38, audioSystem.getSettings().muted ? 'Off' : 'Snd', {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '14px',
        fontStyle: 'bold',
        color: '#ffe6a3',
      })
      .setOrigin(0.5);
    muteBg.on('pointerdown', () => {
      const s = audioSystem.toggleMute();
      this.saveData.audio = s;
      persistSave(this.saveData).catch(() => {});
      this.muteBtnText.setText(s.muted ? 'Off' : 'Snd');
    });

    this.hudContainer.add([pauseBg, pauseTxt, muteBg, this.muteBtnText]);

    // Top-center Boss HP bar (hidden until boss encounter starts)
    this.bossHudContainer = this.add.container(width / 2, 36).setVisible(false);
    const bossPlate = this.add.rectangle(0, 0, 420, 46, 0x100c1e, 0.86).setStrokeStyle(2, 0xc378ff, 0.85);
    const bossName = this.add
      .text(0, -11, 'BRAMBLEBACK • Guardian of the Hushed Roots', {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '14px',
        fontStyle: 'bold',
        color: '#f7d8ff',
      })
      .setOrigin(0.5);
    const bossBarBg = this.add.rectangle(0, 10, 360, 10, 0x261a38).setOrigin(0.5);
    this.bossHpFill = this.add.rectangle(-180, 10, 360, 10, 0xdf64ff).setOrigin(0, 0.5);
    this.bossHudContainer.add([bossPlate, bossName, bossBarBg, this.bossHpFill]);
    this.hudContainer.add(this.bossHudContainer);

    // Tutorial Ribbon (bottom-center above touch area, non-overlapping)
    this.tutorialBanner = this.add.container(width / 2, 114).setVisible(false).setAlpha(0);
    const tutBg = this.add.rectangle(0, 0, 580, 58, 0x0b1726, 0.88).setStrokeStyle(1.5, 0xf2cf74, 0.8);
    this.tutorialTitle = this.add
      .text(0, -12, '', {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '17px',
        fontStyle: 'bold',
        color: '#ffe69f',
      })
      .setOrigin(0.5);
    this.tutorialBody = this.add
      .text(0, 12, '', {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '14px',
        color: '#dbf2ee',
      })
      .setOrigin(0.5);
    this.tutorialBanner.add([tutBg, this.tutorialTitle, this.tutorialBody]);
    this.hudContainer.add(this.tutorialBanner);

    // World interact prompt
    this.interactPrompt = this.add
      .text(0, 0, '[E] Interact', {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '15px',
        fontStyle: 'bold',
        color: '#fff1bc',
        backgroundColor: '#0c1828dd',
        padding: { x: 8, y: 4 },
      })
      .setOrigin(0.5)
      .setDepth(45)
      .setVisible(false);

    // Lock all HUD children to scrollFactor(0)
    this.hudContainer.setScrollFactor(0, 0, true);
  }

  private drawHeart(g: Phaser.GameObjects.Graphics, cx: number, cy: number, full: boolean): void {
    g.clear();
    const fill = full ? 0xf25b78 : 0x263244;
    const stroke = full ? 0xffc2ce : 0x4b5c73;
    g.fillStyle(fill, 1);
    g.lineStyle(2, stroke, 0.9);
    g.beginPath();
    g.moveTo(cx, cy + 9);
    g.lineTo(cx - 10, cy - 1);
    g.lineTo(cx - 6, cy - 8);
    g.lineTo(cx, cy - 3);
    g.lineTo(cx + 6, cy - 8);
    g.lineTo(cx + 10, cy - 1);
    g.closePath();
    g.fillPath();
    g.strokePath();
  }

  private refreshHud(): void {
    for (let i = 0; i < this.heartIcons.length; i++) {
      this.drawHeart(this.heartIcons[i], 38 + i * 32, 40, i < this.lives);
    }
    this.glimmerText.setText(`${this.glimmers}`);
    this.seedText.setText(`${this.echoSeeds}/3`);
    if (this.bossActive && !this.bossDefeated) {
      this.bossHudContainer.setVisible(true);
      this.bossHpFill.width = Math.max(0, (360 * this.bossHp) / this.bossMaxHp);
    } else {
      this.bossHudContainer.setVisible(false);
    }
  }

  private showTutorialBanner(title: string, body: string, duration = 4.2): void {
    this.tutorialTitle.setText(title);
    this.tutorialBody.setText(body);
    this.tutorialBanner.setVisible(true).setAlpha(1);
    this.tutorialTimer = duration;
  }

  private bindInputs(): void {
    const kb = this.input.keyboard;
    if (!kb) return;
    this.keys = {
      a: kb.addKey(Phaser.Input.Keyboard.KeyCodes.A),
      d: kb.addKey(Phaser.Input.Keyboard.KeyCodes.D),
      s: kb.addKey(Phaser.Input.Keyboard.KeyCodes.S),
      w: kb.addKey(Phaser.Input.Keyboard.KeyCodes.W),
      left: kb.addKey(Phaser.Input.Keyboard.KeyCodes.LEFT),
      right: kb.addKey(Phaser.Input.Keyboard.KeyCodes.RIGHT),
      down: kb.addKey(Phaser.Input.Keyboard.KeyCodes.DOWN),
      up: kb.addKey(Phaser.Input.Keyboard.KeyCodes.UP),
      space: kb.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE),
      j: kb.addKey(Phaser.Input.Keyboard.KeyCodes.J),
      k: kb.addKey(Phaser.Input.Keyboard.KeyCodes.K),
      e: kb.addKey(Phaser.Input.Keyboard.KeyCodes.E),
      p: kb.addKey(Phaser.Input.Keyboard.KeyCodes.P),
      esc: kb.addKey(Phaser.Input.Keyboard.KeyCodes.ESC),
      m: kb.addKey(Phaser.Input.Keyboard.KeyCodes.M),
    };
  }

  update(_time: number, delta: number): void {
    const dt = Math.min(0.033, delta / 1000);
    this.stepSimulation(dt);
  }

  private stepSimulation(dt: number): void {
    this.elapsed += dt;

    // Poll keyboard & hardware gamepad
    const pad = pollHardwareGamepad();
    const pauseDown = Boolean(this.keys?.p.isDown || this.keys?.esc.isDown || pad.pauseJust);
    const pauseJust = pauseDown && !this.prevPauseDown;
    this.prevPauseDown = pauseDown;

    if (pauseJust) {
      if (this.screenState === 'playing') this.pauseGame();
      else if (this.screenState === 'paused') this.resumeGame();
    }

    if (this.keys && Phaser.Input.Keyboard.JustDown(this.keys.m)) {
      const s = audioSystem.toggleMute();
      this.saveData.audio = s;
      persistSave(this.saveData).catch(() => {});
      this.muteBtnText.setText(s.muted ? 'Off' : 'Snd');
    }

    if (this.screenState !== 'playing') {
      this.syncWindowGame();
      return;
    }

    // Update world systems
    this.updatePlatforms(dt);
    this.updateVines(dt);
    this.updatePlayer(dt, pad);
    this.updateMote(dt);
    this.updateEnemies(dt);
    this.updateBoss(dt);
    this.updateCollectiblesAndWorld(dt);
    this.updateAtmosphere(dt);
    this.updateCamera(dt);
    this.refreshHud();

    if (this.tutorialTimer > 0) {
      this.tutorialTimer -= dt;
      if (this.tutorialTimer <= 0.4) {
        this.tutorialBanner.setAlpha(Math.max(0, this.tutorialTimer / 0.4));
      }
      if (this.tutorialTimer <= 0) {
        this.tutorialBanner.setVisible(false);
      }
    }

    this.syncWindowGame();
  }

  private updatePlatforms(dt: number): void {
    for (const p of this.platforms) {
      const oldX = p.x;
      const oldY = p.y;

      if (p.kind === 'moving') {
        p.phase += dt * p.moveSpeed;
        const s = 0.5 - 0.5 * Math.cos(p.phase);
        p.x = p.baseX + p.moveDx * s;
        p.y = p.baseY + p.moveDy * s;
      } else if (p.kind === 'falling') {
        if (p.fallState === 'shaking') {
          p.fallTimer -= dt;
          p.x = p.baseX + Math.sin(this.elapsed * 45) * 3;
          if (p.fallTimer <= 0) {
            p.fallState = 'fallen';
            p.fallTimer = 2.6;
          }
        } else if (p.fallState === 'fallen') {
          p.y += 540 * dt;
          p.fallTimer -= dt;
          if (p.fallTimer <= 0) {
            p.fallState = 'idle';
            p.x = p.baseX;
            p.y = p.baseY;
          }
        }
      }

      p.dx = p.x - oldX;
      p.dy = p.y - oldY;

      if (p.kind === 'gate') {
        p.sprite.setPosition(p.x + p.w / 2, p.y + p.h / 2);
        p.sprite.setVisible(!p.open);
      } else {
        p.sprite.setPosition(p.x, p.y - 4);
        p.sprite.setAlpha(p.fallState === 'fallen' ? 0.35 : 1);
      }
    }
  }

  private updateVines(dt: number): void {
    for (const v of this.vines) {
      if (this.attachedVine !== v) {
        const gravAcc = -(9.8 / (v.length / 120)) * Math.sin(v.angle);
        v.angVel = (v.angVel + gravAcc * dt) * 0.992;
        v.angle += v.angVel * dt;
      }

      const endX = v.x + Math.sin(v.angle) * v.length;
      const endY = v.y + Math.cos(v.angle) * v.length;
      v.gfx.clear();
      v.gfx.lineStyle(8, 0x265c3a, 1);
      v.gfx.beginPath();
      v.gfx.moveTo(v.x, v.y);
      v.gfx.lineTo(endX, endY);
      v.gfx.strokePath();
      v.gfx.lineStyle(3, 0x67e8a4, 0.85);
      v.gfx.beginPath();
      v.gfx.moveTo(v.x, v.y);
      v.gfx.lineTo(endX, endY);
      v.gfx.strokePath();
      v.gfx.fillStyle(0x9effc5, 0.95);
      v.gfx.fillCircle(endX, endY, 7);
    }
  }

  private updatePlayer(dt: number, pad: ReturnType<typeof pollHardwareGamepad>): void {
    const moveLeft = Boolean(this.keys?.a.isDown || this.keys?.left.isDown || pad.moveX < -0.2);
    const moveRight = Boolean(this.keys?.d.isDown || this.keys?.right.isDown || pad.moveX > 0.2);
    const dir = (moveRight ? 1 : 0) - (moveLeft ? 1 : 0);

    const downHeld = Boolean(this.keys?.s.isDown || this.keys?.down.isDown || pad.down);
    const jumpDown = Boolean(this.keys?.space.isDown || this.keys?.w.isDown || this.keys?.up.isDown || pad.jumpHeld);
    const jumpJust = (jumpDown && !this.prevJumpDown) || pad.jumpJust;
    this.prevJumpDown = jumpDown;

    const strikeDown = Boolean(this.keys?.j.isDown || pad.strikeJust);
    const strikeJust = (strikeDown && !this.prevStrikeDown) || pad.strikeJust;
    this.prevStrikeDown = strikeDown;

    const threadDown = Boolean(this.keys?.k.isDown || pad.threadJust);
    const threadJust = (threadDown && !this.prevThreadDown) || pad.threadJust;
    this.prevThreadDown = threadDown;

    const interactDown = Boolean(this.keys?.e.isDown || pad.interactJust);
    const interactJust = (interactDown && !this.prevInteractDown) || pad.interactJust;
    this.prevInteractDown = interactDown;

    if (this.invulnTimer > 0) this.invulnTimer -= dt;
    if (this.hurtStunTimer > 0) this.hurtStunTimer -= dt;
    if (this.attackCooldown > 0) this.attackCooldown -= dt;
    if (this.vineLatchCooldown > 0) this.vineLatchCooldown -= dt;
    if (this.coyoteTimer > 0) this.coyoteTimer -= dt;
    if (this.jumpBufferTimer > 0) this.jumpBufferTimer -= dt;

    if (jumpJust) {
      this.jumpBufferTimer = 0.13;
    }

    // Echo Thread Grapple / Mechanism Pull (K)
    if (threadJust) {
      if (this.grappleAnchor) {
        this.releaseGrapple(true);
      } else {
        this.tryStartEchoThread();
      }
    }

    // If grappling on Echo Thread
    if (this.grappleAnchor) {
      const a = this.grappleAnchor;
      this.grappleAngVel += (-14.5 * Math.sin(this.grappleAngle) + dir * 7.2) * dt;
      this.grappleAngVel *= 0.992;
      this.grappleAngle = Phaser.Math.Clamp(this.grappleAngle + this.grappleAngVel * dt, -1.35, 1.35);

      this.px = a.x + Math.sin(this.grappleAngle) * this.grappleLen;
      this.py = a.y + Math.cos(this.grappleAngle) * this.grappleLen + 36;
      this.pvx = Math.cos(this.grappleAngle) * this.grappleAngVel * this.grappleLen;
      this.pvy = -Math.sin(this.grappleAngle) * this.grappleAngVel * this.grappleLen;
      if (dir !== 0) this.facing = dir;

      this.drawEchoThread(this.px, this.py - 44, a.x, a.y);

      if (jumpJust) {
        this.releaseGrapple(true);
        this.jumpBufferTimer = 0;
      }
      this.syncTaviVisuals(dt);
      return;
    } else {
      this.threadGfx.clear();
    }

    // If swinging on a Vine
    if (this.attachedVine) {
      const v = this.attachedVine;
      v.angVel += (-12.5 * Math.sin(v.angle) + dir * 6.5) * dt;
      v.angVel *= 0.992;
      v.angle = Phaser.Math.Clamp(v.angle + v.angVel * dt, -1.3, 1.3);

      this.px = v.x + Math.sin(v.angle) * v.length;
      this.py = v.y + Math.cos(v.angle) * v.length + 38;
      this.pvx = Math.cos(v.angle) * v.angVel * v.length;
      this.pvy = -Math.sin(v.angle) * v.angVel * v.length;
      if (dir !== 0) this.facing = dir;

      if (jumpJust) {
        this.attachedVine = null;
        this.vineLatchCooldown = 0.35;
        this.pvx = Phaser.Math.Clamp(this.pvx * 1.15 + dir * 160, -420, 420);
        this.pvy = -530;
        this.canDoubleJump = true;
        this.jumpBufferTimer = 0;
        audioSystem.playSfx('sfx_jump');
      }
      this.syncTaviVisuals(dt);
      return;
    }

    // Magical Strike / Aerial Attack (J)
    if (strikeJust && this.attackCooldown <= 0 && !this.groundPounding) {
      this.attackTimer = 0.34;
      this.attackCooldown = 0.40;
      this.attackHitIds.clear();
      audioSystem.playSfx('sfx_strike');
      if (!this.grounded && this.pvy > 0) {
        this.pvy *= 0.45; // brief aerial hang on slash
      }
    }

    // Ground Pound initiation (S / Down while airborne)
    if (downHeld && !this.grounded && !this.groundPounding && this.hurtStunTimer <= 0) {
      this.groundPounding = true;
      this.groundPoundHover = 0.08;
      this.gliding = false;
      this.pvx *= 0.25;
      this.pvy = 0;
      audioSystem.playSfx('sfx_strike', 0.7, 0.75);
    }

    // Horizontal Movement
    if (this.hurtStunTimer <= 0 && !this.groundPounding) {
      const maxSpeed = this.gliding ? 355 : 325;
      if (dir !== 0) {
        this.facing = dir;
        const turning = dir * this.pvx < 0;
        const accel = this.grounded ? (turning ? 3400 : 2400) : 1800;
        this.pvx = Phaser.Math.Clamp(this.pvx + dir * accel * dt, -maxSpeed, maxSpeed);
      } else {
        const decel = this.grounded ? 2200 : 750;
        if (Math.abs(this.pvx) <= decel * dt) this.pvx = 0;
        else this.pvx -= Math.sign(this.pvx) * decel * dt;
      }
    }

    // Jumping & Double Jump (with coyote time & jump buffer)
    if (this.jumpBufferTimer > 0 && this.hurtStunTimer <= 0) {
      if (this.coyoteTimer > 0 || this.grounded) {
        this.pvy = -575;
        this.grounded = false;
        this.coyoteTimer = 0;
        this.jumpBufferTimer = 0;
        this.groundPounding = false;
        audioSystem.playSfx('sfx_jump');
        this.spawnBurst(this.px, this.py, 0x9ef7e6, 7);
      } else if (this.canDoubleJump) {
        this.pvy = -530;
        this.canDoubleJump = false;
        this.jumpBufferTimer = 0;
        this.groundPounding = false;
        this.gliding = false;
        audioSystem.playSfx('sfx_double_jump');
        this.spawnBurst(this.px, this.py - 10, 0x62f5ff, 10);
      }
    }

    // Variable jump height (early release)
    if (!jumpDown && this.pvy < -170 && !this.groundPounding) {
      this.pvy *= Math.pow(0.06, dt);
    }

    // Scarf Glide (hold Space while falling)
    if (!this.grounded && !this.groundPounding && jumpDown && this.pvy > 25) {
      this.gliding = true;
    } else {
      this.gliding = false;
    }

    // Gravity & Ground Pound vertical velocity
    if (this.groundPounding) {
      if (this.groundPoundHover > 0) {
        this.groundPoundHover -= dt;
        this.pvy = 0;
      } else {
        this.pvy = 940;
      }
    } else {
      this.pvy += 1450 * dt;
      if (this.gliding && this.pvy > 118) {
        this.pvy = 118;
      } else if (this.pvy > 920) {
        this.pvy = 920;
      }
    }

    // Water Currents boost (Level 2)
    for (const c of this.levelDef.currents) {
      if (this.px >= c.x && this.px <= c.x + c.w && this.py - 30 >= c.y && this.py - 30 <= c.y + c.h) {
        this.pvx += c.pushX * dt * 4;
        this.pvy += c.pushY * dt * 6;
        this.pvy = Math.max(this.pvy, -460);
      }
    }

    // Move & Collide with Platforms
    const prevY = this.py;
    this.px += this.pvx * dt;
    this.resolveHorizontalCollisions();

    this.py += this.pvy * dt;
    const wasGrounded = this.grounded;
    this.grounded = false;
    this.resolveVerticalCollisions(prevY);

    // World bounds & Boss arena walls
    let minX = 24;
    let maxX = this.levelDef.worldWidth - 24;
    if (this.bossActive && !this.bossDefeated && this.levelDef.bossArena) {
      minX = this.levelDef.bossArena.leftWallX + 24;
      maxX = this.levelDef.bossArena.rightWallX - 24;
    }
    this.px = Phaser.Math.Clamp(this.px, minX, maxX);

    if (this.grounded) {
      this.groundedFrames++;
      this.coyoteTimer = 0.13;
      this.canDoubleJump = true;
      if (!wasGrounded) {
        if (this.groundPounding) {
          this.onGroundPoundImpact();
        } else if (this.pvy >= 0) {
          audioSystem.playSfx('sfx_land', 0.65);
        }
      }
      this.groundPounding = false;
    } else {
      this.groundedFrames = 0;
    }

    // Latch onto swinging vines
    if (!this.grounded && this.vineLatchCooldown <= 0 && !this.groundPounding) {
      for (const v of this.vines) {
        const endX = v.x + Math.sin(v.angle) * v.length;
        const endY = v.y + Math.cos(v.angle) * v.length;
        if (Phaser.Math.Distance.Between(this.px, this.py - 36, endX, endY) < 46) {
          this.attachedVine = v;
          v.angVel += this.pvx * 0.0045;
          this.gliding = false;
          audioSystem.playSfx('sfx_echo_thread', 0.5, 1.2);
          break;
        }
      }
    }

    // Bounce Mushrooms
    for (const b of this.bounces) {
      if (Math.abs(this.px - b.x) < 48 && Math.abs(this.py - (b.y - 26)) < 34 && this.pvy >= -40) {
        this.pvy = -b.power;
        this.grounded = false;
        this.canDoubleJump = true;
        this.groundPounding = false;
        audioSystem.playSfx('sfx_bounce');
        this.tweens.add({
          targets: b.sprite,
          scaleY: 0.16,
          scaleX: 0.29,
          duration: 85,
          yoyo: true,
          ease: 'Quad.easeOut',
        });
        this.spawnBurst(b.x, b.y - 28, 0x68f7df, 10);
      }
    }

    // Active Magical Strike hitbox
    if (this.attackTimer > 0) {
      this.attackTimer -= dt;
      this.processAttackHits();
    }

    // Interaction check (E)
    this.updateInteractions(interactJust);

    // Pit fall recovery
    if (this.py > this.levelDef.worldHeight + 80) {
      this.damagePlayer(1, true);
    }

    this.syncTaviVisuals(dt);
  }

  private resolveHorizontalCollisions(): void {
    for (const p of this.platforms) {
      if (p.kind === 'gate' && !p.open) {
        if (
          this.px + this.pHalfW > p.x &&
          this.px - this.pHalfW < p.x + p.w &&
          this.py > p.y + 4 &&
          this.py - this.pHeight < p.y + p.h
        ) {
          if (this.pvx > 0) this.px = p.x - this.pHalfW;
          else if (this.pvx < 0) this.px = p.x + p.w + this.pHalfW;
          this.pvx = 0;
        }
      }
    }
  }

  private resolveVerticalCollisions(prevY: number): void {
    // Solid / Moving / Falling platforms (one-way top landing for smooth elevated branches, solid floor blocks)
    for (const p of this.platforms) {
      if (p.kind === 'gate' || p.fallState === 'fallen') continue;
      if (this.px + this.pHalfW > p.x + 2 && this.px - this.pHalfW < p.x + p.w - 2) {
        if (this.pvy >= 0 && prevY <= p.y + 16 && this.py >= p.y) {
          this.py = p.y;
          this.pvy = 0;
          this.grounded = true;
          if (p.kind === 'moving') {
            this.px += p.dx;
            this.py += p.dy;
          } else if (p.kind === 'falling' && p.fallState === 'idle') {
            p.fallState = 'shaking';
            p.fallTimer = 0.65;
          }
        }
      }
    }

    // Fragile crystal blocks act as solid platforms until Ground Pounded!
    for (const f of this.fragiles) {
      if (f.broken) continue;
      if (this.px + this.pHalfW > f.x && this.px - this.pHalfW < f.x + f.w) {
        if (this.pvy >= 0 && prevY <= f.y + 16 && this.py >= f.y) {
          if (this.groundPounding) {
            f.broken = true;
            f.sprite.setVisible(false);
            audioSystem.playSfx('sfx_ground_pound');
            this.spawnBurst(f.x + f.w / 2, f.y + f.h / 2, 0xffc864, 18);
            this.cameras.main.shake(150, 0.008);
          } else {
            this.py = f.y;
            this.pvy = 0;
            this.grounded = true;
          }
        }
      }
    }
  }

  private onGroundPoundImpact(): void {
    audioSystem.playSfx('sfx_ground_pound');
    this.cameras.main.shake(140, 0.007);
    this.spawnBurst(this.px, this.py, 0x5df2e0, 18);

    // Shockwave ring visual
    const ring = this.add.circle(this.px, this.py - 6, 16, 0x5df2e0, 0).setStrokeStyle(4, 0x7df7e8, 0.95).setDepth(22);
    this.tweens.add({
      targets: ring,
      scaleX: 7,
      scaleY: 2.2,
      alpha: 0,
      duration: 320,
      onComplete: () => ring.destroy(),
    });

    // Stun & damage nearby enemies
    for (const e of this.enemies) {
      if (!e.alive) continue;
      if (Phaser.Math.Distance.Between(this.px, this.py - 20, e.x, e.y - 20) < 135) {
        this.damageEnemy(e, 2);
      }
    }

    // Trigger Pressure Plates
    for (const pl of this.plates) {
      if (Math.abs(this.px - pl.x) < 62 && Math.abs(this.py - pl.y) < 36) {
        this.activatePlate(pl);
      }
    }

    // Direct Ground Pound near Brambleback also deals damage!
    if (this.bossActive && !this.bossDefeated && this.bossSprite) {
      const dist = Phaser.Math.Distance.Between(this.px, this.py, this.bossSprite.x, this.bossSprite.y - 60);
      if (dist < 175) {
        this.damageBoss(1);
      }
    }
  }

  private activatePlate(pl: PlateRuntime): void {
    if (pl.bossNode) {
      if (pl.cooldown > 0 || !this.bossActive || this.bossDefeated) return;
      pl.cooldown = 7.5;
      pl.glow.setTint(0xffffff);
      audioSystem.playSfx('sfx_shrine', 1.1);
      // Resonant Chime Beam hits Brambleback!
      if (this.bossSprite) {
        const beam = this.add.graphics().setDepth(24);
        beam.lineStyle(8, 0x7ef7e8, 0.95);
        beam.beginPath();
        beam.moveTo(pl.x, pl.y - 16);
        beam.lineTo(this.bossSprite.x, this.bossSprite.y - 110);
        beam.strokePath();
        this.tweens.add({ targets: beam, alpha: 0, duration: 420, onComplete: () => beam.destroy() });
        this.bossState = 'stunned';
        this.bossStunTimer = 3.2;
        this.damageBoss(2);
        this.showTutorialBanner('Resonance Surge!', 'Brambleback is stunned — Strike now!', 2.2);
      }
      return;
    }

    if (pl.pressed) return;
    pl.pressed = true;
    pl.sprite.setTint(0x88ffee);
    audioSystem.playSfx('sfx_shrine');
    if (pl.targetGateId) {
      this.openGate(pl.targetGateId);
    }
  }

  private openGate(gateId: string): void {
    for (const p of this.platforms) {
      if (p.kind === 'gate' && p.gateId === gateId && !p.open) {
        p.open = true;
        this.spawnBurst(p.x + p.w / 2, p.y + p.h / 2, 0x6bf7e6, 20);
        this.cameras.main.shake(100, 0.004);
      }
    }
  }

  private tryStartEchoThread(): void {
    let best: AnchorRuntime | null = null;
    let bestDist = 275;
    for (const a of this.anchors) {
      const d = Phaser.Math.Distance.Between(this.px, this.py - 40, a.x, a.y);
      if (d < bestDist) {
        bestDist = d;
        best = a;
      }
    }
    if (!best) return;

    audioSystem.playSfx('sfx_echo_thread');

    if (best.kind === 'pull') {
      best.activated = true;
      best.glow.setTint(0x9effc5);
      const beam = this.add.graphics().setDepth(23);
      beam.lineStyle(5, 0x62fff0, 0.95);
      beam.beginPath();
      beam.moveTo(this.px, this.py - 44);
      beam.lineTo(best.x, best.y);
      beam.strokePath();
      this.tweens.add({ targets: beam, alpha: 0, duration: 360, onComplete: () => beam.destroy() });
      if (best.targetGateId) {
        this.openGate(best.targetGateId);
      }
      this.spawnBurst(best.x, best.y, 0xf6cf6b, 14);
      return;
    }

    // Swing grapple!
    this.grappleAnchor = best;
    const dx = this.px - best.x;
    const dy = (this.py - 36) - best.y;
    this.grappleLen = Phaser.Math.Clamp(Math.hypot(dx, dy), 115, 220);
    this.grappleAngle = Phaser.Math.Clamp(Math.atan2(dx, Math.max(30, dy)), -1.15, 1.15);
    this.grappleAngVel = Phaser.Math.Clamp(this.pvx / this.grappleLen, -2.5, 2.5) + this.facing * 0.8;
    this.canDoubleJump = true;
    this.gliding = false;
    this.groundPounding = false;
  }

  private releaseGrapple(boost: boolean): void {
    this.grappleAnchor = null;
    this.threadGfx.clear();
    if (boost) {
      this.pvy = Math.min(this.pvy, -460);
      this.pvx = Phaser.Math.Clamp(this.pvx * 1.15 + this.facing * 120, -440, 440);
      this.canDoubleJump = true;
      audioSystem.playSfx('sfx_jump', 0.9, 1.15);
    }
  }

  private drawEchoThread(x1: number, y1: number, x2: number, y2: number): void {
    this.threadGfx.clear();
    this.threadGfx.lineStyle(8, 0x3ef0d8, 0.28);
    this.threadGfx.beginPath();
    this.threadGfx.moveTo(x1, y1);
    this.threadGfx.lineTo(x2, y2);
    this.threadGfx.strokePath();

    this.threadGfx.lineStyle(3, 0xb8fff6, 0.95);
    this.threadGfx.beginPath();
    this.threadGfx.moveTo(x1, y1);
    this.threadGfx.lineTo(x2, y2);
    this.threadGfx.strokePath();
  }

  private processAttackHits(): void {
    const reachX = this.px + this.facing * 46;
    const reachY = this.py - 38;

    // Enemies
    for (const e of this.enemies) {
      if (!e.alive || this.attackHitIds.has(e.id)) continue;
      const ey = e.type === 'wisp' ? e.y : e.y - 36;
      if (Phaser.Math.Distance.Between(reachX, reachY, e.x, ey) < 68) {
        this.attackHitIds.add(e.id);
        this.damageEnemy(e, 1);
        if (!this.grounded) {
          this.pvy = -340; // fun aerial attack hop
        }
      }
    }

    // Echo pull anchors can also be struck if close
    for (const a of this.anchors) {
      if (a.kind === 'pull' && !a.activated && Phaser.Math.Distance.Between(reachX, reachY, a.x, a.y) < 70) {
        a.activated = true;
        if (a.targetGateId) this.openGate(a.targetGateId);
        this.spawnBurst(a.x, a.y, 0xf6cf6b, 12);
      }
    }

    // Boss Brambleback
    if (this.bossActive && !this.bossDefeated && this.bossSprite && !this.attackHitIds.has('boss')) {
      const bx = this.bossSprite.x;
      const by = this.bossSprite.y - 95;
      if (Math.abs(reachX - bx) < 130 && Math.abs(reachY - by) < 130) {
        this.attackHitIds.add('boss');
        this.damageBoss(this.bossState === 'stunned' ? 2 : 1);
        if (!this.grounded) {
          this.pvy = -400;
          this.canDoubleJump = true;
        }
      }
    }
  }

  private damageEnemy(e: EnemyRuntime, dmg: number): void {
    e.hp -= dmg;
    e.hurtTimer = 0.2;
    e.stunTimer = 0.45;
    e.sprite.setTint(0xffffff).setTintMode(Phaser.TintModes.FILL);
    this.spawnBurst(e.x, e.type === 'wisp' ? e.y : e.y - 36, 0xffe68c, 10);

    if (e.hp <= 0) {
      e.alive = false;
      this.score += 50;
      this.glimmers += 2;
      audioSystem.playSfx('sfx_glimmer', 0.85, 0.85);
      this.spawnBurst(e.x, e.type === 'wisp' ? e.y : e.y - 36, 0x5bf2dc, 16);
      this.tweens.add({
        targets: e.sprite,
        alpha: 0,
        scaleX: 0.05,
        scaleY: 0.05,
        duration: 240,
        onComplete: () => e.sprite.destroy(),
      });
    }
  }

  private updateEnemies(dt: number): void {
    for (const e of this.enemies) {
      if (!e.alive) continue;

      if (e.hurtTimer > 0) {
        e.hurtTimer -= dt;
        if (e.hurtTimer <= 0) {
          e.sprite.clearTint().setTintMode(Phaser.TintModes.MULTIPLY);
        }
      }
      if (e.stunTimer > 0) {
        e.stunTimer -= dt;
        continue;
      }

      e.phase += dt * 2.5;
      e.x += e.vx * dt;
      if (e.x <= e.patrolMinX) {
        e.x = e.patrolMinX;
        e.vx = Math.abs(e.vx);
      } else if (e.x >= e.patrolMaxX) {
        e.x = e.patrolMaxX;
        e.vx = -Math.abs(e.vx);
      }

      if (e.type === 'wisp') {
        e.y = e.baseY + Math.sin(e.phase) * e.floatAmp;
      }

      e.sprite.setPosition(e.x, e.y);
      // Base sprites face left, so flipX when moving right
      e.sprite.setFlipX(e.vx > 0);

      // Player contact damage
      const ey = e.type === 'wisp' ? e.y : e.y - 32;
      if (Phaser.Math.Distance.Between(this.px, this.py - 36, e.x, ey) < 42) {
        this.damagePlayer(1, false, e.x);
      }
    }
  }

  private updateBoss(dt: number): void {
    if (!this.levelDef.hasBoss || !this.levelDef.bossArena || !this.bossSprite) return;
    const ba = this.levelDef.bossArena;

    // Trigger arena lock
    if (!this.bossActive && !this.bossDefeated && this.px >= ba.triggerX) {
      this.bossActive = true;
      audioSystem.playBgm('bgm_boss');
      this.showTutorialBanner('Brambleback Awakens!', 'Strike directly or Ground Pound the Resonance Plates to stun!', 3.6);
    }

    if (this.bossHurtFlash > 0) {
      this.bossHurtFlash -= dt;
      if (this.bossHurtFlash <= 0 && this.bossSprite) {
        this.bossSprite.clearTint().setTintMode(Phaser.TintModes.MULTIPLY);
      }
    }

    // Update shockwaves
    for (let i = this.bossShockwaves.length - 1; i >= 0; i--) {
      const sw = this.bossShockwaves[i];
      sw.x += sw.dir * sw.speed * dt;
      sw.life -= dt;
      sw.gfx.clear();
      sw.gfx.fillStyle(0xd96bff, 0.78);
      sw.gfx.fillEllipse(sw.x, sw.y - 14, 34, 42);
      sw.gfx.fillStyle(0xffeb9c, 0.9);
      sw.gfx.fillEllipse(sw.x, sw.y - 12, 16, 24);

      if (Math.abs(this.px - sw.x) < 26 && this.py > sw.y - 36) {
        this.damagePlayer(1, false, sw.x);
      }
      if (sw.life <= 0 || sw.x < ba.leftWallX || sw.x > ba.rightWallX) {
        sw.gfx.destroy();
        this.bossShockwaves.splice(i, 1);
      }
    }

    // Update telegraphed thorn / debris attacks
    for (let i = this.bossTelegraphs.length - 1; i >= 0; i--) {
      const t = this.bossTelegraphs[i];
      t.gfx.clear();
      if (t.timer > 0) {
        t.timer -= dt;
        const pct = 1 - t.timer / t.maxTimer;
        t.gfx.fillStyle(0xd14aff, 0.25 + 0.35 * pct);
        t.gfx.fillEllipse(t.x, t.y - 4, t.w * (0.4 + 0.6 * pct), 16);
        t.gfx.lineStyle(2, 0xff9ef7, 0.85);
        t.gfx.strokeEllipse(t.x, t.y - 4, t.w, 16);

        if (t.kind === 'debris' && t.debrisY !== undefined) {
          t.debrisY += (t.y - t.debrisY) * Math.min(1, dt * 3.5);
          t.gfx.fillStyle(0x52465e, 0.95);
          t.gfx.fillCircle(t.x, t.debrisY, 22);
          t.gfx.lineStyle(2, 0xffd275, 0.9);
          t.gfx.strokeCircle(t.x, t.debrisY, 22);
        }

        if (t.timer <= 0) {
          t.activeHazardTimer = 1.1;
          if (t.kind === 'thorn') {
            t.thornSprite = this.add
              .image(t.x, t.y + 6, 'thorn_hazard')
              .setOrigin(0.5, 1)
              .setScale(0.28)
              .setDepth(16);
            audioSystem.playSfx('sfx_boss_slam', 0.55, 1.35);
          } else {
            audioSystem.playSfx('sfx_ground_pound', 0.65, 0.9);
            this.spawnBurst(t.x, t.y - 12, 0xffc864, 10);
            if (Math.abs(this.px - t.x) < 42 && Math.abs(this.py - t.y) < 55) {
              this.damagePlayer(1, false, t.x);
            }
          }
        }
      } else {
        t.activeHazardTimer -= dt;
        if (t.kind === 'thorn' && Math.abs(this.px - t.x) < 34 && this.py > t.y - 48) {
          this.damagePlayer(1, false, t.x);
        }
        if (t.activeHazardTimer <= 0) {
          t.thornSprite?.destroy();
          t.gfx.destroy();
          this.bossTelegraphs.splice(i, 1);
        }
      }
    }

    if (!this.bossActive || this.bossDefeated) return;

    // Face player
    this.bossSprite.setFlipX(this.px > this.bossSprite.x);
    const phase = this.bossHp <= 3 ? 3 : this.bossHp <= 6 ? 2 : 1;

    if (this.bossState === 'stunned') {
      this.bossStunTimer -= dt;
      this.bossSprite.setAlpha(0.78 + 0.2 * Math.sin(this.elapsed * 16));
      if (this.bossStunTimer <= 0) {
        this.bossSprite.setAlpha(1);
        this.bossState = 'idle';
        this.bossTimer = 0.8;
        this.bossSprite.play('boss_idle', true);
      }
      return;
    }

    this.bossTimer -= dt;
    if (this.bossState === 'idle' && this.bossTimer <= 0) {
      const roll = Math.random();
      if (roll < 0.48) {
        this.bossState = 'telegraph_slam';
        this.bossTimer = 0.85;
        this.bossSprite.play('boss_telegraph', true);
      } else if (roll < 0.84 || phase === 1) {
        this.bossState = 'telegraph_thorns';
        this.bossTimer = 1.1;
        this.spawnBossThorns(phase);
      } else {
        this.bossState = 'debris';
        this.bossTimer = 1.2;
        this.spawnBossDebris(phase);
      }
    } else if (this.bossState === 'telegraph_slam' && this.bossTimer <= 0) {
      this.bossState = 'slam';
      this.bossTimer = 0.7;
      this.bossSprite.play('boss_slam_hit', true);
      audioSystem.playSfx('sfx_boss_slam');
      this.cameras.main.shake(220, 0.011);
      this.spawnBossShockwave(this.bossSprite.x - 40, ba.floorY, -1, 310 + phase * 40);
      this.spawnBossShockwave(this.bossSprite.x + 40, ba.floorY, 1, 310 + phase * 40);
    } else if ((this.bossState === 'slam' || this.bossState === 'telegraph_thorns' || this.bossState === 'debris') && this.bossTimer <= 0) {
      this.bossState = 'idle';
      this.bossTimer = Math.max(0.75, 1.6 - phase * 0.25);
      this.bossSprite.play('boss_idle', true);
    }

    // Contact hurt check against Brambleback body
    if (
      Math.abs(this.px - this.bossSprite.x) < 62 &&
      this.py > this.bossSprite.y - 165
    ) {
      this.damagePlayer(1, false, this.bossSprite.x);
    }
  }

  private spawnBossShockwave(x: number, y: number, dir: number, speed: number): void {
    const gfx = this.add.graphics().setDepth(21);
    this.bossShockwaves.push({ x, y, dir, speed, life: 2.8, gfx });
  }

  private spawnBossThorns(phase: number): void {
    if (!this.levelDef.bossArena) return;
    const ba = this.levelDef.bossArena;
    const count = 2 + phase;
    for (let i = 0; i < count; i++) {
      const tx = i === 0
        ? Phaser.Math.Clamp(this.px, ba.leftWallX + 70, ba.rightWallX - 70)
        : Phaser.Math.Between(ba.leftWallX + 80, ba.rightWallX - 90);
      this.bossTelegraphs.push({
        x: tx,
        y: ba.floorY,
        w: 76,
        timer: 0.95,
        maxTimer: 0.95,
        activeHazardTimer: 0,
        kind: 'thorn',
        gfx: this.add.graphics().setDepth(15),
      });
    }
  }

  private spawnBossDebris(phase: number): void {
    if (!this.levelDef.bossArena) return;
    const ba = this.levelDef.bossArena;
    const count = 3 + phase;
    for (let i = 0; i < count; i++) {
      const dx = Phaser.Math.Between(ba.leftWallX + 70, ba.rightWallX - 70);
      this.bossTelegraphs.push({
        x: dx,
        y: ba.floorY,
        w: 64,
        timer: 1.05 + i * 0.15,
        maxTimer: 1.05 + i * 0.15,
        activeHazardTimer: 0,
        kind: 'debris',
        debrisY: 180,
        gfx: this.add.graphics().setDepth(17),
      });
    }
  }

  private damageBoss(dmg: number): void {
    if (this.bossDefeated || !this.bossSprite) return;
    this.bossHp = Math.max(0, this.bossHp - dmg);
    this.bossHurtFlash = 0.22;
    this.bossSprite.setTint(0xffffff).setTintMode(Phaser.TintModes.FILL);
    audioSystem.playSfx('sfx_ground_pound', 0.9, 1.15);
    this.spawnBurst(this.bossSprite.x, this.bossSprite.y - 110, 0xffe494, 18);

    if (this.bossHp <= 0) {
      this.defeatBoss();
    }
  }

  private defeatBoss(): void {
    this.bossDefeated = true;
    this.bossState = 'defeated';
    this.score += 500;
    audioSystem.playSfx('sfx_victory');
    this.cameras.main.shake(320, 0.012);

    // Clear active hazards
    for (const s of this.bossShockwaves) s.gfx.destroy();
    this.bossShockwaves = [];
    for (const t of this.bossTelegraphs) {
      t.thornSprite?.destroy();
      t.gfx.destroy();
    }
    this.bossTelegraphs = [];

    if (this.bossSprite) {
      this.spawnBurst(this.bossSprite.x, this.bossSprite.y - 120, 0x72fff0, 32);
      this.tweens.add({
        targets: this.bossSprite,
        alpha: 0,
        y: this.bossSprite.y + 40,
        duration: 1100,
        ease: 'Quad.easeIn',
        onComplete: () => {
          this.bossSprite?.destroy();
          this.bossSprite = null;
        },
      });
    }

    // Spawn the radiant Dawn Chime in center of shrine!
    const ba = this.levelDef.bossArena!;
    const cx = (ba.leftWallX + ba.rightWallX) / 2;
    const cy = ba.floorY - 125;
    const glow = this.add
      .image(cx, cy, 'soft_glow')
      .setScale(2.8)
      .setTint(0xffea8a)
      .setBlendMode(Phaser.BlendModes.ADD)
      .setDepth(16);
    const sp = this.add.image(cx, cy - 120, 'dawn_chime').setScale(0.28).setDepth(18);
    this.tweens.add({ targets: sp, y: cy, duration: 950, ease: 'Bounce.easeOut' });
    this.dawnChimeObj = { x: cx, y: cy, sprite: sp, glow, collected: false };
    this.showTutorialBanner('The Dawn Chime Appears!', 'Approach the Dawn Chime and press E (or touch it) to restore harmony!', 5.0);
  }

  private damagePlayer(amount: number, fromPit: boolean, sourceX?: number): void {
    if (this.invulnTimer > 0 && !fromPit) return;

    this.lives = Math.max(0, this.lives - amount);
    audioSystem.playSfx('sfx_hurt');
    this.cameras.main.shake(150, 0.008);
    this.grappleAnchor = null;
    this.attachedVine = null;
    this.groundPounding = false;
    this.gliding = false;

    if (this.lives <= 0) {
      this.triggerGameOver();
      return;
    }

    this.invulnTimer = 1.4;
    if (fromPit) {
      this.px = this.checkpointPos.x;
      this.py = this.checkpointPos.y - 16;
      this.pvx = 0;
      this.pvy = 0;
      this.scarfTrail.reset(this.px, this.py - 46);
    } else {
      this.hurtStunTimer = 0.25;
      const knockDir = sourceX !== undefined ? Math.sign(this.px - sourceX) || -this.facing : -this.facing;
      this.pvx = knockDir * 240;
      this.pvy = -340;
    }
  }

  private updateMote(dt: number): void {
    let targetX = this.px - this.facing * 42;
    let targetY = this.py - 84 + Math.sin(this.elapsed * 3.4) * 9;

    // Mote subtly drifts toward nearby uncollected Echo Seeds or exit gate!
    for (const c of this.collectibles) {
      if (!c.collected && c.type === 'echo_seed') {
        const d = Phaser.Math.Distance.Between(this.px, this.py, c.x, c.y);
        if (d < 340) {
          targetX = Phaser.Math.Linear(this.px, c.x, 0.42);
          targetY = Phaser.Math.Linear(this.py - 60, c.y, 0.42);
          break;
        }
      }
    }

    this.moteX += (targetX - this.moteX) * Math.min(1, dt * 6.5);
    this.moteY += (targetY - this.moteY) * Math.min(1, dt * 6.5);

    this.mote.setPosition(this.moteX, this.moteY);
    this.mote.setFlipX(this.px < this.moteX - 10 ? true : this.px > this.moteX + 10 ? false : this.facing < 0);
    this.moteGlow.setPosition(this.moteX, this.moteY);
    this.moteGlow.setScale(1.0 + 0.14 * Math.sin(this.elapsed * 4.5));
  }

  private updateCollectiblesAndWorld(dt: number): void {
    // Collectibles
    for (const c of this.collectibles) {
      if (c.collected) continue;
      c.phase += dt * 3.2;
      c.y = c.baseY + Math.sin(c.phase) * 6;
      c.sprite.setPosition(c.x, c.y);
      c.glow.setPosition(c.x, c.y);

      if (Phaser.Math.Distance.Between(this.px, this.py - 36, c.x, c.y) < 42) {
        c.collected = true;
        c.sprite.destroy();
        c.glow.destroy();
        if (c.type === 'glimmer') {
          this.glimmers += 1;
          this.score += 10;
          audioSystem.playSfx('sfx_glimmer', 0.85, 0.96 + (this.glimmers % 5) * 0.05);
          this.spawnBurst(c.x, c.y, 0xffe680, 10);
        } else {
          this.echoSeeds += 1;
          this.score += 150;
          audioSystem.playSfx('sfx_echo_seed');
          this.spawnBurst(c.x, c.y, 0x62fff0, 22);
          if (!this.saveData.echoSeedsCollected.includes(c.id)) {
            this.saveData.echoSeedsCollected.push(c.id);
            persistSave(this.saveData).catch(() => {});
          }
          this.showTutorialBanner('Echo Seed Discovered!', `Secret restored (${this.echoSeeds}/3 in this chapter)`, 2.5);
        }
      }
    }

    // Hazards (Thorns)
    for (const h of this.levelDef.hazards) {
      if (
        this.px + 12 > h.x + 8 &&
        this.px - 12 < h.x + h.w - 8 &&
        this.py > h.y - h.h + 8 &&
        this.py - 50 < h.y
      ) {
        this.damagePlayer(1, false, h.x + h.w / 2);
      }
    }

    // Checkpoints
    for (const cp of this.checkpoints) {
      if (!cp.lit && Phaser.Math.Distance.Between(this.px, this.py, cp.x, cp.y) < 62) {
        cp.lit = true;
        cp.sprite.setTexture('shrine_lit');
        cp.glow.setAlpha(0.75);
        this.checkpointPos = { x: cp.x, y: cp.y };
        audioSystem.playSfx('sfx_shrine');
        this.spawnBurst(cp.x, cp.y - 45, 0x5fffe8, 16);
      }
    }

    // Pressure plate cooldowns & glow pulse
    for (const pl of this.plates) {
      if (pl.cooldown > 0) {
        pl.cooldown -= dt;
        if (pl.cooldown <= 0) {
          pl.glow.setTint(pl.bossNode ? 0xffd166 : 0x52f2df);
        }
      }
      pl.glow.setAlpha(pl.cooldown > 0 ? 0.15 : 0.45 + 0.25 * Math.sin(this.elapsed * 4));
    }

    // Secret covers fade open when Tavi enters
    for (const sc of this.secretCovers) {
      const inside =
        this.px > sc.x - 45 &&
        this.px < sc.x + sc.w + 45 &&
        this.py > sc.y - 20 &&
        this.py < sc.y + sc.h + 40;
      const targetAlpha = inside ? 0.12 : 0.88;
      sc.rect.alpha = Phaser.Math.Linear(sc.rect.alpha, targetAlpha, Math.min(1, dt * 8));
      sc.label.alpha = Phaser.Math.Linear(sc.label.alpha, inside ? 0 : 0.5, Math.min(1, dt * 8));
    }

    // Reactive Flowers
    for (const fl of this.flowers) {
      if (Math.abs(this.px - fl.x) < 34 && Math.abs(this.py - fl.y) < 42 && Math.abs(this.pvx) > 40) {
        fl.swayVel += Math.sign(this.pvx) * 0.25;
      }
      fl.swayVel += (-fl.swayAngle * 22 - fl.swayVel * 5) * dt;
      fl.swayAngle = Phaser.Math.Clamp(fl.swayAngle + fl.swayVel * dt * 8, -0.35, 0.35);
      fl.sprite.setRotation(fl.swayAngle);
    }

    // Contextual Tutorials
    for (const tut of this.levelDef.tutorials) {
      if (!this.shownTutorials.has(tut.id) && Math.abs(this.px - tut.x) < 120) {
        this.shownTutorials.add(tut.id);
        this.showTutorialBanner(tut.title, tut.body, 4.4);
      }
    }
  }

  private updateInteractions(interactJust: boolean): void {
    let promptText = '';
    let promptX = 0;
    let promptY = 0;

    // Exit Gate (Levels 1 & 2)
    if (this.exitGateSprite) {
      const d = Phaser.Math.Distance.Between(this.px, this.py - 30, this.exitGateSprite.x, this.exitGateSprite.y);
      if (d < 85) {
        promptText = `[E] ${this.levelDef.exitGate!.label}`;
        promptX = this.exitGateSprite.x;
        promptY = this.exitGateSprite.y - 95;
        if (interactJust) {
          this.advanceToNextLevel();
          return;
        }
      }
    }

    // Dawn Chime Victory (Level 3)
    if (this.dawnChimeObj && !this.dawnChimeObj.collected) {
      const dc = this.dawnChimeObj;
      dc.sprite.y = dc.y + Math.sin(this.elapsed * 2.5) * 8;
      dc.glow.setPosition(dc.x, dc.sprite.y);
      const d = Phaser.Math.Distance.Between(this.px, this.py - 30, dc.x, dc.y);
      if (d < 62) {
        dc.collected = true;
        this.triggerVictory();
        return;
      } else if (d < 130) {
        promptText = '[E] Ring the Dawn Chime';
        promptX = dc.x;
        promptY = dc.y - 75;
        if (interactJust) {
          dc.collected = true;
          this.triggerVictory();
          return;
        }
      }
    }

    // Echo Anchor hint
    if (!promptText && !this.grappleAnchor) {
      for (const a of this.anchors) {
        if (a.kind === 'pull' && a.activated) continue;
        if (Phaser.Math.Distance.Between(this.px, this.py - 40, a.x, a.y) < 230) {
          promptText = a.kind === 'pull' ? '[K] Pull Mechanism' : '[K] Echo Thread';
          promptX = a.x;
          promptY = a.y - 46;
          break;
        }
      }
    }

    if (promptText) {
      this.interactPrompt.setText(promptText).setPosition(promptX, promptY).setVisible(true);
    } else {
      this.interactPrompt.setVisible(false);
    }
  }

  private advanceToNextLevel(): void {
    const nextLevel = (this.levelId + 1) as LevelId;
    audioSystem.playSfx('sfx_shrine');
    this.saveData.unlockedLevel = Math.max(this.saveData.unlockedLevel, nextLevel) as LevelId;
    this.saveData.currentLevel = nextLevel;
    this.saveData.totalGlimmers += this.glimmers;
    persistSave(this.saveData).catch(() => {});
    this.scene.restart({ levelId: nextLevel, saveData: this.saveData, carryGlimmers: this.glimmers });
  }

  private syncTaviVisuals(dt: number): void {
    this.tavi.setPosition(this.px, this.py);
    this.tavi.setFlipX(this.facing < 0);

    // Invulnerability blink
    if (this.invulnTimer > 0) {
      this.tavi.setAlpha(Math.floor(this.elapsed * 16) % 2 === 0 ? 0.45 : 1);
    } else {
      this.tavi.setAlpha(1);
    }

    // Damage tint flash
    if (this.hurtStunTimer > 0) {
      this.tavi.setTint(0xff6b7a).setTintMode(Phaser.TintModes.FILL);
    } else {
      this.tavi.clearTint().setTintMode(Phaser.TintModes.MULTIPLY);
    }

    // Scarf ribbon anchored near Tavi's shoulders
    this.scarfTrail.update(
      dt,
      this.px - this.facing * 8,
      this.py - 56,
      this.facing,
      this.pvx,
      this.pvy,
      this.gliding,
      this.groundPounding
    );

    // Magical Strike Crescent Arc VFX
    this.attackSlashGfx.clear();
    if (this.attackTimer > 0) {
      const progress = 1 - this.attackTimer / 0.34;
      const sx = this.px + this.facing * 26;
      const sy = this.py - 42;
      this.attackSlashGfx.lineStyle(7, 0x5df7e4, (1 - progress) * 0.9);
      this.attackSlashGfx.beginPath();
      const startA = this.facing > 0 ? -1.1 : Math.PI - 1.1;
      const endA = this.facing > 0 ? 1.1 : Math.PI + 1.1;
      this.attackSlashGfx.arc(sx, sy, 48 + progress * 14, startA, endA, false);
      this.attackSlashGfx.strokePath();
      this.attackSlashGfx.lineStyle(3, 0xffe891, (1 - progress) * 0.95);
      this.attackSlashGfx.beginPath();
      this.attackSlashGfx.arc(sx, sy, 40 + progress * 12, startA, endA, false);
      this.attackSlashGfx.strokePath();
    }

    // State-accurate sprite / animation selection with 1:1 scale matching
    const baseScale = 0.64;
    if (this.gliding) {
      if (this.currentAnim !== 'glide') {
        this.tavi.stop();
        this.tavi.setTexture('tavi_glide');
        this.tavi.setScale(0.32);
        this.currentAnim = 'glide';
      }
      return;
    }

    if (this.attackTimer > 0) {
      if (this.currentAnim !== 'tavi_attack') {
        this.tavi.setScale(baseScale);
        this.tavi.play('tavi_attack');
        this.currentAnim = 'tavi_attack';
      }
      return;
    }

    if (!this.grounded && this.groundedFrames === 0 && !this.attachedVine && !this.grappleAnchor) {
      if (this.pvy < -40) {
        if (this.currentAnim !== 'tavi_takeoff') {
          this.tavi.setScale(baseScale);
          this.tavi.play('tavi_takeoff');
          this.currentAnim = 'tavi_takeoff';
        }
      } else {
        if (this.currentAnim !== 'tavi_fall') {
          this.tavi.setScale(baseScale);
          this.tavi.play('tavi_fall');
          this.currentAnim = 'tavi_fall';
        }
      }
      return;
    }

    if (Math.abs(this.pvx) > 28) {
      if (this.currentAnim !== 'tavi_run') {
        this.tavi.setScale(baseScale);
        this.tavi.play('tavi_run');
        this.currentAnim = 'tavi_run';
      }
      this.tavi.anims.timeScale = Phaser.Math.Clamp(Math.abs(this.pvx) / 280, 0.65, 1.45);
    } else {
      if (this.currentAnim !== 'tavi_idle') {
        this.tavi.setScale(baseScale * 0.84);
        this.tavi.play('tavi_idle');
        this.currentAnim = 'tavi_idle';
      }
      this.tavi.anims.timeScale = 1;
    }
  }

  private updateAtmosphere(dt: number): void {
    // Parallax scrolling
    this.skyLayer.tilePositionX = this.cameras.main.scrollX * 0.16;
    this.midLayer.tilePositionX = this.cameras.main.scrollX * 0.44;

    // Animated painterly waterfalls
    for (const gfx of this.waterfallGraphics) {
      const wf = gfx.getData('wf') as { x: number; y: number; w: number; h: number };
      gfx.clear();
      const cx = wf.x + wf.w / 2;
      gfx.fillStyle(0x4fd5eb, 0.10);
      gfx.fillRoundedRect(wf.x + 8, wf.y, wf.w - 16, wf.h, 32);
      gfx.fillStyle(0x7ff0ff, 0.14);
      gfx.fillRoundedRect(wf.x + wf.w * 0.2, wf.y, wf.w * 0.6, wf.h, 24);
      gfx.fillStyle(0xbcfbff, 0.14);
      gfx.fillRoundedRect(wf.x + wf.w * 0.34, wf.y, wf.w * 0.32, wf.h, 16);

      const offset = (this.elapsed * 210) % 90;
      for (let s = 0; s < 5; s++) {
        const ribbonX = wf.x + wf.w * (0.2 + s * 0.15);
        gfx.lineStyle(s === 2 ? 6 : 3.5, 0xe2ffff, s === 2 ? 0.42 : 0.28);
        gfx.beginPath();
        for (let yy = wf.y; yy <= wf.y + wf.h; yy += 26) {
          const wave = Math.sin((yy - offset) * 0.045 + s * 1.3) * 5;
          if (yy === wf.y) gfx.moveTo(ribbonX + wave, yy);
          else gfx.lineTo(ribbonX + wave, yy);
        }
        gfx.strokePath();
      }
      gfx.fillStyle(0xc4fbff, 0.24 + 0.08 * Math.sin(this.elapsed * 4.5));
      gfx.fillEllipse(cx, wf.y + wf.h - 24, wf.w * 1.4, 54);
      gfx.fillStyle(0xffffff, 0.16);
      gfx.fillEllipse(cx, wf.y + wf.h - 18, wf.w * 0.85, 30);
    }

    // Floating particles
    for (const pt of this.particles) {
      pt.img.x += (pt.vx + Math.sin(this.elapsed * 1.8 + pt.phase) * 8) * dt;
      pt.img.y += pt.vy * dt;
      pt.img.setAlpha(0.35 + 0.45 * (0.5 + 0.5 * Math.sin(this.elapsed * 2.8 + pt.phase)));
      if (pt.img.y < 30) {
        pt.img.y = this.levelDef.worldHeight - 40;
      }
    }
  }

  private updateCamera(dt: number): void {
    const { width, height } = this.scale;
    let targetX = this.px + this.facing * 95 - width * 0.44;
    let targetY = this.py - height * 0.6;

    if (this.bossActive && !this.bossDefeated && this.levelDef.bossArena) {
      const ba = this.levelDef.bossArena;
      targetX = (ba.leftWallX + ba.rightWallX) / 2 - width / 2;
      targetY = ba.floorY - height + 110;
    }

    targetX = Phaser.Math.Clamp(targetX, 0, Math.max(0, this.levelDef.worldWidth - width));
    targetY = Phaser.Math.Clamp(targetY, 0, Math.max(0, this.levelDef.worldHeight - height));

    this.camX = Phaser.Math.Linear(this.camX, targetX, Math.min(1, dt * 6.5));
    this.camY = Phaser.Math.Linear(this.camY, targetY, Math.min(1, dt * 5.2));
    this.cameras.main.scrollX = this.camX;
    this.cameras.main.scrollY = this.camY;
  }

  private spawnBurst(x: number, y: number, tint: number, count: number): void {
    for (let i = 0; i < count; i++) {
      const ang = Phaser.Math.FloatBetween(0, Math.PI * 2);
      const spd = Phaser.Math.FloatBetween(50, 210);
      const dot = this.add
        .image(x, y, 'spark_dot')
        .setTint(tint)
        .setScale(Phaser.Math.FloatBetween(0.6, 1.3))
        .setBlendMode(Phaser.BlendModes.ADD)
        .setDepth(26);
      this.tweens.add({
        targets: dot,
        x: x + Math.cos(ang) * spd * 0.45,
        y: y + Math.sin(ang) * spd * 0.45,
        alpha: 0,
        scale: 0.1,
        duration: Phaser.Math.Between(260, 460),
        onComplete: () => dot.destroy(),
      });
    }
  }

  private pauseGame(): void {
    if (this.screenState !== 'playing') return;
    this.screenState = 'paused';
    setTouchControls('none');
    this.showMenuOverlay('Paused', 'Take a breath beneath the canopy', [
      { label: 'Resume', primary: true, action: () => this.resumeGame() },
      { label: 'Restart Level', action: () => this.scene.restart({ levelId: this.levelId, saveData: this.saveData }) },
      { label: 'Toggle Mute', action: () => {
        const s = audioSystem.toggleMute();
        this.saveData.audio = s;
        this.muteBtnText.setText(s.muted ? 'Off' : 'Snd');
        this.clearOverlay();
        this.screenState = 'playing';
        this.pauseGame();
      } },
      { label: 'Return to Title', action: () => this.scene.start('TitleScene') },
    ]);
  }

  private resumeGame(): void {
    if (this.screenState !== 'paused') return;
    this.clearOverlay();
    this.screenState = 'playing';
    setTouchControls('gameplay');
  }

  private triggerGameOver(): void {
    this.screenState = 'gameover';
    setTouchControls('none');
    this.showMenuOverlay('The Hush Prevails', 'Tavi fell before the Dawn Chime could ring', [
      { label: 'Retry Checkpoint', primary: true, action: () => {
        this.clearOverlay();
        this.lives = this.maxLives;
        this.px = this.checkpointPos.x;
        this.py = this.checkpointPos.y - 20;
        this.pvx = 0;
        this.pvy = 0;
        this.invulnTimer = 1.2;
        this.scarfTrail.reset(this.px, this.py - 46);
        this.screenState = 'playing';
        setTouchControls('gameplay');
      } },
      { label: 'Restart Level', action: () => this.scene.restart({ levelId: this.levelId, saveData: this.saveData }) },
      { label: 'Return to Title', action: () => this.scene.start('TitleScene') },
    ]);
  }

  private triggerVictory(): void {
    this.screenState = 'victory';
    setTouchControls('none');
    audioSystem.playSfx('sfx_victory');
    this.saveData.totalGlimmers += this.glimmers;
    persistSave(this.saveData).catch(() => {});

    this.showMenuOverlay(
      'Harmony Restored!',
      `You defeated Brambleback and awakened the Dawn Chime!\nGlimmers: ${this.glimmers}  •  Echo Seeds: ${this.echoSeeds}/3`,
      [
        { label: 'Play Again', primary: true, action: () => this.scene.restart({ levelId: 1, saveData: this.saveData }) },
        { label: 'Return to Title', action: () => this.scene.start('TitleScene') },
      ]
    );
  }

  private clearOverlay(): void {
    if (this.overlayContainer) {
      this.overlayContainer.destroy();
      this.overlayContainer = null;
    }
  }

  private showMenuOverlay(
    heading: string,
    subtext: string,
    buttons: Array<{ label: string; primary?: boolean; action: () => void }>
  ): void {
    this.clearOverlay();
    const { width, height } = this.scale;
    const container = this.add.container(width / 2, height / 2).setDepth(200);

    const dim = this.add.rectangle(0, 0, width, height, 0x050a14, 0.74).setInteractive();
    const panelH = 190 + buttons.length * 58;
    const panel = this.add
      .rectangle(0, 0, 500, panelH, 0x0d1b2c, 0.96)
      .setStrokeStyle(2, 0xf2cf74, 0.88);
    const title = this.add
      .text(0, -panelH / 2 + 46, heading, {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '34px',
        fontStyle: 'bold',
        color: '#fbe6a4',
      })
      .setOrigin(0.5);
    const body = this.add
      .text(0, -panelH / 2 + 94, subtext, {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '16px',
        color: '#cde7e4',
        align: 'center',
      })
      .setOrigin(0.5);

    container.add([dim, panel, title, body]);

    buttons.forEach((b, i) => {
      const by = -panelH / 2 + 156 + i * 58;
      const bgCol = b.primary ? 0x185c59 : 0x132437;
      const borderCol = b.primary ? 0xf5d47d : 0x4fd5c5;
      const btn = this.add
        .rectangle(0, by, 280, 44, bgCol, 0.95)
        .setStrokeStyle(2, borderCol, 0.9)
        .setInteractive({ useHandCursor: true });
      const txt = this.add
        .text(0, by, b.label, {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: '19px',
          fontStyle: 'bold',
          color: b.primary ? '#fff3cc' : '#dcf4f0',
        })
        .setOrigin(0.5);
      btn.on('pointerover', () => btn.setFillStyle(b.primary ? 0x227d78 : 0x1d3752, 1));
      btn.on('pointerout', () => btn.setFillStyle(bgCol, 0.95));
      btn.on('pointerdown', () => {
        audioSystem.playSfx('sfx_ui_click');
        b.action();
      });
      container.add([btn, txt]);
    });

    container.setScrollFactor(0, 0, true);
    this.overlayContainer = container;
  }

  private syncWindowGame(): void {
    window.game = {
      state: {
        screen: this.screenState,
        score: this.score,
        lives: this.lives,
        level: this.levelId,
        glimmers: this.glimmers,
        echoSeeds: this.echoSeeds,
        bossHp: this.bossHp,
        bossMaxHp: this.bossMaxHp,
        player: {
          x: Math.round(this.px * 10) / 10,
          y: Math.round(this.py * 10) / 10,
          vx: Math.round(this.pvx * 10) / 10,
          vy: Math.round(this.pvy * 10) / 10,
          grounded: this.grounded,
          gliding: this.gliding,
          grappling: Boolean(this.grappleAnchor),
          groundPounding: this.groundPounding,
          facing: this.facing,
        },
      },
      sim: (seconds: number) => {
        const steps = Math.max(1, Math.round(seconds / (1 / 60)));
        const stepDt = seconds / steps;
        for (let i = 0; i < steps; i++) {
          this.stepSimulation(Math.min(0.033, stepDt));
        }
      },
      pause: () => this.pauseGame(),
      resume: () => this.resumeGame(),
      loadLevel: (id: LevelId) => {
        this.scene.restart({ levelId: id, saveData: this.saveData });
      },
      teleport: (x: number, y: number) => {
        this.px = x;
        this.py = y;
        this.pvx = 0;
        this.pvy = 0;
        this.scarfTrail.reset(x, y - 46);
      },
    };
  }
}

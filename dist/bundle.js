(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // ../tmp/pf-build-phaser-shim-jxUg7v/phaser-global-shim.cjs
  var require_phaser_global_shim = __commonJS({
    "../tmp/pf-build-phaser-shim-jxUg7v/phaser-global-shim.cjs"(exports, module) {
      module.exports = globalThis.Phaser;
    }
  });

  // src/main.ts
  var import_phaser4 = __toESM(require_phaser_global_shim());

  // src/scenes/BootScene.ts
  var import_phaser = __toESM(require_phaser_global_shim());
  var BootScene = class extends import_phaser.default.Scene {
    fontsLoaded = false;
    loadDone = false;
    constructor() {
      super("BootScene");
    }
    preload() {
      const { width, height } = this.scale;
      const bg = this.add.rectangle(width / 2, height / 2, width, height, 462103);
      bg.setDepth(0);
      const title = this.add.text(width / 2, height / 2 - 48, "Awakening Auralis...", {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "28px",
        color: "#f5dc96"
      }).setOrigin(0.5);
      const barFrame = this.add.rectangle(width / 2, height / 2 + 12, 360, 14, 1253940).setStrokeStyle(2, 3856069, 0.7);
      const barFill = this.add.rectangle(width / 2 - 176, height / 2 + 12, 4, 8, 5107924).setOrigin(0, 0.5);
      this.load.on("progress", (p) => {
        barFill.width = Math.max(4, 352 * p);
      });
      this.load.on("complete", () => {
        title.destroy();
        barFrame.destroy();
        barFill.destroy();
      });
      this.load.image("title_keyart", "assets/backgrounds/title_keyart.png");
      this.load.image("l1_sky", "assets/backgrounds/l1_sky.png");
      this.load.image("l1_mid", "assets/backgrounds/l1_mid.png");
      this.load.image("l2_sky", "assets/backgrounds/l2_sky.png");
      this.load.image("l2_mid", "assets/backgrounds/l2_mid.png");
      this.load.image("l3_sky", "assets/backgrounds/l3_sky.png");
      this.load.image("l3_mid", "assets/backgrounds/l3_mid.png");
      this.load.image("tavi_base", "assets/sprites/tavi_base.png");
      this.load.image("tavi_glide", "assets/sprites/tavi_glide.png");
      this.load.image("mote_base", "assets/sprites/mote_base.png");
      this.load.image("glimmer", "assets/sprites/glimmer.png");
      this.load.image("echo_seed", "assets/sprites/echo_seed.png");
      this.load.image("dawn_chime", "assets/sprites/dawn_chime.png");
      this.load.image("bounce_mushroom", "assets/sprites/bounce_mushroom.png");
      this.load.image("echo_anchor", "assets/sprites/echo_anchor.png");
      this.load.image("shrine_unlit", "assets/sprites/shrine_unlit.png");
      this.load.image("shrine_lit", "assets/sprites/shrine_lit.png");
      this.load.image("fragile_crystal", "assets/sprites/fragile_crystal.png");
      this.load.image("platform_forest", "assets/sprites/platform_forest.png");
      this.load.image("platform_stone", "assets/sprites/platform_stone.png");
      this.load.image("platform_shrine", "assets/sprites/platform_shrine.png");
      this.load.image("ground_forest", "assets/sprites/ground_forest.png");
      this.load.image("ground_stone", "assets/sprites/ground_stone.png");
      this.load.image("ground_shrine", "assets/sprites/ground_shrine.png");
      this.load.image("glow_flower", "assets/sprites/glow_flower.png");
      this.load.image("thorn_hazard", "assets/sprites/thorn_hazard.png");
      this.load.image("pressure_plate", "assets/sprites/pressure_plate.png");
      this.load.spritesheet("tavi_idle_sheet", "assets/sprites/tavi_idle_8x4.png", { frameWidth: 256, frameHeight: 256 });
      this.load.spritesheet("tavi_run_sheet", "assets/sprites/tavi_run_8x4.png", { frameWidth: 256, frameHeight: 256 });
      this.load.spritesheet("tavi_jump_sheet", "assets/sprites/tavi_jump_8x4.png", { frameWidth: 256, frameHeight: 256 });
      this.load.spritesheet("tavi_attack_sheet", "assets/sprites/tavi_attack_8x4.png", { frameWidth: 256, frameHeight: 256 });
      this.load.spritesheet("mote_fly_sheet", "assets/sprites/mote_fly_8x4.png", { frameWidth: 256, frameHeight: 256 });
      this.load.spritesheet("spriggan_walk_sheet", "assets/sprites/spriggan_walk_8x4.png", { frameWidth: 256, frameHeight: 256 });
      this.load.spritesheet("wisp_float_sheet", "assets/sprites/wisp_float_8x4.png", { frameWidth: 256, frameHeight: 256 });
      this.load.spritesheet("golem_walk_sheet", "assets/sprites/golem_walk_8x4.png", { frameWidth: 256, frameHeight: 256 });
      this.load.spritesheet("boss_idle_sheet", "assets/sprites/boss_idle_8x4.png", { frameWidth: 256, frameHeight: 256 });
      this.load.spritesheet("boss_slam_sheet", "assets/sprites/boss_slam_8x4.png", { frameWidth: 256, frameHeight: 256 });
      this.load.audio("bgm_forest", "assets/audio/bgm_forest.mp3");
      this.load.audio("bgm_cascades", "assets/audio/bgm_cascades.mp3");
      this.load.audio("bgm_boss", "assets/audio/bgm_boss.mp3");
      const sfxList = [
        "jump",
        "double_jump",
        "land",
        "glimmer",
        "echo_seed",
        "strike",
        "ground_pound",
        "echo_thread",
        "bounce",
        "hurt",
        "shrine",
        "boss_slam",
        "victory",
        "ui_click"
      ];
      for (const s of sfxList) {
        this.load.audio(`sfx_${s}`, `assets/audio/sfx_${s}.wav`);
      }
    }
    create() {
      this.createProceduralTextures();
      this.createAnimations();
      this.loadDone = true;
      if (typeof document !== "undefined" && document.fonts?.ready) {
        Promise.race([
          document.fonts.ready,
          new Promise((r) => setTimeout(r, 800))
        ]).then(() => {
          this.fontsLoaded = true;
          this.proceed();
        });
      } else {
        this.fontsLoaded = true;
        this.proceed();
      }
    }
    proceed() {
      if (this.loadDone && this.fontsLoaded) {
        this.scene.start("TitleScene");
      }
    }
    createProceduralTextures() {
      if (!this.textures.exists("soft_glow")) {
        const canvas = this.textures.createCanvas("soft_glow", 64, 64);
        if (canvas) {
          const ctx = canvas.getContext();
          const grad = ctx.createRadialGradient(32, 32, 2, 32, 32, 32);
          grad.addColorStop(0, "rgba(255,255,255,1)");
          grad.addColorStop(0.4, "rgba(130,255,235,0.45)");
          grad.addColorStop(1, "rgba(130,255,235,0)");
          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, 64, 64);
          canvas.refresh();
        }
      }
      if (!this.textures.exists("spark_dot")) {
        const canvas = this.textures.createCanvas("spark_dot", 16, 16);
        if (canvas) {
          const ctx = canvas.getContext();
          const grad = ctx.createRadialGradient(8, 8, 1, 8, 8, 8);
          grad.addColorStop(0, "rgba(255,255,255,1)");
          grad.addColorStop(0.5, "rgba(255,230,150,0.75)");
          grad.addColorStop(1, "rgba(255,230,150,0)");
          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, 16, 16);
          canvas.refresh();
        }
      }
    }
    createAnimations() {
      const mk = (key, sheet, frames, frameRate, repeat) => {
        if (this.anims.exists(key)) return;
        this.anims.create({
          key,
          frames: this.anims.generateFrameNumbers(sheet, { frames }),
          frameRate,
          repeat
        });
      };
      mk("tavi_idle", "tavi_idle_sheet", [0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 18, 14, 10, 6, 2], 8, -1);
      mk("tavi_run", "tavi_run_sheet", [5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16], 14, -1);
      mk("tavi_takeoff", "tavi_jump_sheet", [3, 4, 5, 6, 7, 8, 9, 10], 14, 0);
      mk("tavi_fall", "tavi_jump_sheet", [11, 12, 13, 14, 15, 16, 17, 18], 10, -1);
      mk("tavi_attack", "tavi_attack_sheet", [5, 6, 7, 8, 9, 10, 11, 12], 18, 0);
      mk("mote_fly", "mote_fly_sheet", [0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22], 12, -1);
      mk("spriggan_walk", "spriggan_walk_sheet", [2, 4, 6, 8, 10, 12, 14, 16, 18, 20], 11, -1);
      mk("wisp_float", "wisp_float_sheet", [0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22], 10, -1);
      mk("golem_walk", "golem_walk_sheet", [2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22], 9, -1);
      mk("boss_idle", "boss_idle_sheet", [0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22], 9, -1);
      mk("boss_telegraph", "boss_slam_sheet", [4, 5, 6, 7, 8, 9, 10, 11, 12], 10, 0);
      mk("boss_slam_hit", "boss_slam_sheet", [12, 13, 14, 15, 16, 17], 13, 0);
    }
  };

  // src/scenes/TitleScene.ts
  var import_phaser2 = __toESM(require_phaser_global_shim());

  // src/platform.ts
  var SAVE_KEY = "auralis_save_v1";
  var MEMORY_STORE = /* @__PURE__ */ new Map();
  var DEFAULT_AUDIO = {
    musicVolume: 0.55,
    sfxVolume: 0.75,
    muted: false
  };
  var DEFAULT_SAVE = {
    schemaVersion: 1,
    unlockedLevel: 1,
    currentLevel: 1,
    totalGlimmers: 0,
    echoSeedsCollected: [],
    audio: { ...DEFAULT_AUDIO }
  };
  function clampLevel(val) {
    if (val === 2 || val === 3) return val;
    return 1;
  }
  function hydrateSave(raw) {
    if (!raw || typeof raw !== "object") {
      return structuredClone(DEFAULT_SAVE);
    }
    const r = raw;
    const audioRaw = r.audio && typeof r.audio === "object" ? r.audio : {};
    return {
      schemaVersion: 1,
      unlockedLevel: clampLevel(r.unlockedLevel),
      currentLevel: clampLevel(r.currentLevel),
      totalGlimmers: typeof r.totalGlimmers === "number" && Number.isFinite(r.totalGlimmers) ? Math.max(0, r.totalGlimmers) : 0,
      echoSeedsCollected: Array.isArray(r.echoSeedsCollected) ? r.echoSeedsCollected.filter((s) => typeof s === "string") : [],
      audio: {
        musicVolume: typeof audioRaw.musicVolume === "number" && Number.isFinite(audioRaw.musicVolume) ? Math.min(1, Math.max(0, audioRaw.musicVolume)) : DEFAULT_AUDIO.musicVolume,
        sfxVolume: typeof audioRaw.sfxVolume === "number" && Number.isFinite(audioRaw.sfxVolume) ? Math.min(1, Math.max(0, audioRaw.sfxVolume)) : DEFAULT_AUDIO.sfxVolume,
        muted: typeof audioRaw.muted === "boolean" ? audioRaw.muted : DEFAULT_AUDIO.muted
      }
    };
  }
  async function loadSave() {
    const storage = window.pillowfort?.storage;
    if (storage) {
      try {
        const val = await Promise.race([
          storage.get(SAVE_KEY, void 0),
          new Promise((resolve) => setTimeout(() => resolve(null), 600))
        ]);
        if (val) return hydrateSave(val);
      } catch {
      }
    }
    try {
      const raw = window.localStorage.getItem(SAVE_KEY);
      if (raw) return hydrateSave(JSON.parse(raw));
    } catch {
    }
    const mem = MEMORY_STORE.get(SAVE_KEY);
    return hydrateSave(mem);
  }
  async function persistSave(data) {
    const clean = hydrateSave(data);
    MEMORY_STORE.set(SAVE_KEY, clean);
    const storage = window.pillowfort?.storage;
    if (storage) {
      try {
        await storage.set(SAVE_KEY, clean);
        return;
      } catch {
      }
    }
    try {
      window.localStorage.setItem(SAVE_KEY, JSON.stringify(clean));
    } catch {
    }
  }
  function registerAutoSave(getSave) {
    const storage = window.pillowfort?.storage;
    if (storage?.onAutoSave) {
      return storage.onAutoSave(
        () => ({ [SAVE_KEY]: hydrateSave(getSave()) }),
        { intervalMs: 1e4 }
      );
    }
    return () => {
    };
  }
  function setTouchControls(mode) {
    if (mode === "none") {
      window.pillowfort?.gamepad?.setControls(null);
      return;
    }
    window.pillowfort?.gamepad?.setControls({
      dpad: "wasd",
      a: { label: "Jump", key: "Space" },
      b: { label: "Strike", key: "KeyJ" },
      x: { label: "Thread", key: "KeyK" },
      y: { label: "Use", key: "KeyE" }
    });
  }
  var prevButtons = /* @__PURE__ */ new Map();
  function pollHardwareGamepad() {
    const state = {
      moveX: 0,
      down: false,
      jumpHeld: false,
      jumpJust: false,
      strikeJust: false,
      threadJust: false,
      interactJust: false,
      pauseJust: false
    };
    if (typeof navigator === "undefined" || !navigator.getGamepads) return state;
    const pads = navigator.getGamepads();
    const pad = pads?.[0];
    if (!pad) return state;
    const ax = pad.axes[0] ?? 0;
    const ay = pad.axes[1] ?? 0;
    if (Math.abs(ax) > 0.22) state.moveX = ax;
    if (ay > 0.55 || pad.buttons[13]?.pressed) state.down = true;
    if (pad.buttons[14]?.pressed) state.moveX = -1;
    if (pad.buttons[15]?.pressed) state.moveX = 1;
    const isPressed = (idx) => Boolean(pad.buttons[idx]?.pressed);
    const justPressed = (idx) => {
      const cur = isPressed(idx);
      const prev = prevButtons.get(idx) ?? false;
      prevButtons.set(idx, cur);
      return cur && !prev;
    };
    state.jumpHeld = isPressed(0);
    state.jumpJust = justPressed(0);
    state.strikeJust = justPressed(2) || justPressed(1);
    state.threadJust = justPressed(3) || justPressed(5);
    state.interactJust = justPressed(4);
    state.pauseJust = justPressed(9);
    return state;
  }

  // src/systems/AudioSystem.ts
  var AudioManager = class {
    scene = null;
    currentBgm = null;
    currentBgmKey = "";
    settings = { ...DEFAULT_AUDIO };
    unlocked = false;
    ambientCtx = null;
    ambientGain = null;
    ambientStarted = false;
    attachScene(scene) {
      this.scene = scene;
      const unlock = () => {
        this.unlocked = true;
        if (this.scene?.sound && "context" in this.scene.sound) {
          const ctx = this.scene.sound.context;
          if (ctx && ctx.state === "suspended") {
            ctx.resume().catch(() => {
            });
          }
        }
        this.startAmbientBed();
        if (this.currentBgmKey && !this.currentBgm?.isPlaying) {
          this.playBgm(this.currentBgmKey, true);
        }
      };
      scene.input.once("pointerdown", unlock);
      scene.input.keyboard?.once("keydown", unlock);
    }
    setSettings(next) {
      this.settings = { ...next };
      this.applyVolumes();
    }
    getSettings() {
      return { ...this.settings };
    }
    toggleMute() {
      this.settings.muted = !this.settings.muted;
      this.applyVolumes();
      return this.getSettings();
    }
    applyVolumes() {
      const mVol = this.settings.muted ? 0 : this.settings.musicVolume;
      if (this.currentBgm && "setVolume" in this.currentBgm) {
        this.currentBgm.setVolume(mVol * 0.65);
      }
      if (this.ambientGain && this.ambientCtx) {
        const aVol = this.settings.muted ? 0 : this.settings.sfxVolume * 0.045;
        this.ambientGain.gain.setTargetAtTime(aVol, this.ambientCtx.currentTime, 0.1);
      }
    }
    startAmbientBed() {
      if (this.ambientStarted) return;
      try {
        const soundMgr = this.scene?.sound;
        const ctx = soundMgr?.context;
        if (!ctx) return;
        this.ambientCtx = ctx;
        this.ambientStarted = true;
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
        filter.type = "bandpass";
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
      }
    }
    playBgm(key, force = false) {
      if (!this.scene) return;
      if (this.currentBgmKey === key && this.currentBgm?.isPlaying && !force) return;
      this.currentBgmKey = key;
      if (!this.scene.cache.audio.exists(key)) return;
      if (this.currentBgm) {
        try {
          this.currentBgm.stop();
          this.currentBgm.destroy();
        } catch {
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
      }
    }
    stopBgm() {
      if (this.currentBgm) {
        try {
          this.currentBgm.stop();
          this.currentBgm.destroy();
        } catch {
        }
        this.currentBgm = null;
      }
      this.currentBgmKey = "";
    }
    playSfx(key, volumeScale = 1, rate = 1) {
      if (!this.scene || this.settings.muted) return;
      if (!this.scene.cache.audio.exists(key)) return;
      const vol = Math.min(1, this.settings.sfxVolume * volumeScale);
      if (vol <= 0.01) return;
      try {
        this.scene.sound.play(key, { volume: vol, rate });
      } catch {
      }
    }
  };
  var audioSystem = new AudioManager();

  // src/levels/levelData.ts
  var LEVELS = {
    1: {
      id: 1,
      name: "The Whispering Canopy",
      subtitle: "Chapter I \u2022 Sunlit Ancient Woods",
      worldWidth: 4800,
      worldHeight: 900,
      spawn: { x: 140, y: 670 },
      exitGate: { x: 4620, y: 590, label: "Enter Emberglass Cascades" },
      skyKey: "l1_sky",
      midKey: "l1_mid",
      platformKey: "platform_forest",
      bgmKey: "bgm_forest",
      ambientColor: 16770208,
      fogTint: 1985092,
      platforms: [
        { x: 0, y: 740, w: 920, h: 160, kind: "solid" },
        { x: 430, y: 620, w: 230, h: 48, kind: "solid" },
        { x: 740, y: 560, w: 200, h: 48, kind: "solid" },
        // Gentle first gap with recovery shelf
        { x: 980, y: 690, w: 190, h: 48, kind: "solid" },
        { x: 1190, y: 740, w: 460, h: 160, kind: "solid" },
        // Falling branch bridge over lower root shelf
        { x: 1460, y: 615, w: 150, h: 44, kind: "falling" },
        { x: 1670, y: 585, w: 150, h: 44, kind: "falling" },
        { x: 1680, y: 790, w: 260, h: 110, kind: "solid" },
        // safety lower root
        { x: 1890, y: 710, w: 420, h: 190, kind: "solid" },
        // High canopy route from bounce mushroom
        { x: 2040, y: 455, w: 310, h: 48, kind: "solid" },
        // Checkpoint 1 plateau
        { x: 2360, y: 690, w: 420, h: 210, kind: "solid" },
        // Vine gorge safety lower bounce island
        { x: 2940, y: 790, w: 160, h: 110, kind: "solid" },
        // Post-vine forest cliff + secret tree hollow
        { x: 3210, y: 690, w: 660, h: 210, kind: "solid" },
        { x: 3320, y: 535, w: 420, h: 48, kind: "solid" },
        // Ascent toward Level 1 exit
        { x: 3920, y: 660, w: 220, h: 48, kind: "solid" },
        { x: 4160, y: 590, w: 220, h: 48, kind: "solid" },
        { x: 4220, y: 430, w: 200, h: 44, kind: "solid" },
        // high secret branch
        { x: 4420, y: 660, w: 380, h: 240, kind: "solid" }
      ],
      bounces: [
        { x: 2080, y: 710, power: 790 },
        { x: 2990, y: 790, power: 790 },
        { x: 3980, y: 660, power: 750 }
      ],
      vines: [
        { x: 2880, y: 360, length: 190 },
        { x: 3080, y: 350, length: 190 }
      ],
      anchors: [],
      fragiles: [],
      plates: [],
      enemies: [
        { id: "l1_e1", type: "spriggan", x: 1360, y: 740, patrolMinX: 1230, patrolMaxX: 1600 },
        { id: "l1_e2", type: "spriggan", x: 2560, y: 690, patrolMinX: 2420, patrolMaxX: 2740 },
        { id: "l1_e3", type: "spriggan", x: 3520, y: 535, patrolMinX: 3350, patrolMaxX: 3700 },
        { id: "l1_e4", type: "wisp", x: 4120, y: 480, patrolMinX: 4e3, patrolMaxX: 4300, floatAmp: 28 }
      ],
      collectibles: [
        // Glimmers guiding early jumps
        { id: "l1_g1", type: "glimmer", x: 340, y: 680 },
        { id: "l1_g2", type: "glimmer", x: 490, y: 560 },
        { id: "l1_g3", type: "glimmer", x: 580, y: 560 },
        { id: "l1_g4", type: "glimmer", x: 820, y: 500 },
        { id: "l1_g5", type: "glimmer", x: 1060, y: 620 },
        { id: "l1_g6", type: "glimmer", x: 1520, y: 540 },
        { id: "l1_g7", type: "glimmer", x: 1740, y: 510 },
        { id: "l1_g8", type: "glimmer", x: 2080, y: 540 },
        { id: "l1_g9", type: "glimmer", x: 2880, y: 570 },
        { id: "l1_g10", type: "glimmer", x: 3080, y: 560 },
        { id: "l1_g11", type: "glimmer", x: 3460, y: 635, secret: true },
        { id: "l1_g12", type: "glimmer", x: 3580, y: 635, secret: true },
        { id: "l1_g13", type: "glimmer", x: 4250, y: 525 },
        { id: "l1_g14", type: "glimmer", x: 4510, y: 590 },
        // 3 Echo Seeds
        { id: "l1_seed_1", type: "echo_seed", x: 2230, y: 390, secret: true },
        { id: "l1_seed_2", type: "echo_seed", x: 3520, y: 635, secret: true },
        { id: "l1_seed_3", type: "echo_seed", x: 4320, y: 370, secret: true }
      ],
      checkpoints: [
        { id: "l1_cp1", x: 2430, y: 690 },
        { id: "l1_cp2", x: 4470, y: 660 }
      ],
      hazards: [
        { x: 2150, y: 710, w: 95, h: 36, kind: "thorns" },
        { x: 3680, y: 690, w: 100, h: 36, kind: "thorns" }
      ],
      currents: [],
      waterfalls: [],
      secretCovers: [
        { x: 3320, y: 560, w: 420, h: 130, hintText: "Hidden Hollow" }
      ],
      flowers: [
        { x: 240, y: 740, scale: 0.34 },
        { x: 640, y: 740, scale: 0.38 },
        { x: 1260, y: 740, scale: 0.32 },
        { x: 1960, y: 710, scale: 0.36 },
        { x: 2630, y: 690, scale: 0.35 },
        { x: 3290, y: 690, scale: 0.32 },
        { x: 4540, y: 660, scale: 0.36 }
      ],
      tutorials: [
        {
          id: "tut_move",
          x: 150,
          y: 660,
          title: "Run & Jump",
          body: "A / D or Arrows to move \u2022 Space to Jump (hold for higher)"
        },
        {
          id: "tut_glide",
          x: 780,
          y: 540,
          title: "Double Jump & Scarf Glide",
          body: "Press Space mid-air to Double Jump \u2022 Hold Space while falling to Glide"
        },
        {
          id: "tut_strike",
          x: 1180,
          y: 680,
          title: "Magical Strike",
          body: "Press J to unleash a Magical Strike (works on ground or airborne)"
        },
        {
          id: "tut_vine",
          x: 2710,
          y: 640,
          title: "Swinging Vines",
          body: "Jump onto a vine to swing \u2022 Press Space to leap across the chasm"
        },
        {
          id: "tut_interact",
          x: 4460,
          y: 610,
          title: "Ancient Gate",
          body: "Press E at the Shrine Gate to journey onward"
        }
      ]
    },
    2: {
      id: 2,
      name: "The Emberglass Cascades",
      subtitle: "Chapter II \u2022 Crystal Waterfalls & Ruined Arches",
      worldWidth: 5400,
      worldHeight: 1080,
      spawn: { x: 130, y: 720 },
      exitGate: { x: 5210, y: 650, label: "Descend to Rootbound Shrine" },
      skyKey: "l2_sky",
      midKey: "l2_mid",
      platformKey: "platform_stone",
      bgmKey: "bgm_cascades",
      ambientColor: 9169407,
      fogTint: 1652303,
      platforms: [
        { x: 0, y: 790, w: 660, h: 290, kind: "solid" },
        // Landing after first Echo Thread swing
        { x: 1060, y: 760, w: 340, h: 320, kind: "solid" },
        // Moving stone platforms
        { x: 1470, y: 720, w: 190, h: 46, kind: "moving", moveDx: 170, moveDy: 0, moveSpeed: 1.35 },
        { x: 1840, y: 680, w: 190, h: 46, kind: "moving", moveDx: 0, moveDy: -130, moveSpeed: 1.2 },
        // Upper crystal terrace & fragile crystal vault
        { x: 2120, y: 710, w: 260, h: 48, kind: "solid" },
        { x: 2380, y: 900, w: 280, h: 180, kind: "solid" },
        // secret vault floor under fragile slab
        { x: 2560, y: 710, w: 360, h: 370, kind: "solid" },
        // checkpoint 1
        // Falling ruins & dual Echo Thread chasm
        { x: 2980, y: 700, w: 160, h: 44, kind: "falling" },
        { x: 3200, y: 660, w: 160, h: 44, kind: "falling" },
        { x: 3320, y: 380, w: 210, h: 44, kind: "solid" },
        // high secret platform
        // Mid canyon island with water current lift
        { x: 3560, y: 760, w: 460, h: 320, kind: "solid" },
        // Puzzle bridge with Rune Gate unlocked by Echo Pull or Pressure Plate
        { x: 4060, y: 720, w: 560, h: 360, kind: "solid" },
        { x: 4320, y: 530, w: 44, h: 190, kind: "gate", gateId: "gate_l2" },
        // High waterfall secret alcove
        { x: 4470, y: 465, w: 210, h: 44, kind: "solid" },
        // Final climb to Rootbound Shrine entrance
        { x: 4670, y: 740, w: 730, h: 340, kind: "solid" },
        { x: 4920, y: 640, w: 180, h: 44, kind: "solid" }
      ],
      bounces: [
        { x: 2510, y: 900, power: 820 },
        // hop back out of secret vault
        { x: 3880, y: 760, power: 760 }
      ],
      vines: [],
      anchors: [
        { id: "l2_a1", x: 860, y: 520, kind: "swing" },
        { id: "l2_a2", x: 3140, y: 450, kind: "swing" },
        { id: "l2_a3", x: 3430, y: 470, kind: "swing" },
        { id: "l2_pull1", x: 4170, y: 540, kind: "pull", targetGateId: "gate_l2" }
      ],
      fragiles: [
        { x: 2380, y: 710, w: 180, h: 46 }
      ],
      plates: [
        { id: "l2_plate1", x: 4160, y: 720, targetGateId: "gate_l2" }
      ],
      enemies: [
        { id: "l2_e1", type: "wisp", x: 1220, y: 640, patrolMinX: 1090, patrolMaxX: 1360, floatAmp: 32 },
        { id: "l2_e2", type: "spriggan", x: 2740, y: 710, patrolMinX: 2600, patrolMaxX: 2880 },
        { id: "l2_e3", type: "wisp", x: 3750, y: 630, patrolMinX: 3600, patrolMaxX: 3960, floatAmp: 30 },
        { id: "l2_e4", type: "golem", x: 4860, y: 740, patrolMinX: 4700, patrolMaxX: 5050 }
      ],
      collectibles: [
        { id: "l2_g1", type: "glimmer", x: 430, y: 720 },
        { id: "l2_g2", type: "glimmer", x: 760, y: 600 },
        { id: "l2_g3", type: "glimmer", x: 960, y: 600 },
        { id: "l2_g4", type: "glimmer", x: 1550, y: 640 },
        { id: "l2_g5", type: "glimmer", x: 1930, y: 520 },
        { id: "l2_g6", type: "glimmer", x: 2430, y: 830, secret: true },
        { id: "l2_g7", type: "glimmer", x: 3140, y: 540 },
        { id: "l2_g8", type: "glimmer", x: 3430, y: 540 },
        { id: "l2_g9", type: "glimmer", x: 4220, y: 650 },
        { id: "l2_g10", type: "glimmer", x: 4990, y: 575 },
        // 3 Echo Seeds
        { id: "l2_seed_1", type: "echo_seed", x: 2480, y: 835, secret: true },
        { id: "l2_seed_2", type: "echo_seed", x: 3425, y: 320, secret: true },
        { id: "l2_seed_3", type: "echo_seed", x: 4575, y: 405, secret: true }
      ],
      checkpoints: [
        { id: "l2_cp1", x: 2640, y: 710 },
        { id: "l2_cp2", x: 4720, y: 740 }
      ],
      hazards: [
        { x: 1270, y: 760, w: 90, h: 36, kind: "thorns" },
        { x: 3640, y: 760, w: 95, h: 36, kind: "thorns" }
      ],
      currents: [
        { x: 1730, y: 520, w: 120, h: 280, pushX: 55, pushY: -220 },
        { x: 3820, y: 500, w: 130, h: 250, pushX: 70, pushY: -200 }
      ],
      waterfalls: [
        { x: 780, y: 120, w: 190, h: 960 },
        { x: 1700, y: 90, w: 180, h: 990 },
        { x: 3080, y: 100, w: 220, h: 980 },
        { x: 4440, y: 120, w: 190, h: 960 }
      ],
      secretCovers: [
        { x: 2380, y: 758, w: 180, h: 140, hintText: "Crystal Vault" }
      ],
      flowers: [
        { x: 320, y: 790, scale: 0.34 },
        { x: 1140, y: 760, scale: 0.32 },
        { x: 2790, y: 710, scale: 0.35 },
        { x: 5100, y: 740, scale: 0.36 }
      ],
      tutorials: [
        {
          id: "tut_thread",
          x: 520,
          y: 720,
          title: "Echo Thread",
          body: "Press K near a glowing cyan Anchor Ring to grapple and swing!"
        },
        {
          id: "tut_pound",
          x: 2150,
          y: 650,
          title: "Ground Pound",
          body: "Press S or Down Arrow in mid-air to Ground Pound cracked crystal & switches!"
        },
        {
          id: "tut_pull",
          x: 4070,
          y: 660,
          title: "Crystal Mechanism",
          body: "Press K at the Rune Ring or Ground Pound the stone plate to open the gate!"
        }
      ]
    },
    3: {
      id: 3,
      name: "The Rootbound Shrine",
      subtitle: "Chapter III \u2022 Heart of the Ancient Tree & Brambleback",
      worldWidth: 5200,
      worldHeight: 960,
      spawn: { x: 140, y: 700 },
      skyKey: "l3_sky",
      midKey: "l3_mid",
      platformKey: "platform_shrine",
      bgmKey: "bgm_cascades",
      ambientColor: 6025436,
      fogTint: 1055795,
      hasBoss: true,
      bossArena: {
        triggerX: 3920,
        leftWallX: 3820,
        rightWallX: 5080,
        floorY: 780,
        bossX: 4820,
        bossY: 780
      },
      platforms: [
        { x: 0, y: 780, w: 800, h: 180, kind: "solid" },
        // Ruined steps & golem courtyard
        { x: 860, y: 710, w: 200, h: 44, kind: "solid" },
        { x: 1120, y: 780, w: 540, h: 180, kind: "solid" },
        { x: 1310, y: 495, w: 200, h: 44, kind: "solid" },
        // secret upper arch
        // Temple gate & pressure plate chamber
        { x: 1720, y: 760, w: 820, h: 200, kind: "solid" },
        { x: 2090, y: 515, w: 220, h: 44, kind: "solid" },
        { x: 2300, y: 570, w: 46, h: 190, kind: "gate", gateId: "gate_l3" },
        // Subterranean Echo Thread chasm
        { x: 2630, y: 700, w: 180, h: 44, kind: "moving", moveDx: 140, moveDy: 0, moveSpeed: 1.4 },
        { x: 3140, y: 690, w: 170, h: 44, kind: "falling" },
        { x: 3180, y: 455, w: 210, h: 44, kind: "solid" },
        // secret root alcove
        // Sanctuary checkpoint before Boss Arena
        { x: 3440, y: 780, w: 1760, h: 180, kind: "solid" },
        // Boss Arena side resonance ledges
        { x: 3950, y: 615, w: 210, h: 42, kind: "solid" },
        { x: 4720, y: 615, w: 210, h: 42, kind: "solid" }
      ],
      bounces: [
        { x: 1180, y: 780, power: 790 },
        { x: 3880, y: 780, power: 720 }
      ],
      vines: [],
      anchors: [
        { id: "l3_a1", x: 2960, y: 480, kind: "swing" },
        { id: "l3_boss_anchor", x: 4450, y: 430, kind: "swing" }
      ],
      fragiles: [],
      plates: [
        { id: "l3_plate_gate", x: 1920, y: 760, targetGateId: "gate_l3" },
        { id: "l3_boss_node_l", x: 4055, y: 615, bossNode: true },
        { id: "l3_boss_node_r", x: 4825, y: 615, bossNode: true }
      ],
      enemies: [
        { id: "l3_e1", type: "golem", x: 1450, y: 780, patrolMinX: 1260, patrolMaxX: 1620 },
        { id: "l3_e2", type: "wisp", x: 2150, y: 430, patrolMinX: 2040, patrolMaxX: 2300, floatAmp: 25 },
        { id: "l3_e3", type: "spriggan", x: 2040, y: 760, patrolMinX: 1820, patrolMaxX: 2220 },
        { id: "l3_e4", type: "golem", x: 3620, y: 780, patrolMinX: 3480, patrolMaxX: 3760 }
      ],
      collectibles: [
        { id: "l3_g1", type: "glimmer", x: 520, y: 715 },
        { id: "l3_g2", type: "glimmer", x: 960, y: 645 },
        { id: "l3_g3", type: "glimmer", x: 1410, y: 435 },
        { id: "l3_g4", type: "glimmer", x: 1920, y: 685 },
        { id: "l3_g5", type: "glimmer", x: 2700, y: 625 },
        { id: "l3_g6", type: "glimmer", x: 2960, y: 550 },
        { id: "l3_g7", type: "glimmer", x: 3560, y: 710 },
        // 3 Echo Seeds
        { id: "l3_seed_1", type: "echo_seed", x: 1410, y: 435, secret: true },
        { id: "l3_seed_2", type: "echo_seed", x: 2200, y: 455, secret: true },
        { id: "l3_seed_3", type: "echo_seed", x: 3285, y: 395, secret: true }
      ],
      checkpoints: [
        { id: "l3_cp1", x: 2450, y: 760 },
        { id: "l3_cp2", x: 3770, y: 780 }
      ],
      hazards: [
        { x: 1290, y: 780, w: 90, h: 36, kind: "thorns" },
        { x: 1790, y: 760, w: 80, h: 36, kind: "thorns" },
        { x: 2380, y: 760, w: 80, h: 36, kind: "thorns" }
      ],
      currents: [],
      waterfalls: [],
      secretCovers: [],
      flowers: [
        { x: 310, y: 780, scale: 0.34 },
        { x: 2490, y: 760, scale: 0.32 },
        { x: 3820, y: 780, scale: 0.34 }
      ],
      tutorials: [
        {
          id: "tut_boss_hint",
          x: 3760,
          y: 720,
          title: "Guardian Ahead: Brambleback",
          body: "Strike directly (J) or Ground Pound (S) the raised Resonance Plates to stun!"
        }
      ]
    }
  };

  // src/scenes/TitleScene.ts
  var TitleScene = class extends import_phaser2.default.Scene {
    saveData = structuredClone(DEFAULT_SAVE);
    _starting = false;
    settingsModal = null;
    chapterModal = null;
    fireflies = [];
    rayObjects = [];
    elapsed = 0;
    constructor() {
      super("TitleScene");
    }
    init() {
      this._starting = false;
      this.fireflies = [];
      this.rayObjects = [];
      this.settingsModal = null;
      this.chapterModal = null;
      this.elapsed = 0;
    }
    create() {
      const { width, height } = this.scale;
      setTouchControls("none");
      audioSystem.attachScene(this);
      audioSystem.playBgm("bgm_forest");
      window.game = {
        state: {
          screen: "title",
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
            facing: 1
          }
        },
        sim: () => {
        },
        pause: () => {
        },
        resume: () => {
        },
        loadLevel: (levelId) => this.launchLevel(levelId)
      };
      const bg = this.add.image(width / 2, height / 2, "title_keyart").setOrigin(0.5);
      const scaleX = width / bg.width;
      const scaleY = height / bg.height;
      bg.setScale(Math.max(scaleX, scaleY));
      const vignette = this.add.graphics();
      vignette.fillGradientStyle(462875, 462875, 462875, 462875, 0.72, 0.72, 0.15, 0.15);
      vignette.fillRect(0, 0, width, 240);
      vignette.fillGradientStyle(462875, 462875, 462875, 462875, 0.05, 0.05, 0.78, 0.78);
      vignette.fillRect(0, height - 220, width, 220);
      for (let i = 0; i < 4; i++) {
        const rx = 280 + i * 240;
        const ray = this.add.polygon(rx, 0, [
          0,
          0,
          120,
          0,
          290,
          height,
          80,
          height
        ], 16770204, 0.065).setOrigin(0, 0).setBlendMode(import_phaser2.default.BlendModes.ADD);
        this.rayObjects.push(ray);
      }
      for (let i = 0; i < 24; i++) {
        const fx = import_phaser2.default.Math.Between(60, width - 60);
        const fy = import_phaser2.default.Math.Between(90, height - 80);
        const s = this.add.image(fx, fy, "spark_dot").setScale(import_phaser2.default.Math.FloatBetween(0.55, 1.35)).setAlpha(import_phaser2.default.Math.FloatBetween(0.35, 0.85)).setBlendMode(import_phaser2.default.BlendModes.ADD);
        this.fireflies.push({
          sprite: s,
          vx: import_phaser2.default.Math.FloatBetween(-12, 12),
          vy: import_phaser2.default.Math.FloatBetween(-16, -4),
          phase: import_phaser2.default.Math.FloatBetween(0, Math.PI * 2)
        });
      }
      const tavi = this.add.sprite(245, height - 92, "tavi_idle_sheet", 0).setOrigin(0.5, 1).setScale(0.72);
      tavi.play("tavi_idle");
      const mote = this.add.sprite(330, height - 210, "mote_fly_sheet", 0).setOrigin(0.5).setScale(0.32);
      mote.play("mote_fly");
      this.tweens.add({
        targets: mote,
        y: height - 228,
        duration: 1600,
        yoyo: true,
        repeat: -1,
        ease: "Sine.easeInOut"
      });
      const chime = this.add.image(width / 2, 118, "dawn_chime").setScale(0.21).setAlpha(0.95);
      this.tweens.add({
        targets: chime,
        y: 126,
        duration: 2400,
        yoyo: true,
        repeat: -1,
        ease: "Sine.easeInOut"
      });
      this.add.text(width / 2, 198, "THE LAST CHIME OF", {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "20px",
        fontStyle: "bold",
        color: "#88efe0",
        letterSpacing: 8
      }).setOrigin(0.5).setShadow(0, 2, "#060c14", 6, true, true);
      this.add.text(width / 2, 250, "AURALIS", {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "74px",
        fontStyle: "bold",
        color: "#fbe6a4"
      }).setOrigin(0.5).setShadow(0, 5, "#070b14", 14, true, true);
      this.add.text(width / 2, 304, "Awaken the Dawn Chimes \u2022 Silence the Hush", {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "18px",
        color: "#cde7e4"
      }).setOrigin(0.5).setShadow(0, 2, "#070b14", 6, true, true);
      const startBtn = this.createFantasyButton(width / 2, 412, 270, 58, "Start Adventure", () => {
        this.launchLevel(1);
      }, true);
      startBtn.setName("start-btn");
      const continueBtn = this.createFantasyButton(width / 2, 486, 250, 48, "Chapters", () => {
        this.openChapterModal();
      });
      continueBtn.setName("chapters-btn");
      const soundBtn = this.createFantasyButton(width / 2, 552, 250, 48, "Sound Settings", () => {
        this.openSettingsModal();
      });
      soundBtn.setName("sound-btn");
      this.add.text(width / 2, height - 34, "Move: A/D or Arrows  \u2022  Jump / Glide: Space  \u2022  Strike: J  \u2022  Echo Thread: K  \u2022  Ground Pound: S", {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "14px",
        color: "#b9d8d3"
      }).setOrigin(0.5).setShadow(0, 2, "#04080f", 5, true, true);
      loadSave().then((save) => {
        if (!this.scene.isActive("TitleScene")) return;
        this.saveData = save;
        audioSystem.setSettings(save.audio);
      });
      this.input.keyboard?.on("keydown-ENTER", () => {
        if (!this.settingsModal && !this.chapterModal) this.launchLevel(1);
      });
      this.input.keyboard?.on("keydown-SPACE", () => {
        if (!this.settingsModal && !this.chapterModal) this.launchLevel(1);
      });
    }
    createFantasyButton(x, y, w, h, label, onClick, primary = false) {
      const container = this.add.container(x, y).setDepth(20);
      const bgColor = primary ? 1596249 : 1188404;
      const borderColor = primary ? 16110717 : 5232069;
      const plate = this.add.rectangle(0, 0, w, h, bgColor, 0.9).setStrokeStyle(2, borderColor, 0.92);
      const innerRim = this.add.rectangle(0, 0, w - 8, h - 8).setStrokeStyle(1, borderColor, 0.35);
      const txt = this.add.text(0, 0, label, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: primary ? "23px" : "19px",
        fontStyle: "bold",
        color: primary ? "#fff3cc" : "#dbf3ef"
      }).setOrigin(0.5).setShadow(0, 2, "#050910", 4, true, true);
      container.add([plate, innerRim, txt]);
      plate.setInteractive({ useHandCursor: true });
      plate.on("pointerover", () => {
        plate.setFillStyle(primary ? 2194038 : 1782861, 0.98);
        this.tweens.add({ targets: container, scale: 1.03, duration: 90, ease: "Quad.easeOut" });
      });
      plate.on("pointerout", () => {
        plate.setFillStyle(bgColor, 0.9);
        this.tweens.add({ targets: container, scale: 1, duration: 90, ease: "Quad.easeOut" });
      });
      plate.on("pointerdown", () => {
        audioSystem.playSfx("sfx_ui_click");
        onClick();
      });
      return container;
    }
    launchLevel(levelId) {
      if (this._starting) return;
      this._starting = true;
      this.saveData.currentLevel = levelId;
      persistSave(this.saveData).catch(() => {
      });
      this.scene.start("GameScene", { levelId, saveData: this.saveData });
    }
    openChapterModal() {
      if (this.chapterModal || this.settingsModal) return;
      const { width, height } = this.scale;
      const modal = this.add.container(width / 2, height / 2).setDepth(50);
      const dim = this.add.rectangle(0, 0, width, height, 330258, 0.72).setInteractive();
      const panel = this.add.rectangle(0, 0, 560, 390, 990510, 0.96).setStrokeStyle(2, 15912820, 0.85);
      const title = this.add.text(0, -148, "Select Chapter", {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "28px",
        fontStyle: "bold",
        color: "#fbe6a4"
      }).setOrigin(0.5);
      modal.add([dim, panel, title]);
      const levelIds = [1, 2, 3];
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
      const closeBtn = this.createFantasyButton(0, 152, 160, 40, "Close", () => {
        modal.destroy();
        this.chapterModal = null;
      });
      modal.add(closeBtn);
      this.chapterModal = modal;
    }
    openSettingsModal() {
      if (this.settingsModal || this.chapterModal) return;
      const { width, height } = this.scale;
      const modal = this.add.container(width / 2, height / 2).setDepth(50);
      const dim = this.add.rectangle(0, 0, width, height, 330258, 0.72).setInteractive();
      const panel = this.add.rectangle(0, 0, 480, 340, 990510, 0.96).setStrokeStyle(2, 5232069, 0.85);
      const title = this.add.text(0, -125, "Sound Settings", {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "28px",
        fontStyle: "bold",
        color: "#fbe6a4"
      }).setOrigin(0.5);
      const cur = audioSystem.getSettings();
      const musicTxt = this.add.text(0, -56, `Music Volume: ${Math.round(cur.musicVolume * 100)}%`, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "19px",
        color: "#e0f4f1"
      }).setOrigin(0.5);
      const sfxTxt = this.add.text(0, 16, `Effects Volume: ${Math.round(cur.sfxVolume * 100)}%`, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "19px",
        color: "#e0f4f1"
      }).setOrigin(0.5);
      const updateAudio = (patch) => {
        const next = { ...audioSystem.getSettings(), ...patch };
        audioSystem.setSettings(next);
        this.saveData.audio = next;
        persistSave(this.saveData).catch(() => {
        });
        musicTxt.setText(`Music Volume: ${Math.round(next.musicVolume * 100)}%`);
        sfxTxt.setText(`Effects Volume: ${Math.round(next.sfxVolume * 100)}%`);
      };
      const mMinus = this.createFantasyButton(
        -150,
        -56,
        46,
        36,
        "-",
        () => updateAudio({ musicVolume: Math.max(0, Math.round((audioSystem.getSettings().musicVolume - 0.15) * 100) / 100) })
      );
      const mPlus = this.createFantasyButton(
        150,
        -56,
        46,
        36,
        "+",
        () => updateAudio({ musicVolume: Math.min(1, Math.round((audioSystem.getSettings().musicVolume + 0.15) * 100) / 100) })
      );
      const sMinus = this.createFantasyButton(
        -150,
        16,
        46,
        36,
        "-",
        () => updateAudio({ sfxVolume: Math.max(0, Math.round((audioSystem.getSettings().sfxVolume - 0.15) * 100) / 100) })
      );
      const sPlus = this.createFantasyButton(
        150,
        16,
        46,
        36,
        "+",
        () => updateAudio({ sfxVolume: Math.min(1, Math.round((audioSystem.getSettings().sfxVolume + 0.15) * 100) / 100) })
      );
      const muteBtn = this.createFantasyButton(0, 82, 200, 42, cur.muted ? "Unmute Audio" : "Mute Audio", () => {
        const next = audioSystem.toggleMute();
        this.saveData.audio = next;
        persistSave(this.saveData).catch(() => {
        });
        modal.destroy();
        this.settingsModal = null;
        this.openSettingsModal();
      });
      const closeBtn = this.createFantasyButton(0, 134, 150, 40, "Done", () => {
        modal.destroy();
        this.settingsModal = null;
      });
      modal.add([dim, panel, title, musicTxt, sfxTxt, mMinus, mPlus, sMinus, sPlus, muteBtn, closeBtn]);
      this.settingsModal = modal;
    }
    update(_time, delta) {
      const dt = Math.min(0.05, delta / 1e3);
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
          f.sprite.x = import_phaser2.default.Math.Between(40, width - 40);
        }
      }
    }
  };

  // src/scenes/GameScene.ts
  var import_phaser3 = __toESM(require_phaser_global_shim());

  // src/systems/ScarfTrail.ts
  var ScarfTrail = class {
    nodes = [];
    gfx;
    count = 11;
    segLen = 9;
    time = 0;
    constructor(scene, startX, startY, depth = 19) {
      this.gfx = scene.add.graphics().setDepth(depth);
      for (let i = 0; i < this.count; i++) {
        this.nodes.push({ x: startX - i * this.segLen, y: startY });
      }
    }
    reset(x, y) {
      for (let i = 0; i < this.count; i++) {
        this.nodes[i].x = x - i * 4;
        this.nodes[i].y = y;
      }
    }
    update(dt, anchorX, anchorY, facing, vx, vy, gliding, groundPounding) {
      this.time += dt;
      this.nodes[0].x = anchorX;
      this.nodes[0].y = anchorY;
      const windX = -facing * (gliding ? 95 : 48) - vx * 0.16;
      const windY = gliding ? -130 : groundPounding ? -160 : -vy * 0.1 + Math.sin(this.time * 7) * 24;
      for (let i = 1; i < this.count; i++) {
        const prev = this.nodes[i - 1];
        const cur = this.nodes[i];
        const wave = Math.sin(this.time * 8.5 - i * 0.65) * (gliding ? 55 : 28);
        cur.x += windX * 1.4 * dt;
        cur.y += (windY + wave) * dt;
        const dx = cur.x - prev.x;
        const dy = cur.y - prev.y;
        const dist = Math.hypot(dx, dy) || 1e-3;
        const targetLen = gliding ? this.segLen * 1.15 : this.segLen;
        if (dist > targetLen) {
          cur.x = prev.x + dx / dist * targetLen;
          cur.y = prev.y + dy / dist * targetLen;
        }
      }
      this.render(gliding, groundPounding);
    }
    render(gliding, groundPounding) {
      this.gfx.clear();
      if (gliding || groundPounding) {
        this.gfx.lineStyle(18, 4124880, 0.22);
        this.gfx.beginPath();
        this.gfx.moveTo(this.nodes[0].x, this.nodes[0].y);
        for (let i = 1; i < this.count; i++) {
          this.gfx.lineTo(this.nodes[i].x, this.nodes[i].y);
        }
        this.gfx.strokePath();
      }
      for (let i = 0; i < this.count - 1; i++) {
        const a = this.nodes[i];
        const b = this.nodes[i + 1];
        const t = i / (this.count - 1);
        const width = (1 - t * 0.62) * (gliding ? 14 : 11);
        this.gfx.lineStyle(width, 2002824, 0.92);
        this.gfx.beginPath();
        this.gfx.moveTo(a.x, a.y);
        this.gfx.lineTo(b.x, b.y);
        this.gfx.strokePath();
        this.gfx.lineStyle(Math.max(1.5, width * 0.25), 16174955, 0.85);
        this.gfx.beginPath();
        this.gfx.moveTo(a.x, a.y - width * 0.22);
        this.gfx.lineTo(b.x, b.y - width * 0.22);
        this.gfx.strokePath();
      }
    }
    destroy() {
      this.gfx.destroy();
    }
  };

  // src/scenes/GameScene.ts
  var GameScene = class extends import_phaser3.default.Scene {
    levelId = 1;
    levelDef;
    saveData = structuredClone(DEFAULT_SAVE);
    unsubAutoSave = () => {
    };
    // Core game state
    screenState = "playing";
    lives = 3;
    maxLives = 3;
    glimmers = 0;
    echoSeeds = 0;
    score = 0;
    checkpointPos = { x: 140, y: 670 };
    elapsed = 0;
    // Player physics & state
    tavi;
    scarfTrail;
    px = 140;
    py = 670;
    pvx = 0;
    pvy = 0;
    pHalfW = 16;
    pHeight = 76;
    facing = 1;
    grounded = false;
    groundedFrames = 0;
    coyoteTimer = 0;
    jumpBufferTimer = 0;
    canDoubleJump = true;
    gliding = false;
    groundPounding = false;
    groundPoundHover = 0;
    attackTimer = 0;
    attackCooldown = 0;
    invulnTimer = 0;
    hurtStunTimer = 0;
    currentAnim = "";
    attackHitIds = /* @__PURE__ */ new Set();
    attackSlashGfx;
    // Vine & Echo Thread state
    attachedVine = null;
    vineLatchCooldown = 0;
    grappleAnchor = null;
    grappleLen = 150;
    grappleAngle = 0;
    grappleAngVel = 0;
    threadGfx;
    // Companion Mote
    mote;
    moteGlow;
    moteX = 100;
    moteY = 620;
    // Parallax & Atmosphere
    skyLayer;
    midLayer;
    particles = [];
    waterfallGraphics = [];
    secretCovers = [];
    // Level Objects
    platforms = [];
    enemies = [];
    collectibles = [];
    bounces = [];
    vines = [];
    anchors = [];
    fragiles = [];
    plates = [];
    checkpoints = [];
    flowers = [];
    exitGateSprite = null;
    shownTutorials = /* @__PURE__ */ new Set();
    // Boss Brambleback
    bossActive = false;
    bossDefeated = false;
    bossSprite = null;
    bossHp = 9;
    bossMaxHp = 9;
    bossState = "idle";
    bossTimer = 1.6;
    bossStunTimer = 0;
    bossHurtFlash = 0;
    bossShockwaves = [];
    bossTelegraphs = [];
    dawnChimeObj = null;
    // Input
    keys;
    prevJumpDown = false;
    prevStrikeDown = false;
    prevThreadDown = false;
    prevInteractDown = false;
    prevPauseDown = false;
    // HUD & Overlays (fixed to camera)
    hudContainer;
    heartIcons = [];
    glimmerText;
    seedText;
    chapterText;
    bossHudContainer;
    bossHpFill;
    tutorialBanner;
    tutorialTitle;
    tutorialBody;
    tutorialTimer = 0;
    interactPrompt;
    overlayContainer = null;
    muteBtnText;
    // Camera
    camX = 0;
    camY = 0;
    constructor() {
      super("GameScene");
    }
    init(data) {
      this.levelId = data?.levelId ?? 1;
      this.levelDef = LEVELS[this.levelId];
      this.saveData = data?.saveData ? structuredClone(data.saveData) : structuredClone(DEFAULT_SAVE);
      this.screenState = "playing";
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
      this.currentAnim = "";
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
      this.bossState = "idle";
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
    create() {
      const { width, height } = this.scale;
      setTouchControls("gameplay");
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
        currentLevel: this.levelId
      }));
      this.events.once("shutdown", () => {
        this.unsubAutoSave();
      });
      this.syncWindowGame();
      this.showTutorialBanner(this.levelDef.name, this.levelDef.subtitle, 3.2);
    }
    buildParallaxAndAtmosphere() {
      const { width, height } = this.scale;
      this.skyLayer = this.add.tileSprite(0, 0, width, height, this.levelDef.skyKey).setOrigin(0, 0).setScrollFactor(0).setDepth(0);
      const skyTex = this.textures.get(this.levelDef.skyKey).getSourceImage();
      const skyScale = height / (skyTex?.height || 1024);
      this.skyLayer.setTileScale(skyScale, skyScale);
      this.midLayer = this.add.tileSprite(0, 0, width, height, this.levelDef.midKey).setOrigin(0, 0).setScrollFactor(0).setDepth(2).setAlpha(0.92);
      const midTex = this.textures.get(this.levelDef.midKey).getSourceImage();
      const midScale = height / (midTex?.height || 1024);
      this.midLayer.setTileScale(midScale, midScale);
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
      for (let x = 220; x < this.levelDef.worldWidth; x += 680) {
        this.add.polygon(
          x,
          0,
          [0, 0, 140, 0, 340, this.levelDef.worldHeight, 90, this.levelDef.worldHeight],
          this.levelDef.ambientColor,
          0.055
        ).setOrigin(0, 0).setBlendMode(import_phaser3.default.BlendModes.ADD).setDepth(4);
      }
      for (const wf of this.levelDef.waterfalls) {
        this.add.rectangle(wf.x + wf.w / 2, wf.y + wf.h / 2, wf.w, wf.h, 5232104, 0.28).setDepth(3);
        const gfx = this.add.graphics().setDepth(3);
        gfx.setData("wf", wf);
        this.waterfallGraphics.push(gfx);
      }
      for (const c of this.levelDef.currents) {
        this.add.rectangle(c.x + c.w / 2, c.y + c.h / 2, c.w, c.h, 6157030, 0.16).setStrokeStyle(2, 10092532, 0.35).setDepth(5);
      }
      for (let i = 0; i < 42; i++) {
        const fx = import_phaser3.default.Math.Between(60, this.levelDef.worldWidth - 60);
        const fy = import_phaser3.default.Math.Between(80, this.levelDef.worldHeight - 100);
        const img = this.add.image(fx, fy, "spark_dot").setScale(import_phaser3.default.Math.FloatBetween(0.45, 1.15)).setAlpha(0.6).setBlendMode(import_phaser3.default.BlendModes.ADD).setDepth(24);
        this.particles.push({
          img,
          vx: import_phaser3.default.Math.FloatBetween(-10, 10),
          vy: import_phaser3.default.Math.FloatBetween(-14, -4),
          phase: import_phaser3.default.Math.FloatBetween(0, Math.PI * 2)
        });
      }
    }
    buildLevelEntities() {
      for (const p of this.levelDef.platforms) {
        if (p.kind === "gate") {
          const rect = this.add.rectangle(p.x + p.w / 2, p.y + p.h / 2, p.w, p.h, 2116956, 0.92).setStrokeStyle(3, 5763293, 0.95).setDepth(10);
          this.platforms.push({
            x: p.x,
            y: p.y,
            w: p.w,
            h: p.h,
            kind: "gate",
            sprite: rect,
            baseX: p.x,
            baseY: p.y,
            moveDx: 0,
            moveDy: 0,
            moveSpeed: 0,
            phase: 0,
            dx: 0,
            dy: 0,
            fallState: "idle",
            fallTimer: 0,
            gateId: p.gateId,
            open: false
          });
          continue;
        }
        const texKey = this.levelDef.platformKey;
        const groundKey = texKey.replace("platform_", "ground_");
        const srcImg = this.textures.get(texKey).getSourceImage();
        const texH = srcImg?.height || 256;
        const tileScale = texH === 128 ? 0.58 : 0.44;
        const dispH = Math.round(texH * tileScale);
        let sprite;
        if (p.h <= 64) {
          sprite = this.add.image(p.x, p.y - 4, texKey).setOrigin(0, 0).setDisplaySize(p.w, Math.min(72, dispH)).setDepth(10);
        } else {
          sprite = this.add.tileSprite(p.x, p.y - 4, p.w, dispH, groundKey).setOrigin(0, 0).setDepth(10);
          sprite.setTileScale(tileScale, tileScale);
          const topCol = this.levelId === 1 ? 1782566 : this.levelId === 2 ? 1846336 : 1449268;
          const midCol = this.levelId === 1 ? 1122330 : this.levelId === 2 ? 1187115 : 988196;
          const botCol = 461587;
          const earthGfx = this.add.graphics().setDepth(8);
          earthGfx.fillGradientStyle(topCol, topCol, midCol, midCol, 1, 1, 1, 1);
          earthGfx.fillRect(p.x, p.y + 32, p.w, Math.min(80, p.h - 32));
          if (p.h > 112) {
            earthGfx.fillGradientStyle(midCol, midCol, botCol, botCol, 1, 1, 1, 1);
            earthGfx.fillRect(p.x, p.y + 112, p.w, p.h - 112);
          }
        }
        if (p.kind === "falling") {
          sprite.setTint(15255446);
        }
        this.platforms.push({
          x: p.x,
          y: p.y,
          w: p.w,
          h: p.h,
          kind: p.kind ?? "solid",
          sprite,
          baseX: p.x,
          baseY: p.y,
          moveDx: p.moveDx ?? 0,
          moveDy: p.moveDy ?? 0,
          moveSpeed: p.moveSpeed ?? 1,
          phase: 0,
          dx: 0,
          dy: 0,
          fallState: "idle",
          fallTimer: 0,
          open: false
        });
      }
      for (const fl of this.levelDef.flowers) {
        const sprite = this.add.image(fl.x, fl.y + 6, "glow_flower").setOrigin(0.5, 1).setScale(fl.scale ?? 0.34).setDepth(12);
        this.flowers.push({
          sprite,
          x: fl.x,
          y: fl.y,
          baseScale: fl.scale ?? 0.34,
          swayVel: 0,
          swayAngle: 0
        });
      }
      for (const h of this.levelDef.hazards) {
        const sp = this.add.image(h.x + h.w / 2, h.y + 8, "thorn_hazard").setOrigin(0.5, 1).setDepth(13);
        sp.setScale((h.w + 26) / 300, (h.h + 18) / 170);
      }
      for (const b of this.levelDef.bounces) {
        const sp = this.add.image(b.x, b.y + 6, "bounce_mushroom").setOrigin(0.5, 1).setScale(0.24).setDepth(12);
        this.bounces.push({ x: b.x, y: b.y, power: b.power ?? 780, sprite: sp });
      }
      for (const f of this.levelDef.fragiles) {
        const sp = this.add.image(f.x + f.w / 2, f.y + f.h / 2, "fragile_crystal").setDisplaySize(f.w, f.h).setDepth(11);
        this.fragiles.push({ ...f, sprite: sp, broken: false });
      }
      for (const pl of this.levelDef.plates) {
        const glow = this.add.image(pl.x, pl.y - 10, "soft_glow").setScale(1.4).setTint(pl.bossNode ? 16765286 : 5436127).setAlpha(0.6).setBlendMode(import_phaser3.default.BlendModes.ADD).setDepth(11);
        const sp = this.add.image(pl.x, pl.y + 4, "pressure_plate").setOrigin(0.5, 1).setScale(0.22).setDepth(12);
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
          cooldown: 0
        });
      }
      for (const v of this.levelDef.vines) {
        const gfx = this.add.graphics().setDepth(14);
        this.vines.push({
          x: v.x,
          y: v.y,
          length: v.length,
          angle: 0.25,
          angVel: 0,
          gfx
        });
      }
      for (const a of this.levelDef.anchors) {
        const glow = this.add.image(a.x, a.y, "soft_glow").setScale(1.7).setTint(a.kind === "pull" ? 16174955 : 4584160).setBlendMode(import_phaser3.default.BlendModes.ADD).setDepth(11);
        const sp = this.add.image(a.x, a.y, "echo_anchor").setScale(0.26).setDepth(12);
        this.anchors.push({ ...a, sprite: sp, glow, activated: false });
      }
      for (const cp of this.levelDef.checkpoints) {
        const glow = this.add.image(cp.x, cp.y - 42, "soft_glow").setScale(1.4).setTint(4976856).setAlpha(0).setBlendMode(import_phaser3.default.BlendModes.ADD).setDepth(11);
        const sp = this.add.image(cp.x, cp.y + 2, "shrine_unlit").setOrigin(0.5, 1).setScale(0.42).setDepth(12);
        this.checkpoints.push({ id: cp.id, x: cp.x, y: cp.y, sprite: sp, glow, lit: false });
      }
      for (const sc of this.levelDef.secretCovers) {
        const rect = this.add.rectangle(sc.x + sc.w / 2, sc.y + sc.h / 2, sc.w, sc.h, 793368, 0.88).setStrokeStyle(2, 4114608, 0.35).setDepth(22);
        const label = this.add.text(sc.x + sc.w / 2, sc.y + sc.h / 2, sc.hintText ?? "Secret", {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: "18px",
          color: "#7be8d6"
        }).setOrigin(0.5).setAlpha(0.5).setDepth(23);
        this.secretCovers.push({ rect, label, ...sc });
      }
      for (const c of this.levelDef.collectibles) {
        const isSeed = c.type === "echo_seed";
        const glow = this.add.image(c.x, c.y, "soft_glow").setScale(isSeed ? 1.55 : 0.95).setTint(isSeed ? 5439456 : 16768890).setBlendMode(import_phaser3.default.BlendModes.ADD).setAlpha(0.7).setDepth(14);
        const sp = this.add.image(c.x, c.y, isSeed ? "echo_seed" : "glimmer").setScale(isSeed ? 0.21 : 0.145).setDepth(15);
        this.collectibles.push({
          id: c.id,
          type: c.type,
          sprite: sp,
          glow,
          x: c.x,
          y: c.y,
          baseY: c.y,
          collected: false,
          phase: import_phaser3.default.Math.FloatBetween(0, Math.PI * 2)
        });
      }
      for (const e of this.levelDef.enemies) {
        const sheetKey = e.type === "spriggan" ? "spriggan_walk_sheet" : e.type === "wisp" ? "wisp_float_sheet" : "golem_walk_sheet";
        const animKey = e.type === "spriggan" ? "spriggan_walk" : e.type === "wisp" ? "wisp_float" : "golem_walk";
        const scale = e.type === "spriggan" ? 0.54 : e.type === "wisp" ? 0.56 : 0.68;
        const hp = e.type === "golem" ? 3 : e.type === "wisp" ? 2 : 1;
        const sp = this.add.sprite(e.x, e.y, sheetKey, 0).setOrigin(0.5, e.type === "wisp" ? 0.5 : 1).setScale(scale).setDepth(16);
        sp.play(animKey);
        this.enemies.push({
          id: e.id,
          type: e.type,
          sprite: sp,
          x: e.x,
          y: e.y,
          vx: e.type === "golem" ? -55 : -85,
          baseY: e.y,
          patrolMinX: e.patrolMinX,
          patrolMaxX: e.patrolMaxX,
          floatAmp: e.floatAmp ?? 24,
          hp,
          alive: true,
          stunTimer: 0,
          hurtTimer: 0,
          phase: import_phaser3.default.Math.FloatBetween(0, Math.PI * 2)
        });
      }
      if (this.levelDef.exitGate) {
        const eg = this.levelDef.exitGate;
        const glow = this.add.image(eg.x, eg.y, "soft_glow").setScale(2.5).setTint(16309894).setBlendMode(import_phaser3.default.BlendModes.ADD).setDepth(11);
        this.add.image(eg.x, eg.y + 70, "shrine_lit").setOrigin(0.5, 1).setScale(0.6).setDepth(12);
        const label = this.add.text(eg.x, eg.y - 78, `${eg.label} [E]`, {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: "16px",
          fontStyle: "bold",
          color: "#ffefbc",
          backgroundColor: "#0b1826cc",
          padding: { x: 10, y: 5 }
        }).setOrigin(0.5).setDepth(18);
        this.exitGateSprite = { x: eg.x, y: eg.y, glow, label };
      }
      if (this.levelDef.hasBoss && this.levelDef.bossArena) {
        const ba = this.levelDef.bossArena;
        this.bossSprite = this.add.sprite(ba.bossX, ba.bossY + 6, "boss_idle_sheet", 0).setOrigin(0.5, 1).setScale(1.44).setDepth(17);
        this.bossSprite.play("boss_idle");
      }
    }
    buildPlayerAndMote() {
      this.scarfTrail = new ScarfTrail(this, this.px, this.py - 46, 17);
      this.tavi = this.add.sprite(this.px, this.py, "tavi_idle_sheet", 0).setOrigin(0.5, 1).setScale(0.64 * 0.84).setDepth(18);
      this.tavi.play("tavi_idle");
      this.currentAnim = "tavi_idle";
      this.attackSlashGfx = this.add.graphics().setDepth(21);
      this.threadGfx = this.add.graphics().setDepth(20);
      this.moteX = this.px - 44;
      this.moteY = this.py - 84;
      this.moteGlow = this.add.image(this.moteX, this.moteY, "soft_glow").setScale(1.1).setTint(7075814).setAlpha(0.55).setBlendMode(import_phaser3.default.BlendModes.ADD).setDepth(19);
      this.mote = this.add.sprite(this.moteX, this.moteY, "mote_fly_sheet", 0).setOrigin(0.5).setScale(0.29).setDepth(20);
      this.mote.play("mote_fly");
    }
    buildHud() {
      const { width } = this.scale;
      this.hudContainer = this.add.container(0, 0).setDepth(100);
      const leftPlate = this.add.rectangle(16, 16, 290, 86, 594719, 0.78).setOrigin(0, 0).setStrokeStyle(1.5, 5034946, 0.65);
      this.hudContainer.add(leftPlate);
      this.heartIcons = [];
      for (let i = 0; i < this.maxLives; i++) {
        const hg = this.add.graphics();
        this.drawHeart(hg, 38 + i * 32, 40, true);
        this.heartIcons.push(hg);
        this.hudContainer.add(hg);
      }
      const glimmerIcon = this.add.image(162, 40, "glimmer").setScale(0.11);
      this.glimmerText = this.add.text(182, 28, `${this.glimmers}`, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "20px",
        fontStyle: "bold",
        color: "#ffe596"
      });
      const seedIcon = this.add.image(236, 40, "echo_seed").setScale(0.11);
      this.seedText = this.add.text(254, 28, `${this.echoSeeds}/3`, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "20px",
        fontStyle: "bold",
        color: "#7ff7e5"
      });
      this.chapterText = this.add.text(28, 68, `Ch. ${this.levelId}: ${this.levelDef.name}`, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "15px",
        color: "#cde7e2"
      });
      this.hudContainer.add([glimmerIcon, this.glimmerText, seedIcon, this.seedText, this.chapterText]);
      const pauseBg = this.add.rectangle(width - 118, 38, 92, 36, 726564, 0.82).setStrokeStyle(1.5, 5034946, 0.7).setInteractive({ useHandCursor: true });
      const pauseTxt = this.add.text(width - 118, 38, "Pause", {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "16px",
        fontStyle: "bold",
        color: "#e6f5f2"
      }).setOrigin(0.5);
      pauseBg.on("pointerdown", () => {
        if (this.screenState === "playing") this.pauseGame();
      });
      const muteBg = this.add.rectangle(width - 42, 38, 44, 36, 726564, 0.82).setStrokeStyle(1.5, 15912820, 0.7).setInteractive({ useHandCursor: true });
      this.muteBtnText = this.add.text(width - 42, 38, audioSystem.getSettings().muted ? "Off" : "Snd", {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "14px",
        fontStyle: "bold",
        color: "#ffe6a3"
      }).setOrigin(0.5);
      muteBg.on("pointerdown", () => {
        const s = audioSystem.toggleMute();
        this.saveData.audio = s;
        persistSave(this.saveData).catch(() => {
        });
        this.muteBtnText.setText(s.muted ? "Off" : "Snd");
      });
      this.hudContainer.add([pauseBg, pauseTxt, muteBg, this.muteBtnText]);
      this.bossHudContainer = this.add.container(width / 2, 36).setVisible(false);
      const bossPlate = this.add.rectangle(0, 0, 420, 46, 1051678, 0.86).setStrokeStyle(2, 12810495, 0.85);
      const bossName = this.add.text(0, -11, "BRAMBLEBACK \u2022 Guardian of the Hushed Roots", {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "14px",
        fontStyle: "bold",
        color: "#f7d8ff"
      }).setOrigin(0.5);
      const bossBarBg = this.add.rectangle(0, 10, 360, 10, 2497080).setOrigin(0.5);
      this.bossHpFill = this.add.rectangle(-180, 10, 360, 10, 14640383).setOrigin(0, 0.5);
      this.bossHudContainer.add([bossPlate, bossName, bossBarBg, this.bossHpFill]);
      this.hudContainer.add(this.bossHudContainer);
      this.tutorialBanner = this.add.container(width / 2, 114).setVisible(false).setAlpha(0);
      const tutBg = this.add.rectangle(0, 0, 580, 58, 726822, 0.88).setStrokeStyle(1.5, 15912820, 0.8);
      this.tutorialTitle = this.add.text(0, -12, "", {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "17px",
        fontStyle: "bold",
        color: "#ffe69f"
      }).setOrigin(0.5);
      this.tutorialBody = this.add.text(0, 12, "", {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "14px",
        color: "#dbf2ee"
      }).setOrigin(0.5);
      this.tutorialBanner.add([tutBg, this.tutorialTitle, this.tutorialBody]);
      this.hudContainer.add(this.tutorialBanner);
      this.interactPrompt = this.add.text(0, 0, "[E] Interact", {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "15px",
        fontStyle: "bold",
        color: "#fff1bc",
        backgroundColor: "#0c1828dd",
        padding: { x: 8, y: 4 }
      }).setOrigin(0.5).setDepth(45).setVisible(false);
      this.hudContainer.setScrollFactor(0, 0, true);
    }
    drawHeart(g, cx, cy, full) {
      g.clear();
      const fill = full ? 15883128 : 2503236;
      const stroke = full ? 16761550 : 4938867;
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
    refreshHud() {
      for (let i = 0; i < this.heartIcons.length; i++) {
        this.drawHeart(this.heartIcons[i], 38 + i * 32, 40, i < this.lives);
      }
      this.glimmerText.setText(`${this.glimmers}`);
      this.seedText.setText(`${this.echoSeeds}/3`);
      if (this.bossActive && !this.bossDefeated) {
        this.bossHudContainer.setVisible(true);
        this.bossHpFill.width = Math.max(0, 360 * this.bossHp / this.bossMaxHp);
      } else {
        this.bossHudContainer.setVisible(false);
      }
    }
    showTutorialBanner(title, body, duration = 4.2) {
      this.tutorialTitle.setText(title);
      this.tutorialBody.setText(body);
      this.tutorialBanner.setVisible(true).setAlpha(1);
      this.tutorialTimer = duration;
    }
    bindInputs() {
      const kb = this.input.keyboard;
      if (!kb) return;
      this.keys = {
        a: kb.addKey(import_phaser3.default.Input.Keyboard.KeyCodes.A),
        d: kb.addKey(import_phaser3.default.Input.Keyboard.KeyCodes.D),
        s: kb.addKey(import_phaser3.default.Input.Keyboard.KeyCodes.S),
        w: kb.addKey(import_phaser3.default.Input.Keyboard.KeyCodes.W),
        left: kb.addKey(import_phaser3.default.Input.Keyboard.KeyCodes.LEFT),
        right: kb.addKey(import_phaser3.default.Input.Keyboard.KeyCodes.RIGHT),
        down: kb.addKey(import_phaser3.default.Input.Keyboard.KeyCodes.DOWN),
        up: kb.addKey(import_phaser3.default.Input.Keyboard.KeyCodes.UP),
        space: kb.addKey(import_phaser3.default.Input.Keyboard.KeyCodes.SPACE),
        j: kb.addKey(import_phaser3.default.Input.Keyboard.KeyCodes.J),
        k: kb.addKey(import_phaser3.default.Input.Keyboard.KeyCodes.K),
        e: kb.addKey(import_phaser3.default.Input.Keyboard.KeyCodes.E),
        p: kb.addKey(import_phaser3.default.Input.Keyboard.KeyCodes.P),
        esc: kb.addKey(import_phaser3.default.Input.Keyboard.KeyCodes.ESC),
        m: kb.addKey(import_phaser3.default.Input.Keyboard.KeyCodes.M)
      };
    }
    update(_time, delta) {
      const dt = Math.min(0.033, delta / 1e3);
      this.stepSimulation(dt);
    }
    stepSimulation(dt) {
      this.elapsed += dt;
      const pad = pollHardwareGamepad();
      const pauseDown = Boolean(this.keys?.p.isDown || this.keys?.esc.isDown || pad.pauseJust);
      const pauseJust = pauseDown && !this.prevPauseDown;
      this.prevPauseDown = pauseDown;
      if (pauseJust) {
        if (this.screenState === "playing") this.pauseGame();
        else if (this.screenState === "paused") this.resumeGame();
      }
      if (this.keys && import_phaser3.default.Input.Keyboard.JustDown(this.keys.m)) {
        const s = audioSystem.toggleMute();
        this.saveData.audio = s;
        persistSave(this.saveData).catch(() => {
        });
        this.muteBtnText.setText(s.muted ? "Off" : "Snd");
      }
      if (this.screenState !== "playing") {
        this.syncWindowGame();
        return;
      }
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
    updatePlatforms(dt) {
      for (const p of this.platforms) {
        const oldX = p.x;
        const oldY = p.y;
        if (p.kind === "moving") {
          p.phase += dt * p.moveSpeed;
          const s = 0.5 - 0.5 * Math.cos(p.phase);
          p.x = p.baseX + p.moveDx * s;
          p.y = p.baseY + p.moveDy * s;
        } else if (p.kind === "falling") {
          if (p.fallState === "shaking") {
            p.fallTimer -= dt;
            p.x = p.baseX + Math.sin(this.elapsed * 45) * 3;
            if (p.fallTimer <= 0) {
              p.fallState = "fallen";
              p.fallTimer = 2.6;
            }
          } else if (p.fallState === "fallen") {
            p.y += 540 * dt;
            p.fallTimer -= dt;
            if (p.fallTimer <= 0) {
              p.fallState = "idle";
              p.x = p.baseX;
              p.y = p.baseY;
            }
          }
        }
        p.dx = p.x - oldX;
        p.dy = p.y - oldY;
        if (p.kind === "gate") {
          p.sprite.setPosition(p.x + p.w / 2, p.y + p.h / 2);
          p.sprite.setVisible(!p.open);
        } else {
          p.sprite.setPosition(p.x, p.y - 4);
          p.sprite.setAlpha(p.fallState === "fallen" ? 0.35 : 1);
        }
      }
    }
    updateVines(dt) {
      for (const v of this.vines) {
        if (this.attachedVine !== v) {
          const gravAcc = -(9.8 / (v.length / 120)) * Math.sin(v.angle);
          v.angVel = (v.angVel + gravAcc * dt) * 0.992;
          v.angle += v.angVel * dt;
        }
        const endX = v.x + Math.sin(v.angle) * v.length;
        const endY = v.y + Math.cos(v.angle) * v.length;
        v.gfx.clear();
        v.gfx.lineStyle(8, 2513978, 1);
        v.gfx.beginPath();
        v.gfx.moveTo(v.x, v.y);
        v.gfx.lineTo(endX, endY);
        v.gfx.strokePath();
        v.gfx.lineStyle(3, 6809764, 0.85);
        v.gfx.beginPath();
        v.gfx.moveTo(v.x, v.y);
        v.gfx.lineTo(endX, endY);
        v.gfx.strokePath();
        v.gfx.fillStyle(10420165, 0.95);
        v.gfx.fillCircle(endX, endY, 7);
      }
    }
    updatePlayer(dt, pad) {
      const moveLeft = Boolean(this.keys?.a.isDown || this.keys?.left.isDown || pad.moveX < -0.2);
      const moveRight = Boolean(this.keys?.d.isDown || this.keys?.right.isDown || pad.moveX > 0.2);
      const dir = (moveRight ? 1 : 0) - (moveLeft ? 1 : 0);
      const downHeld = Boolean(this.keys?.s.isDown || this.keys?.down.isDown || pad.down);
      const jumpDown = Boolean(this.keys?.space.isDown || this.keys?.w.isDown || this.keys?.up.isDown || pad.jumpHeld);
      const jumpJust = jumpDown && !this.prevJumpDown || pad.jumpJust;
      this.prevJumpDown = jumpDown;
      const strikeDown = Boolean(this.keys?.j.isDown || pad.strikeJust);
      const strikeJust = strikeDown && !this.prevStrikeDown || pad.strikeJust;
      this.prevStrikeDown = strikeDown;
      const threadDown = Boolean(this.keys?.k.isDown || pad.threadJust);
      const threadJust = threadDown && !this.prevThreadDown || pad.threadJust;
      this.prevThreadDown = threadDown;
      const interactDown = Boolean(this.keys?.e.isDown || pad.interactJust);
      const interactJust = interactDown && !this.prevInteractDown || pad.interactJust;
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
      if (threadJust) {
        if (this.grappleAnchor) {
          this.releaseGrapple(true);
        } else {
          this.tryStartEchoThread();
        }
      }
      if (this.grappleAnchor) {
        const a = this.grappleAnchor;
        this.grappleAngVel += (-14.5 * Math.sin(this.grappleAngle) + dir * 7.2) * dt;
        this.grappleAngVel *= 0.992;
        this.grappleAngle = import_phaser3.default.Math.Clamp(this.grappleAngle + this.grappleAngVel * dt, -1.35, 1.35);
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
      if (this.attachedVine) {
        const v = this.attachedVine;
        v.angVel += (-12.5 * Math.sin(v.angle) + dir * 6.5) * dt;
        v.angVel *= 0.992;
        v.angle = import_phaser3.default.Math.Clamp(v.angle + v.angVel * dt, -1.3, 1.3);
        this.px = v.x + Math.sin(v.angle) * v.length;
        this.py = v.y + Math.cos(v.angle) * v.length + 38;
        this.pvx = Math.cos(v.angle) * v.angVel * v.length;
        this.pvy = -Math.sin(v.angle) * v.angVel * v.length;
        if (dir !== 0) this.facing = dir;
        if (jumpJust) {
          this.attachedVine = null;
          this.vineLatchCooldown = 0.35;
          this.pvx = import_phaser3.default.Math.Clamp(this.pvx * 1.15 + dir * 160, -420, 420);
          this.pvy = -530;
          this.canDoubleJump = true;
          this.jumpBufferTimer = 0;
          audioSystem.playSfx("sfx_jump");
        }
        this.syncTaviVisuals(dt);
        return;
      }
      if (strikeJust && this.attackCooldown <= 0 && !this.groundPounding) {
        this.attackTimer = 0.34;
        this.attackCooldown = 0.4;
        this.attackHitIds.clear();
        audioSystem.playSfx("sfx_strike");
        if (!this.grounded && this.pvy > 0) {
          this.pvy *= 0.45;
        }
      }
      if (downHeld && !this.grounded && !this.groundPounding && this.hurtStunTimer <= 0) {
        this.groundPounding = true;
        this.groundPoundHover = 0.08;
        this.gliding = false;
        this.pvx *= 0.25;
        this.pvy = 0;
        audioSystem.playSfx("sfx_strike", 0.7, 0.75);
      }
      if (this.hurtStunTimer <= 0 && !this.groundPounding) {
        const maxSpeed = this.gliding ? 355 : 325;
        if (dir !== 0) {
          this.facing = dir;
          const turning = dir * this.pvx < 0;
          const accel = this.grounded ? turning ? 3400 : 2400 : 1800;
          this.pvx = import_phaser3.default.Math.Clamp(this.pvx + dir * accel * dt, -maxSpeed, maxSpeed);
        } else {
          const decel = this.grounded ? 2200 : 750;
          if (Math.abs(this.pvx) <= decel * dt) this.pvx = 0;
          else this.pvx -= Math.sign(this.pvx) * decel * dt;
        }
      }
      if (this.jumpBufferTimer > 0 && this.hurtStunTimer <= 0) {
        if (this.coyoteTimer > 0 || this.grounded) {
          this.pvy = -575;
          this.grounded = false;
          this.coyoteTimer = 0;
          this.jumpBufferTimer = 0;
          this.groundPounding = false;
          audioSystem.playSfx("sfx_jump");
          this.spawnBurst(this.px, this.py, 10418150, 7);
        } else if (this.canDoubleJump) {
          this.pvy = -530;
          this.canDoubleJump = false;
          this.jumpBufferTimer = 0;
          this.groundPounding = false;
          this.gliding = false;
          audioSystem.playSfx("sfx_double_jump");
          this.spawnBurst(this.px, this.py - 10, 6485503, 10);
        }
      }
      if (!jumpDown && this.pvy < -170 && !this.groundPounding) {
        this.pvy *= Math.pow(0.06, dt);
      }
      if (!this.grounded && !this.groundPounding && jumpDown && this.pvy > 25) {
        this.gliding = true;
      } else {
        this.gliding = false;
      }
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
      for (const c of this.levelDef.currents) {
        if (this.px >= c.x && this.px <= c.x + c.w && this.py - 30 >= c.y && this.py - 30 <= c.y + c.h) {
          this.pvx += c.pushX * dt * 4;
          this.pvy += c.pushY * dt * 6;
          this.pvy = Math.max(this.pvy, -460);
        }
      }
      const prevY = this.py;
      this.px += this.pvx * dt;
      this.resolveHorizontalCollisions();
      this.py += this.pvy * dt;
      const wasGrounded = this.grounded;
      this.grounded = false;
      this.resolveVerticalCollisions(prevY);
      let minX = 24;
      let maxX = this.levelDef.worldWidth - 24;
      if (this.bossActive && !this.bossDefeated && this.levelDef.bossArena) {
        minX = this.levelDef.bossArena.leftWallX + 24;
        maxX = this.levelDef.bossArena.rightWallX - 24;
      }
      this.px = import_phaser3.default.Math.Clamp(this.px, minX, maxX);
      if (this.grounded) {
        this.groundedFrames++;
        this.coyoteTimer = 0.13;
        this.canDoubleJump = true;
        if (!wasGrounded) {
          if (this.groundPounding) {
            this.onGroundPoundImpact();
          } else if (this.pvy >= 0) {
            audioSystem.playSfx("sfx_land", 0.65);
          }
        }
        this.groundPounding = false;
      } else {
        this.groundedFrames = 0;
      }
      if (!this.grounded && this.vineLatchCooldown <= 0 && !this.groundPounding) {
        for (const v of this.vines) {
          const endX = v.x + Math.sin(v.angle) * v.length;
          const endY = v.y + Math.cos(v.angle) * v.length;
          if (import_phaser3.default.Math.Distance.Between(this.px, this.py - 36, endX, endY) < 46) {
            this.attachedVine = v;
            v.angVel += this.pvx * 45e-4;
            this.gliding = false;
            audioSystem.playSfx("sfx_echo_thread", 0.5, 1.2);
            break;
          }
        }
      }
      for (const b of this.bounces) {
        if (Math.abs(this.px - b.x) < 48 && Math.abs(this.py - (b.y - 26)) < 34 && this.pvy >= -40) {
          this.pvy = -b.power;
          this.grounded = false;
          this.canDoubleJump = true;
          this.groundPounding = false;
          audioSystem.playSfx("sfx_bounce");
          this.tweens.add({
            targets: b.sprite,
            scaleY: 0.16,
            scaleX: 0.29,
            duration: 85,
            yoyo: true,
            ease: "Quad.easeOut"
          });
          this.spawnBurst(b.x, b.y - 28, 6879199, 10);
        }
      }
      if (this.attackTimer > 0) {
        this.attackTimer -= dt;
        this.processAttackHits();
      }
      this.updateInteractions(interactJust);
      if (this.py > this.levelDef.worldHeight + 80) {
        this.damagePlayer(1, true);
      }
      this.syncTaviVisuals(dt);
    }
    resolveHorizontalCollisions() {
      for (const p of this.platforms) {
        if (p.kind === "gate" && !p.open) {
          if (this.px + this.pHalfW > p.x && this.px - this.pHalfW < p.x + p.w && this.py > p.y + 4 && this.py - this.pHeight < p.y + p.h) {
            if (this.pvx > 0) this.px = p.x - this.pHalfW;
            else if (this.pvx < 0) this.px = p.x + p.w + this.pHalfW;
            this.pvx = 0;
          }
        }
      }
    }
    resolveVerticalCollisions(prevY) {
      for (const p of this.platforms) {
        if (p.kind === "gate" || p.fallState === "fallen") continue;
        if (this.px + this.pHalfW > p.x + 2 && this.px - this.pHalfW < p.x + p.w - 2) {
          if (this.pvy >= 0 && prevY <= p.y + 16 && this.py >= p.y) {
            this.py = p.y;
            this.pvy = 0;
            this.grounded = true;
            if (p.kind === "moving") {
              this.px += p.dx;
              this.py += p.dy;
            } else if (p.kind === "falling" && p.fallState === "idle") {
              p.fallState = "shaking";
              p.fallTimer = 0.65;
            }
          }
        }
      }
      for (const f of this.fragiles) {
        if (f.broken) continue;
        if (this.px + this.pHalfW > f.x && this.px - this.pHalfW < f.x + f.w) {
          if (this.pvy >= 0 && prevY <= f.y + 16 && this.py >= f.y) {
            if (this.groundPounding) {
              f.broken = true;
              f.sprite.setVisible(false);
              audioSystem.playSfx("sfx_ground_pound");
              this.spawnBurst(f.x + f.w / 2, f.y + f.h / 2, 16762980, 18);
              this.cameras.main.shake(150, 8e-3);
            } else {
              this.py = f.y;
              this.pvy = 0;
              this.grounded = true;
            }
          }
        }
      }
    }
    onGroundPoundImpact() {
      audioSystem.playSfx("sfx_ground_pound");
      this.cameras.main.shake(140, 7e-3);
      this.spawnBurst(this.px, this.py, 6157024, 18);
      const ring = this.add.circle(this.px, this.py - 6, 16, 6157024, 0).setStrokeStyle(4, 8255464, 0.95).setDepth(22);
      this.tweens.add({
        targets: ring,
        scaleX: 7,
        scaleY: 2.2,
        alpha: 0,
        duration: 320,
        onComplete: () => ring.destroy()
      });
      for (const e of this.enemies) {
        if (!e.alive) continue;
        if (import_phaser3.default.Math.Distance.Between(this.px, this.py - 20, e.x, e.y - 20) < 135) {
          this.damageEnemy(e, 2);
        }
      }
      for (const pl of this.plates) {
        if (Math.abs(this.px - pl.x) < 62 && Math.abs(this.py - pl.y) < 36) {
          this.activatePlate(pl);
        }
      }
      if (this.bossActive && !this.bossDefeated && this.bossSprite) {
        const dist = import_phaser3.default.Math.Distance.Between(this.px, this.py, this.bossSprite.x, this.bossSprite.y - 60);
        if (dist < 175) {
          this.damageBoss(1);
        }
      }
    }
    activatePlate(pl) {
      if (pl.bossNode) {
        if (pl.cooldown > 0 || !this.bossActive || this.bossDefeated) return;
        pl.cooldown = 7.5;
        pl.glow.setTint(16777215);
        audioSystem.playSfx("sfx_shrine", 1.1);
        if (this.bossSprite) {
          const beam = this.add.graphics().setDepth(24);
          beam.lineStyle(8, 8321e3, 0.95);
          beam.beginPath();
          beam.moveTo(pl.x, pl.y - 16);
          beam.lineTo(this.bossSprite.x, this.bossSprite.y - 110);
          beam.strokePath();
          this.tweens.add({ targets: beam, alpha: 0, duration: 420, onComplete: () => beam.destroy() });
          this.bossState = "stunned";
          this.bossStunTimer = 3.2;
          this.damageBoss(2);
          this.showTutorialBanner("Resonance Surge!", "Brambleback is stunned \u2014 Strike now!", 2.2);
        }
        return;
      }
      if (pl.pressed) return;
      pl.pressed = true;
      pl.sprite.setTint(8978414);
      audioSystem.playSfx("sfx_shrine");
      if (pl.targetGateId) {
        this.openGate(pl.targetGateId);
      }
    }
    openGate(gateId) {
      for (const p of this.platforms) {
        if (p.kind === "gate" && p.gateId === gateId && !p.open) {
          p.open = true;
          this.spawnBurst(p.x + p.w / 2, p.y + p.h / 2, 7075814, 20);
          this.cameras.main.shake(100, 4e-3);
        }
      }
    }
    tryStartEchoThread() {
      let best = null;
      let bestDist = 275;
      for (const a of this.anchors) {
        const d = import_phaser3.default.Math.Distance.Between(this.px, this.py - 40, a.x, a.y);
        if (d < bestDist) {
          bestDist = d;
          best = a;
        }
      }
      if (!best) return;
      audioSystem.playSfx("sfx_echo_thread");
      if (best.kind === "pull") {
        best.activated = true;
        best.glow.setTint(10420165);
        const beam = this.add.graphics().setDepth(23);
        beam.lineStyle(5, 6488048, 0.95);
        beam.beginPath();
        beam.moveTo(this.px, this.py - 44);
        beam.lineTo(best.x, best.y);
        beam.strokePath();
        this.tweens.add({ targets: beam, alpha: 0, duration: 360, onComplete: () => beam.destroy() });
        if (best.targetGateId) {
          this.openGate(best.targetGateId);
        }
        this.spawnBurst(best.x, best.y, 16174955, 14);
        return;
      }
      this.grappleAnchor = best;
      const dx = this.px - best.x;
      const dy = this.py - 36 - best.y;
      this.grappleLen = import_phaser3.default.Math.Clamp(Math.hypot(dx, dy), 115, 220);
      this.grappleAngle = import_phaser3.default.Math.Clamp(Math.atan2(dx, Math.max(30, dy)), -1.15, 1.15);
      this.grappleAngVel = import_phaser3.default.Math.Clamp(this.pvx / this.grappleLen, -2.5, 2.5) + this.facing * 0.8;
      this.canDoubleJump = true;
      this.gliding = false;
      this.groundPounding = false;
    }
    releaseGrapple(boost) {
      this.grappleAnchor = null;
      this.threadGfx.clear();
      if (boost) {
        this.pvy = Math.min(this.pvy, -460);
        this.pvx = import_phaser3.default.Math.Clamp(this.pvx * 1.15 + this.facing * 120, -440, 440);
        this.canDoubleJump = true;
        audioSystem.playSfx("sfx_jump", 0.9, 1.15);
      }
    }
    drawEchoThread(x1, y1, x2, y2) {
      this.threadGfx.clear();
      this.threadGfx.lineStyle(8, 4124888, 0.28);
      this.threadGfx.beginPath();
      this.threadGfx.moveTo(x1, y1);
      this.threadGfx.lineTo(x2, y2);
      this.threadGfx.strokePath();
      this.threadGfx.lineStyle(3, 12124150, 0.95);
      this.threadGfx.beginPath();
      this.threadGfx.moveTo(x1, y1);
      this.threadGfx.lineTo(x2, y2);
      this.threadGfx.strokePath();
    }
    processAttackHits() {
      const reachX = this.px + this.facing * 46;
      const reachY = this.py - 38;
      for (const e of this.enemies) {
        if (!e.alive || this.attackHitIds.has(e.id)) continue;
        const ey = e.type === "wisp" ? e.y : e.y - 36;
        if (import_phaser3.default.Math.Distance.Between(reachX, reachY, e.x, ey) < 68) {
          this.attackHitIds.add(e.id);
          this.damageEnemy(e, 1);
          if (!this.grounded) {
            this.pvy = -340;
          }
        }
      }
      for (const a of this.anchors) {
        if (a.kind === "pull" && !a.activated && import_phaser3.default.Math.Distance.Between(reachX, reachY, a.x, a.y) < 70) {
          a.activated = true;
          if (a.targetGateId) this.openGate(a.targetGateId);
          this.spawnBurst(a.x, a.y, 16174955, 12);
        }
      }
      if (this.bossActive && !this.bossDefeated && this.bossSprite && !this.attackHitIds.has("boss")) {
        const bx = this.bossSprite.x;
        const by = this.bossSprite.y - 95;
        if (Math.abs(reachX - bx) < 130 && Math.abs(reachY - by) < 130) {
          this.attackHitIds.add("boss");
          this.damageBoss(this.bossState === "stunned" ? 2 : 1);
          if (!this.grounded) {
            this.pvy = -400;
            this.canDoubleJump = true;
          }
        }
      }
    }
    damageEnemy(e, dmg) {
      e.hp -= dmg;
      e.hurtTimer = 0.2;
      e.stunTimer = 0.45;
      e.sprite.setTint(16777215).setTintMode(import_phaser3.default.TintModes.FILL);
      this.spawnBurst(e.x, e.type === "wisp" ? e.y : e.y - 36, 16770700, 10);
      if (e.hp <= 0) {
        e.alive = false;
        this.score += 50;
        this.glimmers += 2;
        audioSystem.playSfx("sfx_glimmer", 0.85, 0.85);
        this.spawnBurst(e.x, e.type === "wisp" ? e.y : e.y - 36, 6025948, 16);
        this.tweens.add({
          targets: e.sprite,
          alpha: 0,
          scaleX: 0.05,
          scaleY: 0.05,
          duration: 240,
          onComplete: () => e.sprite.destroy()
        });
      }
    }
    updateEnemies(dt) {
      for (const e of this.enemies) {
        if (!e.alive) continue;
        if (e.hurtTimer > 0) {
          e.hurtTimer -= dt;
          if (e.hurtTimer <= 0) {
            e.sprite.clearTint().setTintMode(import_phaser3.default.TintModes.MULTIPLY);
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
        if (e.type === "wisp") {
          e.y = e.baseY + Math.sin(e.phase) * e.floatAmp;
        }
        e.sprite.setPosition(e.x, e.y);
        e.sprite.setFlipX(e.vx > 0);
        const ey = e.type === "wisp" ? e.y : e.y - 32;
        if (import_phaser3.default.Math.Distance.Between(this.px, this.py - 36, e.x, ey) < 42) {
          this.damagePlayer(1, false, e.x);
        }
      }
    }
    updateBoss(dt) {
      if (!this.levelDef.hasBoss || !this.levelDef.bossArena || !this.bossSprite) return;
      const ba = this.levelDef.bossArena;
      if (!this.bossActive && !this.bossDefeated && this.px >= ba.triggerX) {
        this.bossActive = true;
        audioSystem.playBgm("bgm_boss");
        this.showTutorialBanner("Brambleback Awakens!", "Strike directly or Ground Pound the Resonance Plates to stun!", 3.6);
      }
      if (this.bossHurtFlash > 0) {
        this.bossHurtFlash -= dt;
        if (this.bossHurtFlash <= 0 && this.bossSprite) {
          this.bossSprite.clearTint().setTintMode(import_phaser3.default.TintModes.MULTIPLY);
        }
      }
      for (let i = this.bossShockwaves.length - 1; i >= 0; i--) {
        const sw = this.bossShockwaves[i];
        sw.x += sw.dir * sw.speed * dt;
        sw.life -= dt;
        sw.gfx.clear();
        sw.gfx.fillStyle(14248959, 0.78);
        sw.gfx.fillEllipse(sw.x, sw.y - 14, 34, 42);
        sw.gfx.fillStyle(16771996, 0.9);
        sw.gfx.fillEllipse(sw.x, sw.y - 12, 16, 24);
        if (Math.abs(this.px - sw.x) < 26 && this.py > sw.y - 36) {
          this.damagePlayer(1, false, sw.x);
        }
        if (sw.life <= 0 || sw.x < ba.leftWallX || sw.x > ba.rightWallX) {
          sw.gfx.destroy();
          this.bossShockwaves.splice(i, 1);
        }
      }
      for (let i = this.bossTelegraphs.length - 1; i >= 0; i--) {
        const t = this.bossTelegraphs[i];
        t.gfx.clear();
        if (t.timer > 0) {
          t.timer -= dt;
          const pct = 1 - t.timer / t.maxTimer;
          t.gfx.fillStyle(13716223, 0.25 + 0.35 * pct);
          t.gfx.fillEllipse(t.x, t.y - 4, t.w * (0.4 + 0.6 * pct), 16);
          t.gfx.lineStyle(2, 16752375, 0.85);
          t.gfx.strokeEllipse(t.x, t.y - 4, t.w, 16);
          if (t.kind === "debris" && t.debrisY !== void 0) {
            t.debrisY += (t.y - t.debrisY) * Math.min(1, dt * 3.5);
            t.gfx.fillStyle(5391966, 0.95);
            t.gfx.fillCircle(t.x, t.debrisY, 22);
            t.gfx.lineStyle(2, 16765557, 0.9);
            t.gfx.strokeCircle(t.x, t.debrisY, 22);
          }
          if (t.timer <= 0) {
            t.activeHazardTimer = 1.1;
            if (t.kind === "thorn") {
              t.thornSprite = this.add.image(t.x, t.y + 6, "thorn_hazard").setOrigin(0.5, 1).setScale(0.28).setDepth(16);
              audioSystem.playSfx("sfx_boss_slam", 0.55, 1.35);
            } else {
              audioSystem.playSfx("sfx_ground_pound", 0.65, 0.9);
              this.spawnBurst(t.x, t.y - 12, 16762980, 10);
              if (Math.abs(this.px - t.x) < 42 && Math.abs(this.py - t.y) < 55) {
                this.damagePlayer(1, false, t.x);
              }
            }
          }
        } else {
          t.activeHazardTimer -= dt;
          if (t.kind === "thorn" && Math.abs(this.px - t.x) < 34 && this.py > t.y - 48) {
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
      this.bossSprite.setFlipX(this.px > this.bossSprite.x);
      const phase = this.bossHp <= 3 ? 3 : this.bossHp <= 6 ? 2 : 1;
      if (this.bossState === "stunned") {
        this.bossStunTimer -= dt;
        this.bossSprite.setAlpha(0.78 + 0.2 * Math.sin(this.elapsed * 16));
        if (this.bossStunTimer <= 0) {
          this.bossSprite.setAlpha(1);
          this.bossState = "idle";
          this.bossTimer = 0.8;
          this.bossSprite.play("boss_idle", true);
        }
        return;
      }
      this.bossTimer -= dt;
      if (this.bossState === "idle" && this.bossTimer <= 0) {
        const roll = Math.random();
        if (roll < 0.48) {
          this.bossState = "telegraph_slam";
          this.bossTimer = 0.85;
          this.bossSprite.play("boss_telegraph", true);
        } else if (roll < 0.84 || phase === 1) {
          this.bossState = "telegraph_thorns";
          this.bossTimer = 1.1;
          this.spawnBossThorns(phase);
        } else {
          this.bossState = "debris";
          this.bossTimer = 1.2;
          this.spawnBossDebris(phase);
        }
      } else if (this.bossState === "telegraph_slam" && this.bossTimer <= 0) {
        this.bossState = "slam";
        this.bossTimer = 0.7;
        this.bossSprite.play("boss_slam_hit", true);
        audioSystem.playSfx("sfx_boss_slam");
        this.cameras.main.shake(220, 0.011);
        this.spawnBossShockwave(this.bossSprite.x - 40, ba.floorY, -1, 310 + phase * 40);
        this.spawnBossShockwave(this.bossSprite.x + 40, ba.floorY, 1, 310 + phase * 40);
      } else if ((this.bossState === "slam" || this.bossState === "telegraph_thorns" || this.bossState === "debris") && this.bossTimer <= 0) {
        this.bossState = "idle";
        this.bossTimer = Math.max(0.75, 1.6 - phase * 0.25);
        this.bossSprite.play("boss_idle", true);
      }
      if (Math.abs(this.px - this.bossSprite.x) < 62 && this.py > this.bossSprite.y - 165) {
        this.damagePlayer(1, false, this.bossSprite.x);
      }
    }
    spawnBossShockwave(x, y, dir, speed) {
      const gfx = this.add.graphics().setDepth(21);
      this.bossShockwaves.push({ x, y, dir, speed, life: 2.8, gfx });
    }
    spawnBossThorns(phase) {
      if (!this.levelDef.bossArena) return;
      const ba = this.levelDef.bossArena;
      const count = 2 + phase;
      for (let i = 0; i < count; i++) {
        const tx = i === 0 ? import_phaser3.default.Math.Clamp(this.px, ba.leftWallX + 70, ba.rightWallX - 70) : import_phaser3.default.Math.Between(ba.leftWallX + 80, ba.rightWallX - 90);
        this.bossTelegraphs.push({
          x: tx,
          y: ba.floorY,
          w: 76,
          timer: 0.95,
          maxTimer: 0.95,
          activeHazardTimer: 0,
          kind: "thorn",
          gfx: this.add.graphics().setDepth(15)
        });
      }
    }
    spawnBossDebris(phase) {
      if (!this.levelDef.bossArena) return;
      const ba = this.levelDef.bossArena;
      const count = 3 + phase;
      for (let i = 0; i < count; i++) {
        const dx = import_phaser3.default.Math.Between(ba.leftWallX + 70, ba.rightWallX - 70);
        this.bossTelegraphs.push({
          x: dx,
          y: ba.floorY,
          w: 64,
          timer: 1.05 + i * 0.15,
          maxTimer: 1.05 + i * 0.15,
          activeHazardTimer: 0,
          kind: "debris",
          debrisY: 180,
          gfx: this.add.graphics().setDepth(17)
        });
      }
    }
    damageBoss(dmg) {
      if (this.bossDefeated || !this.bossSprite) return;
      this.bossHp = Math.max(0, this.bossHp - dmg);
      this.bossHurtFlash = 0.22;
      this.bossSprite.setTint(16777215).setTintMode(import_phaser3.default.TintModes.FILL);
      audioSystem.playSfx("sfx_ground_pound", 0.9, 1.15);
      this.spawnBurst(this.bossSprite.x, this.bossSprite.y - 110, 16770196, 18);
      if (this.bossHp <= 0) {
        this.defeatBoss();
      }
    }
    defeatBoss() {
      this.bossDefeated = true;
      this.bossState = "defeated";
      this.score += 500;
      audioSystem.playSfx("sfx_victory");
      this.cameras.main.shake(320, 0.012);
      for (const s of this.bossShockwaves) s.gfx.destroy();
      this.bossShockwaves = [];
      for (const t of this.bossTelegraphs) {
        t.thornSprite?.destroy();
        t.gfx.destroy();
      }
      this.bossTelegraphs = [];
      if (this.bossSprite) {
        this.spawnBurst(this.bossSprite.x, this.bossSprite.y - 120, 7536624, 32);
        this.tweens.add({
          targets: this.bossSprite,
          alpha: 0,
          y: this.bossSprite.y + 40,
          duration: 1100,
          ease: "Quad.easeIn",
          onComplete: () => {
            this.bossSprite?.destroy();
            this.bossSprite = null;
          }
        });
      }
      const ba = this.levelDef.bossArena;
      const cx = (ba.leftWallX + ba.rightWallX) / 2;
      const cy = ba.floorY - 125;
      const glow = this.add.image(cx, cy, "soft_glow").setScale(2.8).setTint(16771722).setBlendMode(import_phaser3.default.BlendModes.ADD).setDepth(16);
      const sp = this.add.image(cx, cy - 120, "dawn_chime").setScale(0.28).setDepth(18);
      this.tweens.add({ targets: sp, y: cy, duration: 950, ease: "Bounce.easeOut" });
      this.dawnChimeObj = { x: cx, y: cy, sprite: sp, glow, collected: false };
      this.showTutorialBanner("The Dawn Chime Appears!", "Approach the Dawn Chime and press E (or touch it) to restore harmony!", 5);
    }
    damagePlayer(amount, fromPit, sourceX) {
      if (this.invulnTimer > 0 && !fromPit) return;
      this.lives = Math.max(0, this.lives - amount);
      audioSystem.playSfx("sfx_hurt");
      this.cameras.main.shake(150, 8e-3);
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
        const knockDir = sourceX !== void 0 ? Math.sign(this.px - sourceX) || -this.facing : -this.facing;
        this.pvx = knockDir * 240;
        this.pvy = -340;
      }
    }
    updateMote(dt) {
      let targetX = this.px - this.facing * 42;
      let targetY = this.py - 84 + Math.sin(this.elapsed * 3.4) * 9;
      for (const c of this.collectibles) {
        if (!c.collected && c.type === "echo_seed") {
          const d = import_phaser3.default.Math.Distance.Between(this.px, this.py, c.x, c.y);
          if (d < 340) {
            targetX = import_phaser3.default.Math.Linear(this.px, c.x, 0.42);
            targetY = import_phaser3.default.Math.Linear(this.py - 60, c.y, 0.42);
            break;
          }
        }
      }
      this.moteX += (targetX - this.moteX) * Math.min(1, dt * 6.5);
      this.moteY += (targetY - this.moteY) * Math.min(1, dt * 6.5);
      this.mote.setPosition(this.moteX, this.moteY);
      this.mote.setFlipX(this.px < this.moteX - 10 ? true : this.px > this.moteX + 10 ? false : this.facing < 0);
      this.moteGlow.setPosition(this.moteX, this.moteY);
      this.moteGlow.setScale(1 + 0.14 * Math.sin(this.elapsed * 4.5));
    }
    updateCollectiblesAndWorld(dt) {
      for (const c of this.collectibles) {
        if (c.collected) continue;
        c.phase += dt * 3.2;
        c.y = c.baseY + Math.sin(c.phase) * 6;
        c.sprite.setPosition(c.x, c.y);
        c.glow.setPosition(c.x, c.y);
        if (import_phaser3.default.Math.Distance.Between(this.px, this.py - 36, c.x, c.y) < 42) {
          c.collected = true;
          c.sprite.destroy();
          c.glow.destroy();
          if (c.type === "glimmer") {
            this.glimmers += 1;
            this.score += 10;
            audioSystem.playSfx("sfx_glimmer", 0.85, 0.96 + this.glimmers % 5 * 0.05);
            this.spawnBurst(c.x, c.y, 16770688, 10);
          } else {
            this.echoSeeds += 1;
            this.score += 150;
            audioSystem.playSfx("sfx_echo_seed");
            this.spawnBurst(c.x, c.y, 6488048, 22);
            if (!this.saveData.echoSeedsCollected.includes(c.id)) {
              this.saveData.echoSeedsCollected.push(c.id);
              persistSave(this.saveData).catch(() => {
              });
            }
            this.showTutorialBanner("Echo Seed Discovered!", `Secret restored (${this.echoSeeds}/3 in this chapter)`, 2.5);
          }
        }
      }
      for (const h of this.levelDef.hazards) {
        if (this.px + 12 > h.x + 8 && this.px - 12 < h.x + h.w - 8 && this.py > h.y - h.h + 8 && this.py - 50 < h.y) {
          this.damagePlayer(1, false, h.x + h.w / 2);
        }
      }
      for (const cp of this.checkpoints) {
        if (!cp.lit && import_phaser3.default.Math.Distance.Between(this.px, this.py, cp.x, cp.y) < 62) {
          cp.lit = true;
          cp.sprite.setTexture("shrine_lit");
          cp.glow.setAlpha(0.75);
          this.checkpointPos = { x: cp.x, y: cp.y };
          audioSystem.playSfx("sfx_shrine");
          this.spawnBurst(cp.x, cp.y - 45, 6291432, 16);
        }
      }
      for (const pl of this.plates) {
        if (pl.cooldown > 0) {
          pl.cooldown -= dt;
          if (pl.cooldown <= 0) {
            pl.glow.setTint(pl.bossNode ? 16765286 : 5436127);
          }
        }
        pl.glow.setAlpha(pl.cooldown > 0 ? 0.15 : 0.45 + 0.25 * Math.sin(this.elapsed * 4));
      }
      for (const sc of this.secretCovers) {
        const inside = this.px > sc.x - 45 && this.px < sc.x + sc.w + 45 && this.py > sc.y - 20 && this.py < sc.y + sc.h + 40;
        const targetAlpha = inside ? 0.12 : 0.88;
        sc.rect.alpha = import_phaser3.default.Math.Linear(sc.rect.alpha, targetAlpha, Math.min(1, dt * 8));
        sc.label.alpha = import_phaser3.default.Math.Linear(sc.label.alpha, inside ? 0 : 0.5, Math.min(1, dt * 8));
      }
      for (const fl of this.flowers) {
        if (Math.abs(this.px - fl.x) < 34 && Math.abs(this.py - fl.y) < 42 && Math.abs(this.pvx) > 40) {
          fl.swayVel += Math.sign(this.pvx) * 0.25;
        }
        fl.swayVel += (-fl.swayAngle * 22 - fl.swayVel * 5) * dt;
        fl.swayAngle = import_phaser3.default.Math.Clamp(fl.swayAngle + fl.swayVel * dt * 8, -0.35, 0.35);
        fl.sprite.setRotation(fl.swayAngle);
      }
      for (const tut of this.levelDef.tutorials) {
        if (!this.shownTutorials.has(tut.id) && Math.abs(this.px - tut.x) < 120) {
          this.shownTutorials.add(tut.id);
          this.showTutorialBanner(tut.title, tut.body, 4.4);
        }
      }
    }
    updateInteractions(interactJust) {
      let promptText = "";
      let promptX = 0;
      let promptY = 0;
      if (this.exitGateSprite) {
        const d = import_phaser3.default.Math.Distance.Between(this.px, this.py - 30, this.exitGateSprite.x, this.exitGateSprite.y);
        if (d < 85) {
          promptText = `[E] ${this.levelDef.exitGate.label}`;
          promptX = this.exitGateSprite.x;
          promptY = this.exitGateSprite.y - 95;
          if (interactJust) {
            this.advanceToNextLevel();
            return;
          }
        }
      }
      if (this.dawnChimeObj && !this.dawnChimeObj.collected) {
        const dc = this.dawnChimeObj;
        dc.sprite.y = dc.y + Math.sin(this.elapsed * 2.5) * 8;
        dc.glow.setPosition(dc.x, dc.sprite.y);
        const d = import_phaser3.default.Math.Distance.Between(this.px, this.py - 30, dc.x, dc.y);
        if (d < 62) {
          dc.collected = true;
          this.triggerVictory();
          return;
        } else if (d < 130) {
          promptText = "[E] Ring the Dawn Chime";
          promptX = dc.x;
          promptY = dc.y - 75;
          if (interactJust) {
            dc.collected = true;
            this.triggerVictory();
            return;
          }
        }
      }
      if (!promptText && !this.grappleAnchor) {
        for (const a of this.anchors) {
          if (a.kind === "pull" && a.activated) continue;
          if (import_phaser3.default.Math.Distance.Between(this.px, this.py - 40, a.x, a.y) < 230) {
            promptText = a.kind === "pull" ? "[K] Pull Mechanism" : "[K] Echo Thread";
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
    advanceToNextLevel() {
      const nextLevel = this.levelId + 1;
      audioSystem.playSfx("sfx_shrine");
      this.saveData.unlockedLevel = Math.max(this.saveData.unlockedLevel, nextLevel);
      this.saveData.currentLevel = nextLevel;
      this.saveData.totalGlimmers += this.glimmers;
      persistSave(this.saveData).catch(() => {
      });
      this.scene.restart({ levelId: nextLevel, saveData: this.saveData, carryGlimmers: this.glimmers });
    }
    syncTaviVisuals(dt) {
      this.tavi.setPosition(this.px, this.py);
      this.tavi.setFlipX(this.facing < 0);
      if (this.invulnTimer > 0) {
        this.tavi.setAlpha(Math.floor(this.elapsed * 16) % 2 === 0 ? 0.45 : 1);
      } else {
        this.tavi.setAlpha(1);
      }
      if (this.hurtStunTimer > 0) {
        this.tavi.setTint(16739194).setTintMode(import_phaser3.default.TintModes.FILL);
      } else {
        this.tavi.clearTint().setTintMode(import_phaser3.default.TintModes.MULTIPLY);
      }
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
      this.attackSlashGfx.clear();
      if (this.attackTimer > 0) {
        const progress = 1 - this.attackTimer / 0.34;
        const sx = this.px + this.facing * 26;
        const sy = this.py - 42;
        this.attackSlashGfx.lineStyle(7, 6158308, (1 - progress) * 0.9);
        this.attackSlashGfx.beginPath();
        const startA = this.facing > 0 ? -1.1 : Math.PI - 1.1;
        const endA = this.facing > 0 ? 1.1 : Math.PI + 1.1;
        this.attackSlashGfx.arc(sx, sy, 48 + progress * 14, startA, endA, false);
        this.attackSlashGfx.strokePath();
        this.attackSlashGfx.lineStyle(3, 16771217, (1 - progress) * 0.95);
        this.attackSlashGfx.beginPath();
        this.attackSlashGfx.arc(sx, sy, 40 + progress * 12, startA, endA, false);
        this.attackSlashGfx.strokePath();
      }
      const baseScale = 0.64;
      if (this.gliding) {
        if (this.currentAnim !== "glide") {
          this.tavi.stop();
          this.tavi.setTexture("tavi_glide");
          this.tavi.setScale(0.32);
          this.currentAnim = "glide";
        }
        return;
      }
      if (this.attackTimer > 0) {
        if (this.currentAnim !== "tavi_attack") {
          this.tavi.setScale(baseScale);
          this.tavi.play("tavi_attack");
          this.currentAnim = "tavi_attack";
        }
        return;
      }
      if (!this.grounded && this.groundedFrames === 0 && !this.attachedVine && !this.grappleAnchor) {
        if (this.pvy < -40) {
          if (this.currentAnim !== "tavi_takeoff") {
            this.tavi.setScale(baseScale);
            this.tavi.play("tavi_takeoff");
            this.currentAnim = "tavi_takeoff";
          }
        } else {
          if (this.currentAnim !== "tavi_fall") {
            this.tavi.setScale(baseScale);
            this.tavi.play("tavi_fall");
            this.currentAnim = "tavi_fall";
          }
        }
        return;
      }
      if (Math.abs(this.pvx) > 28) {
        if (this.currentAnim !== "tavi_run") {
          this.tavi.setScale(baseScale);
          this.tavi.play("tavi_run");
          this.currentAnim = "tavi_run";
        }
        this.tavi.anims.timeScale = import_phaser3.default.Math.Clamp(Math.abs(this.pvx) / 280, 0.65, 1.45);
      } else {
        if (this.currentAnim !== "tavi_idle") {
          this.tavi.setScale(baseScale * 0.84);
          this.tavi.play("tavi_idle");
          this.currentAnim = "tavi_idle";
        }
        this.tavi.anims.timeScale = 1;
      }
    }
    updateAtmosphere(dt) {
      this.skyLayer.tilePositionX = this.cameras.main.scrollX * 0.16;
      this.midLayer.tilePositionX = this.cameras.main.scrollX * 0.44;
      for (const gfx of this.waterfallGraphics) {
        const wf = gfx.getData("wf");
        gfx.clear();
        const cx = wf.x + wf.w / 2;
        gfx.fillStyle(5232107, 0.1);
        gfx.fillRoundedRect(wf.x + 8, wf.y, wf.w - 16, wf.h, 32);
        gfx.fillStyle(8384767, 0.14);
        gfx.fillRoundedRect(wf.x + wf.w * 0.2, wf.y, wf.w * 0.6, wf.h, 24);
        gfx.fillStyle(12385279, 0.14);
        gfx.fillRoundedRect(wf.x + wf.w * 0.34, wf.y, wf.w * 0.32, wf.h, 16);
        const offset = this.elapsed * 210 % 90;
        for (let s = 0; s < 5; s++) {
          const ribbonX = wf.x + wf.w * (0.2 + s * 0.15);
          gfx.lineStyle(s === 2 ? 6 : 3.5, 14876671, s === 2 ? 0.42 : 0.28);
          gfx.beginPath();
          for (let yy = wf.y; yy <= wf.y + wf.h; yy += 26) {
            const wave = Math.sin((yy - offset) * 0.045 + s * 1.3) * 5;
            if (yy === wf.y) gfx.moveTo(ribbonX + wave, yy);
            else gfx.lineTo(ribbonX + wave, yy);
          }
          gfx.strokePath();
        }
        gfx.fillStyle(12909567, 0.24 + 0.08 * Math.sin(this.elapsed * 4.5));
        gfx.fillEllipse(cx, wf.y + wf.h - 24, wf.w * 1.4, 54);
        gfx.fillStyle(16777215, 0.16);
        gfx.fillEllipse(cx, wf.y + wf.h - 18, wf.w * 0.85, 30);
      }
      for (const pt of this.particles) {
        pt.img.x += (pt.vx + Math.sin(this.elapsed * 1.8 + pt.phase) * 8) * dt;
        pt.img.y += pt.vy * dt;
        pt.img.setAlpha(0.35 + 0.45 * (0.5 + 0.5 * Math.sin(this.elapsed * 2.8 + pt.phase)));
        if (pt.img.y < 30) {
          pt.img.y = this.levelDef.worldHeight - 40;
        }
      }
    }
    updateCamera(dt) {
      const { width, height } = this.scale;
      let targetX = this.px + this.facing * 95 - width * 0.44;
      let targetY = this.py - height * 0.6;
      if (this.bossActive && !this.bossDefeated && this.levelDef.bossArena) {
        const ba = this.levelDef.bossArena;
        targetX = (ba.leftWallX + ba.rightWallX) / 2 - width / 2;
        targetY = ba.floorY - height + 110;
      }
      targetX = import_phaser3.default.Math.Clamp(targetX, 0, Math.max(0, this.levelDef.worldWidth - width));
      targetY = import_phaser3.default.Math.Clamp(targetY, 0, Math.max(0, this.levelDef.worldHeight - height));
      this.camX = import_phaser3.default.Math.Linear(this.camX, targetX, Math.min(1, dt * 6.5));
      this.camY = import_phaser3.default.Math.Linear(this.camY, targetY, Math.min(1, dt * 5.2));
      this.cameras.main.scrollX = this.camX;
      this.cameras.main.scrollY = this.camY;
    }
    spawnBurst(x, y, tint, count) {
      for (let i = 0; i < count; i++) {
        const ang = import_phaser3.default.Math.FloatBetween(0, Math.PI * 2);
        const spd = import_phaser3.default.Math.FloatBetween(50, 210);
        const dot = this.add.image(x, y, "spark_dot").setTint(tint).setScale(import_phaser3.default.Math.FloatBetween(0.6, 1.3)).setBlendMode(import_phaser3.default.BlendModes.ADD).setDepth(26);
        this.tweens.add({
          targets: dot,
          x: x + Math.cos(ang) * spd * 0.45,
          y: y + Math.sin(ang) * spd * 0.45,
          alpha: 0,
          scale: 0.1,
          duration: import_phaser3.default.Math.Between(260, 460),
          onComplete: () => dot.destroy()
        });
      }
    }
    pauseGame() {
      if (this.screenState !== "playing") return;
      this.screenState = "paused";
      setTouchControls("none");
      this.showMenuOverlay("Paused", "Take a breath beneath the canopy", [
        { label: "Resume", primary: true, action: () => this.resumeGame() },
        { label: "Restart Level", action: () => this.scene.restart({ levelId: this.levelId, saveData: this.saveData }) },
        { label: "Toggle Mute", action: () => {
          const s = audioSystem.toggleMute();
          this.saveData.audio = s;
          this.muteBtnText.setText(s.muted ? "Off" : "Snd");
          this.clearOverlay();
          this.screenState = "playing";
          this.pauseGame();
        } },
        { label: "Return to Title", action: () => this.scene.start("TitleScene") }
      ]);
    }
    resumeGame() {
      if (this.screenState !== "paused") return;
      this.clearOverlay();
      this.screenState = "playing";
      setTouchControls("gameplay");
    }
    triggerGameOver() {
      this.screenState = "gameover";
      setTouchControls("none");
      this.showMenuOverlay("The Hush Prevails", "Tavi fell before the Dawn Chime could ring", [
        { label: "Retry Checkpoint", primary: true, action: () => {
          this.clearOverlay();
          this.lives = this.maxLives;
          this.px = this.checkpointPos.x;
          this.py = this.checkpointPos.y - 20;
          this.pvx = 0;
          this.pvy = 0;
          this.invulnTimer = 1.2;
          this.scarfTrail.reset(this.px, this.py - 46);
          this.screenState = "playing";
          setTouchControls("gameplay");
        } },
        { label: "Restart Level", action: () => this.scene.restart({ levelId: this.levelId, saveData: this.saveData }) },
        { label: "Return to Title", action: () => this.scene.start("TitleScene") }
      ]);
    }
    triggerVictory() {
      this.screenState = "victory";
      setTouchControls("none");
      audioSystem.playSfx("sfx_victory");
      this.saveData.totalGlimmers += this.glimmers;
      persistSave(this.saveData).catch(() => {
      });
      this.showMenuOverlay(
        "Harmony Restored!",
        `You defeated Brambleback and awakened the Dawn Chime!
Glimmers: ${this.glimmers}  \u2022  Echo Seeds: ${this.echoSeeds}/3`,
        [
          { label: "Play Again", primary: true, action: () => this.scene.restart({ levelId: 1, saveData: this.saveData }) },
          { label: "Return to Title", action: () => this.scene.start("TitleScene") }
        ]
      );
    }
    clearOverlay() {
      if (this.overlayContainer) {
        this.overlayContainer.destroy();
        this.overlayContainer = null;
      }
    }
    showMenuOverlay(heading, subtext, buttons) {
      this.clearOverlay();
      const { width, height } = this.scale;
      const container = this.add.container(width / 2, height / 2).setDepth(200);
      const dim = this.add.rectangle(0, 0, width, height, 330260, 0.74).setInteractive();
      const panelH = 190 + buttons.length * 58;
      const panel = this.add.rectangle(0, 0, 500, panelH, 858924, 0.96).setStrokeStyle(2, 15912820, 0.88);
      const title = this.add.text(0, -panelH / 2 + 46, heading, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "34px",
        fontStyle: "bold",
        color: "#fbe6a4"
      }).setOrigin(0.5);
      const body = this.add.text(0, -panelH / 2 + 94, subtext, {
        fontFamily: "Spectral, Georgia, serif",
        fontSize: "16px",
        color: "#cde7e4",
        align: "center"
      }).setOrigin(0.5);
      container.add([dim, panel, title, body]);
      buttons.forEach((b, i) => {
        const by = -panelH / 2 + 156 + i * 58;
        const bgCol = b.primary ? 1596505 : 1254455;
        const borderCol = b.primary ? 16110717 : 5232069;
        const btn = this.add.rectangle(0, by, 280, 44, bgCol, 0.95).setStrokeStyle(2, borderCol, 0.9).setInteractive({ useHandCursor: true });
        const txt = this.add.text(0, by, b.label, {
          fontFamily: "Spectral, Georgia, serif",
          fontSize: "19px",
          fontStyle: "bold",
          color: b.primary ? "#fff3cc" : "#dcf4f0"
        }).setOrigin(0.5);
        btn.on("pointerover", () => btn.setFillStyle(b.primary ? 2260344 : 1914706, 1));
        btn.on("pointerout", () => btn.setFillStyle(bgCol, 0.95));
        btn.on("pointerdown", () => {
          audioSystem.playSfx("sfx_ui_click");
          b.action();
        });
        container.add([btn, txt]);
      });
      container.setScrollFactor(0, 0, true);
      this.overlayContainer = container;
    }
    syncWindowGame() {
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
            facing: this.facing
          }
        },
        sim: (seconds) => {
          const steps = Math.max(1, Math.round(seconds / (1 / 60)));
          const stepDt = seconds / steps;
          for (let i = 0; i < steps; i++) {
            this.stepSimulation(Math.min(0.033, stepDt));
          }
        },
        pause: () => this.pauseGame(),
        resume: () => this.resumeGame(),
        loadLevel: (id) => {
          this.scene.restart({ levelId: id, saveData: this.saveData });
        },
        teleport: (x, y) => {
          this.px = x;
          this.py = y;
          this.pvx = 0;
          this.pvy = 0;
          this.scarfTrail.reset(x, y - 46);
        }
      };
    }
  };

  // src/main.ts
  function enableTileSpriteHardwareRepeat(game2) {
    const renderer = game2.renderer;
    const nodes = renderer?.renderNodes;
    const submitter = nodes?.getNode?.("SubmitterTileSprite");
    const texturer = nodes?.getNode?.("TexturerTileSprite");
    if (!submitter || !texturer || texturer._hwRepeatPatched || !texturer.run) return;
    texturer._hwRepeatPatched = true;
    const origRun = texturer.run;
    texturer.run = function(ctx, go, el) {
      origRun.call(this, ctx, go, el);
      const f = this.frame;
      const glTex = f?.source?.glTexture;
      const hwRepeat = !go.isCropped && glTex?.wrapS === import_phaser4.default.Textures.WrapMode.REPEAT && glTex?.wrapT === import_phaser4.default.Textures.WrapMode.REPEAT && f?.u0 === 0 && f?.v0 === 1 && f?.u1 === 1 && f?.v1 === 0;
      if (submitter._renderOptions) {
        submitter._renderOptions.wrapFrame = !hwRepeat;
      }
      if (hwRepeat && this.uvMatrix?.quad) {
        const q = this.uvMatrix.quad;
        q[1] = 1 - q[1];
        q[3] = 1 - q[3];
        q[5] = 1 - q[5];
        q[7] = 1 - q[7];
      }
    };
  }
  var config = {
    type: import_phaser4.default.AUTO,
    parent: "game-root",
    width: 1280,
    height: 720,
    backgroundColor: "#070b14",
    scale: {
      mode: import_phaser4.default.Scale.FIT,
      autoCenter: import_phaser4.default.Scale.CENTER_BOTH
    },
    render: {
      antialias: true,
      mipmapFilter: "LINEAR_MIPMAP_LINEAR"
    },
    callbacks: {
      postBoot: (game2) => {
        enableTileSpriteHardwareRepeat(game2);
      }
    },
    scene: [BootScene, TitleScene, GameScene]
  };
  var game = new import_phaser4.default.Game(config);
  window.addEventListener("webglcontextlost", (ev) => {
    ev.preventDefault();
  });
  window.addEventListener("resize", () => {
    if (game.isBooted && game.canvas) {
      game.scale.refresh();
    }
  });
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vLi4vdG1wL3BmLWJ1aWxkLXBoYXNlci1zaGltLWp4VWc3di9waGFzZXItZ2xvYmFsLXNoaW0uY2pzIiwgIi4uL3NyYy9tYWluLnRzIiwgIi4uL3NyYy9zY2VuZXMvQm9vdFNjZW5lLnRzIiwgIi4uL3NyYy9zY2VuZXMvVGl0bGVTY2VuZS50cyIsICIuLi9zcmMvcGxhdGZvcm0udHMiLCAiLi4vc3JjL3N5c3RlbXMvQXVkaW9TeXN0ZW0udHMiLCAiLi4vc3JjL2xldmVscy9sZXZlbERhdGEudHMiLCAiLi4vc3JjL3NjZW5lcy9HYW1lU2NlbmUudHMiLCAiLi4vc3JjL3N5c3RlbXMvU2NhcmZUcmFpbC50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsibW9kdWxlLmV4cG9ydHMgPSBnbG9iYWxUaGlzLlBoYXNlcjtcbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBCb290U2NlbmUgfSBmcm9tICcuL3NjZW5lcy9Cb290U2NlbmUnO1xuaW1wb3J0IHsgVGl0bGVTY2VuZSB9IGZyb20gJy4vc2NlbmVzL1RpdGxlU2NlbmUnO1xuaW1wb3J0IHsgR2FtZVNjZW5lIH0gZnJvbSAnLi9zY2VuZXMvR2FtZVNjZW5lJztcblxuZnVuY3Rpb24gZW5hYmxlVGlsZVNwcml0ZUhhcmR3YXJlUmVwZWF0KGdhbWU6IFBoYXNlci5HYW1lKTogdm9pZCB7XG4gIGNvbnN0IHJlbmRlcmVyID0gZ2FtZS5yZW5kZXJlciBhcyB7IHJlbmRlck5vZGVzPzogeyBnZXROb2RlPzogKG5hbWU6IHN0cmluZykgPT4gUmVjb3JkPHN0cmluZywgdW5rbm93bj4gfSB9O1xuICBjb25zdCBub2RlcyA9IHJlbmRlcmVyPy5yZW5kZXJOb2RlcztcbiAgY29uc3Qgc3VibWl0dGVyID0gbm9kZXM/LmdldE5vZGU/LignU3VibWl0dGVyVGlsZVNwcml0ZScpIGFzIHsgX3JlbmRlck9wdGlvbnM/OiB7IHdyYXBGcmFtZT86IGJvb2xlYW4gfSB9IHwgdW5kZWZpbmVkO1xuICBjb25zdCB0ZXh0dXJlciA9IG5vZGVzPy5nZXROb2RlPy4oJ1RleHR1cmVyVGlsZVNwcml0ZScpIGFzIHtcbiAgICBfaHdSZXBlYXRQYXRjaGVkPzogYm9vbGVhbjtcbiAgICBydW4/OiAoY3R4OiB1bmtub3duLCBnbzogeyBpc0Nyb3BwZWQ/OiBib29sZWFuIH0sIGVsOiB1bmtub3duKSA9PiB2b2lkO1xuICAgIGZyYW1lPzoge1xuICAgICAgc291cmNlPzogeyBnbFRleHR1cmU/OiB7IHdyYXBTPzogbnVtYmVyOyB3cmFwVD86IG51bWJlciB9IH07XG4gICAgICB1MD86IG51bWJlcjtcbiAgICAgIHYwPzogbnVtYmVyO1xuICAgICAgdTE/OiBudW1iZXI7XG4gICAgICB2MT86IG51bWJlcjtcbiAgICB9O1xuICAgIHV2TWF0cml4PzogeyBxdWFkOiBudW1iZXJbXSB9O1xuICB9IHwgdW5kZWZpbmVkO1xuICBpZiAoIXN1Ym1pdHRlciB8fCAhdGV4dHVyZXIgfHwgdGV4dHVyZXIuX2h3UmVwZWF0UGF0Y2hlZCB8fCAhdGV4dHVyZXIucnVuKSByZXR1cm47XG4gIHRleHR1cmVyLl9od1JlcGVhdFBhdGNoZWQgPSB0cnVlO1xuICBjb25zdCBvcmlnUnVuID0gdGV4dHVyZXIucnVuO1xuICB0ZXh0dXJlci5ydW4gPSBmdW5jdGlvbiAoY3R4OiB1bmtub3duLCBnbzogeyBpc0Nyb3BwZWQ/OiBib29sZWFuIH0sIGVsOiB1bmtub3duKSB7XG4gICAgb3JpZ1J1bi5jYWxsKHRoaXMsIGN0eCwgZ28sIGVsKTtcbiAgICBjb25zdCBmID0gdGhpcy5mcmFtZTtcbiAgICBjb25zdCBnbFRleCA9IGY/LnNvdXJjZT8uZ2xUZXh0dXJlO1xuICAgIGNvbnN0IGh3UmVwZWF0ID1cbiAgICAgICFnby5pc0Nyb3BwZWQgJiZcbiAgICAgIGdsVGV4Py53cmFwUyA9PT0gUGhhc2VyLlRleHR1cmVzLldyYXBNb2RlLlJFUEVBVCAmJlxuICAgICAgZ2xUZXg/LndyYXBUID09PSBQaGFzZXIuVGV4dHVyZXMuV3JhcE1vZGUuUkVQRUFUICYmXG4gICAgICBmPy51MCA9PT0gMCAmJlxuICAgICAgZj8udjAgPT09IDEgJiZcbiAgICAgIGY/LnUxID09PSAxICYmXG4gICAgICBmPy52MSA9PT0gMDtcbiAgICBpZiAoc3VibWl0dGVyLl9yZW5kZXJPcHRpb25zKSB7XG4gICAgICBzdWJtaXR0ZXIuX3JlbmRlck9wdGlvbnMud3JhcEZyYW1lID0gIWh3UmVwZWF0O1xuICAgIH1cbiAgICBpZiAoaHdSZXBlYXQgJiYgdGhpcy51dk1hdHJpeD8ucXVhZCkge1xuICAgICAgY29uc3QgcSA9IHRoaXMudXZNYXRyaXgucXVhZDtcbiAgICAgIHFbMV0gPSAxIC0gcVsxXTtcbiAgICAgIHFbM10gPSAxIC0gcVszXTtcbiAgICAgIHFbNV0gPSAxIC0gcVs1XTtcbiAgICAgIHFbN10gPSAxIC0gcVs3XTtcbiAgICB9XG4gIH07XG59XG5cbmNvbnN0IGNvbmZpZzogUGhhc2VyLlR5cGVzLkNvcmUuR2FtZUNvbmZpZyA9IHtcbiAgdHlwZTogUGhhc2VyLkFVVE8sXG4gIHBhcmVudDogJ2dhbWUtcm9vdCcsXG4gIHdpZHRoOiAxMjgwLFxuICBoZWlnaHQ6IDcyMCxcbiAgYmFja2dyb3VuZENvbG9yOiAnIzA3MGIxNCcsXG4gIHNjYWxlOiB7XG4gICAgbW9kZTogUGhhc2VyLlNjYWxlLkZJVCxcbiAgICBhdXRvQ2VudGVyOiBQaGFzZXIuU2NhbGUuQ0VOVEVSX0JPVEgsXG4gIH0sXG4gIHJlbmRlcjoge1xuICAgIGFudGlhbGlhczogdHJ1ZSxcbiAgICBtaXBtYXBGaWx0ZXI6ICdMSU5FQVJfTUlQTUFQX0xJTkVBUicsXG4gIH0sXG4gIGNhbGxiYWNrczoge1xuICAgIHBvc3RCb290OiAoZ2FtZSkgPT4ge1xuICAgICAgZW5hYmxlVGlsZVNwcml0ZUhhcmR3YXJlUmVwZWF0KGdhbWUpO1xuICAgIH0sXG4gIH0sXG4gIHNjZW5lOiBbQm9vdFNjZW5lLCBUaXRsZVNjZW5lLCBHYW1lU2NlbmVdLFxufTtcblxuY29uc3QgZ2FtZSA9IG5ldyBQaGFzZXIuR2FtZShjb25maWcpO1xuXG53aW5kb3cuYWRkRXZlbnRMaXN0ZW5lcignd2ViZ2xjb250ZXh0bG9zdCcsIChldikgPT4ge1xuICBldi5wcmV2ZW50RGVmYXVsdCgpO1xufSk7XG5cbndpbmRvdy5hZGRFdmVudExpc3RlbmVyKCdyZXNpemUnLCAoKSA9PiB7XG4gIGlmIChnYW1lLmlzQm9vdGVkICYmIGdhbWUuY2FudmFzKSB7XG4gICAgZ2FtZS5zY2FsZS5yZWZyZXNoKCk7XG4gIH1cbn0pO1xuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcblxuZXhwb3J0IGNsYXNzIEJvb3RTY2VuZSBleHRlbmRzIFBoYXNlci5TY2VuZSB7XG4gIHByaXZhdGUgZm9udHNMb2FkZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBsb2FkRG9uZSA9IGZhbHNlO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHN1cGVyKCdCb290U2NlbmUnKTtcbiAgfVxuXG4gIHByZWxvYWQoKTogdm9pZCB7XG4gICAgY29uc3QgeyB3aWR0aCwgaGVpZ2h0IH0gPSB0aGlzLnNjYWxlO1xuXG4gICAgLy8gU3R5bGl6ZWQgZmFudGFzeSBsb2FkaW5nIGJhclxuICAgIGNvbnN0IGJnID0gdGhpcy5hZGQucmVjdGFuZ2xlKHdpZHRoIC8gMiwgaGVpZ2h0IC8gMiwgd2lkdGgsIGhlaWdodCwgMHgwNzBkMTcpO1xuICAgIGJnLnNldERlcHRoKDApO1xuICAgIGNvbnN0IHRpdGxlID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KHdpZHRoIC8gMiwgaGVpZ2h0IC8gMiAtIDQ4LCAnQXdha2VuaW5nIEF1cmFsaXMuLi4nLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzI4cHgnLFxuICAgICAgICBjb2xvcjogJyNmNWRjOTYnLFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KTtcblxuICAgIGNvbnN0IGJhckZyYW1lID0gdGhpcy5hZGQucmVjdGFuZ2xlKHdpZHRoIC8gMiwgaGVpZ2h0IC8gMiArIDEyLCAzNjAsIDE0LCAweDEzMjIzNCkuc2V0U3Ryb2tlU3R5bGUoMiwgMHgzYWQ2YzUsIDAuNyk7XG4gICAgY29uc3QgYmFyRmlsbCA9IHRoaXMuYWRkLnJlY3RhbmdsZSh3aWR0aCAvIDIgLSAxNzYsIGhlaWdodCAvIDIgKyAxMiwgNCwgOCwgMHg0ZGYwZDQpLnNldE9yaWdpbigwLCAwLjUpO1xuICAgIHRoaXMubG9hZC5vbigncHJvZ3Jlc3MnLCAocDogbnVtYmVyKSA9PiB7XG4gICAgICBiYXJGaWxsLndpZHRoID0gTWF0aC5tYXgoNCwgMzUyICogcCk7XG4gICAgfSk7XG4gICAgdGhpcy5sb2FkLm9uKCdjb21wbGV0ZScsICgpID0+IHtcbiAgICAgIHRpdGxlLmRlc3Ryb3koKTtcbiAgICAgIGJhckZyYW1lLmRlc3Ryb3koKTtcbiAgICAgIGJhckZpbGwuZGVzdHJveSgpO1xuICAgIH0pO1xuXG4gICAgLy8gQmFja2dyb3VuZHNcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3RpdGxlX2tleWFydCcsICdhc3NldHMvYmFja2dyb3VuZHMvdGl0bGVfa2V5YXJ0LnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnbDFfc2t5JywgJ2Fzc2V0cy9iYWNrZ3JvdW5kcy9sMV9za3kucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdsMV9taWQnLCAnYXNzZXRzL2JhY2tncm91bmRzL2wxX21pZC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2wyX3NreScsICdhc3NldHMvYmFja2dyb3VuZHMvbDJfc2t5LnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnbDJfbWlkJywgJ2Fzc2V0cy9iYWNrZ3JvdW5kcy9sMl9taWQucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdsM19za3knLCAnYXNzZXRzL2JhY2tncm91bmRzL2wzX3NreS5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2wzX21pZCcsICdhc3NldHMvYmFja2dyb3VuZHMvbDNfbWlkLnBuZycpO1xuXG4gICAgLy8gU3ByaXRlcyAmIFByb3BzXG4gICAgdGhpcy5sb2FkLmltYWdlKCd0YXZpX2Jhc2UnLCAnYXNzZXRzL3Nwcml0ZXMvdGF2aV9iYXNlLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgndGF2aV9nbGlkZScsICdhc3NldHMvc3ByaXRlcy90YXZpX2dsaWRlLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnbW90ZV9iYXNlJywgJ2Fzc2V0cy9zcHJpdGVzL21vdGVfYmFzZS5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2dsaW1tZXInLCAnYXNzZXRzL3Nwcml0ZXMvZ2xpbW1lci5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ2VjaG9fc2VlZCcsICdhc3NldHMvc3ByaXRlcy9lY2hvX3NlZWQucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdkYXduX2NoaW1lJywgJ2Fzc2V0cy9zcHJpdGVzL2Rhd25fY2hpbWUucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdib3VuY2VfbXVzaHJvb20nLCAnYXNzZXRzL3Nwcml0ZXMvYm91bmNlX211c2hyb29tLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnZWNob19hbmNob3InLCAnYXNzZXRzL3Nwcml0ZXMvZWNob19hbmNob3IucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdzaHJpbmVfdW5saXQnLCAnYXNzZXRzL3Nwcml0ZXMvc2hyaW5lX3VubGl0LnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnc2hyaW5lX2xpdCcsICdhc3NldHMvc3ByaXRlcy9zaHJpbmVfbGl0LnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnZnJhZ2lsZV9jcnlzdGFsJywgJ2Fzc2V0cy9zcHJpdGVzL2ZyYWdpbGVfY3J5c3RhbC5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3BsYXRmb3JtX2ZvcmVzdCcsICdhc3NldHMvc3ByaXRlcy9wbGF0Zm9ybV9mb3Jlc3QucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdwbGF0Zm9ybV9zdG9uZScsICdhc3NldHMvc3ByaXRlcy9wbGF0Zm9ybV9zdG9uZS5wbmcnKTtcbiAgICB0aGlzLmxvYWQuaW1hZ2UoJ3BsYXRmb3JtX3NocmluZScsICdhc3NldHMvc3ByaXRlcy9wbGF0Zm9ybV9zaHJpbmUucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdncm91bmRfZm9yZXN0JywgJ2Fzc2V0cy9zcHJpdGVzL2dyb3VuZF9mb3Jlc3QucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCdncm91bmRfc3RvbmUnLCAnYXNzZXRzL3Nwcml0ZXMvZ3JvdW5kX3N0b25lLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnZ3JvdW5kX3NocmluZScsICdhc3NldHMvc3ByaXRlcy9ncm91bmRfc2hyaW5lLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgnZ2xvd19mbG93ZXInLCAnYXNzZXRzL3Nwcml0ZXMvZ2xvd19mbG93ZXIucG5nJyk7XG4gICAgdGhpcy5sb2FkLmltYWdlKCd0aG9ybl9oYXphcmQnLCAnYXNzZXRzL3Nwcml0ZXMvdGhvcm5faGF6YXJkLnBuZycpO1xuICAgIHRoaXMubG9hZC5pbWFnZSgncHJlc3N1cmVfcGxhdGUnLCAnYXNzZXRzL3Nwcml0ZXMvcHJlc3N1cmVfcGxhdGUucG5nJyk7XG5cbiAgICAvLyBTcHJpdGVzaGVldHMgKDI1NngyNTYgdW5pZm9ybSBjZWxscyBvbiAyMDQ4eDEwMjQgc2hlZXRzKVxuICAgIHRoaXMubG9hZC5zcHJpdGVzaGVldCgndGF2aV9pZGxlX3NoZWV0JywgJ2Fzc2V0cy9zcHJpdGVzL3RhdmlfaWRsZV84eDQucG5nJywgeyBmcmFtZVdpZHRoOiAyNTYsIGZyYW1lSGVpZ2h0OiAyNTYgfSk7XG4gICAgdGhpcy5sb2FkLnNwcml0ZXNoZWV0KCd0YXZpX3J1bl9zaGVldCcsICdhc3NldHMvc3ByaXRlcy90YXZpX3J1bl84eDQucG5nJywgeyBmcmFtZVdpZHRoOiAyNTYsIGZyYW1lSGVpZ2h0OiAyNTYgfSk7XG4gICAgdGhpcy5sb2FkLnNwcml0ZXNoZWV0KCd0YXZpX2p1bXBfc2hlZXQnLCAnYXNzZXRzL3Nwcml0ZXMvdGF2aV9qdW1wXzh4NC5wbmcnLCB7IGZyYW1lV2lkdGg6IDI1NiwgZnJhbWVIZWlnaHQ6IDI1NiB9KTtcbiAgICB0aGlzLmxvYWQuc3ByaXRlc2hlZXQoJ3RhdmlfYXR0YWNrX3NoZWV0JywgJ2Fzc2V0cy9zcHJpdGVzL3RhdmlfYXR0YWNrXzh4NC5wbmcnLCB7IGZyYW1lV2lkdGg6IDI1NiwgZnJhbWVIZWlnaHQ6IDI1NiB9KTtcbiAgICB0aGlzLmxvYWQuc3ByaXRlc2hlZXQoJ21vdGVfZmx5X3NoZWV0JywgJ2Fzc2V0cy9zcHJpdGVzL21vdGVfZmx5Xzh4NC5wbmcnLCB7IGZyYW1lV2lkdGg6IDI1NiwgZnJhbWVIZWlnaHQ6IDI1NiB9KTtcbiAgICB0aGlzLmxvYWQuc3ByaXRlc2hlZXQoJ3NwcmlnZ2FuX3dhbGtfc2hlZXQnLCAnYXNzZXRzL3Nwcml0ZXMvc3ByaWdnYW5fd2Fsa184eDQucG5nJywgeyBmcmFtZVdpZHRoOiAyNTYsIGZyYW1lSGVpZ2h0OiAyNTYgfSk7XG4gICAgdGhpcy5sb2FkLnNwcml0ZXNoZWV0KCd3aXNwX2Zsb2F0X3NoZWV0JywgJ2Fzc2V0cy9zcHJpdGVzL3dpc3BfZmxvYXRfOHg0LnBuZycsIHsgZnJhbWVXaWR0aDogMjU2LCBmcmFtZUhlaWdodDogMjU2IH0pO1xuICAgIHRoaXMubG9hZC5zcHJpdGVzaGVldCgnZ29sZW1fd2Fsa19zaGVldCcsICdhc3NldHMvc3ByaXRlcy9nb2xlbV93YWxrXzh4NC5wbmcnLCB7IGZyYW1lV2lkdGg6IDI1NiwgZnJhbWVIZWlnaHQ6IDI1NiB9KTtcbiAgICB0aGlzLmxvYWQuc3ByaXRlc2hlZXQoJ2Jvc3NfaWRsZV9zaGVldCcsICdhc3NldHMvc3ByaXRlcy9ib3NzX2lkbGVfOHg0LnBuZycsIHsgZnJhbWVXaWR0aDogMjU2LCBmcmFtZUhlaWdodDogMjU2IH0pO1xuICAgIHRoaXMubG9hZC5zcHJpdGVzaGVldCgnYm9zc19zbGFtX3NoZWV0JywgJ2Fzc2V0cy9zcHJpdGVzL2Jvc3Nfc2xhbV84eDQucG5nJywgeyBmcmFtZVdpZHRoOiAyNTYsIGZyYW1lSGVpZ2h0OiAyNTYgfSk7XG5cbiAgICAvLyBBdWRpb1xuICAgIHRoaXMubG9hZC5hdWRpbygnYmdtX2ZvcmVzdCcsICdhc3NldHMvYXVkaW8vYmdtX2ZvcmVzdC5tcDMnKTtcbiAgICB0aGlzLmxvYWQuYXVkaW8oJ2JnbV9jYXNjYWRlcycsICdhc3NldHMvYXVkaW8vYmdtX2Nhc2NhZGVzLm1wMycpO1xuICAgIHRoaXMubG9hZC5hdWRpbygnYmdtX2Jvc3MnLCAnYXNzZXRzL2F1ZGlvL2JnbV9ib3NzLm1wMycpO1xuICAgIGNvbnN0IHNmeExpc3QgPSBbXG4gICAgICAnanVtcCcsICdkb3VibGVfanVtcCcsICdsYW5kJywgJ2dsaW1tZXInLCAnZWNob19zZWVkJyxcbiAgICAgICdzdHJpa2UnLCAnZ3JvdW5kX3BvdW5kJywgJ2VjaG9fdGhyZWFkJywgJ2JvdW5jZScsICdodXJ0JyxcbiAgICAgICdzaHJpbmUnLCAnYm9zc19zbGFtJywgJ3ZpY3RvcnknLCAndWlfY2xpY2snLFxuICAgIF07XG4gICAgZm9yIChjb25zdCBzIG9mIHNmeExpc3QpIHtcbiAgICAgIHRoaXMubG9hZC5hdWRpbyhgc2Z4XyR7c31gLCBgYXNzZXRzL2F1ZGlvL3NmeF8ke3N9LndhdmApO1xuICAgIH1cbiAgfVxuXG4gIGNyZWF0ZSgpOiB2b2lkIHtcbiAgICB0aGlzLmNyZWF0ZVByb2NlZHVyYWxUZXh0dXJlcygpO1xuICAgIHRoaXMuY3JlYXRlQW5pbWF0aW9ucygpO1xuICAgIHRoaXMubG9hZERvbmUgPSB0cnVlO1xuXG4gICAgaWYgKHR5cGVvZiBkb2N1bWVudCAhPT0gJ3VuZGVmaW5lZCcgJiYgZG9jdW1lbnQuZm9udHM/LnJlYWR5KSB7XG4gICAgICBQcm9taXNlLnJhY2UoW1xuICAgICAgICBkb2N1bWVudC5mb250cy5yZWFkeSxcbiAgICAgICAgbmV3IFByb21pc2U8dm9pZD4oKHIpID0+IHNldFRpbWVvdXQociwgODAwKSksXG4gICAgICBdKS50aGVuKCgpID0+IHtcbiAgICAgICAgdGhpcy5mb250c0xvYWRlZCA9IHRydWU7XG4gICAgICAgIHRoaXMucHJvY2VlZCgpO1xuICAgICAgfSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuZm9udHNMb2FkZWQgPSB0cnVlO1xuICAgICAgdGhpcy5wcm9jZWVkKCk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBwcm9jZWVkKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLmxvYWREb25lICYmIHRoaXMuZm9udHNMb2FkZWQpIHtcbiAgICAgIHRoaXMuc2NlbmUuc3RhcnQoJ1RpdGxlU2NlbmUnKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGNyZWF0ZVByb2NlZHVyYWxUZXh0dXJlcygpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMudGV4dHVyZXMuZXhpc3RzKCdzb2Z0X2dsb3cnKSkge1xuICAgICAgY29uc3QgY2FudmFzID0gdGhpcy50ZXh0dXJlcy5jcmVhdGVDYW52YXMoJ3NvZnRfZ2xvdycsIDY0LCA2NCk7XG4gICAgICBpZiAoY2FudmFzKSB7XG4gICAgICAgIGNvbnN0IGN0eCA9IGNhbnZhcy5nZXRDb250ZXh0KCk7XG4gICAgICAgIGNvbnN0IGdyYWQgPSBjdHguY3JlYXRlUmFkaWFsR3JhZGllbnQoMzIsIDMyLCAyLCAzMiwgMzIsIDMyKTtcbiAgICAgICAgZ3JhZC5hZGRDb2xvclN0b3AoMCwgJ3JnYmEoMjU1LDI1NSwyNTUsMSknKTtcbiAgICAgICAgZ3JhZC5hZGRDb2xvclN0b3AoMC40LCAncmdiYSgxMzAsMjU1LDIzNSwwLjQ1KScpO1xuICAgICAgICBncmFkLmFkZENvbG9yU3RvcCgxLCAncmdiYSgxMzAsMjU1LDIzNSwwKScpO1xuICAgICAgICBjdHguZmlsbFN0eWxlID0gZ3JhZDtcbiAgICAgICAgY3R4LmZpbGxSZWN0KDAsIDAsIDY0LCA2NCk7XG4gICAgICAgIGNhbnZhcy5yZWZyZXNoKCk7XG4gICAgICB9XG4gICAgfVxuICAgIGlmICghdGhpcy50ZXh0dXJlcy5leGlzdHMoJ3NwYXJrX2RvdCcpKSB7XG4gICAgICBjb25zdCBjYW52YXMgPSB0aGlzLnRleHR1cmVzLmNyZWF0ZUNhbnZhcygnc3BhcmtfZG90JywgMTYsIDE2KTtcbiAgICAgIGlmIChjYW52YXMpIHtcbiAgICAgICAgY29uc3QgY3R4ID0gY2FudmFzLmdldENvbnRleHQoKTtcbiAgICAgICAgY29uc3QgZ3JhZCA9IGN0eC5jcmVhdGVSYWRpYWxHcmFkaWVudCg4LCA4LCAxLCA4LCA4LCA4KTtcbiAgICAgICAgZ3JhZC5hZGRDb2xvclN0b3AoMCwgJ3JnYmEoMjU1LDI1NSwyNTUsMSknKTtcbiAgICAgICAgZ3JhZC5hZGRDb2xvclN0b3AoMC41LCAncmdiYSgyNTUsMjMwLDE1MCwwLjc1KScpO1xuICAgICAgICBncmFkLmFkZENvbG9yU3RvcCgxLCAncmdiYSgyNTUsMjMwLDE1MCwwKScpO1xuICAgICAgICBjdHguZmlsbFN0eWxlID0gZ3JhZDtcbiAgICAgICAgY3R4LmZpbGxSZWN0KDAsIDAsIDE2LCAxNik7XG4gICAgICAgIGNhbnZhcy5yZWZyZXNoKCk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBjcmVhdGVBbmltYXRpb25zKCk6IHZvaWQge1xuICAgIGNvbnN0IG1rID0gKGtleTogc3RyaW5nLCBzaGVldDogc3RyaW5nLCBmcmFtZXM6IG51bWJlcltdLCBmcmFtZVJhdGU6IG51bWJlciwgcmVwZWF0OiBudW1iZXIpID0+IHtcbiAgICAgIGlmICh0aGlzLmFuaW1zLmV4aXN0cyhrZXkpKSByZXR1cm47XG4gICAgICB0aGlzLmFuaW1zLmNyZWF0ZSh7XG4gICAgICAgIGtleSxcbiAgICAgICAgZnJhbWVzOiB0aGlzLmFuaW1zLmdlbmVyYXRlRnJhbWVOdW1iZXJzKHNoZWV0LCB7IGZyYW1lcyB9KSxcbiAgICAgICAgZnJhbWVSYXRlLFxuICAgICAgICByZXBlYXQsXG4gICAgICB9KTtcbiAgICB9O1xuXG4gICAgLy8gQ3VyYXRlZCBjbGVhbiBmcmFtZSBzdWItcmFuZ2VzIGZyb20gY29udGFjdCBzaGVldCBpbnNwZWN0aW9uXG4gICAgbWsoJ3RhdmlfaWRsZScsICd0YXZpX2lkbGVfc2hlZXQnLCBbMCwgMiwgNCwgNiwgOCwgMTAsIDEyLCAxNCwgMTYsIDE4LCAyMCwgMTgsIDE0LCAxMCwgNiwgMl0sIDgsIC0xKTtcbiAgICBtaygndGF2aV9ydW4nLCAndGF2aV9ydW5fc2hlZXQnLCBbNSwgNiwgNywgOCwgOSwgMTAsIDExLCAxMiwgMTMsIDE0LCAxNSwgMTZdLCAxNCwgLTEpO1xuICAgIG1rKCd0YXZpX3Rha2VvZmYnLCAndGF2aV9qdW1wX3NoZWV0JywgWzMsIDQsIDUsIDYsIDcsIDgsIDksIDEwXSwgMTQsIDApO1xuICAgIG1rKCd0YXZpX2ZhbGwnLCAndGF2aV9qdW1wX3NoZWV0JywgWzExLCAxMiwgMTMsIDE0LCAxNSwgMTYsIDE3LCAxOF0sIDEwLCAtMSk7XG4gICAgbWsoJ3RhdmlfYXR0YWNrJywgJ3RhdmlfYXR0YWNrX3NoZWV0JywgWzUsIDYsIDcsIDgsIDksIDEwLCAxMSwgMTJdLCAxOCwgMCk7XG5cbiAgICBtaygnbW90ZV9mbHknLCAnbW90ZV9mbHlfc2hlZXQnLCBbMCwgMiwgNCwgNiwgOCwgMTAsIDEyLCAxNCwgMTYsIDE4LCAyMCwgMjJdLCAxMiwgLTEpO1xuICAgIG1rKCdzcHJpZ2dhbl93YWxrJywgJ3NwcmlnZ2FuX3dhbGtfc2hlZXQnLCBbMiwgNCwgNiwgOCwgMTAsIDEyLCAxNCwgMTYsIDE4LCAyMF0sIDExLCAtMSk7XG4gICAgbWsoJ3dpc3BfZmxvYXQnLCAnd2lzcF9mbG9hdF9zaGVldCcsIFswLCAyLCA0LCA2LCA4LCAxMCwgMTIsIDE0LCAxNiwgMTgsIDIwLCAyMl0sIDEwLCAtMSk7XG4gICAgbWsoJ2dvbGVtX3dhbGsnLCAnZ29sZW1fd2Fsa19zaGVldCcsIFsyLCA0LCA2LCA4LCAxMCwgMTIsIDE0LCAxNiwgMTgsIDIwLCAyMl0sIDksIC0xKTtcblxuICAgIG1rKCdib3NzX2lkbGUnLCAnYm9zc19pZGxlX3NoZWV0JywgWzAsIDIsIDQsIDYsIDgsIDEwLCAxMiwgMTQsIDE2LCAxOCwgMjAsIDIyXSwgOSwgLTEpO1xuICAgIG1rKCdib3NzX3RlbGVncmFwaCcsICdib3NzX3NsYW1fc2hlZXQnLCBbNCwgNSwgNiwgNywgOCwgOSwgMTAsIDExLCAxMl0sIDEwLCAwKTtcbiAgICBtaygnYm9zc19zbGFtX2hpdCcsICdib3NzX3NsYW1fc2hlZXQnLCBbMTIsIDEzLCAxNCwgMTUsIDE2LCAxN10sIDEzLCAwKTtcbiAgfVxufVxuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7IExldmVsSWQsIFNhdmVEYXRhIH0gZnJvbSAnLi4vdHlwZXMnO1xuaW1wb3J0IHsgbG9hZFNhdmUsIHBlcnNpc3RTYXZlLCBzZXRUb3VjaENvbnRyb2xzLCBERUZBVUxUX1NBVkUgfSBmcm9tICcuLi9wbGF0Zm9ybSc7XG5pbXBvcnQgeyBhdWRpb1N5c3RlbSB9IGZyb20gJy4uL3N5c3RlbXMvQXVkaW9TeXN0ZW0nO1xuaW1wb3J0IHsgTEVWRUxTIH0gZnJvbSAnLi4vbGV2ZWxzL2xldmVsRGF0YSc7XG5cbmV4cG9ydCBjbGFzcyBUaXRsZVNjZW5lIGV4dGVuZHMgUGhhc2VyLlNjZW5lIHtcbiAgcHJpdmF0ZSBzYXZlRGF0YTogU2F2ZURhdGEgPSBzdHJ1Y3R1cmVkQ2xvbmUoREVGQVVMVF9TQVZFKTtcbiAgcHJpdmF0ZSBfc3RhcnRpbmcgPSBmYWxzZTtcbiAgcHJpdmF0ZSBzZXR0aW5nc01vZGFsOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgY2hhcHRlck1vZGFsOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgZmlyZWZsaWVzOiBBcnJheTx7IHNwcml0ZTogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlOyB2eDogbnVtYmVyOyB2eTogbnVtYmVyOyBwaGFzZTogbnVtYmVyIH0+ID0gW107XG4gIHByaXZhdGUgcmF5T2JqZWN0czogUGhhc2VyLkdhbWVPYmplY3RzLlBvbHlnb25bXSA9IFtdO1xuICBwcml2YXRlIGVsYXBzZWQgPSAwO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHN1cGVyKCdUaXRsZVNjZW5lJyk7XG4gIH1cblxuICBpbml0KCk6IHZvaWQge1xuICAgIHRoaXMuX3N0YXJ0aW5nID0gZmFsc2U7XG4gICAgdGhpcy5maXJlZmxpZXMgPSBbXTtcbiAgICB0aGlzLnJheU9iamVjdHMgPSBbXTtcbiAgICB0aGlzLnNldHRpbmdzTW9kYWwgPSBudWxsO1xuICAgIHRoaXMuY2hhcHRlck1vZGFsID0gbnVsbDtcbiAgICB0aGlzLmVsYXBzZWQgPSAwO1xuICB9XG5cbiAgY3JlYXRlKCk6IHZvaWQge1xuICAgIGNvbnN0IHsgd2lkdGgsIGhlaWdodCB9ID0gdGhpcy5zY2FsZTtcbiAgICBzZXRUb3VjaENvbnRyb2xzKCdub25lJyk7XG4gICAgYXVkaW9TeXN0ZW0uYXR0YWNoU2NlbmUodGhpcyk7XG4gICAgYXVkaW9TeXN0ZW0ucGxheUJnbSgnYmdtX2ZvcmVzdCcpO1xuXG4gICAgLy8gU3luYyB3aW5kb3cuZ2FtZSBzdGF0ZSBmb3IgdGl0bGUgc2NyZWVuXG4gICAgd2luZG93LmdhbWUgPSB7XG4gICAgICBzdGF0ZToge1xuICAgICAgICBzY3JlZW46ICd0aXRsZScsXG4gICAgICAgIHNjb3JlOiAwLFxuICAgICAgICBsaXZlczogMyxcbiAgICAgICAgbGV2ZWw6IDEsXG4gICAgICAgIGdsaW1tZXJzOiAwLFxuICAgICAgICBlY2hvU2VlZHM6IDAsXG4gICAgICAgIGJvc3NIcDogMCxcbiAgICAgICAgYm9zc01heEhwOiAwLFxuICAgICAgICBwbGF5ZXI6IHtcbiAgICAgICAgICB4OiAwLFxuICAgICAgICAgIHk6IDAsXG4gICAgICAgICAgdng6IDAsXG4gICAgICAgICAgdnk6IDAsXG4gICAgICAgICAgZ3JvdW5kZWQ6IHRydWUsXG4gICAgICAgICAgZ2xpZGluZzogZmFsc2UsXG4gICAgICAgICAgZ3JhcHBsaW5nOiBmYWxzZSxcbiAgICAgICAgICBncm91bmRQb3VuZGluZzogZmFsc2UsXG4gICAgICAgICAgZmFjaW5nOiAxLFxuICAgICAgICB9LFxuICAgICAgfSxcbiAgICAgIHNpbTogKCkgPT4ge30sXG4gICAgICBwYXVzZTogKCkgPT4ge30sXG4gICAgICByZXN1bWU6ICgpID0+IHt9LFxuICAgICAgbG9hZExldmVsOiAobGV2ZWxJZDogTGV2ZWxJZCkgPT4gdGhpcy5sYXVuY2hMZXZlbChsZXZlbElkKSxcbiAgICB9O1xuXG4gICAgLy8gSWxsdXN0cmF0ZWQgS2V5IEFydCBCYWNrZHJvcFxuICAgIGNvbnN0IGJnID0gdGhpcy5hZGQuaW1hZ2Uod2lkdGggLyAyLCBoZWlnaHQgLyAyLCAndGl0bGVfa2V5YXJ0Jykuc2V0T3JpZ2luKDAuNSk7XG4gICAgY29uc3Qgc2NhbGVYID0gd2lkdGggLyBiZy53aWR0aDtcbiAgICBjb25zdCBzY2FsZVkgPSBoZWlnaHQgLyBiZy5oZWlnaHQ7XG4gICAgYmcuc2V0U2NhbGUoTWF0aC5tYXgoc2NhbGVYLCBzY2FsZVkpKTtcblxuICAgIC8vIEdlbnRsZSBhdG1vc3BoZXJpYyB2aWduZXR0ZVxuICAgIGNvbnN0IHZpZ25ldHRlID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICB2aWduZXR0ZS5maWxsR3JhZGllbnRTdHlsZSgweDA3MTAxYiwgMHgwNzEwMWIsIDB4MDcxMDFiLCAweDA3MTAxYiwgMC43MiwgMC43MiwgMC4xNSwgMC4xNSk7XG4gICAgdmlnbmV0dGUuZmlsbFJlY3QoMCwgMCwgd2lkdGgsIDI0MCk7XG4gICAgdmlnbmV0dGUuZmlsbEdyYWRpZW50U3R5bGUoMHgwNzEwMWIsIDB4MDcxMDFiLCAweDA3MTAxYiwgMHgwNzEwMWIsIDAuMDUsIDAuMDUsIDAuNzgsIDAuNzgpO1xuICAgIHZpZ25ldHRlLmZpbGxSZWN0KDAsIGhlaWdodCAtIDIyMCwgd2lkdGgsIDIyMCk7XG5cbiAgICAvLyBWb2x1bWV0cmljIHN1bmJlYW1zIGRyaWZ0aW5nIGdlbnRseVxuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgNDsgaSsrKSB7XG4gICAgICBjb25zdCByeCA9IDI4MCArIGkgKiAyNDA7XG4gICAgICBjb25zdCByYXkgPSB0aGlzLmFkZFxuICAgICAgICAucG9seWdvbihyeCwgMCwgW1xuICAgICAgICAgIDAsIDAsXG4gICAgICAgICAgMTIwLCAwLFxuICAgICAgICAgIDI5MCwgaGVpZ2h0LFxuICAgICAgICAgIDgwLCBoZWlnaHQsXG4gICAgICAgIF0sIDB4ZmZlNDljLCAwLjA2NSlcbiAgICAgICAgLnNldE9yaWdpbigwLCAwKVxuICAgICAgICAuc2V0QmxlbmRNb2RlKFBoYXNlci5CbGVuZE1vZGVzLkFERCk7XG4gICAgICB0aGlzLnJheU9iamVjdHMucHVzaChyYXkpO1xuICAgIH1cblxuICAgIC8vIEZsb2F0aW5nIGdvbGRlbiBmaXJlZmxpZXNcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IDI0OyBpKyspIHtcbiAgICAgIGNvbnN0IGZ4ID0gUGhhc2VyLk1hdGguQmV0d2Vlbig2MCwgd2lkdGggLSA2MCk7XG4gICAgICBjb25zdCBmeSA9IFBoYXNlci5NYXRoLkJldHdlZW4oOTAsIGhlaWdodCAtIDgwKTtcbiAgICAgIGNvbnN0IHMgPSB0aGlzLmFkZFxuICAgICAgICAuaW1hZ2UoZngsIGZ5LCAnc3BhcmtfZG90JylcbiAgICAgICAgLnNldFNjYWxlKFBoYXNlci5NYXRoLkZsb2F0QmV0d2VlbigwLjU1LCAxLjM1KSlcbiAgICAgICAgLnNldEFscGhhKFBoYXNlci5NYXRoLkZsb2F0QmV0d2VlbigwLjM1LCAwLjg1KSlcbiAgICAgICAgLnNldEJsZW5kTW9kZShQaGFzZXIuQmxlbmRNb2Rlcy5BREQpO1xuICAgICAgdGhpcy5maXJlZmxpZXMucHVzaCh7XG4gICAgICAgIHNwcml0ZTogcyxcbiAgICAgICAgdng6IFBoYXNlci5NYXRoLkZsb2F0QmV0d2VlbigtMTIsIDEyKSxcbiAgICAgICAgdnk6IFBoYXNlci5NYXRoLkZsb2F0QmV0d2VlbigtMTYsIC00KSxcbiAgICAgICAgcGhhc2U6IFBoYXNlci5NYXRoLkZsb2F0QmV0d2VlbigwLCBNYXRoLlBJICogMiksXG4gICAgICB9KTtcbiAgICB9XG5cbiAgICAvLyBMaXZlIGFuaW1hdGVkIFRhdmkgKyBNb3RlIHN0YW5kaW5nIGluIHRoZSBjbGVhcmluZ1xuICAgIGNvbnN0IHRhdmkgPSB0aGlzLmFkZC5zcHJpdGUoMjQ1LCBoZWlnaHQgLSA5MiwgJ3RhdmlfaWRsZV9zaGVldCcsIDApLnNldE9yaWdpbigwLjUsIDEpLnNldFNjYWxlKDAuNzIpO1xuICAgIHRhdmkucGxheSgndGF2aV9pZGxlJyk7XG4gICAgY29uc3QgbW90ZSA9IHRoaXMuYWRkLnNwcml0ZSgzMzAsIGhlaWdodCAtIDIxMCwgJ21vdGVfZmx5X3NoZWV0JywgMCkuc2V0T3JpZ2luKDAuNSkuc2V0U2NhbGUoMC4zMik7XG4gICAgbW90ZS5wbGF5KCdtb3RlX2ZseScpO1xuICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICB0YXJnZXRzOiBtb3RlLFxuICAgICAgeTogaGVpZ2h0IC0gMjI4LFxuICAgICAgZHVyYXRpb246IDE2MDAsXG4gICAgICB5b3lvOiB0cnVlLFxuICAgICAgcmVwZWF0OiAtMSxcbiAgICAgIGVhc2U6ICdTaW5lLmVhc2VJbk91dCcsXG4gICAgfSk7XG5cbiAgICAvLyBEYXduIENoaW1lIGVtYmxlbSBzaWxob3VldHRlIGdsb3dpbmcgaW4gdG9wLWNlbnRlclxuICAgIGNvbnN0IGNoaW1lID0gdGhpcy5hZGQuaW1hZ2Uod2lkdGggLyAyLCAxMTgsICdkYXduX2NoaW1lJykuc2V0U2NhbGUoMC4yMSkuc2V0QWxwaGEoMC45NSk7XG4gICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgIHRhcmdldHM6IGNoaW1lLFxuICAgICAgeTogMTI2LFxuICAgICAgZHVyYXRpb246IDI0MDAsXG4gICAgICB5b3lvOiB0cnVlLFxuICAgICAgcmVwZWF0OiAtMSxcbiAgICAgIGVhc2U6ICdTaW5lLmVhc2VJbk91dCcsXG4gICAgfSk7XG5cbiAgICAvLyBUaXRsZSBUeXBvZ3JhcGh5XG4gICAgdGhpcy5hZGRcbiAgICAgIC50ZXh0KHdpZHRoIC8gMiwgMTk4LCAnVEhFIExBU1QgQ0hJTUUgT0YnLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzIwcHgnLFxuICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgY29sb3I6ICcjODhlZmUwJyxcbiAgICAgICAgbGV0dGVyU3BhY2luZzogOCxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSlcbiAgICAgIC5zZXRTaGFkb3coMCwgMiwgJyMwNjBjMTQnLCA2LCB0cnVlLCB0cnVlKTtcblxuICAgIHRoaXMuYWRkXG4gICAgICAudGV4dCh3aWR0aCAvIDIsIDI1MCwgJ0FVUkFMSVMnLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzc0cHgnLFxuICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgY29sb3I6ICcjZmJlNmE0JyxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSlcbiAgICAgIC5zZXRTaGFkb3coMCwgNSwgJyMwNzBiMTQnLCAxNCwgdHJ1ZSwgdHJ1ZSk7XG5cbiAgICB0aGlzLmFkZFxuICAgICAgLnRleHQod2lkdGggLyAyLCAzMDQsICdBd2FrZW4gdGhlIERhd24gQ2hpbWVzIFx1MjAyMiBTaWxlbmNlIHRoZSBIdXNoJywge1xuICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxOHB4JyxcbiAgICAgICAgY29sb3I6ICcjY2RlN2U0JyxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSlcbiAgICAgIC5zZXRTaGFkb3coMCwgMiwgJyMwNzBiMTQnLCA2LCB0cnVlLCB0cnVlKTtcblxuICAgIC8vIFByaW1hcnkgU3RhcnQgLyBDb250aW51ZSBDVEEgJiBTZWNvbmRhcnkgQnV0dG9uc1xuICAgIGNvbnN0IHN0YXJ0QnRuID0gdGhpcy5jcmVhdGVGYW50YXN5QnV0dG9uKHdpZHRoIC8gMiwgNDEyLCAyNzAsIDU4LCAnU3RhcnQgQWR2ZW50dXJlJywgKCkgPT4ge1xuICAgICAgdGhpcy5sYXVuY2hMZXZlbCgxKTtcbiAgICB9LCB0cnVlKTtcbiAgICBzdGFydEJ0bi5zZXROYW1lKCdzdGFydC1idG4nKTtcblxuICAgIGNvbnN0IGNvbnRpbnVlQnRuID0gdGhpcy5jcmVhdGVGYW50YXN5QnV0dG9uKHdpZHRoIC8gMiwgNDg2LCAyNTAsIDQ4LCAnQ2hhcHRlcnMnLCAoKSA9PiB7XG4gICAgICB0aGlzLm9wZW5DaGFwdGVyTW9kYWwoKTtcbiAgICB9KTtcbiAgICBjb250aW51ZUJ0bi5zZXROYW1lKCdjaGFwdGVycy1idG4nKTtcblxuICAgIGNvbnN0IHNvdW5kQnRuID0gdGhpcy5jcmVhdGVGYW50YXN5QnV0dG9uKHdpZHRoIC8gMiwgNTUyLCAyNTAsIDQ4LCAnU291bmQgU2V0dGluZ3MnLCAoKSA9PiB7XG4gICAgICB0aGlzLm9wZW5TZXR0aW5nc01vZGFsKCk7XG4gICAgfSk7XG4gICAgc291bmRCdG4uc2V0TmFtZSgnc291bmQtYnRuJyk7XG5cbiAgICAvLyBCb3R0b20gc3VidGxlIGNvbnRyb2xzIGhpbnRcbiAgICB0aGlzLmFkZFxuICAgICAgLnRleHQod2lkdGggLyAyLCBoZWlnaHQgLSAzNCwgJ01vdmU6IEEvRCBvciBBcnJvd3MgIFx1MjAyMiAgSnVtcCAvIEdsaWRlOiBTcGFjZSAgXHUyMDIyICBTdHJpa2U6IEogIFx1MjAyMiAgRWNobyBUaHJlYWQ6IEsgIFx1MjAyMiAgR3JvdW5kIFBvdW5kOiBTJywge1xuICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxNHB4JyxcbiAgICAgICAgY29sb3I6ICcjYjlkOGQzJyxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSlcbiAgICAgIC5zZXRTaGFkb3coMCwgMiwgJyMwNDA4MGYnLCA1LCB0cnVlLCB0cnVlKTtcblxuICAgIC8vIEh5ZHJhdGUgc2F2ZWQgc3RhdGUgYXN5bmNocm9ub3VzbHkgd2l0aG91dCBibG9ja2luZyBpbml0aWFsIGJvb3RcbiAgICBsb2FkU2F2ZSgpLnRoZW4oKHNhdmUpID0+IHtcbiAgICAgIGlmICghdGhpcy5zY2VuZS5pc0FjdGl2ZSgnVGl0bGVTY2VuZScpKSByZXR1cm47XG4gICAgICB0aGlzLnNhdmVEYXRhID0gc2F2ZTtcbiAgICAgIGF1ZGlvU3lzdGVtLnNldFNldHRpbmdzKHNhdmUuYXVkaW8pO1xuICAgIH0pO1xuXG4gICAgLy8gS2V5Ym9hcmQgcXVpY2sgc3RhcnRcbiAgICB0aGlzLmlucHV0LmtleWJvYXJkPy5vbigna2V5ZG93bi1FTlRFUicsICgpID0+IHtcbiAgICAgIGlmICghdGhpcy5zZXR0aW5nc01vZGFsICYmICF0aGlzLmNoYXB0ZXJNb2RhbCkgdGhpcy5sYXVuY2hMZXZlbCgxKTtcbiAgICB9KTtcbiAgICB0aGlzLmlucHV0LmtleWJvYXJkPy5vbigna2V5ZG93bi1TUEFDRScsICgpID0+IHtcbiAgICAgIGlmICghdGhpcy5zZXR0aW5nc01vZGFsICYmICF0aGlzLmNoYXB0ZXJNb2RhbCkgdGhpcy5sYXVuY2hMZXZlbCgxKTtcbiAgICB9KTtcbiAgfVxuXG4gIHByaXZhdGUgY3JlYXRlRmFudGFzeUJ1dHRvbihcbiAgICB4OiBudW1iZXIsXG4gICAgeTogbnVtYmVyLFxuICAgIHc6IG51bWJlcixcbiAgICBoOiBudW1iZXIsXG4gICAgbGFiZWw6IHN0cmluZyxcbiAgICBvbkNsaWNrOiAoKSA9PiB2b2lkLFxuICAgIHByaW1hcnkgPSBmYWxzZVxuICApOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyIHtcbiAgICBjb25zdCBjb250YWluZXIgPSB0aGlzLmFkZC5jb250YWluZXIoeCwgeSkuc2V0RGVwdGgoMjApO1xuICAgIGNvbnN0IGJnQ29sb3IgPSBwcmltYXJ5ID8gMHgxODViNTkgOiAweDEyMjIzNDtcbiAgICBjb25zdCBib3JkZXJDb2xvciA9IHByaW1hcnkgPyAweGY1ZDQ3ZCA6IDB4NGZkNWM1O1xuXG4gICAgY29uc3QgcGxhdGUgPSB0aGlzLmFkZFxuICAgICAgLnJlY3RhbmdsZSgwLCAwLCB3LCBoLCBiZ0NvbG9yLCAwLjkpXG4gICAgICAuc2V0U3Ryb2tlU3R5bGUoMiwgYm9yZGVyQ29sb3IsIDAuOTIpO1xuXG4gICAgY29uc3QgaW5uZXJSaW0gPSB0aGlzLmFkZFxuICAgICAgLnJlY3RhbmdsZSgwLCAwLCB3IC0gOCwgaCAtIDgpXG4gICAgICAuc2V0U3Ryb2tlU3R5bGUoMSwgYm9yZGVyQ29sb3IsIDAuMzUpO1xuXG4gICAgY29uc3QgdHh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIDAsIGxhYmVsLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogcHJpbWFyeSA/ICcyM3B4JyA6ICcxOXB4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yOiBwcmltYXJ5ID8gJyNmZmYzY2MnIDogJyNkYmYzZWYnLFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KVxuICAgICAgLnNldFNoYWRvdygwLCAyLCAnIzA1MDkxMCcsIDQsIHRydWUsIHRydWUpO1xuXG4gICAgY29udGFpbmVyLmFkZChbcGxhdGUsIGlubmVyUmltLCB0eHRdKTtcbiAgICBwbGF0ZS5zZXRJbnRlcmFjdGl2ZSh7IHVzZUhhbmRDdXJzb3I6IHRydWUgfSk7XG5cbiAgICBwbGF0ZS5vbigncG9pbnRlcm92ZXInLCAoKSA9PiB7XG4gICAgICBwbGF0ZS5zZXRGaWxsU3R5bGUocHJpbWFyeSA/IDB4MjE3YTc2IDogMHgxYjM0NGQsIDAuOTgpO1xuICAgICAgdGhpcy50d2VlbnMuYWRkKHsgdGFyZ2V0czogY29udGFpbmVyLCBzY2FsZTogMS4wMywgZHVyYXRpb246IDkwLCBlYXNlOiAnUXVhZC5lYXNlT3V0JyB9KTtcbiAgICB9KTtcbiAgICBwbGF0ZS5vbigncG9pbnRlcm91dCcsICgpID0+IHtcbiAgICAgIHBsYXRlLnNldEZpbGxTdHlsZShiZ0NvbG9yLCAwLjkpO1xuICAgICAgdGhpcy50d2VlbnMuYWRkKHsgdGFyZ2V0czogY29udGFpbmVyLCBzY2FsZTogMS4wLCBkdXJhdGlvbjogOTAsIGVhc2U6ICdRdWFkLmVhc2VPdXQnIH0pO1xuICAgIH0pO1xuICAgIHBsYXRlLm9uKCdwb2ludGVyZG93bicsICgpID0+IHtcbiAgICAgIGF1ZGlvU3lzdGVtLnBsYXlTZngoJ3NmeF91aV9jbGljaycpO1xuICAgICAgb25DbGljaygpO1xuICAgIH0pO1xuXG4gICAgcmV0dXJuIGNvbnRhaW5lcjtcbiAgfVxuXG4gIHByaXZhdGUgbGF1bmNoTGV2ZWwobGV2ZWxJZDogTGV2ZWxJZCk6IHZvaWQge1xuICAgIGlmICh0aGlzLl9zdGFydGluZykgcmV0dXJuO1xuICAgIHRoaXMuX3N0YXJ0aW5nID0gdHJ1ZTtcbiAgICB0aGlzLnNhdmVEYXRhLmN1cnJlbnRMZXZlbCA9IGxldmVsSWQ7XG4gICAgcGVyc2lzdFNhdmUodGhpcy5zYXZlRGF0YSkuY2F0Y2goKCkgPT4ge30pO1xuICAgIHRoaXMuc2NlbmUuc3RhcnQoJ0dhbWVTY2VuZScsIHsgbGV2ZWxJZCwgc2F2ZURhdGE6IHRoaXMuc2F2ZURhdGEgfSk7XG4gIH1cblxuICBwcml2YXRlIG9wZW5DaGFwdGVyTW9kYWwoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuY2hhcHRlck1vZGFsIHx8IHRoaXMuc2V0dGluZ3NNb2RhbCkgcmV0dXJuO1xuICAgIGNvbnN0IHsgd2lkdGgsIGhlaWdodCB9ID0gdGhpcy5zY2FsZTtcbiAgICBjb25zdCBtb2RhbCA9IHRoaXMuYWRkLmNvbnRhaW5lcih3aWR0aCAvIDIsIGhlaWdodCAvIDIpLnNldERlcHRoKDUwKTtcbiAgICBjb25zdCBkaW0gPSB0aGlzLmFkZC5yZWN0YW5nbGUoMCwgMCwgd2lkdGgsIGhlaWdodCwgMHgwNTBhMTIsIDAuNzIpLnNldEludGVyYWN0aXZlKCk7XG4gICAgY29uc3QgcGFuZWwgPSB0aGlzLmFkZC5yZWN0YW5nbGUoMCwgMCwgNTYwLCAzOTAsIDB4MGYxZDJlLCAwLjk2KS5zZXRTdHJva2VTdHlsZSgyLCAweGYyY2Y3NCwgMC44NSk7XG4gICAgY29uc3QgdGl0bGUgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMCwgLTE0OCwgJ1NlbGVjdCBDaGFwdGVyJywge1xuICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcyOHB4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yOiAnI2ZiZTZhNCcsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpO1xuXG4gICAgbW9kYWwuYWRkKFtkaW0sIHBhbmVsLCB0aXRsZV0pO1xuXG4gICAgY29uc3QgbGV2ZWxJZHM6IExldmVsSWRbXSA9IFsxLCAyLCAzXTtcbiAgICBsZXZlbElkcy5mb3JFYWNoKChsaWQsIGlkeCkgPT4ge1xuICAgICAgY29uc3QgZGVmID0gTEVWRUxTW2xpZF07XG4gICAgICBjb25zdCBieSA9IC02OCArIGlkeCAqIDc4O1xuICAgICAgY29uc3QgYnRuID0gdGhpcy5jcmVhdGVGYW50YXN5QnV0dG9uKDAsIGJ5LCA0NDAsIDU2LCBgQ2guICR7bGlkfTogJHtkZWYubmFtZX1gLCAoKSA9PiB7XG4gICAgICAgIG1vZGFsLmRlc3Ryb3koKTtcbiAgICAgICAgdGhpcy5jaGFwdGVyTW9kYWwgPSBudWxsO1xuICAgICAgICB0aGlzLmxhdW5jaExldmVsKGxpZCk7XG4gICAgICB9LCBsaWQgPT09IHRoaXMuc2F2ZURhdGEudW5sb2NrZWRMZXZlbCk7XG4gICAgICBtb2RhbC5hZGQoYnRuKTtcbiAgICB9KTtcblxuICAgIGNvbnN0IGNsb3NlQnRuID0gdGhpcy5jcmVhdGVGYW50YXN5QnV0dG9uKDAsIDE1MiwgMTYwLCA0MCwgJ0Nsb3NlJywgKCkgPT4ge1xuICAgICAgbW9kYWwuZGVzdHJveSgpO1xuICAgICAgdGhpcy5jaGFwdGVyTW9kYWwgPSBudWxsO1xuICAgIH0pO1xuICAgIG1vZGFsLmFkZChjbG9zZUJ0bik7XG4gICAgdGhpcy5jaGFwdGVyTW9kYWwgPSBtb2RhbDtcbiAgfVxuXG4gIHByaXZhdGUgb3BlblNldHRpbmdzTW9kYWwoKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuc2V0dGluZ3NNb2RhbCB8fCB0aGlzLmNoYXB0ZXJNb2RhbCkgcmV0dXJuO1xuICAgIGNvbnN0IHsgd2lkdGgsIGhlaWdodCB9ID0gdGhpcy5zY2FsZTtcbiAgICBjb25zdCBtb2RhbCA9IHRoaXMuYWRkLmNvbnRhaW5lcih3aWR0aCAvIDIsIGhlaWdodCAvIDIpLnNldERlcHRoKDUwKTtcbiAgICBjb25zdCBkaW0gPSB0aGlzLmFkZC5yZWN0YW5nbGUoMCwgMCwgd2lkdGgsIGhlaWdodCwgMHgwNTBhMTIsIDAuNzIpLnNldEludGVyYWN0aXZlKCk7XG4gICAgY29uc3QgcGFuZWwgPSB0aGlzLmFkZC5yZWN0YW5nbGUoMCwgMCwgNDgwLCAzNDAsIDB4MGYxZDJlLCAwLjk2KS5zZXRTdHJva2VTdHlsZSgyLCAweDRmZDVjNSwgMC44NSk7XG4gICAgY29uc3QgdGl0bGUgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMCwgLTEyNSwgJ1NvdW5kIFNldHRpbmdzJywge1xuICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcyOHB4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yOiAnI2ZiZTZhNCcsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpO1xuXG4gICAgY29uc3QgY3VyID0gYXVkaW9TeXN0ZW0uZ2V0U2V0dGluZ3MoKTtcbiAgICBjb25zdCBtdXNpY1R4dCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCgwLCAtNTYsIGBNdXNpYyBWb2x1bWU6ICR7TWF0aC5yb3VuZChjdXIubXVzaWNWb2x1bWUgKiAxMDApfSVgLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzE5cHgnLFxuICAgICAgICBjb2xvcjogJyNlMGY0ZjEnLFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KTtcbiAgICBjb25zdCBzZnhUeHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMCwgMTYsIGBFZmZlY3RzIFZvbHVtZTogJHtNYXRoLnJvdW5kKGN1ci5zZnhWb2x1bWUgKiAxMDApfSVgLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzE5cHgnLFxuICAgICAgICBjb2xvcjogJyNlMGY0ZjEnLFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KTtcblxuICAgIGNvbnN0IHVwZGF0ZUF1ZGlvID0gKHBhdGNoOiBQYXJ0aWFsPHR5cGVvZiBjdXI+KSA9PiB7XG4gICAgICBjb25zdCBuZXh0ID0geyAuLi5hdWRpb1N5c3RlbS5nZXRTZXR0aW5ncygpLCAuLi5wYXRjaCB9O1xuICAgICAgYXVkaW9TeXN0ZW0uc2V0U2V0dGluZ3MobmV4dCk7XG4gICAgICB0aGlzLnNhdmVEYXRhLmF1ZGlvID0gbmV4dDtcbiAgICAgIHBlcnNpc3RTYXZlKHRoaXMuc2F2ZURhdGEpLmNhdGNoKCgpID0+IHt9KTtcbiAgICAgIG11c2ljVHh0LnNldFRleHQoYE11c2ljIFZvbHVtZTogJHtNYXRoLnJvdW5kKG5leHQubXVzaWNWb2x1bWUgKiAxMDApfSVgKTtcbiAgICAgIHNmeFR4dC5zZXRUZXh0KGBFZmZlY3RzIFZvbHVtZTogJHtNYXRoLnJvdW5kKG5leHQuc2Z4Vm9sdW1lICogMTAwKX0lYCk7XG4gICAgfTtcblxuICAgIGNvbnN0IG1NaW51cyA9IHRoaXMuY3JlYXRlRmFudGFzeUJ1dHRvbigtMTUwLCAtNTYsIDQ2LCAzNiwgJy0nLCAoKSA9PlxuICAgICAgdXBkYXRlQXVkaW8oeyBtdXNpY1ZvbHVtZTogTWF0aC5tYXgoMCwgTWF0aC5yb3VuZCgoYXVkaW9TeXN0ZW0uZ2V0U2V0dGluZ3MoKS5tdXNpY1ZvbHVtZSAtIDAuMTUpICogMTAwKSAvIDEwMCkgfSlcbiAgICApO1xuICAgIGNvbnN0IG1QbHVzID0gdGhpcy5jcmVhdGVGYW50YXN5QnV0dG9uKDE1MCwgLTU2LCA0NiwgMzYsICcrJywgKCkgPT5cbiAgICAgIHVwZGF0ZUF1ZGlvKHsgbXVzaWNWb2x1bWU6IE1hdGgubWluKDEsIE1hdGgucm91bmQoKGF1ZGlvU3lzdGVtLmdldFNldHRpbmdzKCkubXVzaWNWb2x1bWUgKyAwLjE1KSAqIDEwMCkgLyAxMDApIH0pXG4gICAgKTtcbiAgICBjb25zdCBzTWludXMgPSB0aGlzLmNyZWF0ZUZhbnRhc3lCdXR0b24oLTE1MCwgMTYsIDQ2LCAzNiwgJy0nLCAoKSA9PlxuICAgICAgdXBkYXRlQXVkaW8oeyBzZnhWb2x1bWU6IE1hdGgubWF4KDAsIE1hdGgucm91bmQoKGF1ZGlvU3lzdGVtLmdldFNldHRpbmdzKCkuc2Z4Vm9sdW1lIC0gMC4xNSkgKiAxMDApIC8gMTAwKSB9KVxuICAgICk7XG4gICAgY29uc3Qgc1BsdXMgPSB0aGlzLmNyZWF0ZUZhbnRhc3lCdXR0b24oMTUwLCAxNiwgNDYsIDM2LCAnKycsICgpID0+XG4gICAgICB1cGRhdGVBdWRpbyh7IHNmeFZvbHVtZTogTWF0aC5taW4oMSwgTWF0aC5yb3VuZCgoYXVkaW9TeXN0ZW0uZ2V0U2V0dGluZ3MoKS5zZnhWb2x1bWUgKyAwLjE1KSAqIDEwMCkgLyAxMDApIH0pXG4gICAgKTtcbiAgICBjb25zdCBtdXRlQnRuID0gdGhpcy5jcmVhdGVGYW50YXN5QnV0dG9uKDAsIDgyLCAyMDAsIDQyLCBjdXIubXV0ZWQgPyAnVW5tdXRlIEF1ZGlvJyA6ICdNdXRlIEF1ZGlvJywgKCkgPT4ge1xuICAgICAgY29uc3QgbmV4dCA9IGF1ZGlvU3lzdGVtLnRvZ2dsZU11dGUoKTtcbiAgICAgIHRoaXMuc2F2ZURhdGEuYXVkaW8gPSBuZXh0O1xuICAgICAgcGVyc2lzdFNhdmUodGhpcy5zYXZlRGF0YSkuY2F0Y2goKCkgPT4ge30pO1xuICAgICAgbW9kYWwuZGVzdHJveSgpO1xuICAgICAgdGhpcy5zZXR0aW5nc01vZGFsID0gbnVsbDtcbiAgICAgIHRoaXMub3BlblNldHRpbmdzTW9kYWwoKTtcbiAgICB9KTtcbiAgICBjb25zdCBjbG9zZUJ0biA9IHRoaXMuY3JlYXRlRmFudGFzeUJ1dHRvbigwLCAxMzQsIDE1MCwgNDAsICdEb25lJywgKCkgPT4ge1xuICAgICAgbW9kYWwuZGVzdHJveSgpO1xuICAgICAgdGhpcy5zZXR0aW5nc01vZGFsID0gbnVsbDtcbiAgICB9KTtcblxuICAgIG1vZGFsLmFkZChbZGltLCBwYW5lbCwgdGl0bGUsIG11c2ljVHh0LCBzZnhUeHQsIG1NaW51cywgbVBsdXMsIHNNaW51cywgc1BsdXMsIG11dGVCdG4sIGNsb3NlQnRuXSk7XG4gICAgdGhpcy5zZXR0aW5nc01vZGFsID0gbW9kYWw7XG4gIH1cblxuICB1cGRhdGUoX3RpbWU6IG51bWJlciwgZGVsdGE6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGR0ID0gTWF0aC5taW4oMC4wNSwgZGVsdGEgLyAxMDAwKTtcbiAgICB0aGlzLmVsYXBzZWQgKz0gZHQ7XG4gICAgY29uc3QgeyB3aWR0aCwgaGVpZ2h0IH0gPSB0aGlzLnNjYWxlO1xuXG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCB0aGlzLnJheU9iamVjdHMubGVuZ3RoOyBpKyspIHtcbiAgICAgIHRoaXMucmF5T2JqZWN0c1tpXS5zZXRBbHBoYSgwLjA1ICsgMC4wMjUgKiBNYXRoLnNpbih0aGlzLmVsYXBzZWQgKiAwLjcgKyBpICogMS40KSk7XG4gICAgfVxuXG4gICAgZm9yIChjb25zdCBmIG9mIHRoaXMuZmlyZWZsaWVzKSB7XG4gICAgICBmLnNwcml0ZS54ICs9IChmLnZ4ICsgTWF0aC5zaW4odGhpcy5lbGFwc2VkICogMS44ICsgZi5waGFzZSkgKiAxMCkgKiBkdDtcbiAgICAgIGYuc3ByaXRlLnkgKz0gZi52eSAqIGR0O1xuICAgICAgZi5zcHJpdGUuc2V0QWxwaGEoMC4zNSArIDAuNSAqICgwLjUgKyAwLjUgKiBNYXRoLnNpbih0aGlzLmVsYXBzZWQgKiAzLjEgKyBmLnBoYXNlKSkpO1xuICAgICAgaWYgKGYuc3ByaXRlLnkgPCAtMjApIHtcbiAgICAgICAgZi5zcHJpdGUueSA9IGhlaWdodCArIDEwO1xuICAgICAgICBmLnNwcml0ZS54ID0gUGhhc2VyLk1hdGguQmV0d2Vlbig0MCwgd2lkdGggLSA0MCk7XG4gICAgICB9XG4gICAgfVxuICB9XG59XG4iLCAiaW1wb3J0IHsgQXVkaW9TZXR0aW5ncywgTGV2ZWxJZCwgU2F2ZURhdGEgfSBmcm9tICcuL3R5cGVzJztcblxuY29uc3QgU0FWRV9LRVkgPSAnYXVyYWxpc19zYXZlX3YxJztcbmNvbnN0IE1FTU9SWV9TVE9SRSA9IG5ldyBNYXA8c3RyaW5nLCB1bmtub3duPigpO1xuXG5leHBvcnQgY29uc3QgREVGQVVMVF9BVURJTzogQXVkaW9TZXR0aW5ncyA9IHtcbiAgbXVzaWNWb2x1bWU6IDAuNTUsXG4gIHNmeFZvbHVtZTogMC43NSxcbiAgbXV0ZWQ6IGZhbHNlLFxufTtcblxuZXhwb3J0IGNvbnN0IERFRkFVTFRfU0FWRTogU2F2ZURhdGEgPSB7XG4gIHNjaGVtYVZlcnNpb246IDEsXG4gIHVubG9ja2VkTGV2ZWw6IDEsXG4gIGN1cnJlbnRMZXZlbDogMSxcbiAgdG90YWxHbGltbWVyczogMCxcbiAgZWNob1NlZWRzQ29sbGVjdGVkOiBbXSxcbiAgYXVkaW86IHsgLi4uREVGQVVMVF9BVURJTyB9LFxufTtcblxuZnVuY3Rpb24gY2xhbXBMZXZlbCh2YWw6IHVua25vd24pOiBMZXZlbElkIHtcbiAgaWYgKHZhbCA9PT0gMiB8fCB2YWwgPT09IDMpIHJldHVybiB2YWw7XG4gIHJldHVybiAxO1xufVxuXG5mdW5jdGlvbiBoeWRyYXRlU2F2ZShyYXc6IHVua25vd24pOiBTYXZlRGF0YSB7XG4gIGlmICghcmF3IHx8IHR5cGVvZiByYXcgIT09ICdvYmplY3QnKSB7XG4gICAgcmV0dXJuIHN0cnVjdHVyZWRDbG9uZShERUZBVUxUX1NBVkUpO1xuICB9XG4gIGNvbnN0IHIgPSByYXcgYXMgUmVjb3JkPHN0cmluZywgdW5rbm93bj47XG4gIGNvbnN0IGF1ZGlvUmF3ID0gKHIuYXVkaW8gJiYgdHlwZW9mIHIuYXVkaW8gPT09ICdvYmplY3QnID8gci5hdWRpbyA6IHt9KSBhcyBSZWNvcmQ8c3RyaW5nLCB1bmtub3duPjtcbiAgcmV0dXJuIHtcbiAgICBzY2hlbWFWZXJzaW9uOiAxLFxuICAgIHVubG9ja2VkTGV2ZWw6IGNsYW1wTGV2ZWwoci51bmxvY2tlZExldmVsKSxcbiAgICBjdXJyZW50TGV2ZWw6IGNsYW1wTGV2ZWwoci5jdXJyZW50TGV2ZWwpLFxuICAgIHRvdGFsR2xpbW1lcnM6IHR5cGVvZiByLnRvdGFsR2xpbW1lcnMgPT09ICdudW1iZXInICYmIE51bWJlci5pc0Zpbml0ZShyLnRvdGFsR2xpbW1lcnMpID8gTWF0aC5tYXgoMCwgci50b3RhbEdsaW1tZXJzKSA6IDAsXG4gICAgZWNob1NlZWRzQ29sbGVjdGVkOiBBcnJheS5pc0FycmF5KHIuZWNob1NlZWRzQ29sbGVjdGVkKVxuICAgICAgPyByLmVjaG9TZWVkc0NvbGxlY3RlZC5maWx0ZXIoKHMpOiBzIGlzIHN0cmluZyA9PiB0eXBlb2YgcyA9PT0gJ3N0cmluZycpXG4gICAgICA6IFtdLFxuICAgIGF1ZGlvOiB7XG4gICAgICBtdXNpY1ZvbHVtZTogdHlwZW9mIGF1ZGlvUmF3Lm11c2ljVm9sdW1lID09PSAnbnVtYmVyJyAmJiBOdW1iZXIuaXNGaW5pdGUoYXVkaW9SYXcubXVzaWNWb2x1bWUpXG4gICAgICAgID8gTWF0aC5taW4oMSwgTWF0aC5tYXgoMCwgYXVkaW9SYXcubXVzaWNWb2x1bWUpKVxuICAgICAgICA6IERFRkFVTFRfQVVESU8ubXVzaWNWb2x1bWUsXG4gICAgICBzZnhWb2x1bWU6IHR5cGVvZiBhdWRpb1Jhdy5zZnhWb2x1bWUgPT09ICdudW1iZXInICYmIE51bWJlci5pc0Zpbml0ZShhdWRpb1Jhdy5zZnhWb2x1bWUpXG4gICAgICAgID8gTWF0aC5taW4oMSwgTWF0aC5tYXgoMCwgYXVkaW9SYXcuc2Z4Vm9sdW1lKSlcbiAgICAgICAgOiBERUZBVUxUX0FVRElPLnNmeFZvbHVtZSxcbiAgICAgIG11dGVkOiB0eXBlb2YgYXVkaW9SYXcubXV0ZWQgPT09ICdib29sZWFuJyA/IGF1ZGlvUmF3Lm11dGVkIDogREVGQVVMVF9BVURJTy5tdXRlZCxcbiAgICB9LFxuICB9O1xufVxuXG5leHBvcnQgYXN5bmMgZnVuY3Rpb24gbG9hZFNhdmUoKTogUHJvbWlzZTxTYXZlRGF0YT4ge1xuICBjb25zdCBzdG9yYWdlID0gd2luZG93LnBpbGxvd2ZvcnQ/LnN0b3JhZ2U7XG4gIGlmIChzdG9yYWdlKSB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHZhbCA9IGF3YWl0IFByb21pc2UucmFjZShbXG4gICAgICAgIHN0b3JhZ2UuZ2V0PFNhdmVEYXRhPihTQVZFX0tFWSwgdW5kZWZpbmVkKSxcbiAgICAgICAgbmV3IFByb21pc2U8bnVsbD4oKHJlc29sdmUpID0+IHNldFRpbWVvdXQoKCkgPT4gcmVzb2x2ZShudWxsKSwgNjAwKSksXG4gICAgICBdKTtcbiAgICAgIGlmICh2YWwpIHJldHVybiBoeWRyYXRlU2F2ZSh2YWwpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbGJhY2sgYmVsb3dcbiAgICB9XG4gIH1cbiAgdHJ5IHtcbiAgICBjb25zdCByYXcgPSB3aW5kb3cubG9jYWxTdG9yYWdlLmdldEl0ZW0oU0FWRV9LRVkpO1xuICAgIGlmIChyYXcpIHJldHVybiBoeWRyYXRlU2F2ZShKU09OLnBhcnNlKHJhdykpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBTYW5kYm94ZWQgaWZyYW1lIGxvY2FsU3RvcmFnZSBmYWxsYmFja1xuICB9XG4gIGNvbnN0IG1lbSA9IE1FTU9SWV9TVE9SRS5nZXQoU0FWRV9LRVkpO1xuICByZXR1cm4gaHlkcmF0ZVNhdmUobWVtKTtcbn1cblxuZXhwb3J0IGFzeW5jIGZ1bmN0aW9uIHBlcnNpc3RTYXZlKGRhdGE6IFNhdmVEYXRhKTogUHJvbWlzZTx2b2lkPiB7XG4gIGNvbnN0IGNsZWFuID0gaHlkcmF0ZVNhdmUoZGF0YSk7XG4gIE1FTU9SWV9TVE9SRS5zZXQoU0FWRV9LRVksIGNsZWFuKTtcbiAgY29uc3Qgc3RvcmFnZSA9IHdpbmRvdy5waWxsb3dmb3J0Py5zdG9yYWdlO1xuICBpZiAoc3RvcmFnZSkge1xuICAgIHRyeSB7XG4gICAgICBhd2FpdCBzdG9yYWdlLnNldChTQVZFX0tFWSwgY2xlYW4pO1xuICAgICAgcmV0dXJuO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gRmFsbCB0aHJvdWdoXG4gICAgfVxuICB9XG4gIHRyeSB7XG4gICAgd2luZG93LmxvY2FsU3RvcmFnZS5zZXRJdGVtKFNBVkVfS0VZLCBKU09OLnN0cmluZ2lmeShjbGVhbikpO1xuICB9IGNhdGNoIHtcbiAgICAvLyBJZ25vcmUgaW4gc2FuZGJveFxuICB9XG59XG5cbmV4cG9ydCBmdW5jdGlvbiByZWdpc3RlckF1dG9TYXZlKGdldFNhdmU6ICgpID0+IFNhdmVEYXRhKTogKCkgPT4gdm9pZCB7XG4gIGNvbnN0IHN0b3JhZ2UgPSB3aW5kb3cucGlsbG93Zm9ydD8uc3RvcmFnZTtcbiAgaWYgKHN0b3JhZ2U/Lm9uQXV0b1NhdmUpIHtcbiAgICByZXR1cm4gc3RvcmFnZS5vbkF1dG9TYXZlKFxuICAgICAgKCkgPT4gKHsgW1NBVkVfS0VZXTogaHlkcmF0ZVNhdmUoZ2V0U2F2ZSgpKSB9KSxcbiAgICAgIHsgaW50ZXJ2YWxNczogMTAwMDAgfVxuICAgICk7XG4gIH1cbiAgcmV0dXJuICgpID0+IHt9O1xufVxuXG5leHBvcnQgZnVuY3Rpb24gc2V0VG91Y2hDb250cm9scyhtb2RlOiAnZ2FtZXBsYXknIHwgJ25vbmUnKTogdm9pZCB7XG4gIGlmIChtb2RlID09PSAnbm9uZScpIHtcbiAgICB3aW5kb3cucGlsbG93Zm9ydD8uZ2FtZXBhZD8uc2V0Q29udHJvbHMobnVsbCk7XG4gICAgcmV0dXJuO1xuICB9XG4gIHdpbmRvdy5waWxsb3dmb3J0Py5nYW1lcGFkPy5zZXRDb250cm9scyh7XG4gICAgZHBhZDogJ3dhc2QnLFxuICAgIGE6IHsgbGFiZWw6ICdKdW1wJywga2V5OiAnU3BhY2UnIH0sXG4gICAgYjogeyBsYWJlbDogJ1N0cmlrZScsIGtleTogJ0tleUonIH0sXG4gICAgeDogeyBsYWJlbDogJ1RocmVhZCcsIGtleTogJ0tleUsnIH0sXG4gICAgeTogeyBsYWJlbDogJ1VzZScsIGtleTogJ0tleUUnIH0sXG4gIH0pO1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIEhhcmR3YXJlUGFkU3RhdGUge1xuICBtb3ZlWDogbnVtYmVyO1xuICBkb3duOiBib29sZWFuO1xuICBqdW1wSGVsZDogYm9vbGVhbjtcbiAganVtcEp1c3Q6IGJvb2xlYW47XG4gIHN0cmlrZUp1c3Q6IGJvb2xlYW47XG4gIHRocmVhZEp1c3Q6IGJvb2xlYW47XG4gIGludGVyYWN0SnVzdDogYm9vbGVhbjtcbiAgcGF1c2VKdXN0OiBib29sZWFuO1xufVxuXG5jb25zdCBwcmV2QnV0dG9ucyA9IG5ldyBNYXA8bnVtYmVyLCBib29sZWFuPigpO1xuXG5leHBvcnQgZnVuY3Rpb24gcG9sbEhhcmR3YXJlR2FtZXBhZCgpOiBIYXJkd2FyZVBhZFN0YXRlIHtcbiAgY29uc3Qgc3RhdGU6IEhhcmR3YXJlUGFkU3RhdGUgPSB7XG4gICAgbW92ZVg6IDAsXG4gICAgZG93bjogZmFsc2UsXG4gICAganVtcEhlbGQ6IGZhbHNlLFxuICAgIGp1bXBKdXN0OiBmYWxzZSxcbiAgICBzdHJpa2VKdXN0OiBmYWxzZSxcbiAgICB0aHJlYWRKdXN0OiBmYWxzZSxcbiAgICBpbnRlcmFjdEp1c3Q6IGZhbHNlLFxuICAgIHBhdXNlSnVzdDogZmFsc2UsXG4gIH07XG4gIGlmICh0eXBlb2YgbmF2aWdhdG9yID09PSAndW5kZWZpbmVkJyB8fCAhbmF2aWdhdG9yLmdldEdhbWVwYWRzKSByZXR1cm4gc3RhdGU7XG4gIGNvbnN0IHBhZHMgPSBuYXZpZ2F0b3IuZ2V0R2FtZXBhZHMoKTtcbiAgY29uc3QgcGFkID0gcGFkcz8uWzBdO1xuICBpZiAoIXBhZCkgcmV0dXJuIHN0YXRlO1xuXG4gIGNvbnN0IGF4ID0gcGFkLmF4ZXNbMF0gPz8gMDtcbiAgY29uc3QgYXkgPSBwYWQuYXhlc1sxXSA/PyAwO1xuICBpZiAoTWF0aC5hYnMoYXgpID4gMC4yMikgc3RhdGUubW92ZVggPSBheDtcbiAgaWYgKGF5ID4gMC41NSB8fCBwYWQuYnV0dG9uc1sxM10/LnByZXNzZWQpIHN0YXRlLmRvd24gPSB0cnVlO1xuICBpZiAocGFkLmJ1dHRvbnNbMTRdPy5wcmVzc2VkKSBzdGF0ZS5tb3ZlWCA9IC0xO1xuICBpZiAocGFkLmJ1dHRvbnNbMTVdPy5wcmVzc2VkKSBzdGF0ZS5tb3ZlWCA9IDE7XG5cbiAgY29uc3QgaXNQcmVzc2VkID0gKGlkeDogbnVtYmVyKSA9PiBCb29sZWFuKHBhZC5idXR0b25zW2lkeF0/LnByZXNzZWQpO1xuICBjb25zdCBqdXN0UHJlc3NlZCA9IChpZHg6IG51bWJlcikgPT4ge1xuICAgIGNvbnN0IGN1ciA9IGlzUHJlc3NlZChpZHgpO1xuICAgIGNvbnN0IHByZXYgPSBwcmV2QnV0dG9ucy5nZXQoaWR4KSA/PyBmYWxzZTtcbiAgICBwcmV2QnV0dG9ucy5zZXQoaWR4LCBjdXIpO1xuICAgIHJldHVybiBjdXIgJiYgIXByZXY7XG4gIH07XG5cbiAgc3RhdGUuanVtcEhlbGQgPSBpc1ByZXNzZWQoMCk7XG4gIHN0YXRlLmp1bXBKdXN0ID0ganVzdFByZXNzZWQoMCk7XG4gIHN0YXRlLnN0cmlrZUp1c3QgPSBqdXN0UHJlc3NlZCgyKSB8fCBqdXN0UHJlc3NlZCgxKTtcbiAgc3RhdGUudGhyZWFkSnVzdCA9IGp1c3RQcmVzc2VkKDMpIHx8IGp1c3RQcmVzc2VkKDUpO1xuICBzdGF0ZS5pbnRlcmFjdEp1c3QgPSBqdXN0UHJlc3NlZCg0KTtcbiAgc3RhdGUucGF1c2VKdXN0ID0ganVzdFByZXNzZWQoOSk7XG4gIHJldHVybiBzdGF0ZTtcbn1cbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5pbXBvcnQgeyBBdWRpb1NldHRpbmdzIH0gZnJvbSAnLi4vdHlwZXMnO1xuaW1wb3J0IHsgREVGQVVMVF9BVURJTyB9IGZyb20gJy4uL3BsYXRmb3JtJztcblxuY2xhc3MgQXVkaW9NYW5hZ2VyIHtcbiAgcHJpdmF0ZSBzY2VuZTogUGhhc2VyLlNjZW5lIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgY3VycmVudEJnbTogUGhhc2VyLlNvdW5kLkJhc2VTb3VuZCB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIGN1cnJlbnRCZ21LZXkgPSAnJztcbiAgcHJpdmF0ZSBzZXR0aW5nczogQXVkaW9TZXR0aW5ncyA9IHsgLi4uREVGQVVMVF9BVURJTyB9O1xuICBwcml2YXRlIHVubG9ja2VkID0gZmFsc2U7XG4gIHByaXZhdGUgYW1iaWVudEN0eDogQXVkaW9Db250ZXh0IHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgYW1iaWVudEdhaW46IEdhaW5Ob2RlIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgYW1iaWVudFN0YXJ0ZWQgPSBmYWxzZTtcblxuICBhdHRhY2hTY2VuZShzY2VuZTogUGhhc2VyLlNjZW5lKTogdm9pZCB7XG4gICAgdGhpcy5zY2VuZSA9IHNjZW5lO1xuICAgIGNvbnN0IHVubG9jayA9ICgpID0+IHtcbiAgICAgIHRoaXMudW5sb2NrZWQgPSB0cnVlO1xuICAgICAgaWYgKHRoaXMuc2NlbmU/LnNvdW5kICYmICdjb250ZXh0JyBpbiB0aGlzLnNjZW5lLnNvdW5kKSB7XG4gICAgICAgIGNvbnN0IGN0eCA9ICh0aGlzLnNjZW5lLnNvdW5kIGFzIFBoYXNlci5Tb3VuZC5XZWJBdWRpb1NvdW5kTWFuYWdlcikuY29udGV4dDtcbiAgICAgICAgaWYgKGN0eCAmJiBjdHguc3RhdGUgPT09ICdzdXNwZW5kZWQnKSB7XG4gICAgICAgICAgY3R4LnJlc3VtZSgpLmNhdGNoKCgpID0+IHt9KTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgICAgdGhpcy5zdGFydEFtYmllbnRCZWQoKTtcbiAgICAgIGlmICh0aGlzLmN1cnJlbnRCZ21LZXkgJiYgIXRoaXMuY3VycmVudEJnbT8uaXNQbGF5aW5nKSB7XG4gICAgICAgIHRoaXMucGxheUJnbSh0aGlzLmN1cnJlbnRCZ21LZXksIHRydWUpO1xuICAgICAgfVxuICAgIH07XG4gICAgc2NlbmUuaW5wdXQub25jZSgncG9pbnRlcmRvd24nLCB1bmxvY2spO1xuICAgIHNjZW5lLmlucHV0LmtleWJvYXJkPy5vbmNlKCdrZXlkb3duJywgdW5sb2NrKTtcbiAgfVxuXG4gIHNldFNldHRpbmdzKG5leHQ6IEF1ZGlvU2V0dGluZ3MpOiB2b2lkIHtcbiAgICB0aGlzLnNldHRpbmdzID0geyAuLi5uZXh0IH07XG4gICAgdGhpcy5hcHBseVZvbHVtZXMoKTtcbiAgfVxuXG4gIGdldFNldHRpbmdzKCk6IEF1ZGlvU2V0dGluZ3Mge1xuICAgIHJldHVybiB7IC4uLnRoaXMuc2V0dGluZ3MgfTtcbiAgfVxuXG4gIHRvZ2dsZU11dGUoKTogQXVkaW9TZXR0aW5ncyB7XG4gICAgdGhpcy5zZXR0aW5ncy5tdXRlZCA9ICF0aGlzLnNldHRpbmdzLm11dGVkO1xuICAgIHRoaXMuYXBwbHlWb2x1bWVzKCk7XG4gICAgcmV0dXJuIHRoaXMuZ2V0U2V0dGluZ3MoKTtcbiAgfVxuXG4gIHByaXZhdGUgYXBwbHlWb2x1bWVzKCk6IHZvaWQge1xuICAgIGNvbnN0IG1Wb2wgPSB0aGlzLnNldHRpbmdzLm11dGVkID8gMCA6IHRoaXMuc2V0dGluZ3MubXVzaWNWb2x1bWU7XG4gICAgaWYgKHRoaXMuY3VycmVudEJnbSAmJiAnc2V0Vm9sdW1lJyBpbiB0aGlzLmN1cnJlbnRCZ20pIHtcbiAgICAgICh0aGlzLmN1cnJlbnRCZ20gYXMgUGhhc2VyLlNvdW5kLldlYkF1ZGlvU291bmQpLnNldFZvbHVtZShtVm9sICogMC42NSk7XG4gICAgfVxuICAgIGlmICh0aGlzLmFtYmllbnRHYWluICYmIHRoaXMuYW1iaWVudEN0eCkge1xuICAgICAgY29uc3QgYVZvbCA9IHRoaXMuc2V0dGluZ3MubXV0ZWQgPyAwIDogdGhpcy5zZXR0aW5ncy5zZnhWb2x1bWUgKiAwLjA0NTtcbiAgICAgIHRoaXMuYW1iaWVudEdhaW4uZ2Fpbi5zZXRUYXJnZXRBdFRpbWUoYVZvbCwgdGhpcy5hbWJpZW50Q3R4LmN1cnJlbnRUaW1lLCAwLjEpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc3RhcnRBbWJpZW50QmVkKCk6IHZvaWQge1xuICAgIGlmICh0aGlzLmFtYmllbnRTdGFydGVkKSByZXR1cm47XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IHNvdW5kTWdyID0gdGhpcy5zY2VuZT8uc291bmQgYXMgUGhhc2VyLlNvdW5kLldlYkF1ZGlvU291bmRNYW5hZ2VyIHwgdW5kZWZpbmVkO1xuICAgICAgY29uc3QgY3R4ID0gc291bmRNZ3I/LmNvbnRleHQ7XG4gICAgICBpZiAoIWN0eCkgcmV0dXJuO1xuICAgICAgdGhpcy5hbWJpZW50Q3R4ID0gY3R4O1xuICAgICAgdGhpcy5hbWJpZW50U3RhcnRlZCA9IHRydWU7XG5cbiAgICAgIC8vIFNvZnQgZmlsdGVyZWQgYnJlZXplICYgZGlzdGFudCB3YXRlciBhbWJpZW5jZVxuICAgICAgY29uc3QgYnVmZmVyU2l6ZSA9IGN0eC5zYW1wbGVSYXRlICogMjtcbiAgICAgIGNvbnN0IGJ1ZmZlciA9IGN0eC5jcmVhdGVCdWZmZXIoMSwgYnVmZmVyU2l6ZSwgY3R4LnNhbXBsZVJhdGUpO1xuICAgICAgY29uc3QgZGF0YSA9IGJ1ZmZlci5nZXRDaGFubmVsRGF0YSgwKTtcbiAgICAgIGxldCBsYXN0T3V0ID0gMDtcbiAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgYnVmZmVyU2l6ZTsgaSsrKSB7XG4gICAgICAgIGNvbnN0IHdoaXRlID0gTWF0aC5yYW5kb20oKSAqIDIgLSAxO1xuICAgICAgICBkYXRhW2ldID0gKGxhc3RPdXQgKyAwLjAyICogd2hpdGUpIC8gMS4wMjtcbiAgICAgICAgbGFzdE91dCA9IGRhdGFbaV07XG4gICAgICAgIGRhdGFbaV0gKj0gMi4yO1xuICAgICAgfVxuICAgICAgY29uc3Qgc3JjID0gY3R4LmNyZWF0ZUJ1ZmZlclNvdXJjZSgpO1xuICAgICAgc3JjLmJ1ZmZlciA9IGJ1ZmZlcjtcbiAgICAgIHNyYy5sb29wID0gdHJ1ZTtcblxuICAgICAgY29uc3QgZmlsdGVyID0gY3R4LmNyZWF0ZUJpcXVhZEZpbHRlcigpO1xuICAgICAgZmlsdGVyLnR5cGUgPSAnYmFuZHBhc3MnO1xuICAgICAgZmlsdGVyLmZyZXF1ZW5jeS52YWx1ZSA9IDUyMDtcbiAgICAgIGZpbHRlci5RLnZhbHVlID0gMC43O1xuXG4gICAgICBjb25zdCBnYWluID0gY3R4LmNyZWF0ZUdhaW4oKTtcbiAgICAgIGdhaW4uZ2Fpbi52YWx1ZSA9IHRoaXMuc2V0dGluZ3MubXV0ZWQgPyAwIDogdGhpcy5zZXR0aW5ncy5zZnhWb2x1bWUgKiAwLjA0NTtcbiAgICAgIHRoaXMuYW1iaWVudEdhaW4gPSBnYWluO1xuXG4gICAgICBzcmMuY29ubmVjdChmaWx0ZXIpO1xuICAgICAgZmlsdGVyLmNvbm5lY3QoZ2Fpbik7XG4gICAgICBnYWluLmNvbm5lY3QoY3R4LmRlc3RpbmF0aW9uKTtcbiAgICAgIHNyYy5zdGFydCgpO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gSWdub3JlIGlmIEF1ZGlvQ29udGV4dCB1bmF2YWlsYWJsZVxuICAgIH1cbiAgfVxuXG4gIHBsYXlCZ20oa2V5OiBzdHJpbmcsIGZvcmNlID0gZmFsc2UpOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuc2NlbmUpIHJldHVybjtcbiAgICBpZiAodGhpcy5jdXJyZW50QmdtS2V5ID09PSBrZXkgJiYgdGhpcy5jdXJyZW50QmdtPy5pc1BsYXlpbmcgJiYgIWZvcmNlKSByZXR1cm47XG4gICAgdGhpcy5jdXJyZW50QmdtS2V5ID0ga2V5O1xuXG4gICAgaWYgKCF0aGlzLnNjZW5lLmNhY2hlLmF1ZGlvLmV4aXN0cyhrZXkpKSByZXR1cm47XG4gICAgaWYgKHRoaXMuY3VycmVudEJnbSkge1xuICAgICAgdHJ5IHtcbiAgICAgICAgdGhpcy5jdXJyZW50QmdtLnN0b3AoKTtcbiAgICAgICAgdGhpcy5jdXJyZW50QmdtLmRlc3Ryb3koKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBJZ25vcmVcbiAgICAgIH1cbiAgICAgIHRoaXMuY3VycmVudEJnbSA9IG51bGw7XG4gICAgfVxuXG4gICAgY29uc3Qgdm9sID0gdGhpcy5zZXR0aW5ncy5tdXRlZCA/IDAgOiB0aGlzLnNldHRpbmdzLm11c2ljVm9sdW1lICogMC42NTtcbiAgICB0cnkge1xuICAgICAgdGhpcy5jdXJyZW50QmdtID0gdGhpcy5zY2VuZS5zb3VuZC5hZGQoa2V5LCB7IGxvb3A6IHRydWUsIHZvbHVtZTogdm9sIH0pO1xuICAgICAgaWYgKHRoaXMudW5sb2NrZWQgfHwgIXRoaXMuc2NlbmUuc291bmQubG9ja2VkKSB7XG4gICAgICAgIHRoaXMuY3VycmVudEJnbS5wbGF5KCk7XG4gICAgICB9XG4gICAgfSBjYXRjaCB7XG4gICAgICAvLyBBdWRpbyBsb2NrZWQgdW50aWwgZ2VzdHVyZVxuICAgIH1cbiAgfVxuXG4gIHN0b3BCZ20oKTogdm9pZCB7XG4gICAgaWYgKHRoaXMuY3VycmVudEJnbSkge1xuICAgICAgdHJ5IHtcbiAgICAgICAgdGhpcy5jdXJyZW50QmdtLnN0b3AoKTtcbiAgICAgICAgdGhpcy5jdXJyZW50QmdtLmRlc3Ryb3koKTtcbiAgICAgIH0gY2F0Y2gge1xuICAgICAgICAvLyBJZ25vcmVcbiAgICAgIH1cbiAgICAgIHRoaXMuY3VycmVudEJnbSA9IG51bGw7XG4gICAgfVxuICAgIHRoaXMuY3VycmVudEJnbUtleSA9ICcnO1xuICB9XG5cbiAgcGxheVNmeChrZXk6IHN0cmluZywgdm9sdW1lU2NhbGUgPSAxLjAsIHJhdGUgPSAxLjApOiB2b2lkIHtcbiAgICBpZiAoIXRoaXMuc2NlbmUgfHwgdGhpcy5zZXR0aW5ncy5tdXRlZCkgcmV0dXJuO1xuICAgIGlmICghdGhpcy5zY2VuZS5jYWNoZS5hdWRpby5leGlzdHMoa2V5KSkgcmV0dXJuO1xuICAgIGNvbnN0IHZvbCA9IE1hdGgubWluKDEsIHRoaXMuc2V0dGluZ3Muc2Z4Vm9sdW1lICogdm9sdW1lU2NhbGUpO1xuICAgIGlmICh2b2wgPD0gMC4wMSkgcmV0dXJuO1xuICAgIHRyeSB7XG4gICAgICB0aGlzLnNjZW5lLnNvdW5kLnBsYXkoa2V5LCB7IHZvbHVtZTogdm9sLCByYXRlIH0pO1xuICAgIH0gY2F0Y2gge1xuICAgICAgLy8gSWdub3JlIGJlZm9yZSB1bmxvY2tcbiAgICB9XG4gIH1cbn1cblxuZXhwb3J0IGNvbnN0IGF1ZGlvU3lzdGVtID0gbmV3IEF1ZGlvTWFuYWdlcigpO1xuIiwgImltcG9ydCB7IExldmVsRGVmLCBMZXZlbElkIH0gZnJvbSAnLi4vdHlwZXMnO1xuXG5leHBvcnQgY29uc3QgTEVWRUxTOiBSZWNvcmQ8TGV2ZWxJZCwgTGV2ZWxEZWY+ID0ge1xuICAxOiB7XG4gICAgaWQ6IDEsXG4gICAgbmFtZTogJ1RoZSBXaGlzcGVyaW5nIENhbm9weScsXG4gICAgc3VidGl0bGU6ICdDaGFwdGVyIEkgXHUyMDIyIFN1bmxpdCBBbmNpZW50IFdvb2RzJyxcbiAgICB3b3JsZFdpZHRoOiA0ODAwLFxuICAgIHdvcmxkSGVpZ2h0OiA5MDAsXG4gICAgc3Bhd246IHsgeDogMTQwLCB5OiA2NzAgfSxcbiAgICBleGl0R2F0ZTogeyB4OiA0NjIwLCB5OiA1OTAsIGxhYmVsOiAnRW50ZXIgRW1iZXJnbGFzcyBDYXNjYWRlcycgfSxcbiAgICBza3lLZXk6ICdsMV9za3knLFxuICAgIG1pZEtleTogJ2wxX21pZCcsXG4gICAgcGxhdGZvcm1LZXk6ICdwbGF0Zm9ybV9mb3Jlc3QnLFxuICAgIGJnbUtleTogJ2JnbV9mb3Jlc3QnLFxuICAgIGFtYmllbnRDb2xvcjogMHhmZmU0YTAsXG4gICAgZm9nVGludDogMHgxZTRhNDQsXG4gICAgcGxhdGZvcm1zOiBbXG4gICAgICB7IHg6IDAsIHk6IDc0MCwgdzogOTIwLCBoOiAxNjAsIGtpbmQ6ICdzb2xpZCcgfSxcbiAgICAgIHsgeDogNDMwLCB5OiA2MjAsIHc6IDIzMCwgaDogNDgsIGtpbmQ6ICdzb2xpZCcgfSxcbiAgICAgIHsgeDogNzQwLCB5OiA1NjAsIHc6IDIwMCwgaDogNDgsIGtpbmQ6ICdzb2xpZCcgfSxcbiAgICAgIC8vIEdlbnRsZSBmaXJzdCBnYXAgd2l0aCByZWNvdmVyeSBzaGVsZlxuICAgICAgeyB4OiA5ODAsIHk6IDY5MCwgdzogMTkwLCBoOiA0OCwga2luZDogJ3NvbGlkJyB9LFxuICAgICAgeyB4OiAxMTkwLCB5OiA3NDAsIHc6IDQ2MCwgaDogMTYwLCBraW5kOiAnc29saWQnIH0sXG4gICAgICAvLyBGYWxsaW5nIGJyYW5jaCBicmlkZ2Ugb3ZlciBsb3dlciByb290IHNoZWxmXG4gICAgICB7IHg6IDE0NjAsIHk6IDYxNSwgdzogMTUwLCBoOiA0NCwga2luZDogJ2ZhbGxpbmcnIH0sXG4gICAgICB7IHg6IDE2NzAsIHk6IDU4NSwgdzogMTUwLCBoOiA0NCwga2luZDogJ2ZhbGxpbmcnIH0sXG4gICAgICB7IHg6IDE2ODAsIHk6IDc5MCwgdzogMjYwLCBoOiAxMTAsIGtpbmQ6ICdzb2xpZCcgfSwgLy8gc2FmZXR5IGxvd2VyIHJvb3RcbiAgICAgIHsgeDogMTg5MCwgeTogNzEwLCB3OiA0MjAsIGg6IDE5MCwga2luZDogJ3NvbGlkJyB9LFxuICAgICAgLy8gSGlnaCBjYW5vcHkgcm91dGUgZnJvbSBib3VuY2UgbXVzaHJvb21cbiAgICAgIHsgeDogMjA0MCwgeTogNDU1LCB3OiAzMTAsIGg6IDQ4LCBraW5kOiAnc29saWQnIH0sXG4gICAgICAvLyBDaGVja3BvaW50IDEgcGxhdGVhdVxuICAgICAgeyB4OiAyMzYwLCB5OiA2OTAsIHc6IDQyMCwgaDogMjEwLCBraW5kOiAnc29saWQnIH0sXG4gICAgICAvLyBWaW5lIGdvcmdlIHNhZmV0eSBsb3dlciBib3VuY2UgaXNsYW5kXG4gICAgICB7IHg6IDI5NDAsIHk6IDc5MCwgdzogMTYwLCBoOiAxMTAsIGtpbmQ6ICdzb2xpZCcgfSxcbiAgICAgIC8vIFBvc3QtdmluZSBmb3Jlc3QgY2xpZmYgKyBzZWNyZXQgdHJlZSBob2xsb3dcbiAgICAgIHsgeDogMzIxMCwgeTogNjkwLCB3OiA2NjAsIGg6IDIxMCwga2luZDogJ3NvbGlkJyB9LFxuICAgICAgeyB4OiAzMzIwLCB5OiA1MzUsIHc6IDQyMCwgaDogNDgsIGtpbmQ6ICdzb2xpZCcgfSxcbiAgICAgIC8vIEFzY2VudCB0b3dhcmQgTGV2ZWwgMSBleGl0XG4gICAgICB7IHg6IDM5MjAsIHk6IDY2MCwgdzogMjIwLCBoOiA0OCwga2luZDogJ3NvbGlkJyB9LFxuICAgICAgeyB4OiA0MTYwLCB5OiA1OTAsIHc6IDIyMCwgaDogNDgsIGtpbmQ6ICdzb2xpZCcgfSxcbiAgICAgIHsgeDogNDIyMCwgeTogNDMwLCB3OiAyMDAsIGg6IDQ0LCBraW5kOiAnc29saWQnIH0sIC8vIGhpZ2ggc2VjcmV0IGJyYW5jaFxuICAgICAgeyB4OiA0NDIwLCB5OiA2NjAsIHc6IDM4MCwgaDogMjQwLCBraW5kOiAnc29saWQnIH0sXG4gICAgXSxcbiAgICBib3VuY2VzOiBbXG4gICAgICB7IHg6IDIwODAsIHk6IDcxMCwgcG93ZXI6IDc5MCB9LFxuICAgICAgeyB4OiAyOTkwLCB5OiA3OTAsIHBvd2VyOiA3OTAgfSxcbiAgICAgIHsgeDogMzk4MCwgeTogNjYwLCBwb3dlcjogNzUwIH0sXG4gICAgXSxcbiAgICB2aW5lczogW1xuICAgICAgeyB4OiAyODgwLCB5OiAzNjAsIGxlbmd0aDogMTkwIH0sXG4gICAgICB7IHg6IDMwODAsIHk6IDM1MCwgbGVuZ3RoOiAxOTAgfSxcbiAgICBdLFxuICAgIGFuY2hvcnM6IFtdLFxuICAgIGZyYWdpbGVzOiBbXSxcbiAgICBwbGF0ZXM6IFtdLFxuICAgIGVuZW1pZXM6IFtcbiAgICAgIHsgaWQ6ICdsMV9lMScsIHR5cGU6ICdzcHJpZ2dhbicsIHg6IDEzNjAsIHk6IDc0MCwgcGF0cm9sTWluWDogMTIzMCwgcGF0cm9sTWF4WDogMTYwMCB9LFxuICAgICAgeyBpZDogJ2wxX2UyJywgdHlwZTogJ3NwcmlnZ2FuJywgeDogMjU2MCwgeTogNjkwLCBwYXRyb2xNaW5YOiAyNDIwLCBwYXRyb2xNYXhYOiAyNzQwIH0sXG4gICAgICB7IGlkOiAnbDFfZTMnLCB0eXBlOiAnc3ByaWdnYW4nLCB4OiAzNTIwLCB5OiA1MzUsIHBhdHJvbE1pblg6IDMzNTAsIHBhdHJvbE1heFg6IDM3MDAgfSxcbiAgICAgIHsgaWQ6ICdsMV9lNCcsIHR5cGU6ICd3aXNwJywgeDogNDEyMCwgeTogNDgwLCBwYXRyb2xNaW5YOiA0MDAwLCBwYXRyb2xNYXhYOiA0MzAwLCBmbG9hdEFtcDogMjggfSxcbiAgICBdLFxuICAgIGNvbGxlY3RpYmxlczogW1xuICAgICAgLy8gR2xpbW1lcnMgZ3VpZGluZyBlYXJseSBqdW1wc1xuICAgICAgeyBpZDogJ2wxX2cxJywgdHlwZTogJ2dsaW1tZXInLCB4OiAzNDAsIHk6IDY4MCB9LFxuICAgICAgeyBpZDogJ2wxX2cyJywgdHlwZTogJ2dsaW1tZXInLCB4OiA0OTAsIHk6IDU2MCB9LFxuICAgICAgeyBpZDogJ2wxX2czJywgdHlwZTogJ2dsaW1tZXInLCB4OiA1ODAsIHk6IDU2MCB9LFxuICAgICAgeyBpZDogJ2wxX2c0JywgdHlwZTogJ2dsaW1tZXInLCB4OiA4MjAsIHk6IDUwMCB9LFxuICAgICAgeyBpZDogJ2wxX2c1JywgdHlwZTogJ2dsaW1tZXInLCB4OiAxMDYwLCB5OiA2MjAgfSxcbiAgICAgIHsgaWQ6ICdsMV9nNicsIHR5cGU6ICdnbGltbWVyJywgeDogMTUyMCwgeTogNTQwIH0sXG4gICAgICB7IGlkOiAnbDFfZzcnLCB0eXBlOiAnZ2xpbW1lcicsIHg6IDE3NDAsIHk6IDUxMCB9LFxuICAgICAgeyBpZDogJ2wxX2c4JywgdHlwZTogJ2dsaW1tZXInLCB4OiAyMDgwLCB5OiA1NDAgfSxcbiAgICAgIHsgaWQ6ICdsMV9nOScsIHR5cGU6ICdnbGltbWVyJywgeDogMjg4MCwgeTogNTcwIH0sXG4gICAgICB7IGlkOiAnbDFfZzEwJywgdHlwZTogJ2dsaW1tZXInLCB4OiAzMDgwLCB5OiA1NjAgfSxcbiAgICAgIHsgaWQ6ICdsMV9nMTEnLCB0eXBlOiAnZ2xpbW1lcicsIHg6IDM0NjAsIHk6IDYzNSwgc2VjcmV0OiB0cnVlIH0sXG4gICAgICB7IGlkOiAnbDFfZzEyJywgdHlwZTogJ2dsaW1tZXInLCB4OiAzNTgwLCB5OiA2MzUsIHNlY3JldDogdHJ1ZSB9LFxuICAgICAgeyBpZDogJ2wxX2cxMycsIHR5cGU6ICdnbGltbWVyJywgeDogNDI1MCwgeTogNTI1IH0sXG4gICAgICB7IGlkOiAnbDFfZzE0JywgdHlwZTogJ2dsaW1tZXInLCB4OiA0NTEwLCB5OiA1OTAgfSxcbiAgICAgIC8vIDMgRWNobyBTZWVkc1xuICAgICAgeyBpZDogJ2wxX3NlZWRfMScsIHR5cGU6ICdlY2hvX3NlZWQnLCB4OiAyMjMwLCB5OiAzOTAsIHNlY3JldDogdHJ1ZSB9LFxuICAgICAgeyBpZDogJ2wxX3NlZWRfMicsIHR5cGU6ICdlY2hvX3NlZWQnLCB4OiAzNTIwLCB5OiA2MzUsIHNlY3JldDogdHJ1ZSB9LFxuICAgICAgeyBpZDogJ2wxX3NlZWRfMycsIHR5cGU6ICdlY2hvX3NlZWQnLCB4OiA0MzIwLCB5OiAzNzAsIHNlY3JldDogdHJ1ZSB9LFxuICAgIF0sXG4gICAgY2hlY2twb2ludHM6IFtcbiAgICAgIHsgaWQ6ICdsMV9jcDEnLCB4OiAyNDMwLCB5OiA2OTAgfSxcbiAgICAgIHsgaWQ6ICdsMV9jcDInLCB4OiA0NDcwLCB5OiA2NjAgfSxcbiAgICBdLFxuICAgIGhhemFyZHM6IFtcbiAgICAgIHsgeDogMjE1MCwgeTogNzEwLCB3OiA5NSwgaDogMzYsIGtpbmQ6ICd0aG9ybnMnIH0sXG4gICAgICB7IHg6IDM2ODAsIHk6IDY5MCwgdzogMTAwLCBoOiAzNiwga2luZDogJ3Rob3JucycgfSxcbiAgICBdLFxuICAgIGN1cnJlbnRzOiBbXSxcbiAgICB3YXRlcmZhbGxzOiBbXSxcbiAgICBzZWNyZXRDb3ZlcnM6IFtcbiAgICAgIHsgeDogMzMyMCwgeTogNTYwLCB3OiA0MjAsIGg6IDEzMCwgaGludFRleHQ6ICdIaWRkZW4gSG9sbG93JyB9LFxuICAgIF0sXG4gICAgZmxvd2VyczogW1xuICAgICAgeyB4OiAyNDAsIHk6IDc0MCwgc2NhbGU6IDAuMzQgfSxcbiAgICAgIHsgeDogNjQwLCB5OiA3NDAsIHNjYWxlOiAwLjM4IH0sXG4gICAgICB7IHg6IDEyNjAsIHk6IDc0MCwgc2NhbGU6IDAuMzIgfSxcbiAgICAgIHsgeDogMTk2MCwgeTogNzEwLCBzY2FsZTogMC4zNiB9LFxuICAgICAgeyB4OiAyNjMwLCB5OiA2OTAsIHNjYWxlOiAwLjM1IH0sXG4gICAgICB7IHg6IDMyOTAsIHk6IDY5MCwgc2NhbGU6IDAuMzIgfSxcbiAgICAgIHsgeDogNDU0MCwgeTogNjYwLCBzY2FsZTogMC4zNiB9LFxuICAgIF0sXG4gICAgdHV0b3JpYWxzOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAndHV0X21vdmUnLFxuICAgICAgICB4OiAxNTAsXG4gICAgICAgIHk6IDY2MCxcbiAgICAgICAgdGl0bGU6ICdSdW4gJiBKdW1wJyxcbiAgICAgICAgYm9keTogJ0EgLyBEIG9yIEFycm93cyB0byBtb3ZlIFx1MjAyMiBTcGFjZSB0byBKdW1wIChob2xkIGZvciBoaWdoZXIpJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAndHV0X2dsaWRlJyxcbiAgICAgICAgeDogNzgwLFxuICAgICAgICB5OiA1NDAsXG4gICAgICAgIHRpdGxlOiAnRG91YmxlIEp1bXAgJiBTY2FyZiBHbGlkZScsXG4gICAgICAgIGJvZHk6ICdQcmVzcyBTcGFjZSBtaWQtYWlyIHRvIERvdWJsZSBKdW1wIFx1MjAyMiBIb2xkIFNwYWNlIHdoaWxlIGZhbGxpbmcgdG8gR2xpZGUnLFxuICAgICAgfSxcbiAgICAgIHtcbiAgICAgICAgaWQ6ICd0dXRfc3RyaWtlJyxcbiAgICAgICAgeDogMTE4MCxcbiAgICAgICAgeTogNjgwLFxuICAgICAgICB0aXRsZTogJ01hZ2ljYWwgU3RyaWtlJyxcbiAgICAgICAgYm9keTogJ1ByZXNzIEogdG8gdW5sZWFzaCBhIE1hZ2ljYWwgU3RyaWtlICh3b3JrcyBvbiBncm91bmQgb3IgYWlyYm9ybmUpJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAndHV0X3ZpbmUnLFxuICAgICAgICB4OiAyNzEwLFxuICAgICAgICB5OiA2NDAsXG4gICAgICAgIHRpdGxlOiAnU3dpbmdpbmcgVmluZXMnLFxuICAgICAgICBib2R5OiAnSnVtcCBvbnRvIGEgdmluZSB0byBzd2luZyBcdTIwMjIgUHJlc3MgU3BhY2UgdG8gbGVhcCBhY3Jvc3MgdGhlIGNoYXNtJyxcbiAgICAgIH0sXG4gICAgICB7XG4gICAgICAgIGlkOiAndHV0X2ludGVyYWN0JyxcbiAgICAgICAgeDogNDQ2MCxcbiAgICAgICAgeTogNjEwLFxuICAgICAgICB0aXRsZTogJ0FuY2llbnQgR2F0ZScsXG4gICAgICAgIGJvZHk6ICdQcmVzcyBFIGF0IHRoZSBTaHJpbmUgR2F0ZSB0byBqb3VybmV5IG9ud2FyZCcsXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG5cbiAgMjoge1xuICAgIGlkOiAyLFxuICAgIG5hbWU6ICdUaGUgRW1iZXJnbGFzcyBDYXNjYWRlcycsXG4gICAgc3VidGl0bGU6ICdDaGFwdGVyIElJIFx1MjAyMiBDcnlzdGFsIFdhdGVyZmFsbHMgJiBSdWluZWQgQXJjaGVzJyxcbiAgICB3b3JsZFdpZHRoOiA1NDAwLFxuICAgIHdvcmxkSGVpZ2h0OiAxMDgwLFxuICAgIHNwYXduOiB7IHg6IDEzMCwgeTogNzIwIH0sXG4gICAgZXhpdEdhdGU6IHsgeDogNTIxMCwgeTogNjUwLCBsYWJlbDogJ0Rlc2NlbmQgdG8gUm9vdGJvdW5kIFNocmluZScgfSxcbiAgICBza3lLZXk6ICdsMl9za3knLFxuICAgIG1pZEtleTogJ2wyX21pZCcsXG4gICAgcGxhdGZvcm1LZXk6ICdwbGF0Zm9ybV9zdG9uZScsXG4gICAgYmdtS2V5OiAnYmdtX2Nhc2NhZGVzJyxcbiAgICBhbWJpZW50Q29sb3I6IDB4OGJlOWZmLFxuICAgIGZvZ1RpbnQ6IDB4MTkzNjRmLFxuICAgIHBsYXRmb3JtczogW1xuICAgICAgeyB4OiAwLCB5OiA3OTAsIHc6IDY2MCwgaDogMjkwLCBraW5kOiAnc29saWQnIH0sXG4gICAgICAvLyBMYW5kaW5nIGFmdGVyIGZpcnN0IEVjaG8gVGhyZWFkIHN3aW5nXG4gICAgICB7IHg6IDEwNjAsIHk6IDc2MCwgdzogMzQwLCBoOiAzMjAsIGtpbmQ6ICdzb2xpZCcgfSxcbiAgICAgIC8vIE1vdmluZyBzdG9uZSBwbGF0Zm9ybXNcbiAgICAgIHsgeDogMTQ3MCwgeTogNzIwLCB3OiAxOTAsIGg6IDQ2LCBraW5kOiAnbW92aW5nJywgbW92ZUR4OiAxNzAsIG1vdmVEeTogMCwgbW92ZVNwZWVkOiAxLjM1IH0sXG4gICAgICB7IHg6IDE4NDAsIHk6IDY4MCwgdzogMTkwLCBoOiA0Niwga2luZDogJ21vdmluZycsIG1vdmVEeDogMCwgbW92ZUR5OiAtMTMwLCBtb3ZlU3BlZWQ6IDEuMiB9LFxuICAgICAgLy8gVXBwZXIgY3J5c3RhbCB0ZXJyYWNlICYgZnJhZ2lsZSBjcnlzdGFsIHZhdWx0XG4gICAgICB7IHg6IDIxMjAsIHk6IDcxMCwgdzogMjYwLCBoOiA0OCwga2luZDogJ3NvbGlkJyB9LFxuICAgICAgeyB4OiAyMzgwLCB5OiA5MDAsIHc6IDI4MCwgaDogMTgwLCBraW5kOiAnc29saWQnIH0sIC8vIHNlY3JldCB2YXVsdCBmbG9vciB1bmRlciBmcmFnaWxlIHNsYWJcbiAgICAgIHsgeDogMjU2MCwgeTogNzEwLCB3OiAzNjAsIGg6IDM3MCwga2luZDogJ3NvbGlkJyB9LCAvLyBjaGVja3BvaW50IDFcbiAgICAgIC8vIEZhbGxpbmcgcnVpbnMgJiBkdWFsIEVjaG8gVGhyZWFkIGNoYXNtXG4gICAgICB7IHg6IDI5ODAsIHk6IDcwMCwgdzogMTYwLCBoOiA0NCwga2luZDogJ2ZhbGxpbmcnIH0sXG4gICAgICB7IHg6IDMyMDAsIHk6IDY2MCwgdzogMTYwLCBoOiA0NCwga2luZDogJ2ZhbGxpbmcnIH0sXG4gICAgICB7IHg6IDMzMjAsIHk6IDM4MCwgdzogMjEwLCBoOiA0NCwga2luZDogJ3NvbGlkJyB9LCAvLyBoaWdoIHNlY3JldCBwbGF0Zm9ybVxuICAgICAgLy8gTWlkIGNhbnlvbiBpc2xhbmQgd2l0aCB3YXRlciBjdXJyZW50IGxpZnRcbiAgICAgIHsgeDogMzU2MCwgeTogNzYwLCB3OiA0NjAsIGg6IDMyMCwga2luZDogJ3NvbGlkJyB9LFxuICAgICAgLy8gUHV6emxlIGJyaWRnZSB3aXRoIFJ1bmUgR2F0ZSB1bmxvY2tlZCBieSBFY2hvIFB1bGwgb3IgUHJlc3N1cmUgUGxhdGVcbiAgICAgIHsgeDogNDA2MCwgeTogNzIwLCB3OiA1NjAsIGg6IDM2MCwga2luZDogJ3NvbGlkJyB9LFxuICAgICAgeyB4OiA0MzIwLCB5OiA1MzAsIHc6IDQ0LCBoOiAxOTAsIGtpbmQ6ICdnYXRlJywgZ2F0ZUlkOiAnZ2F0ZV9sMicgfSxcbiAgICAgIC8vIEhpZ2ggd2F0ZXJmYWxsIHNlY3JldCBhbGNvdmVcbiAgICAgIHsgeDogNDQ3MCwgeTogNDY1LCB3OiAyMTAsIGg6IDQ0LCBraW5kOiAnc29saWQnIH0sXG4gICAgICAvLyBGaW5hbCBjbGltYiB0byBSb290Ym91bmQgU2hyaW5lIGVudHJhbmNlXG4gICAgICB7IHg6IDQ2NzAsIHk6IDc0MCwgdzogNzMwLCBoOiAzNDAsIGtpbmQ6ICdzb2xpZCcgfSxcbiAgICAgIHsgeDogNDkyMCwgeTogNjQwLCB3OiAxODAsIGg6IDQ0LCBraW5kOiAnc29saWQnIH0sXG4gICAgXSxcbiAgICBib3VuY2VzOiBbXG4gICAgICB7IHg6IDI1MTAsIHk6IDkwMCwgcG93ZXI6IDgyMCB9LCAvLyBob3AgYmFjayBvdXQgb2Ygc2VjcmV0IHZhdWx0XG4gICAgICB7IHg6IDM4ODAsIHk6IDc2MCwgcG93ZXI6IDc2MCB9LFxuICAgIF0sXG4gICAgdmluZXM6IFtdLFxuICAgIGFuY2hvcnM6IFtcbiAgICAgIHsgaWQ6ICdsMl9hMScsIHg6IDg2MCwgeTogNTIwLCBraW5kOiAnc3dpbmcnIH0sXG4gICAgICB7IGlkOiAnbDJfYTInLCB4OiAzMTQwLCB5OiA0NTAsIGtpbmQ6ICdzd2luZycgfSxcbiAgICAgIHsgaWQ6ICdsMl9hMycsIHg6IDM0MzAsIHk6IDQ3MCwga2luZDogJ3N3aW5nJyB9LFxuICAgICAgeyBpZDogJ2wyX3B1bGwxJywgeDogNDE3MCwgeTogNTQwLCBraW5kOiAncHVsbCcsIHRhcmdldEdhdGVJZDogJ2dhdGVfbDInIH0sXG4gICAgXSxcbiAgICBmcmFnaWxlczogW1xuICAgICAgeyB4OiAyMzgwLCB5OiA3MTAsIHc6IDE4MCwgaDogNDYgfSxcbiAgICBdLFxuICAgIHBsYXRlczogW1xuICAgICAgeyBpZDogJ2wyX3BsYXRlMScsIHg6IDQxNjAsIHk6IDcyMCwgdGFyZ2V0R2F0ZUlkOiAnZ2F0ZV9sMicgfSxcbiAgICBdLFxuICAgIGVuZW1pZXM6IFtcbiAgICAgIHsgaWQ6ICdsMl9lMScsIHR5cGU6ICd3aXNwJywgeDogMTIyMCwgeTogNjQwLCBwYXRyb2xNaW5YOiAxMDkwLCBwYXRyb2xNYXhYOiAxMzYwLCBmbG9hdEFtcDogMzIgfSxcbiAgICAgIHsgaWQ6ICdsMl9lMicsIHR5cGU6ICdzcHJpZ2dhbicsIHg6IDI3NDAsIHk6IDcxMCwgcGF0cm9sTWluWDogMjYwMCwgcGF0cm9sTWF4WDogMjg4MCB9LFxuICAgICAgeyBpZDogJ2wyX2UzJywgdHlwZTogJ3dpc3AnLCB4OiAzNzUwLCB5OiA2MzAsIHBhdHJvbE1pblg6IDM2MDAsIHBhdHJvbE1heFg6IDM5NjAsIGZsb2F0QW1wOiAzMCB9LFxuICAgICAgeyBpZDogJ2wyX2U0JywgdHlwZTogJ2dvbGVtJywgeDogNDg2MCwgeTogNzQwLCBwYXRyb2xNaW5YOiA0NzAwLCBwYXRyb2xNYXhYOiA1MDUwIH0sXG4gICAgXSxcbiAgICBjb2xsZWN0aWJsZXM6IFtcbiAgICAgIHsgaWQ6ICdsMl9nMScsIHR5cGU6ICdnbGltbWVyJywgeDogNDMwLCB5OiA3MjAgfSxcbiAgICAgIHsgaWQ6ICdsMl9nMicsIHR5cGU6ICdnbGltbWVyJywgeDogNzYwLCB5OiA2MDAgfSxcbiAgICAgIHsgaWQ6ICdsMl9nMycsIHR5cGU6ICdnbGltbWVyJywgeDogOTYwLCB5OiA2MDAgfSxcbiAgICAgIHsgaWQ6ICdsMl9nNCcsIHR5cGU6ICdnbGltbWVyJywgeDogMTU1MCwgeTogNjQwIH0sXG4gICAgICB7IGlkOiAnbDJfZzUnLCB0eXBlOiAnZ2xpbW1lcicsIHg6IDE5MzAsIHk6IDUyMCB9LFxuICAgICAgeyBpZDogJ2wyX2c2JywgdHlwZTogJ2dsaW1tZXInLCB4OiAyNDMwLCB5OiA4MzAsIHNlY3JldDogdHJ1ZSB9LFxuICAgICAgeyBpZDogJ2wyX2c3JywgdHlwZTogJ2dsaW1tZXInLCB4OiAzMTQwLCB5OiA1NDAgfSxcbiAgICAgIHsgaWQ6ICdsMl9nOCcsIHR5cGU6ICdnbGltbWVyJywgeDogMzQzMCwgeTogNTQwIH0sXG4gICAgICB7IGlkOiAnbDJfZzknLCB0eXBlOiAnZ2xpbW1lcicsIHg6IDQyMjAsIHk6IDY1MCB9LFxuICAgICAgeyBpZDogJ2wyX2cxMCcsIHR5cGU6ICdnbGltbWVyJywgeDogNDk5MCwgeTogNTc1IH0sXG4gICAgICAvLyAzIEVjaG8gU2VlZHNcbiAgICAgIHsgaWQ6ICdsMl9zZWVkXzEnLCB0eXBlOiAnZWNob19zZWVkJywgeDogMjQ4MCwgeTogODM1LCBzZWNyZXQ6IHRydWUgfSxcbiAgICAgIHsgaWQ6ICdsMl9zZWVkXzInLCB0eXBlOiAnZWNob19zZWVkJywgeDogMzQyNSwgeTogMzIwLCBzZWNyZXQ6IHRydWUgfSxcbiAgICAgIHsgaWQ6ICdsMl9zZWVkXzMnLCB0eXBlOiAnZWNob19zZWVkJywgeDogNDU3NSwgeTogNDA1LCBzZWNyZXQ6IHRydWUgfSxcbiAgICBdLFxuICAgIGNoZWNrcG9pbnRzOiBbXG4gICAgICB7IGlkOiAnbDJfY3AxJywgeDogMjY0MCwgeTogNzEwIH0sXG4gICAgICB7IGlkOiAnbDJfY3AyJywgeDogNDcyMCwgeTogNzQwIH0sXG4gICAgXSxcbiAgICBoYXphcmRzOiBbXG4gICAgICB7IHg6IDEyNzAsIHk6IDc2MCwgdzogOTAsIGg6IDM2LCBraW5kOiAndGhvcm5zJyB9LFxuICAgICAgeyB4OiAzNjQwLCB5OiA3NjAsIHc6IDk1LCBoOiAzNiwga2luZDogJ3Rob3JucycgfSxcbiAgICBdLFxuICAgIGN1cnJlbnRzOiBbXG4gICAgICB7IHg6IDE3MzAsIHk6IDUyMCwgdzogMTIwLCBoOiAyODAsIHB1c2hYOiA1NSwgcHVzaFk6IC0yMjAgfSxcbiAgICAgIHsgeDogMzgyMCwgeTogNTAwLCB3OiAxMzAsIGg6IDI1MCwgcHVzaFg6IDcwLCBwdXNoWTogLTIwMCB9LFxuICAgIF0sXG4gICAgd2F0ZXJmYWxsczogW1xuICAgICAgeyB4OiA3ODAsIHk6IDEyMCwgdzogMTkwLCBoOiA5NjAgfSxcbiAgICAgIHsgeDogMTcwMCwgeTogOTAsIHc6IDE4MCwgaDogOTkwIH0sXG4gICAgICB7IHg6IDMwODAsIHk6IDEwMCwgdzogMjIwLCBoOiA5ODAgfSxcbiAgICAgIHsgeDogNDQ0MCwgeTogMTIwLCB3OiAxOTAsIGg6IDk2MCB9LFxuICAgIF0sXG4gICAgc2VjcmV0Q292ZXJzOiBbXG4gICAgICB7IHg6IDIzODAsIHk6IDc1OCwgdzogMTgwLCBoOiAxNDAsIGhpbnRUZXh0OiAnQ3J5c3RhbCBWYXVsdCcgfSxcbiAgICBdLFxuICAgIGZsb3dlcnM6IFtcbiAgICAgIHsgeDogMzIwLCB5OiA3OTAsIHNjYWxlOiAwLjM0IH0sXG4gICAgICB7IHg6IDExNDAsIHk6IDc2MCwgc2NhbGU6IDAuMzIgfSxcbiAgICAgIHsgeDogMjc5MCwgeTogNzEwLCBzY2FsZTogMC4zNSB9LFxuICAgICAgeyB4OiA1MTAwLCB5OiA3NDAsIHNjYWxlOiAwLjM2IH0sXG4gICAgXSxcbiAgICB0dXRvcmlhbHM6IFtcbiAgICAgIHtcbiAgICAgICAgaWQ6ICd0dXRfdGhyZWFkJyxcbiAgICAgICAgeDogNTIwLFxuICAgICAgICB5OiA3MjAsXG4gICAgICAgIHRpdGxlOiAnRWNobyBUaHJlYWQnLFxuICAgICAgICBib2R5OiAnUHJlc3MgSyBuZWFyIGEgZ2xvd2luZyBjeWFuIEFuY2hvciBSaW5nIHRvIGdyYXBwbGUgYW5kIHN3aW5nIScsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ3R1dF9wb3VuZCcsXG4gICAgICAgIHg6IDIxNTAsXG4gICAgICAgIHk6IDY1MCxcbiAgICAgICAgdGl0bGU6ICdHcm91bmQgUG91bmQnLFxuICAgICAgICBib2R5OiAnUHJlc3MgUyBvciBEb3duIEFycm93IGluIG1pZC1haXIgdG8gR3JvdW5kIFBvdW5kIGNyYWNrZWQgY3J5c3RhbCAmIHN3aXRjaGVzIScsXG4gICAgICB9LFxuICAgICAge1xuICAgICAgICBpZDogJ3R1dF9wdWxsJyxcbiAgICAgICAgeDogNDA3MCxcbiAgICAgICAgeTogNjYwLFxuICAgICAgICB0aXRsZTogJ0NyeXN0YWwgTWVjaGFuaXNtJyxcbiAgICAgICAgYm9keTogJ1ByZXNzIEsgYXQgdGhlIFJ1bmUgUmluZyBvciBHcm91bmQgUG91bmQgdGhlIHN0b25lIHBsYXRlIHRvIG9wZW4gdGhlIGdhdGUhJyxcbiAgICAgIH0sXG4gICAgXSxcbiAgfSxcblxuICAzOiB7XG4gICAgaWQ6IDMsXG4gICAgbmFtZTogJ1RoZSBSb290Ym91bmQgU2hyaW5lJyxcbiAgICBzdWJ0aXRsZTogJ0NoYXB0ZXIgSUlJIFx1MjAyMiBIZWFydCBvZiB0aGUgQW5jaWVudCBUcmVlICYgQnJhbWJsZWJhY2snLFxuICAgIHdvcmxkV2lkdGg6IDUyMDAsXG4gICAgd29ybGRIZWlnaHQ6IDk2MCxcbiAgICBzcGF3bjogeyB4OiAxNDAsIHk6IDcwMCB9LFxuICAgIHNreUtleTogJ2wzX3NreScsXG4gICAgbWlkS2V5OiAnbDNfbWlkJyxcbiAgICBwbGF0Zm9ybUtleTogJ3BsYXRmb3JtX3NocmluZScsXG4gICAgYmdtS2V5OiAnYmdtX2Nhc2NhZGVzJyxcbiAgICBhbWJpZW50Q29sb3I6IDB4NWJmMGRjLFxuICAgIGZvZ1RpbnQ6IDB4MTAxYzMzLFxuICAgIGhhc0Jvc3M6IHRydWUsXG4gICAgYm9zc0FyZW5hOiB7XG4gICAgICB0cmlnZ2VyWDogMzkyMCxcbiAgICAgIGxlZnRXYWxsWDogMzgyMCxcbiAgICAgIHJpZ2h0V2FsbFg6IDUwODAsXG4gICAgICBmbG9vclk6IDc4MCxcbiAgICAgIGJvc3NYOiA0ODIwLFxuICAgICAgYm9zc1k6IDc4MCxcbiAgICB9LFxuICAgIHBsYXRmb3JtczogW1xuICAgICAgeyB4OiAwLCB5OiA3ODAsIHc6IDgwMCwgaDogMTgwLCBraW5kOiAnc29saWQnIH0sXG4gICAgICAvLyBSdWluZWQgc3RlcHMgJiBnb2xlbSBjb3VydHlhcmRcbiAgICAgIHsgeDogODYwLCB5OiA3MTAsIHc6IDIwMCwgaDogNDQsIGtpbmQ6ICdzb2xpZCcgfSxcbiAgICAgIHsgeDogMTEyMCwgeTogNzgwLCB3OiA1NDAsIGg6IDE4MCwga2luZDogJ3NvbGlkJyB9LFxuICAgICAgeyB4OiAxMzEwLCB5OiA0OTUsIHc6IDIwMCwgaDogNDQsIGtpbmQ6ICdzb2xpZCcgfSwgLy8gc2VjcmV0IHVwcGVyIGFyY2hcbiAgICAgIC8vIFRlbXBsZSBnYXRlICYgcHJlc3N1cmUgcGxhdGUgY2hhbWJlclxuICAgICAgeyB4OiAxNzIwLCB5OiA3NjAsIHc6IDgyMCwgaDogMjAwLCBraW5kOiAnc29saWQnIH0sXG4gICAgICB7IHg6IDIwOTAsIHk6IDUxNSwgdzogMjIwLCBoOiA0NCwga2luZDogJ3NvbGlkJyB9LFxuICAgICAgeyB4OiAyMzAwLCB5OiA1NzAsIHc6IDQ2LCBoOiAxOTAsIGtpbmQ6ICdnYXRlJywgZ2F0ZUlkOiAnZ2F0ZV9sMycgfSxcbiAgICAgIC8vIFN1YnRlcnJhbmVhbiBFY2hvIFRocmVhZCBjaGFzbVxuICAgICAgeyB4OiAyNjMwLCB5OiA3MDAsIHc6IDE4MCwgaDogNDQsIGtpbmQ6ICdtb3ZpbmcnLCBtb3ZlRHg6IDE0MCwgbW92ZUR5OiAwLCBtb3ZlU3BlZWQ6IDEuNCB9LFxuICAgICAgeyB4OiAzMTQwLCB5OiA2OTAsIHc6IDE3MCwgaDogNDQsIGtpbmQ6ICdmYWxsaW5nJyB9LFxuICAgICAgeyB4OiAzMTgwLCB5OiA0NTUsIHc6IDIxMCwgaDogNDQsIGtpbmQ6ICdzb2xpZCcgfSwgLy8gc2VjcmV0IHJvb3QgYWxjb3ZlXG4gICAgICAvLyBTYW5jdHVhcnkgY2hlY2twb2ludCBiZWZvcmUgQm9zcyBBcmVuYVxuICAgICAgeyB4OiAzNDQwLCB5OiA3ODAsIHc6IDE3NjAsIGg6IDE4MCwga2luZDogJ3NvbGlkJyB9LFxuICAgICAgLy8gQm9zcyBBcmVuYSBzaWRlIHJlc29uYW5jZSBsZWRnZXNcbiAgICAgIHsgeDogMzk1MCwgeTogNjE1LCB3OiAyMTAsIGg6IDQyLCBraW5kOiAnc29saWQnIH0sXG4gICAgICB7IHg6IDQ3MjAsIHk6IDYxNSwgdzogMjEwLCBoOiA0Miwga2luZDogJ3NvbGlkJyB9LFxuICAgIF0sXG4gICAgYm91bmNlczogW1xuICAgICAgeyB4OiAxMTgwLCB5OiA3ODAsIHBvd2VyOiA3OTAgfSxcbiAgICAgIHsgeDogMzg4MCwgeTogNzgwLCBwb3dlcjogNzIwIH0sXG4gICAgXSxcbiAgICB2aW5lczogW10sXG4gICAgYW5jaG9yczogW1xuICAgICAgeyBpZDogJ2wzX2ExJywgeDogMjk2MCwgeTogNDgwLCBraW5kOiAnc3dpbmcnIH0sXG4gICAgICB7IGlkOiAnbDNfYm9zc19hbmNob3InLCB4OiA0NDUwLCB5OiA0MzAsIGtpbmQ6ICdzd2luZycgfSxcbiAgICBdLFxuICAgIGZyYWdpbGVzOiBbXSxcbiAgICBwbGF0ZXM6IFtcbiAgICAgIHsgaWQ6ICdsM19wbGF0ZV9nYXRlJywgeDogMTkyMCwgeTogNzYwLCB0YXJnZXRHYXRlSWQ6ICdnYXRlX2wzJyB9LFxuICAgICAgeyBpZDogJ2wzX2Jvc3Nfbm9kZV9sJywgeDogNDA1NSwgeTogNjE1LCBib3NzTm9kZTogdHJ1ZSB9LFxuICAgICAgeyBpZDogJ2wzX2Jvc3Nfbm9kZV9yJywgeDogNDgyNSwgeTogNjE1LCBib3NzTm9kZTogdHJ1ZSB9LFxuICAgIF0sXG4gICAgZW5lbWllczogW1xuICAgICAgeyBpZDogJ2wzX2UxJywgdHlwZTogJ2dvbGVtJywgeDogMTQ1MCwgeTogNzgwLCBwYXRyb2xNaW5YOiAxMjYwLCBwYXRyb2xNYXhYOiAxNjIwIH0sXG4gICAgICB7IGlkOiAnbDNfZTInLCB0eXBlOiAnd2lzcCcsIHg6IDIxNTAsIHk6IDQzMCwgcGF0cm9sTWluWDogMjA0MCwgcGF0cm9sTWF4WDogMjMwMCwgZmxvYXRBbXA6IDI1IH0sXG4gICAgICB7IGlkOiAnbDNfZTMnLCB0eXBlOiAnc3ByaWdnYW4nLCB4OiAyMDQwLCB5OiA3NjAsIHBhdHJvbE1pblg6IDE4MjAsIHBhdHJvbE1heFg6IDIyMjAgfSxcbiAgICAgIHsgaWQ6ICdsM19lNCcsIHR5cGU6ICdnb2xlbScsIHg6IDM2MjAsIHk6IDc4MCwgcGF0cm9sTWluWDogMzQ4MCwgcGF0cm9sTWF4WDogMzc2MCB9LFxuICAgIF0sXG4gICAgY29sbGVjdGlibGVzOiBbXG4gICAgICB7IGlkOiAnbDNfZzEnLCB0eXBlOiAnZ2xpbW1lcicsIHg6IDUyMCwgeTogNzE1IH0sXG4gICAgICB7IGlkOiAnbDNfZzInLCB0eXBlOiAnZ2xpbW1lcicsIHg6IDk2MCwgeTogNjQ1IH0sXG4gICAgICB7IGlkOiAnbDNfZzMnLCB0eXBlOiAnZ2xpbW1lcicsIHg6IDE0MTAsIHk6IDQzNSB9LFxuICAgICAgeyBpZDogJ2wzX2c0JywgdHlwZTogJ2dsaW1tZXInLCB4OiAxOTIwLCB5OiA2ODUgfSxcbiAgICAgIHsgaWQ6ICdsM19nNScsIHR5cGU6ICdnbGltbWVyJywgeDogMjcwMCwgeTogNjI1IH0sXG4gICAgICB7IGlkOiAnbDNfZzYnLCB0eXBlOiAnZ2xpbW1lcicsIHg6IDI5NjAsIHk6IDU1MCB9LFxuICAgICAgeyBpZDogJ2wzX2c3JywgdHlwZTogJ2dsaW1tZXInLCB4OiAzNTYwLCB5OiA3MTAgfSxcbiAgICAgIC8vIDMgRWNobyBTZWVkc1xuICAgICAgeyBpZDogJ2wzX3NlZWRfMScsIHR5cGU6ICdlY2hvX3NlZWQnLCB4OiAxNDEwLCB5OiA0MzUsIHNlY3JldDogdHJ1ZSB9LFxuICAgICAgeyBpZDogJ2wzX3NlZWRfMicsIHR5cGU6ICdlY2hvX3NlZWQnLCB4OiAyMjAwLCB5OiA0NTUsIHNlY3JldDogdHJ1ZSB9LFxuICAgICAgeyBpZDogJ2wzX3NlZWRfMycsIHR5cGU6ICdlY2hvX3NlZWQnLCB4OiAzMjg1LCB5OiAzOTUsIHNlY3JldDogdHJ1ZSB9LFxuICAgIF0sXG4gICAgY2hlY2twb2ludHM6IFtcbiAgICAgIHsgaWQ6ICdsM19jcDEnLCB4OiAyNDUwLCB5OiA3NjAgfSxcbiAgICAgIHsgaWQ6ICdsM19jcDInLCB4OiAzNzcwLCB5OiA3ODAgfSxcbiAgICBdLFxuICAgIGhhemFyZHM6IFtcbiAgICAgIHsgeDogMTI5MCwgeTogNzgwLCB3OiA5MCwgaDogMzYsIGtpbmQ6ICd0aG9ybnMnIH0sXG4gICAgICB7IHg6IDE3OTAsIHk6IDc2MCwgdzogODAsIGg6IDM2LCBraW5kOiAndGhvcm5zJyB9LFxuICAgICAgeyB4OiAyMzgwLCB5OiA3NjAsIHc6IDgwLCBoOiAzNiwga2luZDogJ3Rob3JucycgfSxcbiAgICBdLFxuICAgIGN1cnJlbnRzOiBbXSxcbiAgICB3YXRlcmZhbGxzOiBbXSxcbiAgICBzZWNyZXRDb3ZlcnM6IFtdLFxuICAgIGZsb3dlcnM6IFtcbiAgICAgIHsgeDogMzEwLCB5OiA3ODAsIHNjYWxlOiAwLjM0IH0sXG4gICAgICB7IHg6IDI0OTAsIHk6IDc2MCwgc2NhbGU6IDAuMzIgfSxcbiAgICAgIHsgeDogMzgyMCwgeTogNzgwLCBzY2FsZTogMC4zNCB9LFxuICAgIF0sXG4gICAgdHV0b3JpYWxzOiBbXG4gICAgICB7XG4gICAgICAgIGlkOiAndHV0X2Jvc3NfaGludCcsXG4gICAgICAgIHg6IDM3NjAsXG4gICAgICAgIHk6IDcyMCxcbiAgICAgICAgdGl0bGU6ICdHdWFyZGlhbiBBaGVhZDogQnJhbWJsZWJhY2snLFxuICAgICAgICBib2R5OiAnU3RyaWtlIGRpcmVjdGx5IChKKSBvciBHcm91bmQgUG91bmQgKFMpIHRoZSByYWlzZWQgUmVzb25hbmNlIFBsYXRlcyB0byBzdHVuIScsXG4gICAgICB9LFxuICAgIF0sXG4gIH0sXG59O1xuIiwgImltcG9ydCBQaGFzZXIgZnJvbSAncGhhc2VyJztcbmltcG9ydCB7IExFVkVMUyB9IGZyb20gJy4uL2xldmVscy9sZXZlbERhdGEnO1xuaW1wb3J0IHtcbiAgQW5jaG9yRGVmLFxuICBMZXZlbERlZixcbiAgTGV2ZWxJZCxcbiAgU2F2ZURhdGEsXG4gIFNjcmVlblN0YXRlLFxufSBmcm9tICcuLi90eXBlcyc7XG5pbXBvcnQge1xuICBERUZBVUxUX1NBVkUsXG4gIHBlcnNpc3RTYXZlLFxuICBwb2xsSGFyZHdhcmVHYW1lcGFkLFxuICByZWdpc3RlckF1dG9TYXZlLFxuICBzZXRUb3VjaENvbnRyb2xzLFxufSBmcm9tICcuLi9wbGF0Zm9ybSc7XG5pbXBvcnQgeyBhdWRpb1N5c3RlbSB9IGZyb20gJy4uL3N5c3RlbXMvQXVkaW9TeXN0ZW0nO1xuaW1wb3J0IHsgU2NhcmZUcmFpbCB9IGZyb20gJy4uL3N5c3RlbXMvU2NhcmZUcmFpbCc7XG5cbmludGVyZmFjZSBQbGF0Zm9ybVJ1bnRpbWUge1xuICB4OiBudW1iZXI7XG4gIHk6IG51bWJlcjtcbiAgdzogbnVtYmVyO1xuICBoOiBudW1iZXI7XG4gIGtpbmQ6ICdzb2xpZCcgfCAnZmFsbGluZycgfCAnbW92aW5nJyB8ICdnYXRlJztcbiAgc3ByaXRlOiBQaGFzZXIuR2FtZU9iamVjdHMuVGlsZVNwcml0ZSB8IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZSB8IFBoYXNlci5HYW1lT2JqZWN0cy5SZWN0YW5nbGU7XG4gIGJhc2VYOiBudW1iZXI7XG4gIGJhc2VZOiBudW1iZXI7XG4gIG1vdmVEeDogbnVtYmVyO1xuICBtb3ZlRHk6IG51bWJlcjtcbiAgbW92ZVNwZWVkOiBudW1iZXI7XG4gIHBoYXNlOiBudW1iZXI7XG4gIGR4OiBudW1iZXI7XG4gIGR5OiBudW1iZXI7XG4gIC8vIGZhbGxpbmcgc3RhdGVcbiAgZmFsbFN0YXRlOiAnaWRsZScgfCAnc2hha2luZycgfCAnZmFsbGVuJztcbiAgZmFsbFRpbWVyOiBudW1iZXI7XG4gIC8vIGdhdGUgc3RhdGVcbiAgZ2F0ZUlkPzogc3RyaW5nO1xuICBvcGVuOiBib29sZWFuO1xufVxuXG5pbnRlcmZhY2UgRW5lbXlSdW50aW1lIHtcbiAgaWQ6IHN0cmluZztcbiAgdHlwZTogJ3NwcmlnZ2FuJyB8ICd3aXNwJyB8ICdnb2xlbSc7XG4gIHNwcml0ZTogUGhhc2VyLkdhbWVPYmplY3RzLlNwcml0ZTtcbiAgeDogbnVtYmVyO1xuICB5OiBudW1iZXI7XG4gIHZ4OiBudW1iZXI7XG4gIGJhc2VZOiBudW1iZXI7XG4gIHBhdHJvbE1pblg6IG51bWJlcjtcbiAgcGF0cm9sTWF4WDogbnVtYmVyO1xuICBmbG9hdEFtcDogbnVtYmVyO1xuICBocDogbnVtYmVyO1xuICBhbGl2ZTogYm9vbGVhbjtcbiAgc3R1blRpbWVyOiBudW1iZXI7XG4gIGh1cnRUaW1lcjogbnVtYmVyO1xuICBwaGFzZTogbnVtYmVyO1xufVxuXG5pbnRlcmZhY2UgQ29sbGVjdGlibGVSdW50aW1lIHtcbiAgaWQ6IHN0cmluZztcbiAgdHlwZTogJ2dsaW1tZXInIHwgJ2VjaG9fc2VlZCc7XG4gIHNwcml0ZTogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBnbG93OiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIHg6IG51bWJlcjtcbiAgeTogbnVtYmVyO1xuICBiYXNlWTogbnVtYmVyO1xuICBjb2xsZWN0ZWQ6IGJvb2xlYW47XG4gIHBoYXNlOiBudW1iZXI7XG59XG5cbmludGVyZmFjZSBWaW5lUnVudGltZSB7XG4gIHg6IG51bWJlcjtcbiAgeTogbnVtYmVyO1xuICBsZW5ndGg6IG51bWJlcjtcbiAgYW5nbGU6IG51bWJlcjtcbiAgYW5nVmVsOiBudW1iZXI7XG4gIGdmeDogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xufVxuXG5pbnRlcmZhY2UgQW5jaG9yUnVudGltZSBleHRlbmRzIEFuY2hvckRlZiB7XG4gIHNwcml0ZTogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBnbG93OiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIGFjdGl2YXRlZDogYm9vbGVhbjtcbn1cblxuaW50ZXJmYWNlIEZyYWdpbGVSdW50aW1lIHtcbiAgeDogbnVtYmVyO1xuICB5OiBudW1iZXI7XG4gIHc6IG51bWJlcjtcbiAgaDogbnVtYmVyO1xuICBzcHJpdGU6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgYnJva2VuOiBib29sZWFuO1xufVxuXG5pbnRlcmZhY2UgUGxhdGVSdW50aW1lIHtcbiAgaWQ6IHN0cmluZztcbiAgeDogbnVtYmVyO1xuICB5OiBudW1iZXI7XG4gIHc6IG51bWJlcjtcbiAgaDogbnVtYmVyO1xuICBzcHJpdGU6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgZ2xvdzogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICB0YXJnZXRHYXRlSWQ/OiBzdHJpbmc7XG4gIGJvc3NOb2RlPzogYm9vbGVhbjtcbiAgcHJlc3NlZDogYm9vbGVhbjtcbiAgY29vbGRvd246IG51bWJlcjtcbn1cblxuaW50ZXJmYWNlIENoZWNrcG9pbnRSdW50aW1lIHtcbiAgaWQ6IHN0cmluZztcbiAgeDogbnVtYmVyO1xuICB5OiBudW1iZXI7XG4gIHNwcml0ZTogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICBnbG93OiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7XG4gIGxpdDogYm9vbGVhbjtcbn1cblxuaW50ZXJmYWNlIEZsb3dlclJ1bnRpbWUge1xuICBzcHJpdGU6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgeDogbnVtYmVyO1xuICB5OiBudW1iZXI7XG4gIGJhc2VTY2FsZTogbnVtYmVyO1xuICBzd2F5VmVsOiBudW1iZXI7XG4gIHN3YXlBbmdsZTogbnVtYmVyO1xufVxuXG5pbnRlcmZhY2UgU2hvY2t3YXZlUmluZyB7XG4gIHg6IG51bWJlcjtcbiAgeTogbnVtYmVyO1xuICBkaXI6IG51bWJlcjtcbiAgc3BlZWQ6IG51bWJlcjtcbiAgbGlmZTogbnVtYmVyO1xuICBnZng6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbn1cblxuaW50ZXJmYWNlIFRlbGVncmFwaFpvbmUge1xuICB4OiBudW1iZXI7XG4gIHk6IG51bWJlcjtcbiAgdzogbnVtYmVyO1xuICB0aW1lcjogbnVtYmVyO1xuICBtYXhUaW1lcjogbnVtYmVyO1xuICBhY3RpdmVIYXphcmRUaW1lcjogbnVtYmVyO1xuICBraW5kOiAndGhvcm4nIHwgJ2RlYnJpcyc7XG4gIGdmeDogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuICB0aG9yblNwcml0ZT86IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgZGVicmlzWT86IG51bWJlcjtcbn1cblxuZXhwb3J0IGNsYXNzIEdhbWVTY2VuZSBleHRlbmRzIFBoYXNlci5TY2VuZSB7XG4gIHByaXZhdGUgbGV2ZWxJZDogTGV2ZWxJZCA9IDE7XG4gIHByaXZhdGUgbGV2ZWxEZWYhOiBMZXZlbERlZjtcbiAgcHJpdmF0ZSBzYXZlRGF0YTogU2F2ZURhdGEgPSBzdHJ1Y3R1cmVkQ2xvbmUoREVGQVVMVF9TQVZFKTtcbiAgcHJpdmF0ZSB1bnN1YkF1dG9TYXZlOiAoKSA9PiB2b2lkID0gKCkgPT4ge307XG5cbiAgLy8gQ29yZSBnYW1lIHN0YXRlXG4gIHByaXZhdGUgc2NyZWVuU3RhdGU6IFNjcmVlblN0YXRlID0gJ3BsYXlpbmcnO1xuICBwcml2YXRlIGxpdmVzID0gMztcbiAgcHJpdmF0ZSBtYXhMaXZlcyA9IDM7XG4gIHByaXZhdGUgZ2xpbW1lcnMgPSAwO1xuICBwcml2YXRlIGVjaG9TZWVkcyA9IDA7XG4gIHByaXZhdGUgc2NvcmUgPSAwO1xuICBwcml2YXRlIGNoZWNrcG9pbnRQb3MgPSB7IHg6IDE0MCwgeTogNjcwIH07XG4gIHByaXZhdGUgZWxhcHNlZCA9IDA7XG5cbiAgLy8gUGxheWVyIHBoeXNpY3MgJiBzdGF0ZVxuICBwcml2YXRlIHRhdmkhOiBQaGFzZXIuR2FtZU9iamVjdHMuU3ByaXRlO1xuICBwcml2YXRlIHNjYXJmVHJhaWwhOiBTY2FyZlRyYWlsO1xuICBwcml2YXRlIHB4ID0gMTQwO1xuICBwcml2YXRlIHB5ID0gNjcwO1xuICBwcml2YXRlIHB2eCA9IDA7XG4gIHByaXZhdGUgcHZ5ID0gMDtcbiAgcHJpdmF0ZSByZWFkb25seSBwSGFsZlcgPSAxNjtcbiAgcHJpdmF0ZSByZWFkb25seSBwSGVpZ2h0ID0gNzY7XG4gIHByaXZhdGUgZmFjaW5nID0gMTtcbiAgcHJpdmF0ZSBncm91bmRlZCA9IGZhbHNlO1xuICBwcml2YXRlIGdyb3VuZGVkRnJhbWVzID0gMDtcbiAgcHJpdmF0ZSBjb3lvdGVUaW1lciA9IDA7XG4gIHByaXZhdGUganVtcEJ1ZmZlclRpbWVyID0gMDtcbiAgcHJpdmF0ZSBjYW5Eb3VibGVKdW1wID0gdHJ1ZTtcbiAgcHJpdmF0ZSBnbGlkaW5nID0gZmFsc2U7XG4gIHByaXZhdGUgZ3JvdW5kUG91bmRpbmcgPSBmYWxzZTtcbiAgcHJpdmF0ZSBncm91bmRQb3VuZEhvdmVyID0gMDtcbiAgcHJpdmF0ZSBhdHRhY2tUaW1lciA9IDA7XG4gIHByaXZhdGUgYXR0YWNrQ29vbGRvd24gPSAwO1xuICBwcml2YXRlIGludnVsblRpbWVyID0gMDtcbiAgcHJpdmF0ZSBodXJ0U3R1blRpbWVyID0gMDtcbiAgcHJpdmF0ZSBjdXJyZW50QW5pbSA9ICcnO1xuICBwcml2YXRlIGF0dGFja0hpdElkcyA9IG5ldyBTZXQ8c3RyaW5nPigpO1xuICBwcml2YXRlIGF0dGFja1NsYXNoR2Z4ITogUGhhc2VyLkdhbWVPYmplY3RzLkdyYXBoaWNzO1xuXG4gIC8vIFZpbmUgJiBFY2hvIFRocmVhZCBzdGF0ZVxuICBwcml2YXRlIGF0dGFjaGVkVmluZTogVmluZVJ1bnRpbWUgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSB2aW5lTGF0Y2hDb29sZG93biA9IDA7XG4gIHByaXZhdGUgZ3JhcHBsZUFuY2hvcjogQW5jaG9yUnVudGltZSB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIGdyYXBwbGVMZW4gPSAxNTA7XG4gIHByaXZhdGUgZ3JhcHBsZUFuZ2xlID0gMDtcbiAgcHJpdmF0ZSBncmFwcGxlQW5nVmVsID0gMDtcbiAgcHJpdmF0ZSB0aHJlYWRHZnghOiBQaGFzZXIuR2FtZU9iamVjdHMuR3JhcGhpY3M7XG5cbiAgLy8gQ29tcGFuaW9uIE1vdGVcbiAgcHJpdmF0ZSBtb3RlITogUGhhc2VyLkdhbWVPYmplY3RzLlNwcml0ZTtcbiAgcHJpdmF0ZSBtb3RlR2xvdyE6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZTtcbiAgcHJpdmF0ZSBtb3RlWCA9IDEwMDtcbiAgcHJpdmF0ZSBtb3RlWSA9IDYyMDtcblxuICAvLyBQYXJhbGxheCAmIEF0bW9zcGhlcmVcbiAgcHJpdmF0ZSBza3lMYXllciE6IFBoYXNlci5HYW1lT2JqZWN0cy5UaWxlU3ByaXRlO1xuICBwcml2YXRlIG1pZExheWVyITogUGhhc2VyLkdhbWVPYmplY3RzLlRpbGVTcHJpdGU7XG4gIHByaXZhdGUgcGFydGljbGVzOiBBcnJheTx7IGltZzogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlOyB2eDogbnVtYmVyOyB2eTogbnVtYmVyOyBwaGFzZTogbnVtYmVyIH0+ID0gW107XG4gIHByaXZhdGUgd2F0ZXJmYWxsR3JhcGhpY3M6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljc1tdID0gW107XG4gIHByaXZhdGUgc2VjcmV0Q292ZXJzOiBBcnJheTx7IHJlY3Q6IFBoYXNlci5HYW1lT2JqZWN0cy5SZWN0YW5nbGU7IGxhYmVsOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDsgeDogbnVtYmVyOyB5OiBudW1iZXI7IHc6IG51bWJlcjsgaDogbnVtYmVyIH0+ID0gW107XG5cbiAgLy8gTGV2ZWwgT2JqZWN0c1xuICBwcml2YXRlIHBsYXRmb3JtczogUGxhdGZvcm1SdW50aW1lW10gPSBbXTtcbiAgcHJpdmF0ZSBlbmVtaWVzOiBFbmVteVJ1bnRpbWVbXSA9IFtdO1xuICBwcml2YXRlIGNvbGxlY3RpYmxlczogQ29sbGVjdGlibGVSdW50aW1lW10gPSBbXTtcbiAgcHJpdmF0ZSBib3VuY2VzOiBBcnJheTx7IHg6IG51bWJlcjsgeTogbnVtYmVyOyBwb3dlcjogbnVtYmVyOyBzcHJpdGU6IFBoYXNlci5HYW1lT2JqZWN0cy5JbWFnZSB9PiA9IFtdO1xuICBwcml2YXRlIHZpbmVzOiBWaW5lUnVudGltZVtdID0gW107XG4gIHByaXZhdGUgYW5jaG9yczogQW5jaG9yUnVudGltZVtdID0gW107XG4gIHByaXZhdGUgZnJhZ2lsZXM6IEZyYWdpbGVSdW50aW1lW10gPSBbXTtcbiAgcHJpdmF0ZSBwbGF0ZXM6IFBsYXRlUnVudGltZVtdID0gW107XG4gIHByaXZhdGUgY2hlY2twb2ludHM6IENoZWNrcG9pbnRSdW50aW1lW10gPSBbXTtcbiAgcHJpdmF0ZSBmbG93ZXJzOiBGbG93ZXJSdW50aW1lW10gPSBbXTtcbiAgcHJpdmF0ZSBleGl0R2F0ZVNwcml0ZTogeyB4OiBudW1iZXI7IHk6IG51bWJlcjsgZ2xvdzogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlOyBsYWJlbDogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQgfSB8IG51bGwgPSBudWxsO1xuICBwcml2YXRlIHNob3duVHV0b3JpYWxzID0gbmV3IFNldDxzdHJpbmc+KCk7XG5cbiAgLy8gQm9zcyBCcmFtYmxlYmFja1xuICBwcml2YXRlIGJvc3NBY3RpdmUgPSBmYWxzZTtcbiAgcHJpdmF0ZSBib3NzRGVmZWF0ZWQgPSBmYWxzZTtcbiAgcHJpdmF0ZSBib3NzU3ByaXRlOiBQaGFzZXIuR2FtZU9iamVjdHMuU3ByaXRlIHwgbnVsbCA9IG51bGw7XG4gIHByaXZhdGUgYm9zc0hwID0gOTtcbiAgcHJpdmF0ZSBib3NzTWF4SHAgPSA5O1xuICBwcml2YXRlIGJvc3NTdGF0ZTogJ2lkbGUnIHwgJ3RlbGVncmFwaF9zbGFtJyB8ICdzbGFtJyB8ICd0ZWxlZ3JhcGhfdGhvcm5zJyB8ICdkZWJyaXMnIHwgJ3N0dW5uZWQnIHwgJ2RlZmVhdGVkJyA9ICdpZGxlJztcbiAgcHJpdmF0ZSBib3NzVGltZXIgPSAxLjY7XG4gIHByaXZhdGUgYm9zc1N0dW5UaW1lciA9IDA7XG4gIHByaXZhdGUgYm9zc0h1cnRGbGFzaCA9IDA7XG4gIHByaXZhdGUgYm9zc1Nob2Nrd2F2ZXM6IFNob2Nrd2F2ZVJpbmdbXSA9IFtdO1xuICBwcml2YXRlIGJvc3NUZWxlZ3JhcGhzOiBUZWxlZ3JhcGhab25lW10gPSBbXTtcbiAgcHJpdmF0ZSBkYXduQ2hpbWVPYmo6IHsgeDogbnVtYmVyOyB5OiBudW1iZXI7IHNwcml0ZTogUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlOyBnbG93OiBQaGFzZXIuR2FtZU9iamVjdHMuSW1hZ2U7IGNvbGxlY3RlZDogYm9vbGVhbiB9IHwgbnVsbCA9IG51bGw7XG5cbiAgLy8gSW5wdXRcbiAgcHJpdmF0ZSBrZXlzIToge1xuICAgIGE6IFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXk7XG4gICAgZDogUGhhc2VyLklucHV0LktleWJvYXJkLktleTtcbiAgICBzOiBQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5O1xuICAgIHc6IFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXk7XG4gICAgbGVmdDogUGhhc2VyLklucHV0LktleWJvYXJkLktleTtcbiAgICByaWdodDogUGhhc2VyLklucHV0LktleWJvYXJkLktleTtcbiAgICBkb3duOiBQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5O1xuICAgIHVwOiBQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5O1xuICAgIHNwYWNlOiBQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5O1xuICAgIGo6IFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXk7XG4gICAgazogUGhhc2VyLklucHV0LktleWJvYXJkLktleTtcbiAgICBlOiBQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5O1xuICAgIHA6IFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXk7XG4gICAgZXNjOiBQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5O1xuICAgIG06IFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXk7XG4gIH07XG4gIHByaXZhdGUgcHJldkp1bXBEb3duID0gZmFsc2U7XG4gIHByaXZhdGUgcHJldlN0cmlrZURvd24gPSBmYWxzZTtcbiAgcHJpdmF0ZSBwcmV2VGhyZWFkRG93biA9IGZhbHNlO1xuICBwcml2YXRlIHByZXZJbnRlcmFjdERvd24gPSBmYWxzZTtcbiAgcHJpdmF0ZSBwcmV2UGF1c2VEb3duID0gZmFsc2U7XG5cbiAgLy8gSFVEICYgT3ZlcmxheXMgKGZpeGVkIHRvIGNhbWVyYSlcbiAgcHJpdmF0ZSBodWRDb250YWluZXIhOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyO1xuICBwcml2YXRlIGhlYXJ0SWNvbnM6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljc1tdID0gW107XG4gIHByaXZhdGUgZ2xpbW1lclRleHQhOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgcHJpdmF0ZSBzZWVkVGV4dCE6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBwcml2YXRlIGNoYXB0ZXJUZXh0ITogUGhhc2VyLkdhbWVPYmplY3RzLlRleHQ7XG4gIHByaXZhdGUgYm9zc0h1ZENvbnRhaW5lciE6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXI7XG4gIHByaXZhdGUgYm9zc0hwRmlsbCE6IFBoYXNlci5HYW1lT2JqZWN0cy5SZWN0YW5nbGU7XG4gIHByaXZhdGUgdHV0b3JpYWxCYW5uZXIhOiBQaGFzZXIuR2FtZU9iamVjdHMuQ29udGFpbmVyO1xuICBwcml2YXRlIHR1dG9yaWFsVGl0bGUhOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgcHJpdmF0ZSB0dXRvcmlhbEJvZHkhOiBQaGFzZXIuR2FtZU9iamVjdHMuVGV4dDtcbiAgcHJpdmF0ZSB0dXRvcmlhbFRpbWVyID0gMDtcbiAgcHJpdmF0ZSBpbnRlcmFjdFByb21wdCE6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuICBwcml2YXRlIG92ZXJsYXlDb250YWluZXI6IFBoYXNlci5HYW1lT2JqZWN0cy5Db250YWluZXIgfCBudWxsID0gbnVsbDtcbiAgcHJpdmF0ZSBtdXRlQnRuVGV4dCE6IFBoYXNlci5HYW1lT2JqZWN0cy5UZXh0O1xuXG4gIC8vIENhbWVyYVxuICBwcml2YXRlIGNhbVggPSAwO1xuICBwcml2YXRlIGNhbVkgPSAwO1xuXG4gIGNvbnN0cnVjdG9yKCkge1xuICAgIHN1cGVyKCdHYW1lU2NlbmUnKTtcbiAgfVxuXG4gIGluaXQoZGF0YT86IHsgbGV2ZWxJZD86IExldmVsSWQ7IHNhdmVEYXRhPzogU2F2ZURhdGE7IGNhcnJ5R2xpbW1lcnM/OiBudW1iZXIgfSk6IHZvaWQge1xuICAgIHRoaXMubGV2ZWxJZCA9IGRhdGE/LmxldmVsSWQgPz8gMTtcbiAgICB0aGlzLmxldmVsRGVmID0gTEVWRUxTW3RoaXMubGV2ZWxJZF07XG4gICAgdGhpcy5zYXZlRGF0YSA9IGRhdGE/LnNhdmVEYXRhID8gc3RydWN0dXJlZENsb25lKGRhdGEuc2F2ZURhdGEpIDogc3RydWN0dXJlZENsb25lKERFRkFVTFRfU0FWRSk7XG4gICAgdGhpcy5zY3JlZW5TdGF0ZSA9ICdwbGF5aW5nJztcbiAgICB0aGlzLmxpdmVzID0gdGhpcy5tYXhMaXZlcztcbiAgICB0aGlzLmdsaW1tZXJzID0gZGF0YT8uY2FycnlHbGltbWVycyA/PyAwO1xuICAgIHRoaXMuZWNob1NlZWRzID0gMDtcbiAgICB0aGlzLnNjb3JlID0gdGhpcy5nbGltbWVycyAqIDEwO1xuICAgIHRoaXMuZWxhcHNlZCA9IDA7XG5cbiAgICB0aGlzLnB4ID0gdGhpcy5sZXZlbERlZi5zcGF3bi54O1xuICAgIHRoaXMucHkgPSB0aGlzLmxldmVsRGVmLnNwYXduLnk7XG4gICAgdGhpcy5jaGVja3BvaW50UG9zID0geyAuLi50aGlzLmxldmVsRGVmLnNwYXduIH07XG4gICAgdGhpcy5wdnggPSAwO1xuICAgIHRoaXMucHZ5ID0gMDtcbiAgICB0aGlzLmZhY2luZyA9IDE7XG4gICAgdGhpcy5ncm91bmRlZCA9IGZhbHNlO1xuICAgIHRoaXMuZ3JvdW5kZWRGcmFtZXMgPSAwO1xuICAgIHRoaXMuY295b3RlVGltZXIgPSAwO1xuICAgIHRoaXMuanVtcEJ1ZmZlclRpbWVyID0gMDtcbiAgICB0aGlzLmNhbkRvdWJsZUp1bXAgPSB0cnVlO1xuICAgIHRoaXMuZ2xpZGluZyA9IGZhbHNlO1xuICAgIHRoaXMuZ3JvdW5kUG91bmRpbmcgPSBmYWxzZTtcbiAgICB0aGlzLmdyb3VuZFBvdW5kSG92ZXIgPSAwO1xuICAgIHRoaXMuYXR0YWNrVGltZXIgPSAwO1xuICAgIHRoaXMuYXR0YWNrQ29vbGRvd24gPSAwO1xuICAgIHRoaXMuaW52dWxuVGltZXIgPSAwO1xuICAgIHRoaXMuaHVydFN0dW5UaW1lciA9IDA7XG4gICAgdGhpcy5jdXJyZW50QW5pbSA9ICcnO1xuICAgIHRoaXMuYXR0YWNrSGl0SWRzLmNsZWFyKCk7XG5cbiAgICB0aGlzLmF0dGFjaGVkVmluZSA9IG51bGw7XG4gICAgdGhpcy52aW5lTGF0Y2hDb29sZG93biA9IDA7XG4gICAgdGhpcy5ncmFwcGxlQW5jaG9yID0gbnVsbDtcblxuICAgIHRoaXMucGxhdGZvcm1zID0gW107XG4gICAgdGhpcy5lbmVtaWVzID0gW107XG4gICAgdGhpcy5jb2xsZWN0aWJsZXMgPSBbXTtcbiAgICB0aGlzLmJvdW5jZXMgPSBbXTtcbiAgICB0aGlzLnZpbmVzID0gW107XG4gICAgdGhpcy5hbmNob3JzID0gW107XG4gICAgdGhpcy5mcmFnaWxlcyA9IFtdO1xuICAgIHRoaXMucGxhdGVzID0gW107XG4gICAgdGhpcy5jaGVja3BvaW50cyA9IFtdO1xuICAgIHRoaXMuZmxvd2VycyA9IFtdO1xuICAgIHRoaXMucGFydGljbGVzID0gW107XG4gICAgdGhpcy53YXRlcmZhbGxHcmFwaGljcyA9IFtdO1xuICAgIHRoaXMuc2VjcmV0Q292ZXJzID0gW107XG4gICAgdGhpcy5zaG93blR1dG9yaWFscy5jbGVhcigpO1xuICAgIHRoaXMuZXhpdEdhdGVTcHJpdGUgPSBudWxsO1xuXG4gICAgdGhpcy5ib3NzQWN0aXZlID0gZmFsc2U7XG4gICAgdGhpcy5ib3NzRGVmZWF0ZWQgPSBmYWxzZTtcbiAgICB0aGlzLmJvc3NTcHJpdGUgPSBudWxsO1xuICAgIHRoaXMuYm9zc0hwID0gdGhpcy5ib3NzTWF4SHA7XG4gICAgdGhpcy5ib3NzU3RhdGUgPSAnaWRsZSc7XG4gICAgdGhpcy5ib3NzVGltZXIgPSAxLjY7XG4gICAgdGhpcy5ib3NzU3R1blRpbWVyID0gMDtcbiAgICB0aGlzLmJvc3NIdXJ0Rmxhc2ggPSAwO1xuICAgIHRoaXMuYm9zc1Nob2Nrd2F2ZXMgPSBbXTtcbiAgICB0aGlzLmJvc3NUZWxlZ3JhcGhzID0gW107XG4gICAgdGhpcy5kYXduQ2hpbWVPYmogPSBudWxsO1xuICAgIHRoaXMub3ZlcmxheUNvbnRhaW5lciA9IG51bGw7XG4gICAgdGhpcy50dXRvcmlhbFRpbWVyID0gMDtcblxuICAgIHRoaXMucHJldkp1bXBEb3duID0gZmFsc2U7XG4gICAgdGhpcy5wcmV2U3RyaWtlRG93biA9IGZhbHNlO1xuICAgIHRoaXMucHJldlRocmVhZERvd24gPSBmYWxzZTtcbiAgICB0aGlzLnByZXZJbnRlcmFjdERvd24gPSBmYWxzZTtcbiAgICB0aGlzLnByZXZQYXVzZURvd24gPSBmYWxzZTtcbiAgfVxuXG4gIGNyZWF0ZSgpOiB2b2lkIHtcbiAgICBjb25zdCB7IHdpZHRoLCBoZWlnaHQgfSA9IHRoaXMuc2NhbGU7XG4gICAgc2V0VG91Y2hDb250cm9scygnZ2FtZXBsYXknKTtcbiAgICBhdWRpb1N5c3RlbS5hdHRhY2hTY2VuZSh0aGlzKTtcbiAgICBhdWRpb1N5c3RlbS5zZXRTZXR0aW5ncyh0aGlzLnNhdmVEYXRhLmF1ZGlvKTtcbiAgICBhdWRpb1N5c3RlbS5wbGF5QmdtKHRoaXMubGV2ZWxEZWYuYmdtS2V5KTtcblxuICAgIHRoaXMuY2FtZXJhcy5tYWluLnNldEJvdW5kcygwLCAwLCB0aGlzLmxldmVsRGVmLndvcmxkV2lkdGgsIHRoaXMubGV2ZWxEZWYud29ybGRIZWlnaHQpO1xuICAgIHRoaXMuY2FtWCA9IE1hdGgubWF4KDAsIHRoaXMucHggLSB3aWR0aCAqIDAuMzUpO1xuICAgIHRoaXMuY2FtWSA9IE1hdGgubWF4KDAsIE1hdGgubWluKHRoaXMubGV2ZWxEZWYud29ybGRIZWlnaHQgLSBoZWlnaHQsIHRoaXMucHkgLSBoZWlnaHQgKiAwLjU4KSk7XG4gICAgdGhpcy5jYW1lcmFzLm1haW4uc2Nyb2xsWCA9IHRoaXMuY2FtWDtcbiAgICB0aGlzLmNhbWVyYXMubWFpbi5zY3JvbGxZID0gdGhpcy5jYW1ZO1xuXG4gICAgdGhpcy5idWlsZFBhcmFsbGF4QW5kQXRtb3NwaGVyZSgpO1xuICAgIHRoaXMuYnVpbGRMZXZlbEVudGl0aWVzKCk7XG4gICAgdGhpcy5idWlsZFBsYXllckFuZE1vdGUoKTtcbiAgICB0aGlzLmJ1aWxkSHVkKCk7XG4gICAgdGhpcy5iaW5kSW5wdXRzKCk7XG5cbiAgICB0aGlzLnVuc3ViQXV0b1NhdmUgPSByZWdpc3RlckF1dG9TYXZlKCgpID0+ICh7XG4gICAgICAuLi50aGlzLnNhdmVEYXRhLFxuICAgICAgY3VycmVudExldmVsOiB0aGlzLmxldmVsSWQsXG4gICAgfSkpO1xuICAgIHRoaXMuZXZlbnRzLm9uY2UoJ3NodXRkb3duJywgKCkgPT4ge1xuICAgICAgdGhpcy51bnN1YkF1dG9TYXZlKCk7XG4gICAgfSk7XG5cbiAgICB0aGlzLnN5bmNXaW5kb3dHYW1lKCk7XG4gICAgdGhpcy5zaG93VHV0b3JpYWxCYW5uZXIodGhpcy5sZXZlbERlZi5uYW1lLCB0aGlzLmxldmVsRGVmLnN1YnRpdGxlLCAzLjIpO1xuICB9XG5cbiAgcHJpdmF0ZSBidWlsZFBhcmFsbGF4QW5kQXRtb3NwaGVyZSgpOiB2b2lkIHtcbiAgICBjb25zdCB7IHdpZHRoLCBoZWlnaHQgfSA9IHRoaXMuc2NhbGU7XG5cbiAgICAvLyBTa3kgbGF5ZXIgKHNsb3cgcGFyYWxsYXgpXG4gICAgdGhpcy5za3lMYXllciA9IHRoaXMuYWRkXG4gICAgICAudGlsZVNwcml0ZSgwLCAwLCB3aWR0aCwgaGVpZ2h0LCB0aGlzLmxldmVsRGVmLnNreUtleSlcbiAgICAgIC5zZXRPcmlnaW4oMCwgMClcbiAgICAgIC5zZXRTY3JvbGxGYWN0b3IoMClcbiAgICAgIC5zZXREZXB0aCgwKTtcbiAgICBjb25zdCBza3lUZXggPSB0aGlzLnRleHR1cmVzLmdldCh0aGlzLmxldmVsRGVmLnNreUtleSkuZ2V0U291cmNlSW1hZ2UoKTtcbiAgICBjb25zdCBza3lTY2FsZSA9IGhlaWdodCAvIChza3lUZXg/LmhlaWdodCB8fCAxMDI0KTtcbiAgICB0aGlzLnNreUxheWVyLnNldFRpbGVTY2FsZShza3lTY2FsZSwgc2t5U2NhbGUpO1xuXG4gICAgLy8gTWlkZ3JvdW5kIHBhcmFsbGF4IGxheWVyXG4gICAgdGhpcy5taWRMYXllciA9IHRoaXMuYWRkXG4gICAgICAudGlsZVNwcml0ZSgwLCAwLCB3aWR0aCwgaGVpZ2h0LCB0aGlzLmxldmVsRGVmLm1pZEtleSlcbiAgICAgIC5zZXRPcmlnaW4oMCwgMClcbiAgICAgIC5zZXRTY3JvbGxGYWN0b3IoMClcbiAgICAgIC5zZXREZXB0aCgyKVxuICAgICAgLnNldEFscGhhKDAuOTIpO1xuICAgIGNvbnN0IG1pZFRleCA9IHRoaXMudGV4dHVyZXMuZ2V0KHRoaXMubGV2ZWxEZWYubWlkS2V5KS5nZXRTb3VyY2VJbWFnZSgpO1xuICAgIGNvbnN0IG1pZFNjYWxlID0gaGVpZ2h0IC8gKG1pZFRleD8uaGVpZ2h0IHx8IDEwMjQpO1xuICAgIHRoaXMubWlkTGF5ZXIuc2V0VGlsZVNjYWxlKG1pZFNjYWxlLCBtaWRTY2FsZSk7XG5cbiAgICAvLyBTbW9vdGggdmVydGljYWwgZ3JhZGllbnQgZm9nIGJhbmQgYXQgaG9yaXpvbiAobm8gaGFyZCB0b3AgZWRnZSlcbiAgICBjb25zdCBmb2dHZnggPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldFNjcm9sbEZhY3RvcigwKS5zZXREZXB0aCgzKTtcbiAgICBmb2dHZnguZmlsbEdyYWRpZW50U3R5bGUoXG4gICAgICB0aGlzLmxldmVsRGVmLmZvZ1RpbnQsXG4gICAgICB0aGlzLmxldmVsRGVmLmZvZ1RpbnQsXG4gICAgICB0aGlzLmxldmVsRGVmLmZvZ1RpbnQsXG4gICAgICB0aGlzLmxldmVsRGVmLmZvZ1RpbnQsXG4gICAgICAwLFxuICAgICAgMCxcbiAgICAgIDAuMzQsXG4gICAgICAwLjM0XG4gICAgKTtcbiAgICBmb2dHZnguZmlsbFJlY3QoMCwgaGVpZ2h0IC0gMjYwLCB3aWR0aCwgMjYwKTtcblxuICAgIC8vIFZvbHVtZXRyaWMgbGlnaHQgcmF5cyBpbiB3b3JsZCBzcGFjZVxuICAgIGZvciAobGV0IHggPSAyMjA7IHggPCB0aGlzLmxldmVsRGVmLndvcmxkV2lkdGg7IHggKz0gNjgwKSB7XG4gICAgICB0aGlzLmFkZFxuICAgICAgICAucG9seWdvbihcbiAgICAgICAgICB4LFxuICAgICAgICAgIDAsXG4gICAgICAgICAgWzAsIDAsIDE0MCwgMCwgMzQwLCB0aGlzLmxldmVsRGVmLndvcmxkSGVpZ2h0LCA5MCwgdGhpcy5sZXZlbERlZi53b3JsZEhlaWdodF0sXG4gICAgICAgICAgdGhpcy5sZXZlbERlZi5hbWJpZW50Q29sb3IsXG4gICAgICAgICAgMC4wNTVcbiAgICAgICAgKVxuICAgICAgICAuc2V0T3JpZ2luKDAsIDApXG4gICAgICAgIC5zZXRCbGVuZE1vZGUoUGhhc2VyLkJsZW5kTW9kZXMuQUREKVxuICAgICAgICAuc2V0RGVwdGgoNCk7XG4gICAgfVxuXG4gICAgLy8gQW5pbWF0ZWQgV2F0ZXJmYWxscyAoTGV2ZWwgMilcbiAgICBmb3IgKGNvbnN0IHdmIG9mIHRoaXMubGV2ZWxEZWYud2F0ZXJmYWxscykge1xuICAgICAgdGhpcy5hZGRcbiAgICAgICAgLnJlY3RhbmdsZSh3Zi54ICsgd2YudyAvIDIsIHdmLnkgKyB3Zi5oIC8gMiwgd2Yudywgd2YuaCwgMHg0ZmQ1ZTgsIDAuMjgpXG4gICAgICAgIC5zZXREZXB0aCgzKTtcbiAgICAgIGNvbnN0IGdmeCA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoMyk7XG4gICAgICBnZnguc2V0RGF0YSgnd2YnLCB3Zik7XG4gICAgICB0aGlzLndhdGVyZmFsbEdyYXBoaWNzLnB1c2goZ2Z4KTtcbiAgICB9XG5cbiAgICAvLyBXYXRlciBDdXJyZW50IHZpc3VhbCBzdHJlYW1zXG4gICAgZm9yIChjb25zdCBjIG9mIHRoaXMubGV2ZWxEZWYuY3VycmVudHMpIHtcbiAgICAgIHRoaXMuYWRkXG4gICAgICAgIC5yZWN0YW5nbGUoYy54ICsgYy53IC8gMiwgYy55ICsgYy5oIC8gMiwgYy53LCBjLmgsIDB4NWRmMmU2LCAwLjE2KVxuICAgICAgICAuc2V0U3Ryb2tlU3R5bGUoMiwgMHg5OWZmZjQsIDAuMzUpXG4gICAgICAgIC5zZXREZXB0aCg1KTtcbiAgICB9XG5cbiAgICAvLyBGbG9hdGluZyBmaXJlZmxpZXMgLyBnbG93aW5nIGR1c3QgbW90ZXNcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IDQyOyBpKyspIHtcbiAgICAgIGNvbnN0IGZ4ID0gUGhhc2VyLk1hdGguQmV0d2Vlbig2MCwgdGhpcy5sZXZlbERlZi53b3JsZFdpZHRoIC0gNjApO1xuICAgICAgY29uc3QgZnkgPSBQaGFzZXIuTWF0aC5CZXR3ZWVuKDgwLCB0aGlzLmxldmVsRGVmLndvcmxkSGVpZ2h0IC0gMTAwKTtcbiAgICAgIGNvbnN0IGltZyA9IHRoaXMuYWRkXG4gICAgICAgIC5pbWFnZShmeCwgZnksICdzcGFya19kb3QnKVxuICAgICAgICAuc2V0U2NhbGUoUGhhc2VyLk1hdGguRmxvYXRCZXR3ZWVuKDAuNDUsIDEuMTUpKVxuICAgICAgICAuc2V0QWxwaGEoMC42KVxuICAgICAgICAuc2V0QmxlbmRNb2RlKFBoYXNlci5CbGVuZE1vZGVzLkFERClcbiAgICAgICAgLnNldERlcHRoKDI0KTtcbiAgICAgIHRoaXMucGFydGljbGVzLnB1c2goe1xuICAgICAgICBpbWcsXG4gICAgICAgIHZ4OiBQaGFzZXIuTWF0aC5GbG9hdEJldHdlZW4oLTEwLCAxMCksXG4gICAgICAgIHZ5OiBQaGFzZXIuTWF0aC5GbG9hdEJldHdlZW4oLTE0LCAtNCksXG4gICAgICAgIHBoYXNlOiBQaGFzZXIuTWF0aC5GbG9hdEJldHdlZW4oMCwgTWF0aC5QSSAqIDIpLFxuICAgICAgfSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBidWlsZExldmVsRW50aXRpZXMoKTogdm9pZCB7XG4gICAgLy8gUGxhdGZvcm1zXG4gICAgZm9yIChjb25zdCBwIG9mIHRoaXMubGV2ZWxEZWYucGxhdGZvcm1zKSB7XG4gICAgICBpZiAocC5raW5kID09PSAnZ2F0ZScpIHtcbiAgICAgICAgY29uc3QgcmVjdCA9IHRoaXMuYWRkXG4gICAgICAgICAgLnJlY3RhbmdsZShwLnggKyBwLncgLyAyLCBwLnkgKyBwLmggLyAyLCBwLncsIHAuaCwgMHgyMDRkNWMsIDAuOTIpXG4gICAgICAgICAgLnNldFN0cm9rZVN0eWxlKDMsIDB4NTdmMGRkLCAwLjk1KVxuICAgICAgICAgIC5zZXREZXB0aCgxMCk7XG4gICAgICAgIHRoaXMucGxhdGZvcm1zLnB1c2goe1xuICAgICAgICAgIHg6IHAueCxcbiAgICAgICAgICB5OiBwLnksXG4gICAgICAgICAgdzogcC53LFxuICAgICAgICAgIGg6IHAuaCxcbiAgICAgICAgICBraW5kOiAnZ2F0ZScsXG4gICAgICAgICAgc3ByaXRlOiByZWN0LFxuICAgICAgICAgIGJhc2VYOiBwLngsXG4gICAgICAgICAgYmFzZVk6IHAueSxcbiAgICAgICAgICBtb3ZlRHg6IDAsXG4gICAgICAgICAgbW92ZUR5OiAwLFxuICAgICAgICAgIG1vdmVTcGVlZDogMCxcbiAgICAgICAgICBwaGFzZTogMCxcbiAgICAgICAgICBkeDogMCxcbiAgICAgICAgICBkeTogMCxcbiAgICAgICAgICBmYWxsU3RhdGU6ICdpZGxlJyxcbiAgICAgICAgICBmYWxsVGltZXI6IDAsXG4gICAgICAgICAgZ2F0ZUlkOiBwLmdhdGVJZCxcbiAgICAgICAgICBvcGVuOiBmYWxzZSxcbiAgICAgICAgfSk7XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuXG4gICAgICBjb25zdCB0ZXhLZXkgPSB0aGlzLmxldmVsRGVmLnBsYXRmb3JtS2V5O1xuICAgICAgY29uc3QgZ3JvdW5kS2V5ID0gdGV4S2V5LnJlcGxhY2UoJ3BsYXRmb3JtXycsICdncm91bmRfJyk7XG4gICAgICBjb25zdCBzcmNJbWcgPSB0aGlzLnRleHR1cmVzLmdldCh0ZXhLZXkpLmdldFNvdXJjZUltYWdlKCk7XG4gICAgICBjb25zdCB0ZXhIID0gc3JjSW1nPy5oZWlnaHQgfHwgMjU2O1xuICAgICAgY29uc3QgdGlsZVNjYWxlID0gdGV4SCA9PT0gMTI4ID8gMC41OCA6IDAuNDQ7XG4gICAgICBjb25zdCBkaXNwSCA9IE1hdGgucm91bmQodGV4SCAqIHRpbGVTY2FsZSk7XG5cbiAgICAgIGxldCBzcHJpdGU6IFBoYXNlci5HYW1lT2JqZWN0cy5UaWxlU3ByaXRlIHwgUGhhc2VyLkdhbWVPYmplY3RzLkltYWdlO1xuICAgICAgaWYgKHAuaCA8PSA2NCkge1xuICAgICAgICBzcHJpdGUgPSB0aGlzLmFkZFxuICAgICAgICAgIC5pbWFnZShwLngsIHAueSAtIDQsIHRleEtleSlcbiAgICAgICAgICAuc2V0T3JpZ2luKDAsIDApXG4gICAgICAgICAgLnNldERpc3BsYXlTaXplKHAudywgTWF0aC5taW4oNzIsIGRpc3BIKSlcbiAgICAgICAgICAuc2V0RGVwdGgoMTApO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgc3ByaXRlID0gdGhpcy5hZGRcbiAgICAgICAgICAudGlsZVNwcml0ZShwLngsIHAueSAtIDQsIHAudywgZGlzcEgsIGdyb3VuZEtleSlcbiAgICAgICAgICAuc2V0T3JpZ2luKDAsIDApXG4gICAgICAgICAgLnNldERlcHRoKDEwKTtcbiAgICAgICAgc3ByaXRlLnNldFRpbGVTY2FsZSh0aWxlU2NhbGUsIHRpbGVTY2FsZSk7XG5cbiAgICAgICAgY29uc3QgdG9wQ29sID0gdGhpcy5sZXZlbElkID09PSAxID8gMHgxYjMzMjYgOiB0aGlzLmxldmVsSWQgPT09IDIgPyAweDFjMmM0MCA6IDB4MTYxZDM0O1xuICAgICAgICBjb25zdCBtaWRDb2wgPSB0aGlzLmxldmVsSWQgPT09IDEgPyAweDExMjAxYSA6IHRoaXMubGV2ZWxJZCA9PT0gMiA/IDB4MTIxZDJiIDogMHgwZjE0MjQ7XG4gICAgICAgIGNvbnN0IGJvdENvbCA9IDB4MDcwYjEzO1xuICAgICAgICBjb25zdCBlYXJ0aEdmeCA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoOCk7XG4gICAgICAgIGVhcnRoR2Z4LmZpbGxHcmFkaWVudFN0eWxlKHRvcENvbCwgdG9wQ29sLCBtaWRDb2wsIG1pZENvbCwgMSwgMSwgMSwgMSk7XG4gICAgICAgIGVhcnRoR2Z4LmZpbGxSZWN0KHAueCwgcC55ICsgMzIsIHAudywgTWF0aC5taW4oODAsIHAuaCAtIDMyKSk7XG4gICAgICAgIGlmIChwLmggPiAxMTIpIHtcbiAgICAgICAgICBlYXJ0aEdmeC5maWxsR3JhZGllbnRTdHlsZShtaWRDb2wsIG1pZENvbCwgYm90Q29sLCBib3RDb2wsIDEsIDEsIDEsIDEpO1xuICAgICAgICAgIGVhcnRoR2Z4LmZpbGxSZWN0KHAueCwgcC55ICsgMTEyLCBwLncsIHAuaCAtIDExMik7XG4gICAgICAgIH1cbiAgICAgIH1cblxuICAgICAgaWYgKHAua2luZCA9PT0gJ2ZhbGxpbmcnKSB7XG4gICAgICAgIHNwcml0ZS5zZXRUaW50KDB4ZThjNzk2KTtcbiAgICAgIH1cblxuICAgICAgdGhpcy5wbGF0Zm9ybXMucHVzaCh7XG4gICAgICAgIHg6IHAueCxcbiAgICAgICAgeTogcC55LFxuICAgICAgICB3OiBwLncsXG4gICAgICAgIGg6IHAuaCxcbiAgICAgICAga2luZDogcC5raW5kID8/ICdzb2xpZCcsXG4gICAgICAgIHNwcml0ZSxcbiAgICAgICAgYmFzZVg6IHAueCxcbiAgICAgICAgYmFzZVk6IHAueSxcbiAgICAgICAgbW92ZUR4OiBwLm1vdmVEeCA/PyAwLFxuICAgICAgICBtb3ZlRHk6IHAubW92ZUR5ID8/IDAsXG4gICAgICAgIG1vdmVTcGVlZDogcC5tb3ZlU3BlZWQgPz8gMSxcbiAgICAgICAgcGhhc2U6IDAsXG4gICAgICAgIGR4OiAwLFxuICAgICAgICBkeTogMCxcbiAgICAgICAgZmFsbFN0YXRlOiAnaWRsZScsXG4gICAgICAgIGZhbGxUaW1lcjogMCxcbiAgICAgICAgb3BlbjogZmFsc2UsXG4gICAgICB9KTtcbiAgICB9XG5cbiAgICAvLyBSZWFjdGl2ZSBGbG93ZXJzXG4gICAgZm9yIChjb25zdCBmbCBvZiB0aGlzLmxldmVsRGVmLmZsb3dlcnMpIHtcbiAgICAgIGNvbnN0IHNwcml0ZSA9IHRoaXMuYWRkXG4gICAgICAgIC5pbWFnZShmbC54LCBmbC55ICsgNiwgJ2dsb3dfZmxvd2VyJylcbiAgICAgICAgLnNldE9yaWdpbigwLjUsIDEpXG4gICAgICAgIC5zZXRTY2FsZShmbC5zY2FsZSA/PyAwLjM0KVxuICAgICAgICAuc2V0RGVwdGgoMTIpO1xuICAgICAgdGhpcy5mbG93ZXJzLnB1c2goe1xuICAgICAgICBzcHJpdGUsXG4gICAgICAgIHg6IGZsLngsXG4gICAgICAgIHk6IGZsLnksXG4gICAgICAgIGJhc2VTY2FsZTogZmwuc2NhbGUgPz8gMC4zNCxcbiAgICAgICAgc3dheVZlbDogMCxcbiAgICAgICAgc3dheUFuZ2xlOiAwLFxuICAgICAgfSk7XG4gICAgfVxuXG4gICAgLy8gSGF6YXJkcyAodGhvcm5zKVxuICAgIGZvciAoY29uc3QgaCBvZiB0aGlzLmxldmVsRGVmLmhhemFyZHMpIHtcbiAgICAgIGNvbnN0IHNwID0gdGhpcy5hZGRcbiAgICAgICAgLmltYWdlKGgueCArIGgudyAvIDIsIGgueSArIDgsICd0aG9ybl9oYXphcmQnKVxuICAgICAgICAuc2V0T3JpZ2luKDAuNSwgMSlcbiAgICAgICAgLnNldERlcHRoKDEzKTtcbiAgICAgIHNwLnNldFNjYWxlKChoLncgKyAyNikgLyAzMDAsIChoLmggKyAxOCkgLyAxNzApO1xuICAgIH1cblxuICAgIC8vIEJvdW5jZSBNdXNocm9vbXNcbiAgICBmb3IgKGNvbnN0IGIgb2YgdGhpcy5sZXZlbERlZi5ib3VuY2VzKSB7XG4gICAgICBjb25zdCBzcCA9IHRoaXMuYWRkXG4gICAgICAgIC5pbWFnZShiLngsIGIueSArIDYsICdib3VuY2VfbXVzaHJvb20nKVxuICAgICAgICAuc2V0T3JpZ2luKDAuNSwgMSlcbiAgICAgICAgLnNldFNjYWxlKDAuMjQpXG4gICAgICAgIC5zZXREZXB0aCgxMik7XG4gICAgICB0aGlzLmJvdW5jZXMucHVzaCh7IHg6IGIueCwgeTogYi55LCBwb3dlcjogYi5wb3dlciA/PyA3ODAsIHNwcml0ZTogc3AgfSk7XG4gICAgfVxuXG4gICAgLy8gRnJhZ2lsZSBDcnlzdGFsIFNsYWJzXG4gICAgZm9yIChjb25zdCBmIG9mIHRoaXMubGV2ZWxEZWYuZnJhZ2lsZXMpIHtcbiAgICAgIGNvbnN0IHNwID0gdGhpcy5hZGRcbiAgICAgICAgLmltYWdlKGYueCArIGYudyAvIDIsIGYueSArIGYuaCAvIDIsICdmcmFnaWxlX2NyeXN0YWwnKVxuICAgICAgICAuc2V0RGlzcGxheVNpemUoZi53LCBmLmgpXG4gICAgICAgIC5zZXREZXB0aCgxMSk7XG4gICAgICB0aGlzLmZyYWdpbGVzLnB1c2goeyAuLi5mLCBzcHJpdGU6IHNwLCBicm9rZW46IGZhbHNlIH0pO1xuICAgIH1cblxuICAgIC8vIFByZXNzdXJlIFBsYXRlc1xuICAgIGZvciAoY29uc3QgcGwgb2YgdGhpcy5sZXZlbERlZi5wbGF0ZXMpIHtcbiAgICAgIGNvbnN0IGdsb3cgPSB0aGlzLmFkZFxuICAgICAgICAuaW1hZ2UocGwueCwgcGwueSAtIDEwLCAnc29mdF9nbG93JylcbiAgICAgICAgLnNldFNjYWxlKDEuNClcbiAgICAgICAgLnNldFRpbnQocGwuYm9zc05vZGUgPyAweGZmZDE2NiA6IDB4NTJmMmRmKVxuICAgICAgICAuc2V0QWxwaGEoMC42KVxuICAgICAgICAuc2V0QmxlbmRNb2RlKFBoYXNlci5CbGVuZE1vZGVzLkFERClcbiAgICAgICAgLnNldERlcHRoKDExKTtcbiAgICAgIGNvbnN0IHNwID0gdGhpcy5hZGRcbiAgICAgICAgLmltYWdlKHBsLngsIHBsLnkgKyA0LCAncHJlc3N1cmVfcGxhdGUnKVxuICAgICAgICAuc2V0T3JpZ2luKDAuNSwgMSlcbiAgICAgICAgLnNldFNjYWxlKDAuMjIpXG4gICAgICAgIC5zZXREZXB0aCgxMik7XG4gICAgICB0aGlzLnBsYXRlcy5wdXNoKHtcbiAgICAgICAgaWQ6IHBsLmlkLFxuICAgICAgICB4OiBwbC54LFxuICAgICAgICB5OiBwbC55LFxuICAgICAgICB3OiA2NixcbiAgICAgICAgaDogMjYsXG4gICAgICAgIHNwcml0ZTogc3AsXG4gICAgICAgIGdsb3csXG4gICAgICAgIHRhcmdldEdhdGVJZDogcGwudGFyZ2V0R2F0ZUlkLFxuICAgICAgICBib3NzTm9kZTogcGwuYm9zc05vZGUsXG4gICAgICAgIHByZXNzZWQ6IGZhbHNlLFxuICAgICAgICBjb29sZG93bjogMCxcbiAgICAgIH0pO1xuICAgIH1cblxuICAgIC8vIFN3aW5naW5nIFZpbmVzXG4gICAgZm9yIChjb25zdCB2IG9mIHRoaXMubGV2ZWxEZWYudmluZXMpIHtcbiAgICAgIGNvbnN0IGdmeCA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoMTQpO1xuICAgICAgdGhpcy52aW5lcy5wdXNoKHtcbiAgICAgICAgeDogdi54LFxuICAgICAgICB5OiB2LnksXG4gICAgICAgIGxlbmd0aDogdi5sZW5ndGgsXG4gICAgICAgIGFuZ2xlOiAwLjI1LFxuICAgICAgICBhbmdWZWw6IDAsXG4gICAgICAgIGdmeCxcbiAgICAgIH0pO1xuICAgIH1cblxuICAgIC8vIEVjaG8gVGhyZWFkIEFuY2hvcnNcbiAgICBmb3IgKGNvbnN0IGEgb2YgdGhpcy5sZXZlbERlZi5hbmNob3JzKSB7XG4gICAgICBjb25zdCBnbG93ID0gdGhpcy5hZGRcbiAgICAgICAgLmltYWdlKGEueCwgYS55LCAnc29mdF9nbG93JylcbiAgICAgICAgLnNldFNjYWxlKDEuNylcbiAgICAgICAgLnNldFRpbnQoYS5raW5kID09PSAncHVsbCcgPyAweGY2Y2Y2YiA6IDB4NDVmMmUwKVxuICAgICAgICAuc2V0QmxlbmRNb2RlKFBoYXNlci5CbGVuZE1vZGVzLkFERClcbiAgICAgICAgLnNldERlcHRoKDExKTtcbiAgICAgIGNvbnN0IHNwID0gdGhpcy5hZGRcbiAgICAgICAgLmltYWdlKGEueCwgYS55LCAnZWNob19hbmNob3InKVxuICAgICAgICAuc2V0U2NhbGUoMC4yNilcbiAgICAgICAgLnNldERlcHRoKDEyKTtcbiAgICAgIHRoaXMuYW5jaG9ycy5wdXNoKHsgLi4uYSwgc3ByaXRlOiBzcCwgZ2xvdywgYWN0aXZhdGVkOiBmYWxzZSB9KTtcbiAgICB9XG5cbiAgICAvLyBDaGVja3BvaW50IFNocmluZXNcbiAgICBmb3IgKGNvbnN0IGNwIG9mIHRoaXMubGV2ZWxEZWYuY2hlY2twb2ludHMpIHtcbiAgICAgIGNvbnN0IGdsb3cgPSB0aGlzLmFkZFxuICAgICAgICAuaW1hZ2UoY3AueCwgY3AueSAtIDQyLCAnc29mdF9nbG93JylcbiAgICAgICAgLnNldFNjYWxlKDEuNClcbiAgICAgICAgLnNldFRpbnQoMHg0YmYwZDgpXG4gICAgICAgIC5zZXRBbHBoYSgwKVxuICAgICAgICAuc2V0QmxlbmRNb2RlKFBoYXNlci5CbGVuZE1vZGVzLkFERClcbiAgICAgICAgLnNldERlcHRoKDExKTtcbiAgICAgIGNvbnN0IHNwID0gdGhpcy5hZGRcbiAgICAgICAgLmltYWdlKGNwLngsIGNwLnkgKyAyLCAnc2hyaW5lX3VubGl0JylcbiAgICAgICAgLnNldE9yaWdpbigwLjUsIDEpXG4gICAgICAgIC5zZXRTY2FsZSgwLjQyKVxuICAgICAgICAuc2V0RGVwdGgoMTIpO1xuICAgICAgdGhpcy5jaGVja3BvaW50cy5wdXNoKHsgaWQ6IGNwLmlkLCB4OiBjcC54LCB5OiBjcC55LCBzcHJpdGU6IHNwLCBnbG93LCBsaXQ6IGZhbHNlIH0pO1xuICAgIH1cblxuICAgIC8vIFNlY3JldCBDb3ZlcnMgKGZhZGUgYXdheSB3aGVuIE1vdGUgJiBUYXZpIGFwcHJvYWNoKVxuICAgIGZvciAoY29uc3Qgc2Mgb2YgdGhpcy5sZXZlbERlZi5zZWNyZXRDb3ZlcnMpIHtcbiAgICAgIGNvbnN0IHJlY3QgPSB0aGlzLmFkZFxuICAgICAgICAucmVjdGFuZ2xlKHNjLnggKyBzYy53IC8gMiwgc2MueSArIHNjLmggLyAyLCBzYy53LCBzYy5oLCAweDBjMWIxOCwgMC44OClcbiAgICAgICAgLnNldFN0cm9rZVN0eWxlKDIsIDB4M2VjOGIwLCAwLjM1KVxuICAgICAgICAuc2V0RGVwdGgoMjIpO1xuICAgICAgY29uc3QgbGFiZWwgPSB0aGlzLmFkZFxuICAgICAgICAudGV4dChzYy54ICsgc2MudyAvIDIsIHNjLnkgKyBzYy5oIC8gMiwgc2MuaGludFRleHQgPz8gJ1NlY3JldCcsIHtcbiAgICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgICBmb250U2l6ZTogJzE4cHgnLFxuICAgICAgICAgIGNvbG9yOiAnIzdiZThkNicsXG4gICAgICAgIH0pXG4gICAgICAgIC5zZXRPcmlnaW4oMC41KVxuICAgICAgICAuc2V0QWxwaGEoMC41KVxuICAgICAgICAuc2V0RGVwdGgoMjMpO1xuICAgICAgdGhpcy5zZWNyZXRDb3ZlcnMucHVzaCh7IHJlY3QsIGxhYmVsLCAuLi5zYyB9KTtcbiAgICB9XG5cbiAgICAvLyBDb2xsZWN0aWJsZXMgKEdsaW1tZXJzICYgRWNobyBTZWVkcylcbiAgICBmb3IgKGNvbnN0IGMgb2YgdGhpcy5sZXZlbERlZi5jb2xsZWN0aWJsZXMpIHtcbiAgICAgIGNvbnN0IGlzU2VlZCA9IGMudHlwZSA9PT0gJ2VjaG9fc2VlZCc7XG4gICAgICBjb25zdCBnbG93ID0gdGhpcy5hZGRcbiAgICAgICAgLmltYWdlKGMueCwgYy55LCAnc29mdF9nbG93JylcbiAgICAgICAgLnNldFNjYWxlKGlzU2VlZCA/IDEuNTUgOiAwLjk1KVxuICAgICAgICAuc2V0VGludChpc1NlZWQgPyAweDUyZmZlMCA6IDB4ZmZkZjdhKVxuICAgICAgICAuc2V0QmxlbmRNb2RlKFBoYXNlci5CbGVuZE1vZGVzLkFERClcbiAgICAgICAgLnNldEFscGhhKDAuNylcbiAgICAgICAgLnNldERlcHRoKDE0KTtcbiAgICAgIGNvbnN0IHNwID0gdGhpcy5hZGRcbiAgICAgICAgLmltYWdlKGMueCwgYy55LCBpc1NlZWQgPyAnZWNob19zZWVkJyA6ICdnbGltbWVyJylcbiAgICAgICAgLnNldFNjYWxlKGlzU2VlZCA/IDAuMjEgOiAwLjE0NSlcbiAgICAgICAgLnNldERlcHRoKDE1KTtcbiAgICAgIHRoaXMuY29sbGVjdGlibGVzLnB1c2goe1xuICAgICAgICBpZDogYy5pZCxcbiAgICAgICAgdHlwZTogYy50eXBlLFxuICAgICAgICBzcHJpdGU6IHNwLFxuICAgICAgICBnbG93LFxuICAgICAgICB4OiBjLngsXG4gICAgICAgIHk6IGMueSxcbiAgICAgICAgYmFzZVk6IGMueSxcbiAgICAgICAgY29sbGVjdGVkOiBmYWxzZSxcbiAgICAgICAgcGhhc2U6IFBoYXNlci5NYXRoLkZsb2F0QmV0d2VlbigwLCBNYXRoLlBJICogMiksXG4gICAgICB9KTtcbiAgICB9XG5cbiAgICAvLyBFbmVtaWVzXG4gICAgZm9yIChjb25zdCBlIG9mIHRoaXMubGV2ZWxEZWYuZW5lbWllcykge1xuICAgICAgY29uc3Qgc2hlZXRLZXkgPVxuICAgICAgICBlLnR5cGUgPT09ICdzcHJpZ2dhbidcbiAgICAgICAgICA/ICdzcHJpZ2dhbl93YWxrX3NoZWV0J1xuICAgICAgICAgIDogZS50eXBlID09PSAnd2lzcCdcbiAgICAgICAgICAgID8gJ3dpc3BfZmxvYXRfc2hlZXQnXG4gICAgICAgICAgICA6ICdnb2xlbV93YWxrX3NoZWV0JztcbiAgICAgIGNvbnN0IGFuaW1LZXkgPVxuICAgICAgICBlLnR5cGUgPT09ICdzcHJpZ2dhbidcbiAgICAgICAgICA/ICdzcHJpZ2dhbl93YWxrJ1xuICAgICAgICAgIDogZS50eXBlID09PSAnd2lzcCdcbiAgICAgICAgICAgID8gJ3dpc3BfZmxvYXQnXG4gICAgICAgICAgICA6ICdnb2xlbV93YWxrJztcbiAgICAgIGNvbnN0IHNjYWxlID0gZS50eXBlID09PSAnc3ByaWdnYW4nID8gMC41NCA6IGUudHlwZSA9PT0gJ3dpc3AnID8gMC41NiA6IDAuNjg7XG4gICAgICBjb25zdCBocCA9IGUudHlwZSA9PT0gJ2dvbGVtJyA/IDMgOiBlLnR5cGUgPT09ICd3aXNwJyA/IDIgOiAxO1xuXG4gICAgICBjb25zdCBzcCA9IHRoaXMuYWRkXG4gICAgICAgIC5zcHJpdGUoZS54LCBlLnksIHNoZWV0S2V5LCAwKVxuICAgICAgICAuc2V0T3JpZ2luKDAuNSwgZS50eXBlID09PSAnd2lzcCcgPyAwLjUgOiAxKVxuICAgICAgICAuc2V0U2NhbGUoc2NhbGUpXG4gICAgICAgIC5zZXREZXB0aCgxNik7XG4gICAgICBzcC5wbGF5KGFuaW1LZXkpO1xuICAgICAgdGhpcy5lbmVtaWVzLnB1c2goe1xuICAgICAgICBpZDogZS5pZCxcbiAgICAgICAgdHlwZTogZS50eXBlLFxuICAgICAgICBzcHJpdGU6IHNwLFxuICAgICAgICB4OiBlLngsXG4gICAgICAgIHk6IGUueSxcbiAgICAgICAgdng6IGUudHlwZSA9PT0gJ2dvbGVtJyA/IC01NSA6IC04NSxcbiAgICAgICAgYmFzZVk6IGUueSxcbiAgICAgICAgcGF0cm9sTWluWDogZS5wYXRyb2xNaW5YLFxuICAgICAgICBwYXRyb2xNYXhYOiBlLnBhdHJvbE1heFgsXG4gICAgICAgIGZsb2F0QW1wOiBlLmZsb2F0QW1wID8/IDI0LFxuICAgICAgICBocCxcbiAgICAgICAgYWxpdmU6IHRydWUsXG4gICAgICAgIHN0dW5UaW1lcjogMCxcbiAgICAgICAgaHVydFRpbWVyOiAwLFxuICAgICAgICBwaGFzZTogUGhhc2VyLk1hdGguRmxvYXRCZXR3ZWVuKDAsIE1hdGguUEkgKiAyKSxcbiAgICAgIH0pO1xuICAgIH1cblxuICAgIC8vIExldmVsIEV4aXQgR2F0ZSAoTGV2ZWxzIDEgJiAyKVxuICAgIGlmICh0aGlzLmxldmVsRGVmLmV4aXRHYXRlKSB7XG4gICAgICBjb25zdCBlZyA9IHRoaXMubGV2ZWxEZWYuZXhpdEdhdGU7XG4gICAgICBjb25zdCBnbG93ID0gdGhpcy5hZGRcbiAgICAgICAgLmltYWdlKGVnLngsIGVnLnksICdzb2Z0X2dsb3cnKVxuICAgICAgICAuc2V0U2NhbGUoMi41KVxuICAgICAgICAuc2V0VGludCgweGY4ZGU4NilcbiAgICAgICAgLnNldEJsZW5kTW9kZShQaGFzZXIuQmxlbmRNb2Rlcy5BREQpXG4gICAgICAgIC5zZXREZXB0aCgxMSk7XG4gICAgICB0aGlzLmFkZFxuICAgICAgICAuaW1hZ2UoZWcueCwgZWcueSArIDcwLCAnc2hyaW5lX2xpdCcpXG4gICAgICAgIC5zZXRPcmlnaW4oMC41LCAxKVxuICAgICAgICAuc2V0U2NhbGUoMC42KVxuICAgICAgICAuc2V0RGVwdGgoMTIpO1xuICAgICAgY29uc3QgbGFiZWwgPSB0aGlzLmFkZFxuICAgICAgICAudGV4dChlZy54LCBlZy55IC0gNzgsIGAke2VnLmxhYmVsfSBbRV1gLCB7XG4gICAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgICAgZm9udFNpemU6ICcxNnB4JyxcbiAgICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgICBjb2xvcjogJyNmZmVmYmMnLFxuICAgICAgICAgIGJhY2tncm91bmRDb2xvcjogJyMwYjE4MjZjYycsXG4gICAgICAgICAgcGFkZGluZzogeyB4OiAxMCwgeTogNSB9LFxuICAgICAgICB9KVxuICAgICAgICAuc2V0T3JpZ2luKDAuNSlcbiAgICAgICAgLnNldERlcHRoKDE4KTtcbiAgICAgIHRoaXMuZXhpdEdhdGVTcHJpdGUgPSB7IHg6IGVnLngsIHk6IGVnLnksIGdsb3csIGxhYmVsIH07XG4gICAgfVxuXG4gICAgLy8gQm9zcyBCcmFtYmxlYmFjayAoTGV2ZWwgMylcbiAgICBpZiAodGhpcy5sZXZlbERlZi5oYXNCb3NzICYmIHRoaXMubGV2ZWxEZWYuYm9zc0FyZW5hKSB7XG4gICAgICBjb25zdCBiYSA9IHRoaXMubGV2ZWxEZWYuYm9zc0FyZW5hO1xuICAgICAgdGhpcy5ib3NzU3ByaXRlID0gdGhpcy5hZGRcbiAgICAgICAgLnNwcml0ZShiYS5ib3NzWCwgYmEuYm9zc1kgKyA2LCAnYm9zc19pZGxlX3NoZWV0JywgMClcbiAgICAgICAgLnNldE9yaWdpbigwLjUsIDEpXG4gICAgICAgIC5zZXRTY2FsZSgxLjQ0KVxuICAgICAgICAuc2V0RGVwdGgoMTcpO1xuICAgICAgdGhpcy5ib3NzU3ByaXRlLnBsYXkoJ2Jvc3NfaWRsZScpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgYnVpbGRQbGF5ZXJBbmRNb3RlKCk6IHZvaWQge1xuICAgIHRoaXMuc2NhcmZUcmFpbCA9IG5ldyBTY2FyZlRyYWlsKHRoaXMsIHRoaXMucHgsIHRoaXMucHkgLSA0NiwgMTcpO1xuXG4gICAgdGhpcy50YXZpID0gdGhpcy5hZGRcbiAgICAgIC5zcHJpdGUodGhpcy5weCwgdGhpcy5weSwgJ3RhdmlfaWRsZV9zaGVldCcsIDApXG4gICAgICAuc2V0T3JpZ2luKDAuNSwgMSlcbiAgICAgIC5zZXRTY2FsZSgwLjY0ICogMC44NClcbiAgICAgIC5zZXREZXB0aCgxOCk7XG4gICAgdGhpcy50YXZpLnBsYXkoJ3RhdmlfaWRsZScpO1xuICAgIHRoaXMuY3VycmVudEFuaW0gPSAndGF2aV9pZGxlJztcblxuICAgIHRoaXMuYXR0YWNrU2xhc2hHZnggPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDIxKTtcbiAgICB0aGlzLnRocmVhZEdmeCA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoMjApO1xuXG4gICAgLy8gTW90ZSBjb21wYW5pb25cbiAgICB0aGlzLm1vdGVYID0gdGhpcy5weCAtIDQ0O1xuICAgIHRoaXMubW90ZVkgPSB0aGlzLnB5IC0gODQ7XG4gICAgdGhpcy5tb3RlR2xvdyA9IHRoaXMuYWRkXG4gICAgICAuaW1hZ2UodGhpcy5tb3RlWCwgdGhpcy5tb3RlWSwgJ3NvZnRfZ2xvdycpXG4gICAgICAuc2V0U2NhbGUoMS4xKVxuICAgICAgLnNldFRpbnQoMHg2YmY3ZTYpXG4gICAgICAuc2V0QWxwaGEoMC41NSlcbiAgICAgIC5zZXRCbGVuZE1vZGUoUGhhc2VyLkJsZW5kTW9kZXMuQUREKVxuICAgICAgLnNldERlcHRoKDE5KTtcbiAgICB0aGlzLm1vdGUgPSB0aGlzLmFkZFxuICAgICAgLnNwcml0ZSh0aGlzLm1vdGVYLCB0aGlzLm1vdGVZLCAnbW90ZV9mbHlfc2hlZXQnLCAwKVxuICAgICAgLnNldE9yaWdpbigwLjUpXG4gICAgICAuc2V0U2NhbGUoMC4yOSlcbiAgICAgIC5zZXREZXB0aCgyMCk7XG4gICAgdGhpcy5tb3RlLnBsYXkoJ21vdGVfZmx5Jyk7XG4gIH1cblxuICBwcml2YXRlIGJ1aWxkSHVkKCk6IHZvaWQge1xuICAgIGNvbnN0IHsgd2lkdGggfSA9IHRoaXMuc2NhbGU7XG4gICAgdGhpcy5odWRDb250YWluZXIgPSB0aGlzLmFkZC5jb250YWluZXIoMCwgMCkuc2V0RGVwdGgoMTAwKTtcblxuICAgIC8vIFRvcC1sZWZ0IHBsYXRlOiBIZWFydHMgKyBHbGltbWVycyArIEVjaG8gU2VlZHNcbiAgICBjb25zdCBsZWZ0UGxhdGUgPSB0aGlzLmFkZFxuICAgICAgLnJlY3RhbmdsZSgxNiwgMTYsIDI5MCwgODYsIDB4MDkxMzFmLCAwLjc4KVxuICAgICAgLnNldE9yaWdpbigwLCAwKVxuICAgICAgLnNldFN0cm9rZVN0eWxlKDEuNSwgMHg0Y2QzYzIsIDAuNjUpO1xuICAgIHRoaXMuaHVkQ29udGFpbmVyLmFkZChsZWZ0UGxhdGUpO1xuXG4gICAgdGhpcy5oZWFydEljb25zID0gW107XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCB0aGlzLm1heExpdmVzOyBpKyspIHtcbiAgICAgIGNvbnN0IGhnID0gdGhpcy5hZGQuZ3JhcGhpY3MoKTtcbiAgICAgIHRoaXMuZHJhd0hlYXJ0KGhnLCAzOCArIGkgKiAzMiwgNDAsIHRydWUpO1xuICAgICAgdGhpcy5oZWFydEljb25zLnB1c2goaGcpO1xuICAgICAgdGhpcy5odWRDb250YWluZXIuYWRkKGhnKTtcbiAgICB9XG5cbiAgICBjb25zdCBnbGltbWVySWNvbiA9IHRoaXMuYWRkLmltYWdlKDE2MiwgNDAsICdnbGltbWVyJykuc2V0U2NhbGUoMC4xMSk7XG4gICAgdGhpcy5nbGltbWVyVGV4dCA9IHRoaXMuYWRkLnRleHQoMTgyLCAyOCwgYCR7dGhpcy5nbGltbWVyc31gLCB7XG4gICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgIGZvbnRTaXplOiAnMjBweCcsXG4gICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgIGNvbG9yOiAnI2ZmZTU5NicsXG4gICAgfSk7XG5cbiAgICBjb25zdCBzZWVkSWNvbiA9IHRoaXMuYWRkLmltYWdlKDIzNiwgNDAsICdlY2hvX3NlZWQnKS5zZXRTY2FsZSgwLjExKTtcbiAgICB0aGlzLnNlZWRUZXh0ID0gdGhpcy5hZGQudGV4dCgyNTQsIDI4LCBgJHt0aGlzLmVjaG9TZWVkc30vM2AsIHtcbiAgICAgIGZvbnRGYW1pbHk6ICdTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgZm9udFNpemU6ICcyMHB4JyxcbiAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgY29sb3I6ICcjN2ZmN2U1JyxcbiAgICB9KTtcblxuICAgIHRoaXMuY2hhcHRlclRleHQgPSB0aGlzLmFkZC50ZXh0KDI4LCA2OCwgYENoLiAke3RoaXMubGV2ZWxJZH06ICR7dGhpcy5sZXZlbERlZi5uYW1lfWAsIHtcbiAgICAgIGZvbnRGYW1pbHk6ICdTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgZm9udFNpemU6ICcxNXB4JyxcbiAgICAgIGNvbG9yOiAnI2NkZTdlMicsXG4gICAgfSk7XG4gICAgdGhpcy5odWRDb250YWluZXIuYWRkKFtnbGltbWVySWNvbiwgdGhpcy5nbGltbWVyVGV4dCwgc2VlZEljb24sIHRoaXMuc2VlZFRleHQsIHRoaXMuY2hhcHRlclRleHRdKTtcblxuICAgIC8vIFRvcC1yaWdodCBQYXVzZSAmIE11dGUgY29udHJvbHNcbiAgICBjb25zdCBwYXVzZUJnID0gdGhpcy5hZGRcbiAgICAgIC5yZWN0YW5nbGUod2lkdGggLSAxMTgsIDM4LCA5MiwgMzYsIDB4MGIxNjI0LCAwLjgyKVxuICAgICAgLnNldFN0cm9rZVN0eWxlKDEuNSwgMHg0Y2QzYzIsIDAuNylcbiAgICAgIC5zZXRJbnRlcmFjdGl2ZSh7IHVzZUhhbmRDdXJzb3I6IHRydWUgfSk7XG4gICAgY29uc3QgcGF1c2VUeHQgPSB0aGlzLmFkZFxuICAgICAgLnRleHQod2lkdGggLSAxMTgsIDM4LCAnUGF1c2UnLCB7XG4gICAgICAgIGZvbnRGYW1pbHk6ICdTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgICBmb250U2l6ZTogJzE2cHgnLFxuICAgICAgICBmb250U3R5bGU6ICdib2xkJyxcbiAgICAgICAgY29sb3I6ICcjZTZmNWYyJyxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSk7XG4gICAgcGF1c2VCZy5vbigncG9pbnRlcmRvd24nLCAoKSA9PiB7XG4gICAgICBpZiAodGhpcy5zY3JlZW5TdGF0ZSA9PT0gJ3BsYXlpbmcnKSB0aGlzLnBhdXNlR2FtZSgpO1xuICAgIH0pO1xuXG4gICAgY29uc3QgbXV0ZUJnID0gdGhpcy5hZGRcbiAgICAgIC5yZWN0YW5nbGUod2lkdGggLSA0MiwgMzgsIDQ0LCAzNiwgMHgwYjE2MjQsIDAuODIpXG4gICAgICAuc2V0U3Ryb2tlU3R5bGUoMS41LCAweGYyY2Y3NCwgMC43KVxuICAgICAgLnNldEludGVyYWN0aXZlKHsgdXNlSGFuZEN1cnNvcjogdHJ1ZSB9KTtcbiAgICB0aGlzLm11dGVCdG5UZXh0ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KHdpZHRoIC0gNDIsIDM4LCBhdWRpb1N5c3RlbS5nZXRTZXR0aW5ncygpLm11dGVkID8gJ09mZicgOiAnU25kJywge1xuICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxNHB4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yOiAnI2ZmZTZhMycsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpO1xuICAgIG11dGVCZy5vbigncG9pbnRlcmRvd24nLCAoKSA9PiB7XG4gICAgICBjb25zdCBzID0gYXVkaW9TeXN0ZW0udG9nZ2xlTXV0ZSgpO1xuICAgICAgdGhpcy5zYXZlRGF0YS5hdWRpbyA9IHM7XG4gICAgICBwZXJzaXN0U2F2ZSh0aGlzLnNhdmVEYXRhKS5jYXRjaCgoKSA9PiB7fSk7XG4gICAgICB0aGlzLm11dGVCdG5UZXh0LnNldFRleHQocy5tdXRlZCA/ICdPZmYnIDogJ1NuZCcpO1xuICAgIH0pO1xuXG4gICAgdGhpcy5odWRDb250YWluZXIuYWRkKFtwYXVzZUJnLCBwYXVzZVR4dCwgbXV0ZUJnLCB0aGlzLm11dGVCdG5UZXh0XSk7XG5cbiAgICAvLyBUb3AtY2VudGVyIEJvc3MgSFAgYmFyIChoaWRkZW4gdW50aWwgYm9zcyBlbmNvdW50ZXIgc3RhcnRzKVxuICAgIHRoaXMuYm9zc0h1ZENvbnRhaW5lciA9IHRoaXMuYWRkLmNvbnRhaW5lcih3aWR0aCAvIDIsIDM2KS5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICBjb25zdCBib3NzUGxhdGUgPSB0aGlzLmFkZC5yZWN0YW5nbGUoMCwgMCwgNDIwLCA0NiwgMHgxMDBjMWUsIDAuODYpLnNldFN0cm9rZVN0eWxlKDIsIDB4YzM3OGZmLCAwLjg1KTtcbiAgICBjb25zdCBib3NzTmFtZSA9IHRoaXMuYWRkXG4gICAgICAudGV4dCgwLCAtMTEsICdCUkFNQkxFQkFDSyBcdTIwMjIgR3VhcmRpYW4gb2YgdGhlIEh1c2hlZCBSb290cycsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMTRweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcjogJyNmN2Q4ZmYnLFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KTtcbiAgICBjb25zdCBib3NzQmFyQmcgPSB0aGlzLmFkZC5yZWN0YW5nbGUoMCwgMTAsIDM2MCwgMTAsIDB4MjYxYTM4KS5zZXRPcmlnaW4oMC41KTtcbiAgICB0aGlzLmJvc3NIcEZpbGwgPSB0aGlzLmFkZC5yZWN0YW5nbGUoLTE4MCwgMTAsIDM2MCwgMTAsIDB4ZGY2NGZmKS5zZXRPcmlnaW4oMCwgMC41KTtcbiAgICB0aGlzLmJvc3NIdWRDb250YWluZXIuYWRkKFtib3NzUGxhdGUsIGJvc3NOYW1lLCBib3NzQmFyQmcsIHRoaXMuYm9zc0hwRmlsbF0pO1xuICAgIHRoaXMuaHVkQ29udGFpbmVyLmFkZCh0aGlzLmJvc3NIdWRDb250YWluZXIpO1xuXG4gICAgLy8gVHV0b3JpYWwgUmliYm9uIChib3R0b20tY2VudGVyIGFib3ZlIHRvdWNoIGFyZWEsIG5vbi1vdmVybGFwcGluZylcbiAgICB0aGlzLnR1dG9yaWFsQmFubmVyID0gdGhpcy5hZGQuY29udGFpbmVyKHdpZHRoIC8gMiwgMTE0KS5zZXRWaXNpYmxlKGZhbHNlKS5zZXRBbHBoYSgwKTtcbiAgICBjb25zdCB0dXRCZyA9IHRoaXMuYWRkLnJlY3RhbmdsZSgwLCAwLCA1ODAsIDU4LCAweDBiMTcyNiwgMC44OCkuc2V0U3Ryb2tlU3R5bGUoMS41LCAweGYyY2Y3NCwgMC44KTtcbiAgICB0aGlzLnR1dG9yaWFsVGl0bGUgPSB0aGlzLmFkZFxuICAgICAgLnRleHQoMCwgLTEyLCAnJywge1xuICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxN3B4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yOiAnI2ZmZTY5ZicsXG4gICAgICB9KVxuICAgICAgLnNldE9yaWdpbigwLjUpO1xuICAgIHRoaXMudHV0b3JpYWxCb2R5ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIDEyLCAnJywge1xuICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxNHB4JyxcbiAgICAgICAgY29sb3I6ICcjZGJmMmVlJyxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSk7XG4gICAgdGhpcy50dXRvcmlhbEJhbm5lci5hZGQoW3R1dEJnLCB0aGlzLnR1dG9yaWFsVGl0bGUsIHRoaXMudHV0b3JpYWxCb2R5XSk7XG4gICAgdGhpcy5odWRDb250YWluZXIuYWRkKHRoaXMudHV0b3JpYWxCYW5uZXIpO1xuXG4gICAgLy8gV29ybGQgaW50ZXJhY3QgcHJvbXB0XG4gICAgdGhpcy5pbnRlcmFjdFByb21wdCA9IHRoaXMuYWRkXG4gICAgICAudGV4dCgwLCAwLCAnW0VdIEludGVyYWN0Jywge1xuICAgICAgICBmb250RmFtaWx5OiAnU3BlY3RyYWwsIEdlb3JnaWEsIHNlcmlmJyxcbiAgICAgICAgZm9udFNpemU6ICcxNXB4JyxcbiAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgIGNvbG9yOiAnI2ZmZjFiYycsXG4gICAgICAgIGJhY2tncm91bmRDb2xvcjogJyMwYzE4MjhkZCcsXG4gICAgICAgIHBhZGRpbmc6IHsgeDogOCwgeTogNCB9LFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KVxuICAgICAgLnNldERlcHRoKDQ1KVxuICAgICAgLnNldFZpc2libGUoZmFsc2UpO1xuXG4gICAgLy8gTG9jayBhbGwgSFVEIGNoaWxkcmVuIHRvIHNjcm9sbEZhY3RvcigwKVxuICAgIHRoaXMuaHVkQ29udGFpbmVyLnNldFNjcm9sbEZhY3RvcigwLCAwLCB0cnVlKTtcbiAgfVxuXG4gIHByaXZhdGUgZHJhd0hlYXJ0KGc6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcywgY3g6IG51bWJlciwgY3k6IG51bWJlciwgZnVsbDogYm9vbGVhbik6IHZvaWQge1xuICAgIGcuY2xlYXIoKTtcbiAgICBjb25zdCBmaWxsID0gZnVsbCA/IDB4ZjI1Yjc4IDogMHgyNjMyNDQ7XG4gICAgY29uc3Qgc3Ryb2tlID0gZnVsbCA/IDB4ZmZjMmNlIDogMHg0YjVjNzM7XG4gICAgZy5maWxsU3R5bGUoZmlsbCwgMSk7XG4gICAgZy5saW5lU3R5bGUoMiwgc3Ryb2tlLCAwLjkpO1xuICAgIGcuYmVnaW5QYXRoKCk7XG4gICAgZy5tb3ZlVG8oY3gsIGN5ICsgOSk7XG4gICAgZy5saW5lVG8oY3ggLSAxMCwgY3kgLSAxKTtcbiAgICBnLmxpbmVUbyhjeCAtIDYsIGN5IC0gOCk7XG4gICAgZy5saW5lVG8oY3gsIGN5IC0gMyk7XG4gICAgZy5saW5lVG8oY3ggKyA2LCBjeSAtIDgpO1xuICAgIGcubGluZVRvKGN4ICsgMTAsIGN5IC0gMSk7XG4gICAgZy5jbG9zZVBhdGgoKTtcbiAgICBnLmZpbGxQYXRoKCk7XG4gICAgZy5zdHJva2VQYXRoKCk7XG4gIH1cblxuICBwcml2YXRlIHJlZnJlc2hIdWQoKTogdm9pZCB7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCB0aGlzLmhlYXJ0SWNvbnMubGVuZ3RoOyBpKyspIHtcbiAgICAgIHRoaXMuZHJhd0hlYXJ0KHRoaXMuaGVhcnRJY29uc1tpXSwgMzggKyBpICogMzIsIDQwLCBpIDwgdGhpcy5saXZlcyk7XG4gICAgfVxuICAgIHRoaXMuZ2xpbW1lclRleHQuc2V0VGV4dChgJHt0aGlzLmdsaW1tZXJzfWApO1xuICAgIHRoaXMuc2VlZFRleHQuc2V0VGV4dChgJHt0aGlzLmVjaG9TZWVkc30vM2ApO1xuICAgIGlmICh0aGlzLmJvc3NBY3RpdmUgJiYgIXRoaXMuYm9zc0RlZmVhdGVkKSB7XG4gICAgICB0aGlzLmJvc3NIdWRDb250YWluZXIuc2V0VmlzaWJsZSh0cnVlKTtcbiAgICAgIHRoaXMuYm9zc0hwRmlsbC53aWR0aCA9IE1hdGgubWF4KDAsICgzNjAgKiB0aGlzLmJvc3NIcCkgLyB0aGlzLmJvc3NNYXhIcCk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuYm9zc0h1ZENvbnRhaW5lci5zZXRWaXNpYmxlKGZhbHNlKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHNob3dUdXRvcmlhbEJhbm5lcih0aXRsZTogc3RyaW5nLCBib2R5OiBzdHJpbmcsIGR1cmF0aW9uID0gNC4yKTogdm9pZCB7XG4gICAgdGhpcy50dXRvcmlhbFRpdGxlLnNldFRleHQodGl0bGUpO1xuICAgIHRoaXMudHV0b3JpYWxCb2R5LnNldFRleHQoYm9keSk7XG4gICAgdGhpcy50dXRvcmlhbEJhbm5lci5zZXRWaXNpYmxlKHRydWUpLnNldEFscGhhKDEpO1xuICAgIHRoaXMudHV0b3JpYWxUaW1lciA9IGR1cmF0aW9uO1xuICB9XG5cbiAgcHJpdmF0ZSBiaW5kSW5wdXRzKCk6IHZvaWQge1xuICAgIGNvbnN0IGtiID0gdGhpcy5pbnB1dC5rZXlib2FyZDtcbiAgICBpZiAoIWtiKSByZXR1cm47XG4gICAgdGhpcy5rZXlzID0ge1xuICAgICAgYToga2IuYWRkS2V5KFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXlDb2Rlcy5BKSxcbiAgICAgIGQ6IGtiLmFkZEtleShQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5Q29kZXMuRCksXG4gICAgICBzOiBrYi5hZGRLZXkoUGhhc2VyLklucHV0LktleWJvYXJkLktleUNvZGVzLlMpLFxuICAgICAgdzoga2IuYWRkS2V5KFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXlDb2Rlcy5XKSxcbiAgICAgIGxlZnQ6IGtiLmFkZEtleShQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5Q29kZXMuTEVGVCksXG4gICAgICByaWdodDoga2IuYWRkS2V5KFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXlDb2Rlcy5SSUdIVCksXG4gICAgICBkb3duOiBrYi5hZGRLZXkoUGhhc2VyLklucHV0LktleWJvYXJkLktleUNvZGVzLkRPV04pLFxuICAgICAgdXA6IGtiLmFkZEtleShQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5Q29kZXMuVVApLFxuICAgICAgc3BhY2U6IGtiLmFkZEtleShQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5Q29kZXMuU1BBQ0UpLFxuICAgICAgajoga2IuYWRkS2V5KFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXlDb2Rlcy5KKSxcbiAgICAgIGs6IGtiLmFkZEtleShQaGFzZXIuSW5wdXQuS2V5Ym9hcmQuS2V5Q29kZXMuSyksXG4gICAgICBlOiBrYi5hZGRLZXkoUGhhc2VyLklucHV0LktleWJvYXJkLktleUNvZGVzLkUpLFxuICAgICAgcDoga2IuYWRkS2V5KFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXlDb2Rlcy5QKSxcbiAgICAgIGVzYzoga2IuYWRkS2V5KFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXlDb2Rlcy5FU0MpLFxuICAgICAgbToga2IuYWRkS2V5KFBoYXNlci5JbnB1dC5LZXlib2FyZC5LZXlDb2Rlcy5NKSxcbiAgICB9O1xuICB9XG5cbiAgdXBkYXRlKF90aW1lOiBudW1iZXIsIGRlbHRhOiBudW1iZXIpOiB2b2lkIHtcbiAgICBjb25zdCBkdCA9IE1hdGgubWluKDAuMDMzLCBkZWx0YSAvIDEwMDApO1xuICAgIHRoaXMuc3RlcFNpbXVsYXRpb24oZHQpO1xuICB9XG5cbiAgcHJpdmF0ZSBzdGVwU2ltdWxhdGlvbihkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgdGhpcy5lbGFwc2VkICs9IGR0O1xuXG4gICAgLy8gUG9sbCBrZXlib2FyZCAmIGhhcmR3YXJlIGdhbWVwYWRcbiAgICBjb25zdCBwYWQgPSBwb2xsSGFyZHdhcmVHYW1lcGFkKCk7XG4gICAgY29uc3QgcGF1c2VEb3duID0gQm9vbGVhbih0aGlzLmtleXM/LnAuaXNEb3duIHx8IHRoaXMua2V5cz8uZXNjLmlzRG93biB8fCBwYWQucGF1c2VKdXN0KTtcbiAgICBjb25zdCBwYXVzZUp1c3QgPSBwYXVzZURvd24gJiYgIXRoaXMucHJldlBhdXNlRG93bjtcbiAgICB0aGlzLnByZXZQYXVzZURvd24gPSBwYXVzZURvd247XG5cbiAgICBpZiAocGF1c2VKdXN0KSB7XG4gICAgICBpZiAodGhpcy5zY3JlZW5TdGF0ZSA9PT0gJ3BsYXlpbmcnKSB0aGlzLnBhdXNlR2FtZSgpO1xuICAgICAgZWxzZSBpZiAodGhpcy5zY3JlZW5TdGF0ZSA9PT0gJ3BhdXNlZCcpIHRoaXMucmVzdW1lR2FtZSgpO1xuICAgIH1cblxuICAgIGlmICh0aGlzLmtleXMgJiYgUGhhc2VyLklucHV0LktleWJvYXJkLkp1c3REb3duKHRoaXMua2V5cy5tKSkge1xuICAgICAgY29uc3QgcyA9IGF1ZGlvU3lzdGVtLnRvZ2dsZU11dGUoKTtcbiAgICAgIHRoaXMuc2F2ZURhdGEuYXVkaW8gPSBzO1xuICAgICAgcGVyc2lzdFNhdmUodGhpcy5zYXZlRGF0YSkuY2F0Y2goKCkgPT4ge30pO1xuICAgICAgdGhpcy5tdXRlQnRuVGV4dC5zZXRUZXh0KHMubXV0ZWQgPyAnT2ZmJyA6ICdTbmQnKTtcbiAgICB9XG5cbiAgICBpZiAodGhpcy5zY3JlZW5TdGF0ZSAhPT0gJ3BsYXlpbmcnKSB7XG4gICAgICB0aGlzLnN5bmNXaW5kb3dHYW1lKCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgLy8gVXBkYXRlIHdvcmxkIHN5c3RlbXNcbiAgICB0aGlzLnVwZGF0ZVBsYXRmb3JtcyhkdCk7XG4gICAgdGhpcy51cGRhdGVWaW5lcyhkdCk7XG4gICAgdGhpcy51cGRhdGVQbGF5ZXIoZHQsIHBhZCk7XG4gICAgdGhpcy51cGRhdGVNb3RlKGR0KTtcbiAgICB0aGlzLnVwZGF0ZUVuZW1pZXMoZHQpO1xuICAgIHRoaXMudXBkYXRlQm9zcyhkdCk7XG4gICAgdGhpcy51cGRhdGVDb2xsZWN0aWJsZXNBbmRXb3JsZChkdCk7XG4gICAgdGhpcy51cGRhdGVBdG1vc3BoZXJlKGR0KTtcbiAgICB0aGlzLnVwZGF0ZUNhbWVyYShkdCk7XG4gICAgdGhpcy5yZWZyZXNoSHVkKCk7XG5cbiAgICBpZiAodGhpcy50dXRvcmlhbFRpbWVyID4gMCkge1xuICAgICAgdGhpcy50dXRvcmlhbFRpbWVyIC09IGR0O1xuICAgICAgaWYgKHRoaXMudHV0b3JpYWxUaW1lciA8PSAwLjQpIHtcbiAgICAgICAgdGhpcy50dXRvcmlhbEJhbm5lci5zZXRBbHBoYShNYXRoLm1heCgwLCB0aGlzLnR1dG9yaWFsVGltZXIgLyAwLjQpKTtcbiAgICAgIH1cbiAgICAgIGlmICh0aGlzLnR1dG9yaWFsVGltZXIgPD0gMCkge1xuICAgICAgICB0aGlzLnR1dG9yaWFsQmFubmVyLnNldFZpc2libGUoZmFsc2UpO1xuICAgICAgfVxuICAgIH1cblxuICAgIHRoaXMuc3luY1dpbmRvd0dhbWUoKTtcbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlUGxhdGZvcm1zKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBmb3IgKGNvbnN0IHAgb2YgdGhpcy5wbGF0Zm9ybXMpIHtcbiAgICAgIGNvbnN0IG9sZFggPSBwLng7XG4gICAgICBjb25zdCBvbGRZID0gcC55O1xuXG4gICAgICBpZiAocC5raW5kID09PSAnbW92aW5nJykge1xuICAgICAgICBwLnBoYXNlICs9IGR0ICogcC5tb3ZlU3BlZWQ7XG4gICAgICAgIGNvbnN0IHMgPSAwLjUgLSAwLjUgKiBNYXRoLmNvcyhwLnBoYXNlKTtcbiAgICAgICAgcC54ID0gcC5iYXNlWCArIHAubW92ZUR4ICogcztcbiAgICAgICAgcC55ID0gcC5iYXNlWSArIHAubW92ZUR5ICogcztcbiAgICAgIH0gZWxzZSBpZiAocC5raW5kID09PSAnZmFsbGluZycpIHtcbiAgICAgICAgaWYgKHAuZmFsbFN0YXRlID09PSAnc2hha2luZycpIHtcbiAgICAgICAgICBwLmZhbGxUaW1lciAtPSBkdDtcbiAgICAgICAgICBwLnggPSBwLmJhc2VYICsgTWF0aC5zaW4odGhpcy5lbGFwc2VkICogNDUpICogMztcbiAgICAgICAgICBpZiAocC5mYWxsVGltZXIgPD0gMCkge1xuICAgICAgICAgICAgcC5mYWxsU3RhdGUgPSAnZmFsbGVuJztcbiAgICAgICAgICAgIHAuZmFsbFRpbWVyID0gMi42O1xuICAgICAgICAgIH1cbiAgICAgICAgfSBlbHNlIGlmIChwLmZhbGxTdGF0ZSA9PT0gJ2ZhbGxlbicpIHtcbiAgICAgICAgICBwLnkgKz0gNTQwICogZHQ7XG4gICAgICAgICAgcC5mYWxsVGltZXIgLT0gZHQ7XG4gICAgICAgICAgaWYgKHAuZmFsbFRpbWVyIDw9IDApIHtcbiAgICAgICAgICAgIHAuZmFsbFN0YXRlID0gJ2lkbGUnO1xuICAgICAgICAgICAgcC54ID0gcC5iYXNlWDtcbiAgICAgICAgICAgIHAueSA9IHAuYmFzZVk7XG4gICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICB9XG5cbiAgICAgIHAuZHggPSBwLnggLSBvbGRYO1xuICAgICAgcC5keSA9IHAueSAtIG9sZFk7XG5cbiAgICAgIGlmIChwLmtpbmQgPT09ICdnYXRlJykge1xuICAgICAgICBwLnNwcml0ZS5zZXRQb3NpdGlvbihwLnggKyBwLncgLyAyLCBwLnkgKyBwLmggLyAyKTtcbiAgICAgICAgcC5zcHJpdGUuc2V0VmlzaWJsZSghcC5vcGVuKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHAuc3ByaXRlLnNldFBvc2l0aW9uKHAueCwgcC55IC0gNCk7XG4gICAgICAgIHAuc3ByaXRlLnNldEFscGhhKHAuZmFsbFN0YXRlID09PSAnZmFsbGVuJyA/IDAuMzUgOiAxKTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZVZpbmVzKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBmb3IgKGNvbnN0IHYgb2YgdGhpcy52aW5lcykge1xuICAgICAgaWYgKHRoaXMuYXR0YWNoZWRWaW5lICE9PSB2KSB7XG4gICAgICAgIGNvbnN0IGdyYXZBY2MgPSAtKDkuOCAvICh2Lmxlbmd0aCAvIDEyMCkpICogTWF0aC5zaW4odi5hbmdsZSk7XG4gICAgICAgIHYuYW5nVmVsID0gKHYuYW5nVmVsICsgZ3JhdkFjYyAqIGR0KSAqIDAuOTkyO1xuICAgICAgICB2LmFuZ2xlICs9IHYuYW5nVmVsICogZHQ7XG4gICAgICB9XG5cbiAgICAgIGNvbnN0IGVuZFggPSB2LnggKyBNYXRoLnNpbih2LmFuZ2xlKSAqIHYubGVuZ3RoO1xuICAgICAgY29uc3QgZW5kWSA9IHYueSArIE1hdGguY29zKHYuYW5nbGUpICogdi5sZW5ndGg7XG4gICAgICB2LmdmeC5jbGVhcigpO1xuICAgICAgdi5nZngubGluZVN0eWxlKDgsIDB4MjY1YzNhLCAxKTtcbiAgICAgIHYuZ2Z4LmJlZ2luUGF0aCgpO1xuICAgICAgdi5nZngubW92ZVRvKHYueCwgdi55KTtcbiAgICAgIHYuZ2Z4LmxpbmVUbyhlbmRYLCBlbmRZKTtcbiAgICAgIHYuZ2Z4LnN0cm9rZVBhdGgoKTtcbiAgICAgIHYuZ2Z4LmxpbmVTdHlsZSgzLCAweDY3ZThhNCwgMC44NSk7XG4gICAgICB2LmdmeC5iZWdpblBhdGgoKTtcbiAgICAgIHYuZ2Z4Lm1vdmVUbyh2LngsIHYueSk7XG4gICAgICB2LmdmeC5saW5lVG8oZW5kWCwgZW5kWSk7XG4gICAgICB2LmdmeC5zdHJva2VQYXRoKCk7XG4gICAgICB2LmdmeC5maWxsU3R5bGUoMHg5ZWZmYzUsIDAuOTUpO1xuICAgICAgdi5nZnguZmlsbENpcmNsZShlbmRYLCBlbmRZLCA3KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZVBsYXllcihkdDogbnVtYmVyLCBwYWQ6IFJldHVyblR5cGU8dHlwZW9mIHBvbGxIYXJkd2FyZUdhbWVwYWQ+KTogdm9pZCB7XG4gICAgY29uc3QgbW92ZUxlZnQgPSBCb29sZWFuKHRoaXMua2V5cz8uYS5pc0Rvd24gfHwgdGhpcy5rZXlzPy5sZWZ0LmlzRG93biB8fCBwYWQubW92ZVggPCAtMC4yKTtcbiAgICBjb25zdCBtb3ZlUmlnaHQgPSBCb29sZWFuKHRoaXMua2V5cz8uZC5pc0Rvd24gfHwgdGhpcy5rZXlzPy5yaWdodC5pc0Rvd24gfHwgcGFkLm1vdmVYID4gMC4yKTtcbiAgICBjb25zdCBkaXIgPSAobW92ZVJpZ2h0ID8gMSA6IDApIC0gKG1vdmVMZWZ0ID8gMSA6IDApO1xuXG4gICAgY29uc3QgZG93bkhlbGQgPSBCb29sZWFuKHRoaXMua2V5cz8ucy5pc0Rvd24gfHwgdGhpcy5rZXlzPy5kb3duLmlzRG93biB8fCBwYWQuZG93bik7XG4gICAgY29uc3QganVtcERvd24gPSBCb29sZWFuKHRoaXMua2V5cz8uc3BhY2UuaXNEb3duIHx8IHRoaXMua2V5cz8udy5pc0Rvd24gfHwgdGhpcy5rZXlzPy51cC5pc0Rvd24gfHwgcGFkLmp1bXBIZWxkKTtcbiAgICBjb25zdCBqdW1wSnVzdCA9IChqdW1wRG93biAmJiAhdGhpcy5wcmV2SnVtcERvd24pIHx8IHBhZC5qdW1wSnVzdDtcbiAgICB0aGlzLnByZXZKdW1wRG93biA9IGp1bXBEb3duO1xuXG4gICAgY29uc3Qgc3RyaWtlRG93biA9IEJvb2xlYW4odGhpcy5rZXlzPy5qLmlzRG93biB8fCBwYWQuc3RyaWtlSnVzdCk7XG4gICAgY29uc3Qgc3RyaWtlSnVzdCA9IChzdHJpa2VEb3duICYmICF0aGlzLnByZXZTdHJpa2VEb3duKSB8fCBwYWQuc3RyaWtlSnVzdDtcbiAgICB0aGlzLnByZXZTdHJpa2VEb3duID0gc3RyaWtlRG93bjtcblxuICAgIGNvbnN0IHRocmVhZERvd24gPSBCb29sZWFuKHRoaXMua2V5cz8uay5pc0Rvd24gfHwgcGFkLnRocmVhZEp1c3QpO1xuICAgIGNvbnN0IHRocmVhZEp1c3QgPSAodGhyZWFkRG93biAmJiAhdGhpcy5wcmV2VGhyZWFkRG93bikgfHwgcGFkLnRocmVhZEp1c3Q7XG4gICAgdGhpcy5wcmV2VGhyZWFkRG93biA9IHRocmVhZERvd247XG5cbiAgICBjb25zdCBpbnRlcmFjdERvd24gPSBCb29sZWFuKHRoaXMua2V5cz8uZS5pc0Rvd24gfHwgcGFkLmludGVyYWN0SnVzdCk7XG4gICAgY29uc3QgaW50ZXJhY3RKdXN0ID0gKGludGVyYWN0RG93biAmJiAhdGhpcy5wcmV2SW50ZXJhY3REb3duKSB8fCBwYWQuaW50ZXJhY3RKdXN0O1xuICAgIHRoaXMucHJldkludGVyYWN0RG93biA9IGludGVyYWN0RG93bjtcblxuICAgIGlmICh0aGlzLmludnVsblRpbWVyID4gMCkgdGhpcy5pbnZ1bG5UaW1lciAtPSBkdDtcbiAgICBpZiAodGhpcy5odXJ0U3R1blRpbWVyID4gMCkgdGhpcy5odXJ0U3R1blRpbWVyIC09IGR0O1xuICAgIGlmICh0aGlzLmF0dGFja0Nvb2xkb3duID4gMCkgdGhpcy5hdHRhY2tDb29sZG93biAtPSBkdDtcbiAgICBpZiAodGhpcy52aW5lTGF0Y2hDb29sZG93biA+IDApIHRoaXMudmluZUxhdGNoQ29vbGRvd24gLT0gZHQ7XG4gICAgaWYgKHRoaXMuY295b3RlVGltZXIgPiAwKSB0aGlzLmNveW90ZVRpbWVyIC09IGR0O1xuICAgIGlmICh0aGlzLmp1bXBCdWZmZXJUaW1lciA+IDApIHRoaXMuanVtcEJ1ZmZlclRpbWVyIC09IGR0O1xuXG4gICAgaWYgKGp1bXBKdXN0KSB7XG4gICAgICB0aGlzLmp1bXBCdWZmZXJUaW1lciA9IDAuMTM7XG4gICAgfVxuXG4gICAgLy8gRWNobyBUaHJlYWQgR3JhcHBsZSAvIE1lY2hhbmlzbSBQdWxsIChLKVxuICAgIGlmICh0aHJlYWRKdXN0KSB7XG4gICAgICBpZiAodGhpcy5ncmFwcGxlQW5jaG9yKSB7XG4gICAgICAgIHRoaXMucmVsZWFzZUdyYXBwbGUodHJ1ZSk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB0aGlzLnRyeVN0YXJ0RWNob1RocmVhZCgpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIElmIGdyYXBwbGluZyBvbiBFY2hvIFRocmVhZFxuICAgIGlmICh0aGlzLmdyYXBwbGVBbmNob3IpIHtcbiAgICAgIGNvbnN0IGEgPSB0aGlzLmdyYXBwbGVBbmNob3I7XG4gICAgICB0aGlzLmdyYXBwbGVBbmdWZWwgKz0gKC0xNC41ICogTWF0aC5zaW4odGhpcy5ncmFwcGxlQW5nbGUpICsgZGlyICogNy4yKSAqIGR0O1xuICAgICAgdGhpcy5ncmFwcGxlQW5nVmVsICo9IDAuOTkyO1xuICAgICAgdGhpcy5ncmFwcGxlQW5nbGUgPSBQaGFzZXIuTWF0aC5DbGFtcCh0aGlzLmdyYXBwbGVBbmdsZSArIHRoaXMuZ3JhcHBsZUFuZ1ZlbCAqIGR0LCAtMS4zNSwgMS4zNSk7XG5cbiAgICAgIHRoaXMucHggPSBhLnggKyBNYXRoLnNpbih0aGlzLmdyYXBwbGVBbmdsZSkgKiB0aGlzLmdyYXBwbGVMZW47XG4gICAgICB0aGlzLnB5ID0gYS55ICsgTWF0aC5jb3ModGhpcy5ncmFwcGxlQW5nbGUpICogdGhpcy5ncmFwcGxlTGVuICsgMzY7XG4gICAgICB0aGlzLnB2eCA9IE1hdGguY29zKHRoaXMuZ3JhcHBsZUFuZ2xlKSAqIHRoaXMuZ3JhcHBsZUFuZ1ZlbCAqIHRoaXMuZ3JhcHBsZUxlbjtcbiAgICAgIHRoaXMucHZ5ID0gLU1hdGguc2luKHRoaXMuZ3JhcHBsZUFuZ2xlKSAqIHRoaXMuZ3JhcHBsZUFuZ1ZlbCAqIHRoaXMuZ3JhcHBsZUxlbjtcbiAgICAgIGlmIChkaXIgIT09IDApIHRoaXMuZmFjaW5nID0gZGlyO1xuXG4gICAgICB0aGlzLmRyYXdFY2hvVGhyZWFkKHRoaXMucHgsIHRoaXMucHkgLSA0NCwgYS54LCBhLnkpO1xuXG4gICAgICBpZiAoanVtcEp1c3QpIHtcbiAgICAgICAgdGhpcy5yZWxlYXNlR3JhcHBsZSh0cnVlKTtcbiAgICAgICAgdGhpcy5qdW1wQnVmZmVyVGltZXIgPSAwO1xuICAgICAgfVxuICAgICAgdGhpcy5zeW5jVGF2aVZpc3VhbHMoZHQpO1xuICAgICAgcmV0dXJuO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnRocmVhZEdmeC5jbGVhcigpO1xuICAgIH1cblxuICAgIC8vIElmIHN3aW5naW5nIG9uIGEgVmluZVxuICAgIGlmICh0aGlzLmF0dGFjaGVkVmluZSkge1xuICAgICAgY29uc3QgdiA9IHRoaXMuYXR0YWNoZWRWaW5lO1xuICAgICAgdi5hbmdWZWwgKz0gKC0xMi41ICogTWF0aC5zaW4odi5hbmdsZSkgKyBkaXIgKiA2LjUpICogZHQ7XG4gICAgICB2LmFuZ1ZlbCAqPSAwLjk5MjtcbiAgICAgIHYuYW5nbGUgPSBQaGFzZXIuTWF0aC5DbGFtcCh2LmFuZ2xlICsgdi5hbmdWZWwgKiBkdCwgLTEuMywgMS4zKTtcblxuICAgICAgdGhpcy5weCA9IHYueCArIE1hdGguc2luKHYuYW5nbGUpICogdi5sZW5ndGg7XG4gICAgICB0aGlzLnB5ID0gdi55ICsgTWF0aC5jb3Modi5hbmdsZSkgKiB2Lmxlbmd0aCArIDM4O1xuICAgICAgdGhpcy5wdnggPSBNYXRoLmNvcyh2LmFuZ2xlKSAqIHYuYW5nVmVsICogdi5sZW5ndGg7XG4gICAgICB0aGlzLnB2eSA9IC1NYXRoLnNpbih2LmFuZ2xlKSAqIHYuYW5nVmVsICogdi5sZW5ndGg7XG4gICAgICBpZiAoZGlyICE9PSAwKSB0aGlzLmZhY2luZyA9IGRpcjtcblxuICAgICAgaWYgKGp1bXBKdXN0KSB7XG4gICAgICAgIHRoaXMuYXR0YWNoZWRWaW5lID0gbnVsbDtcbiAgICAgICAgdGhpcy52aW5lTGF0Y2hDb29sZG93biA9IDAuMzU7XG4gICAgICAgIHRoaXMucHZ4ID0gUGhhc2VyLk1hdGguQ2xhbXAodGhpcy5wdnggKiAxLjE1ICsgZGlyICogMTYwLCAtNDIwLCA0MjApO1xuICAgICAgICB0aGlzLnB2eSA9IC01MzA7XG4gICAgICAgIHRoaXMuY2FuRG91YmxlSnVtcCA9IHRydWU7XG4gICAgICAgIHRoaXMuanVtcEJ1ZmZlclRpbWVyID0gMDtcbiAgICAgICAgYXVkaW9TeXN0ZW0ucGxheVNmeCgnc2Z4X2p1bXAnKTtcbiAgICAgIH1cbiAgICAgIHRoaXMuc3luY1RhdmlWaXN1YWxzKGR0KTtcbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICAvLyBNYWdpY2FsIFN0cmlrZSAvIEFlcmlhbCBBdHRhY2sgKEopXG4gICAgaWYgKHN0cmlrZUp1c3QgJiYgdGhpcy5hdHRhY2tDb29sZG93biA8PSAwICYmICF0aGlzLmdyb3VuZFBvdW5kaW5nKSB7XG4gICAgICB0aGlzLmF0dGFja1RpbWVyID0gMC4zNDtcbiAgICAgIHRoaXMuYXR0YWNrQ29vbGRvd24gPSAwLjQwO1xuICAgICAgdGhpcy5hdHRhY2tIaXRJZHMuY2xlYXIoKTtcbiAgICAgIGF1ZGlvU3lzdGVtLnBsYXlTZngoJ3NmeF9zdHJpa2UnKTtcbiAgICAgIGlmICghdGhpcy5ncm91bmRlZCAmJiB0aGlzLnB2eSA+IDApIHtcbiAgICAgICAgdGhpcy5wdnkgKj0gMC40NTsgLy8gYnJpZWYgYWVyaWFsIGhhbmcgb24gc2xhc2hcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBHcm91bmQgUG91bmQgaW5pdGlhdGlvbiAoUyAvIERvd24gd2hpbGUgYWlyYm9ybmUpXG4gICAgaWYgKGRvd25IZWxkICYmICF0aGlzLmdyb3VuZGVkICYmICF0aGlzLmdyb3VuZFBvdW5kaW5nICYmIHRoaXMuaHVydFN0dW5UaW1lciA8PSAwKSB7XG4gICAgICB0aGlzLmdyb3VuZFBvdW5kaW5nID0gdHJ1ZTtcbiAgICAgIHRoaXMuZ3JvdW5kUG91bmRIb3ZlciA9IDAuMDg7XG4gICAgICB0aGlzLmdsaWRpbmcgPSBmYWxzZTtcbiAgICAgIHRoaXMucHZ4ICo9IDAuMjU7XG4gICAgICB0aGlzLnB2eSA9IDA7XG4gICAgICBhdWRpb1N5c3RlbS5wbGF5U2Z4KCdzZnhfc3RyaWtlJywgMC43LCAwLjc1KTtcbiAgICB9XG5cbiAgICAvLyBIb3Jpem9udGFsIE1vdmVtZW50XG4gICAgaWYgKHRoaXMuaHVydFN0dW5UaW1lciA8PSAwICYmICF0aGlzLmdyb3VuZFBvdW5kaW5nKSB7XG4gICAgICBjb25zdCBtYXhTcGVlZCA9IHRoaXMuZ2xpZGluZyA/IDM1NSA6IDMyNTtcbiAgICAgIGlmIChkaXIgIT09IDApIHtcbiAgICAgICAgdGhpcy5mYWNpbmcgPSBkaXI7XG4gICAgICAgIGNvbnN0IHR1cm5pbmcgPSBkaXIgKiB0aGlzLnB2eCA8IDA7XG4gICAgICAgIGNvbnN0IGFjY2VsID0gdGhpcy5ncm91bmRlZCA/ICh0dXJuaW5nID8gMzQwMCA6IDI0MDApIDogMTgwMDtcbiAgICAgICAgdGhpcy5wdnggPSBQaGFzZXIuTWF0aC5DbGFtcCh0aGlzLnB2eCArIGRpciAqIGFjY2VsICogZHQsIC1tYXhTcGVlZCwgbWF4U3BlZWQpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgY29uc3QgZGVjZWwgPSB0aGlzLmdyb3VuZGVkID8gMjIwMCA6IDc1MDtcbiAgICAgICAgaWYgKE1hdGguYWJzKHRoaXMucHZ4KSA8PSBkZWNlbCAqIGR0KSB0aGlzLnB2eCA9IDA7XG4gICAgICAgIGVsc2UgdGhpcy5wdnggLT0gTWF0aC5zaWduKHRoaXMucHZ4KSAqIGRlY2VsICogZHQ7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gSnVtcGluZyAmIERvdWJsZSBKdW1wICh3aXRoIGNveW90ZSB0aW1lICYganVtcCBidWZmZXIpXG4gICAgaWYgKHRoaXMuanVtcEJ1ZmZlclRpbWVyID4gMCAmJiB0aGlzLmh1cnRTdHVuVGltZXIgPD0gMCkge1xuICAgICAgaWYgKHRoaXMuY295b3RlVGltZXIgPiAwIHx8IHRoaXMuZ3JvdW5kZWQpIHtcbiAgICAgICAgdGhpcy5wdnkgPSAtNTc1O1xuICAgICAgICB0aGlzLmdyb3VuZGVkID0gZmFsc2U7XG4gICAgICAgIHRoaXMuY295b3RlVGltZXIgPSAwO1xuICAgICAgICB0aGlzLmp1bXBCdWZmZXJUaW1lciA9IDA7XG4gICAgICAgIHRoaXMuZ3JvdW5kUG91bmRpbmcgPSBmYWxzZTtcbiAgICAgICAgYXVkaW9TeXN0ZW0ucGxheVNmeCgnc2Z4X2p1bXAnKTtcbiAgICAgICAgdGhpcy5zcGF3bkJ1cnN0KHRoaXMucHgsIHRoaXMucHksIDB4OWVmN2U2LCA3KTtcbiAgICAgIH0gZWxzZSBpZiAodGhpcy5jYW5Eb3VibGVKdW1wKSB7XG4gICAgICAgIHRoaXMucHZ5ID0gLTUzMDtcbiAgICAgICAgdGhpcy5jYW5Eb3VibGVKdW1wID0gZmFsc2U7XG4gICAgICAgIHRoaXMuanVtcEJ1ZmZlclRpbWVyID0gMDtcbiAgICAgICAgdGhpcy5ncm91bmRQb3VuZGluZyA9IGZhbHNlO1xuICAgICAgICB0aGlzLmdsaWRpbmcgPSBmYWxzZTtcbiAgICAgICAgYXVkaW9TeXN0ZW0ucGxheVNmeCgnc2Z4X2RvdWJsZV9qdW1wJyk7XG4gICAgICAgIHRoaXMuc3Bhd25CdXJzdCh0aGlzLnB4LCB0aGlzLnB5IC0gMTAsIDB4NjJmNWZmLCAxMCk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gVmFyaWFibGUganVtcCBoZWlnaHQgKGVhcmx5IHJlbGVhc2UpXG4gICAgaWYgKCFqdW1wRG93biAmJiB0aGlzLnB2eSA8IC0xNzAgJiYgIXRoaXMuZ3JvdW5kUG91bmRpbmcpIHtcbiAgICAgIHRoaXMucHZ5ICo9IE1hdGgucG93KDAuMDYsIGR0KTtcbiAgICB9XG5cbiAgICAvLyBTY2FyZiBHbGlkZSAoaG9sZCBTcGFjZSB3aGlsZSBmYWxsaW5nKVxuICAgIGlmICghdGhpcy5ncm91bmRlZCAmJiAhdGhpcy5ncm91bmRQb3VuZGluZyAmJiBqdW1wRG93biAmJiB0aGlzLnB2eSA+IDI1KSB7XG4gICAgICB0aGlzLmdsaWRpbmcgPSB0cnVlO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLmdsaWRpbmcgPSBmYWxzZTtcbiAgICB9XG5cbiAgICAvLyBHcmF2aXR5ICYgR3JvdW5kIFBvdW5kIHZlcnRpY2FsIHZlbG9jaXR5XG4gICAgaWYgKHRoaXMuZ3JvdW5kUG91bmRpbmcpIHtcbiAgICAgIGlmICh0aGlzLmdyb3VuZFBvdW5kSG92ZXIgPiAwKSB7XG4gICAgICAgIHRoaXMuZ3JvdW5kUG91bmRIb3ZlciAtPSBkdDtcbiAgICAgICAgdGhpcy5wdnkgPSAwO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5wdnkgPSA5NDA7XG4gICAgICB9XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMucHZ5ICs9IDE0NTAgKiBkdDtcbiAgICAgIGlmICh0aGlzLmdsaWRpbmcgJiYgdGhpcy5wdnkgPiAxMTgpIHtcbiAgICAgICAgdGhpcy5wdnkgPSAxMTg7XG4gICAgICB9IGVsc2UgaWYgKHRoaXMucHZ5ID4gOTIwKSB7XG4gICAgICAgIHRoaXMucHZ5ID0gOTIwO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIFdhdGVyIEN1cnJlbnRzIGJvb3N0IChMZXZlbCAyKVxuICAgIGZvciAoY29uc3QgYyBvZiB0aGlzLmxldmVsRGVmLmN1cnJlbnRzKSB7XG4gICAgICBpZiAodGhpcy5weCA+PSBjLnggJiYgdGhpcy5weCA8PSBjLnggKyBjLncgJiYgdGhpcy5weSAtIDMwID49IGMueSAmJiB0aGlzLnB5IC0gMzAgPD0gYy55ICsgYy5oKSB7XG4gICAgICAgIHRoaXMucHZ4ICs9IGMucHVzaFggKiBkdCAqIDQ7XG4gICAgICAgIHRoaXMucHZ5ICs9IGMucHVzaFkgKiBkdCAqIDY7XG4gICAgICAgIHRoaXMucHZ5ID0gTWF0aC5tYXgodGhpcy5wdnksIC00NjApO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIE1vdmUgJiBDb2xsaWRlIHdpdGggUGxhdGZvcm1zXG4gICAgY29uc3QgcHJldlkgPSB0aGlzLnB5O1xuICAgIHRoaXMucHggKz0gdGhpcy5wdnggKiBkdDtcbiAgICB0aGlzLnJlc29sdmVIb3Jpem9udGFsQ29sbGlzaW9ucygpO1xuXG4gICAgdGhpcy5weSArPSB0aGlzLnB2eSAqIGR0O1xuICAgIGNvbnN0IHdhc0dyb3VuZGVkID0gdGhpcy5ncm91bmRlZDtcbiAgICB0aGlzLmdyb3VuZGVkID0gZmFsc2U7XG4gICAgdGhpcy5yZXNvbHZlVmVydGljYWxDb2xsaXNpb25zKHByZXZZKTtcblxuICAgIC8vIFdvcmxkIGJvdW5kcyAmIEJvc3MgYXJlbmEgd2FsbHNcbiAgICBsZXQgbWluWCA9IDI0O1xuICAgIGxldCBtYXhYID0gdGhpcy5sZXZlbERlZi53b3JsZFdpZHRoIC0gMjQ7XG4gICAgaWYgKHRoaXMuYm9zc0FjdGl2ZSAmJiAhdGhpcy5ib3NzRGVmZWF0ZWQgJiYgdGhpcy5sZXZlbERlZi5ib3NzQXJlbmEpIHtcbiAgICAgIG1pblggPSB0aGlzLmxldmVsRGVmLmJvc3NBcmVuYS5sZWZ0V2FsbFggKyAyNDtcbiAgICAgIG1heFggPSB0aGlzLmxldmVsRGVmLmJvc3NBcmVuYS5yaWdodFdhbGxYIC0gMjQ7XG4gICAgfVxuICAgIHRoaXMucHggPSBQaGFzZXIuTWF0aC5DbGFtcCh0aGlzLnB4LCBtaW5YLCBtYXhYKTtcblxuICAgIGlmICh0aGlzLmdyb3VuZGVkKSB7XG4gICAgICB0aGlzLmdyb3VuZGVkRnJhbWVzKys7XG4gICAgICB0aGlzLmNveW90ZVRpbWVyID0gMC4xMztcbiAgICAgIHRoaXMuY2FuRG91YmxlSnVtcCA9IHRydWU7XG4gICAgICBpZiAoIXdhc0dyb3VuZGVkKSB7XG4gICAgICAgIGlmICh0aGlzLmdyb3VuZFBvdW5kaW5nKSB7XG4gICAgICAgICAgdGhpcy5vbkdyb3VuZFBvdW5kSW1wYWN0KCk7XG4gICAgICAgIH0gZWxzZSBpZiAodGhpcy5wdnkgPj0gMCkge1xuICAgICAgICAgIGF1ZGlvU3lzdGVtLnBsYXlTZngoJ3NmeF9sYW5kJywgMC42NSk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICAgIHRoaXMuZ3JvdW5kUG91bmRpbmcgPSBmYWxzZTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5ncm91bmRlZEZyYW1lcyA9IDA7XG4gICAgfVxuXG4gICAgLy8gTGF0Y2ggb250byBzd2luZ2luZyB2aW5lc1xuICAgIGlmICghdGhpcy5ncm91bmRlZCAmJiB0aGlzLnZpbmVMYXRjaENvb2xkb3duIDw9IDAgJiYgIXRoaXMuZ3JvdW5kUG91bmRpbmcpIHtcbiAgICAgIGZvciAoY29uc3QgdiBvZiB0aGlzLnZpbmVzKSB7XG4gICAgICAgIGNvbnN0IGVuZFggPSB2LnggKyBNYXRoLnNpbih2LmFuZ2xlKSAqIHYubGVuZ3RoO1xuICAgICAgICBjb25zdCBlbmRZID0gdi55ICsgTWF0aC5jb3Modi5hbmdsZSkgKiB2Lmxlbmd0aDtcbiAgICAgICAgaWYgKFBoYXNlci5NYXRoLkRpc3RhbmNlLkJldHdlZW4odGhpcy5weCwgdGhpcy5weSAtIDM2LCBlbmRYLCBlbmRZKSA8IDQ2KSB7XG4gICAgICAgICAgdGhpcy5hdHRhY2hlZFZpbmUgPSB2O1xuICAgICAgICAgIHYuYW5nVmVsICs9IHRoaXMucHZ4ICogMC4wMDQ1O1xuICAgICAgICAgIHRoaXMuZ2xpZGluZyA9IGZhbHNlO1xuICAgICAgICAgIGF1ZGlvU3lzdGVtLnBsYXlTZngoJ3NmeF9lY2hvX3RocmVhZCcsIDAuNSwgMS4yKTtcbiAgICAgICAgICBicmVhaztcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIC8vIEJvdW5jZSBNdXNocm9vbXNcbiAgICBmb3IgKGNvbnN0IGIgb2YgdGhpcy5ib3VuY2VzKSB7XG4gICAgICBpZiAoTWF0aC5hYnModGhpcy5weCAtIGIueCkgPCA0OCAmJiBNYXRoLmFicyh0aGlzLnB5IC0gKGIueSAtIDI2KSkgPCAzNCAmJiB0aGlzLnB2eSA+PSAtNDApIHtcbiAgICAgICAgdGhpcy5wdnkgPSAtYi5wb3dlcjtcbiAgICAgICAgdGhpcy5ncm91bmRlZCA9IGZhbHNlO1xuICAgICAgICB0aGlzLmNhbkRvdWJsZUp1bXAgPSB0cnVlO1xuICAgICAgICB0aGlzLmdyb3VuZFBvdW5kaW5nID0gZmFsc2U7XG4gICAgICAgIGF1ZGlvU3lzdGVtLnBsYXlTZngoJ3NmeF9ib3VuY2UnKTtcbiAgICAgICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgICAgICB0YXJnZXRzOiBiLnNwcml0ZSxcbiAgICAgICAgICBzY2FsZVk6IDAuMTYsXG4gICAgICAgICAgc2NhbGVYOiAwLjI5LFxuICAgICAgICAgIGR1cmF0aW9uOiA4NSxcbiAgICAgICAgICB5b3lvOiB0cnVlLFxuICAgICAgICAgIGVhc2U6ICdRdWFkLmVhc2VPdXQnLFxuICAgICAgICB9KTtcbiAgICAgICAgdGhpcy5zcGF3bkJ1cnN0KGIueCwgYi55IC0gMjgsIDB4NjhmN2RmLCAxMCk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gQWN0aXZlIE1hZ2ljYWwgU3RyaWtlIGhpdGJveFxuICAgIGlmICh0aGlzLmF0dGFja1RpbWVyID4gMCkge1xuICAgICAgdGhpcy5hdHRhY2tUaW1lciAtPSBkdDtcbiAgICAgIHRoaXMucHJvY2Vzc0F0dGFja0hpdHMoKTtcbiAgICB9XG5cbiAgICAvLyBJbnRlcmFjdGlvbiBjaGVjayAoRSlcbiAgICB0aGlzLnVwZGF0ZUludGVyYWN0aW9ucyhpbnRlcmFjdEp1c3QpO1xuXG4gICAgLy8gUGl0IGZhbGwgcmVjb3ZlcnlcbiAgICBpZiAodGhpcy5weSA+IHRoaXMubGV2ZWxEZWYud29ybGRIZWlnaHQgKyA4MCkge1xuICAgICAgdGhpcy5kYW1hZ2VQbGF5ZXIoMSwgdHJ1ZSk7XG4gICAgfVxuXG4gICAgdGhpcy5zeW5jVGF2aVZpc3VhbHMoZHQpO1xuICB9XG5cbiAgcHJpdmF0ZSByZXNvbHZlSG9yaXpvbnRhbENvbGxpc2lvbnMoKTogdm9pZCB7XG4gICAgZm9yIChjb25zdCBwIG9mIHRoaXMucGxhdGZvcm1zKSB7XG4gICAgICBpZiAocC5raW5kID09PSAnZ2F0ZScgJiYgIXAub3Blbikge1xuICAgICAgICBpZiAoXG4gICAgICAgICAgdGhpcy5weCArIHRoaXMucEhhbGZXID4gcC54ICYmXG4gICAgICAgICAgdGhpcy5weCAtIHRoaXMucEhhbGZXIDwgcC54ICsgcC53ICYmXG4gICAgICAgICAgdGhpcy5weSA+IHAueSArIDQgJiZcbiAgICAgICAgICB0aGlzLnB5IC0gdGhpcy5wSGVpZ2h0IDwgcC55ICsgcC5oXG4gICAgICAgICkge1xuICAgICAgICAgIGlmICh0aGlzLnB2eCA+IDApIHRoaXMucHggPSBwLnggLSB0aGlzLnBIYWxmVztcbiAgICAgICAgICBlbHNlIGlmICh0aGlzLnB2eCA8IDApIHRoaXMucHggPSBwLnggKyBwLncgKyB0aGlzLnBIYWxmVztcbiAgICAgICAgICB0aGlzLnB2eCA9IDA7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHJlc29sdmVWZXJ0aWNhbENvbGxpc2lvbnMocHJldlk6IG51bWJlcik6IHZvaWQge1xuICAgIC8vIFNvbGlkIC8gTW92aW5nIC8gRmFsbGluZyBwbGF0Zm9ybXMgKG9uZS13YXkgdG9wIGxhbmRpbmcgZm9yIHNtb290aCBlbGV2YXRlZCBicmFuY2hlcywgc29saWQgZmxvb3IgYmxvY2tzKVxuICAgIGZvciAoY29uc3QgcCBvZiB0aGlzLnBsYXRmb3Jtcykge1xuICAgICAgaWYgKHAua2luZCA9PT0gJ2dhdGUnIHx8IHAuZmFsbFN0YXRlID09PSAnZmFsbGVuJykgY29udGludWU7XG4gICAgICBpZiAodGhpcy5weCArIHRoaXMucEhhbGZXID4gcC54ICsgMiAmJiB0aGlzLnB4IC0gdGhpcy5wSGFsZlcgPCBwLnggKyBwLncgLSAyKSB7XG4gICAgICAgIGlmICh0aGlzLnB2eSA+PSAwICYmIHByZXZZIDw9IHAueSArIDE2ICYmIHRoaXMucHkgPj0gcC55KSB7XG4gICAgICAgICAgdGhpcy5weSA9IHAueTtcbiAgICAgICAgICB0aGlzLnB2eSA9IDA7XG4gICAgICAgICAgdGhpcy5ncm91bmRlZCA9IHRydWU7XG4gICAgICAgICAgaWYgKHAua2luZCA9PT0gJ21vdmluZycpIHtcbiAgICAgICAgICAgIHRoaXMucHggKz0gcC5keDtcbiAgICAgICAgICAgIHRoaXMucHkgKz0gcC5keTtcbiAgICAgICAgICB9IGVsc2UgaWYgKHAua2luZCA9PT0gJ2ZhbGxpbmcnICYmIHAuZmFsbFN0YXRlID09PSAnaWRsZScpIHtcbiAgICAgICAgICAgIHAuZmFsbFN0YXRlID0gJ3NoYWtpbmcnO1xuICAgICAgICAgICAgcC5mYWxsVGltZXIgPSAwLjY1O1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIC8vIEZyYWdpbGUgY3J5c3RhbCBibG9ja3MgYWN0IGFzIHNvbGlkIHBsYXRmb3JtcyB1bnRpbCBHcm91bmQgUG91bmRlZCFcbiAgICBmb3IgKGNvbnN0IGYgb2YgdGhpcy5mcmFnaWxlcykge1xuICAgICAgaWYgKGYuYnJva2VuKSBjb250aW51ZTtcbiAgICAgIGlmICh0aGlzLnB4ICsgdGhpcy5wSGFsZlcgPiBmLnggJiYgdGhpcy5weCAtIHRoaXMucEhhbGZXIDwgZi54ICsgZi53KSB7XG4gICAgICAgIGlmICh0aGlzLnB2eSA+PSAwICYmIHByZXZZIDw9IGYueSArIDE2ICYmIHRoaXMucHkgPj0gZi55KSB7XG4gICAgICAgICAgaWYgKHRoaXMuZ3JvdW5kUG91bmRpbmcpIHtcbiAgICAgICAgICAgIGYuYnJva2VuID0gdHJ1ZTtcbiAgICAgICAgICAgIGYuc3ByaXRlLnNldFZpc2libGUoZmFsc2UpO1xuICAgICAgICAgICAgYXVkaW9TeXN0ZW0ucGxheVNmeCgnc2Z4X2dyb3VuZF9wb3VuZCcpO1xuICAgICAgICAgICAgdGhpcy5zcGF3bkJ1cnN0KGYueCArIGYudyAvIDIsIGYueSArIGYuaCAvIDIsIDB4ZmZjODY0LCAxOCk7XG4gICAgICAgICAgICB0aGlzLmNhbWVyYXMubWFpbi5zaGFrZSgxNTAsIDAuMDA4KTtcbiAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgdGhpcy5weSA9IGYueTtcbiAgICAgICAgICAgIHRoaXMucHZ5ID0gMDtcbiAgICAgICAgICAgIHRoaXMuZ3JvdW5kZWQgPSB0cnVlO1xuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgb25Hcm91bmRQb3VuZEltcGFjdCgpOiB2b2lkIHtcbiAgICBhdWRpb1N5c3RlbS5wbGF5U2Z4KCdzZnhfZ3JvdW5kX3BvdW5kJyk7XG4gICAgdGhpcy5jYW1lcmFzLm1haW4uc2hha2UoMTQwLCAwLjAwNyk7XG4gICAgdGhpcy5zcGF3bkJ1cnN0KHRoaXMucHgsIHRoaXMucHksIDB4NWRmMmUwLCAxOCk7XG5cbiAgICAvLyBTaG9ja3dhdmUgcmluZyB2aXN1YWxcbiAgICBjb25zdCByaW5nID0gdGhpcy5hZGQuY2lyY2xlKHRoaXMucHgsIHRoaXMucHkgLSA2LCAxNiwgMHg1ZGYyZTAsIDApLnNldFN0cm9rZVN0eWxlKDQsIDB4N2RmN2U4LCAwLjk1KS5zZXREZXB0aCgyMik7XG4gICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgIHRhcmdldHM6IHJpbmcsXG4gICAgICBzY2FsZVg6IDcsXG4gICAgICBzY2FsZVk6IDIuMixcbiAgICAgIGFscGhhOiAwLFxuICAgICAgZHVyYXRpb246IDMyMCxcbiAgICAgIG9uQ29tcGxldGU6ICgpID0+IHJpbmcuZGVzdHJveSgpLFxuICAgIH0pO1xuXG4gICAgLy8gU3R1biAmIGRhbWFnZSBuZWFyYnkgZW5lbWllc1xuICAgIGZvciAoY29uc3QgZSBvZiB0aGlzLmVuZW1pZXMpIHtcbiAgICAgIGlmICghZS5hbGl2ZSkgY29udGludWU7XG4gICAgICBpZiAoUGhhc2VyLk1hdGguRGlzdGFuY2UuQmV0d2Vlbih0aGlzLnB4LCB0aGlzLnB5IC0gMjAsIGUueCwgZS55IC0gMjApIDwgMTM1KSB7XG4gICAgICAgIHRoaXMuZGFtYWdlRW5lbXkoZSwgMik7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gVHJpZ2dlciBQcmVzc3VyZSBQbGF0ZXNcbiAgICBmb3IgKGNvbnN0IHBsIG9mIHRoaXMucGxhdGVzKSB7XG4gICAgICBpZiAoTWF0aC5hYnModGhpcy5weCAtIHBsLngpIDwgNjIgJiYgTWF0aC5hYnModGhpcy5weSAtIHBsLnkpIDwgMzYpIHtcbiAgICAgICAgdGhpcy5hY3RpdmF0ZVBsYXRlKHBsKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBEaXJlY3QgR3JvdW5kIFBvdW5kIG5lYXIgQnJhbWJsZWJhY2sgYWxzbyBkZWFscyBkYW1hZ2UhXG4gICAgaWYgKHRoaXMuYm9zc0FjdGl2ZSAmJiAhdGhpcy5ib3NzRGVmZWF0ZWQgJiYgdGhpcy5ib3NzU3ByaXRlKSB7XG4gICAgICBjb25zdCBkaXN0ID0gUGhhc2VyLk1hdGguRGlzdGFuY2UuQmV0d2Vlbih0aGlzLnB4LCB0aGlzLnB5LCB0aGlzLmJvc3NTcHJpdGUueCwgdGhpcy5ib3NzU3ByaXRlLnkgLSA2MCk7XG4gICAgICBpZiAoZGlzdCA8IDE3NSkge1xuICAgICAgICB0aGlzLmRhbWFnZUJvc3MoMSk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBhY3RpdmF0ZVBsYXRlKHBsOiBQbGF0ZVJ1bnRpbWUpOiB2b2lkIHtcbiAgICBpZiAocGwuYm9zc05vZGUpIHtcbiAgICAgIGlmIChwbC5jb29sZG93biA+IDAgfHwgIXRoaXMuYm9zc0FjdGl2ZSB8fCB0aGlzLmJvc3NEZWZlYXRlZCkgcmV0dXJuO1xuICAgICAgcGwuY29vbGRvd24gPSA3LjU7XG4gICAgICBwbC5nbG93LnNldFRpbnQoMHhmZmZmZmYpO1xuICAgICAgYXVkaW9TeXN0ZW0ucGxheVNmeCgnc2Z4X3NocmluZScsIDEuMSk7XG4gICAgICAvLyBSZXNvbmFudCBDaGltZSBCZWFtIGhpdHMgQnJhbWJsZWJhY2shXG4gICAgICBpZiAodGhpcy5ib3NzU3ByaXRlKSB7XG4gICAgICAgIGNvbnN0IGJlYW0gPSB0aGlzLmFkZC5ncmFwaGljcygpLnNldERlcHRoKDI0KTtcbiAgICAgICAgYmVhbS5saW5lU3R5bGUoOCwgMHg3ZWY3ZTgsIDAuOTUpO1xuICAgICAgICBiZWFtLmJlZ2luUGF0aCgpO1xuICAgICAgICBiZWFtLm1vdmVUbyhwbC54LCBwbC55IC0gMTYpO1xuICAgICAgICBiZWFtLmxpbmVUbyh0aGlzLmJvc3NTcHJpdGUueCwgdGhpcy5ib3NzU3ByaXRlLnkgLSAxMTApO1xuICAgICAgICBiZWFtLnN0cm9rZVBhdGgoKTtcbiAgICAgICAgdGhpcy50d2VlbnMuYWRkKHsgdGFyZ2V0czogYmVhbSwgYWxwaGE6IDAsIGR1cmF0aW9uOiA0MjAsIG9uQ29tcGxldGU6ICgpID0+IGJlYW0uZGVzdHJveSgpIH0pO1xuICAgICAgICB0aGlzLmJvc3NTdGF0ZSA9ICdzdHVubmVkJztcbiAgICAgICAgdGhpcy5ib3NzU3R1blRpbWVyID0gMy4yO1xuICAgICAgICB0aGlzLmRhbWFnZUJvc3MoMik7XG4gICAgICAgIHRoaXMuc2hvd1R1dG9yaWFsQmFubmVyKCdSZXNvbmFuY2UgU3VyZ2UhJywgJ0JyYW1ibGViYWNrIGlzIHN0dW5uZWQgXHUyMDE0IFN0cmlrZSBub3chJywgMi4yKTtcbiAgICAgIH1cbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBpZiAocGwucHJlc3NlZCkgcmV0dXJuO1xuICAgIHBsLnByZXNzZWQgPSB0cnVlO1xuICAgIHBsLnNwcml0ZS5zZXRUaW50KDB4ODhmZmVlKTtcbiAgICBhdWRpb1N5c3RlbS5wbGF5U2Z4KCdzZnhfc2hyaW5lJyk7XG4gICAgaWYgKHBsLnRhcmdldEdhdGVJZCkge1xuICAgICAgdGhpcy5vcGVuR2F0ZShwbC50YXJnZXRHYXRlSWQpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgb3BlbkdhdGUoZ2F0ZUlkOiBzdHJpbmcpOiB2b2lkIHtcbiAgICBmb3IgKGNvbnN0IHAgb2YgdGhpcy5wbGF0Zm9ybXMpIHtcbiAgICAgIGlmIChwLmtpbmQgPT09ICdnYXRlJyAmJiBwLmdhdGVJZCA9PT0gZ2F0ZUlkICYmICFwLm9wZW4pIHtcbiAgICAgICAgcC5vcGVuID0gdHJ1ZTtcbiAgICAgICAgdGhpcy5zcGF3bkJ1cnN0KHAueCArIHAudyAvIDIsIHAueSArIHAuaCAvIDIsIDB4NmJmN2U2LCAyMCk7XG4gICAgICAgIHRoaXMuY2FtZXJhcy5tYWluLnNoYWtlKDEwMCwgMC4wMDQpO1xuICAgICAgfVxuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgdHJ5U3RhcnRFY2hvVGhyZWFkKCk6IHZvaWQge1xuICAgIGxldCBiZXN0OiBBbmNob3JSdW50aW1lIHwgbnVsbCA9IG51bGw7XG4gICAgbGV0IGJlc3REaXN0ID0gMjc1O1xuICAgIGZvciAoY29uc3QgYSBvZiB0aGlzLmFuY2hvcnMpIHtcbiAgICAgIGNvbnN0IGQgPSBQaGFzZXIuTWF0aC5EaXN0YW5jZS5CZXR3ZWVuKHRoaXMucHgsIHRoaXMucHkgLSA0MCwgYS54LCBhLnkpO1xuICAgICAgaWYgKGQgPCBiZXN0RGlzdCkge1xuICAgICAgICBiZXN0RGlzdCA9IGQ7XG4gICAgICAgIGJlc3QgPSBhO1xuICAgICAgfVxuICAgIH1cbiAgICBpZiAoIWJlc3QpIHJldHVybjtcblxuICAgIGF1ZGlvU3lzdGVtLnBsYXlTZngoJ3NmeF9lY2hvX3RocmVhZCcpO1xuXG4gICAgaWYgKGJlc3Qua2luZCA9PT0gJ3B1bGwnKSB7XG4gICAgICBiZXN0LmFjdGl2YXRlZCA9IHRydWU7XG4gICAgICBiZXN0Lmdsb3cuc2V0VGludCgweDllZmZjNSk7XG4gICAgICBjb25zdCBiZWFtID0gdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgyMyk7XG4gICAgICBiZWFtLmxpbmVTdHlsZSg1LCAweDYyZmZmMCwgMC45NSk7XG4gICAgICBiZWFtLmJlZ2luUGF0aCgpO1xuICAgICAgYmVhbS5tb3ZlVG8odGhpcy5weCwgdGhpcy5weSAtIDQ0KTtcbiAgICAgIGJlYW0ubGluZVRvKGJlc3QueCwgYmVzdC55KTtcbiAgICAgIGJlYW0uc3Ryb2tlUGF0aCgpO1xuICAgICAgdGhpcy50d2VlbnMuYWRkKHsgdGFyZ2V0czogYmVhbSwgYWxwaGE6IDAsIGR1cmF0aW9uOiAzNjAsIG9uQ29tcGxldGU6ICgpID0+IGJlYW0uZGVzdHJveSgpIH0pO1xuICAgICAgaWYgKGJlc3QudGFyZ2V0R2F0ZUlkKSB7XG4gICAgICAgIHRoaXMub3BlbkdhdGUoYmVzdC50YXJnZXRHYXRlSWQpO1xuICAgICAgfVxuICAgICAgdGhpcy5zcGF3bkJ1cnN0KGJlc3QueCwgYmVzdC55LCAweGY2Y2Y2YiwgMTQpO1xuICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIC8vIFN3aW5nIGdyYXBwbGUhXG4gICAgdGhpcy5ncmFwcGxlQW5jaG9yID0gYmVzdDtcbiAgICBjb25zdCBkeCA9IHRoaXMucHggLSBiZXN0Lng7XG4gICAgY29uc3QgZHkgPSAodGhpcy5weSAtIDM2KSAtIGJlc3QueTtcbiAgICB0aGlzLmdyYXBwbGVMZW4gPSBQaGFzZXIuTWF0aC5DbGFtcChNYXRoLmh5cG90KGR4LCBkeSksIDExNSwgMjIwKTtcbiAgICB0aGlzLmdyYXBwbGVBbmdsZSA9IFBoYXNlci5NYXRoLkNsYW1wKE1hdGguYXRhbjIoZHgsIE1hdGgubWF4KDMwLCBkeSkpLCAtMS4xNSwgMS4xNSk7XG4gICAgdGhpcy5ncmFwcGxlQW5nVmVsID0gUGhhc2VyLk1hdGguQ2xhbXAodGhpcy5wdnggLyB0aGlzLmdyYXBwbGVMZW4sIC0yLjUsIDIuNSkgKyB0aGlzLmZhY2luZyAqIDAuODtcbiAgICB0aGlzLmNhbkRvdWJsZUp1bXAgPSB0cnVlO1xuICAgIHRoaXMuZ2xpZGluZyA9IGZhbHNlO1xuICAgIHRoaXMuZ3JvdW5kUG91bmRpbmcgPSBmYWxzZTtcbiAgfVxuXG4gIHByaXZhdGUgcmVsZWFzZUdyYXBwbGUoYm9vc3Q6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICB0aGlzLmdyYXBwbGVBbmNob3IgPSBudWxsO1xuICAgIHRoaXMudGhyZWFkR2Z4LmNsZWFyKCk7XG4gICAgaWYgKGJvb3N0KSB7XG4gICAgICB0aGlzLnB2eSA9IE1hdGgubWluKHRoaXMucHZ5LCAtNDYwKTtcbiAgICAgIHRoaXMucHZ4ID0gUGhhc2VyLk1hdGguQ2xhbXAodGhpcy5wdnggKiAxLjE1ICsgdGhpcy5mYWNpbmcgKiAxMjAsIC00NDAsIDQ0MCk7XG4gICAgICB0aGlzLmNhbkRvdWJsZUp1bXAgPSB0cnVlO1xuICAgICAgYXVkaW9TeXN0ZW0ucGxheVNmeCgnc2Z4X2p1bXAnLCAwLjksIDEuMTUpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgZHJhd0VjaG9UaHJlYWQoeDE6IG51bWJlciwgeTE6IG51bWJlciwgeDI6IG51bWJlciwgeTI6IG51bWJlcik6IHZvaWQge1xuICAgIHRoaXMudGhyZWFkR2Z4LmNsZWFyKCk7XG4gICAgdGhpcy50aHJlYWRHZngubGluZVN0eWxlKDgsIDB4M2VmMGQ4LCAwLjI4KTtcbiAgICB0aGlzLnRocmVhZEdmeC5iZWdpblBhdGgoKTtcbiAgICB0aGlzLnRocmVhZEdmeC5tb3ZlVG8oeDEsIHkxKTtcbiAgICB0aGlzLnRocmVhZEdmeC5saW5lVG8oeDIsIHkyKTtcbiAgICB0aGlzLnRocmVhZEdmeC5zdHJva2VQYXRoKCk7XG5cbiAgICB0aGlzLnRocmVhZEdmeC5saW5lU3R5bGUoMywgMHhiOGZmZjYsIDAuOTUpO1xuICAgIHRoaXMudGhyZWFkR2Z4LmJlZ2luUGF0aCgpO1xuICAgIHRoaXMudGhyZWFkR2Z4Lm1vdmVUbyh4MSwgeTEpO1xuICAgIHRoaXMudGhyZWFkR2Z4LmxpbmVUbyh4MiwgeTIpO1xuICAgIHRoaXMudGhyZWFkR2Z4LnN0cm9rZVBhdGgoKTtcbiAgfVxuXG4gIHByaXZhdGUgcHJvY2Vzc0F0dGFja0hpdHMoKTogdm9pZCB7XG4gICAgY29uc3QgcmVhY2hYID0gdGhpcy5weCArIHRoaXMuZmFjaW5nICogNDY7XG4gICAgY29uc3QgcmVhY2hZID0gdGhpcy5weSAtIDM4O1xuXG4gICAgLy8gRW5lbWllc1xuICAgIGZvciAoY29uc3QgZSBvZiB0aGlzLmVuZW1pZXMpIHtcbiAgICAgIGlmICghZS5hbGl2ZSB8fCB0aGlzLmF0dGFja0hpdElkcy5oYXMoZS5pZCkpIGNvbnRpbnVlO1xuICAgICAgY29uc3QgZXkgPSBlLnR5cGUgPT09ICd3aXNwJyA/IGUueSA6IGUueSAtIDM2O1xuICAgICAgaWYgKFBoYXNlci5NYXRoLkRpc3RhbmNlLkJldHdlZW4ocmVhY2hYLCByZWFjaFksIGUueCwgZXkpIDwgNjgpIHtcbiAgICAgICAgdGhpcy5hdHRhY2tIaXRJZHMuYWRkKGUuaWQpO1xuICAgICAgICB0aGlzLmRhbWFnZUVuZW15KGUsIDEpO1xuICAgICAgICBpZiAoIXRoaXMuZ3JvdW5kZWQpIHtcbiAgICAgICAgICB0aGlzLnB2eSA9IC0zNDA7IC8vIGZ1biBhZXJpYWwgYXR0YWNrIGhvcFxuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gRWNobyBwdWxsIGFuY2hvcnMgY2FuIGFsc28gYmUgc3RydWNrIGlmIGNsb3NlXG4gICAgZm9yIChjb25zdCBhIG9mIHRoaXMuYW5jaG9ycykge1xuICAgICAgaWYgKGEua2luZCA9PT0gJ3B1bGwnICYmICFhLmFjdGl2YXRlZCAmJiBQaGFzZXIuTWF0aC5EaXN0YW5jZS5CZXR3ZWVuKHJlYWNoWCwgcmVhY2hZLCBhLngsIGEueSkgPCA3MCkge1xuICAgICAgICBhLmFjdGl2YXRlZCA9IHRydWU7XG4gICAgICAgIGlmIChhLnRhcmdldEdhdGVJZCkgdGhpcy5vcGVuR2F0ZShhLnRhcmdldEdhdGVJZCk7XG4gICAgICAgIHRoaXMuc3Bhd25CdXJzdChhLngsIGEueSwgMHhmNmNmNmIsIDEyKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBCb3NzIEJyYW1ibGViYWNrXG4gICAgaWYgKHRoaXMuYm9zc0FjdGl2ZSAmJiAhdGhpcy5ib3NzRGVmZWF0ZWQgJiYgdGhpcy5ib3NzU3ByaXRlICYmICF0aGlzLmF0dGFja0hpdElkcy5oYXMoJ2Jvc3MnKSkge1xuICAgICAgY29uc3QgYnggPSB0aGlzLmJvc3NTcHJpdGUueDtcbiAgICAgIGNvbnN0IGJ5ID0gdGhpcy5ib3NzU3ByaXRlLnkgLSA5NTtcbiAgICAgIGlmIChNYXRoLmFicyhyZWFjaFggLSBieCkgPCAxMzAgJiYgTWF0aC5hYnMocmVhY2hZIC0gYnkpIDwgMTMwKSB7XG4gICAgICAgIHRoaXMuYXR0YWNrSGl0SWRzLmFkZCgnYm9zcycpO1xuICAgICAgICB0aGlzLmRhbWFnZUJvc3ModGhpcy5ib3NzU3RhdGUgPT09ICdzdHVubmVkJyA/IDIgOiAxKTtcbiAgICAgICAgaWYgKCF0aGlzLmdyb3VuZGVkKSB7XG4gICAgICAgICAgdGhpcy5wdnkgPSAtNDAwO1xuICAgICAgICAgIHRoaXMuY2FuRG91YmxlSnVtcCA9IHRydWU7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGRhbWFnZUVuZW15KGU6IEVuZW15UnVudGltZSwgZG1nOiBudW1iZXIpOiB2b2lkIHtcbiAgICBlLmhwIC09IGRtZztcbiAgICBlLmh1cnRUaW1lciA9IDAuMjtcbiAgICBlLnN0dW5UaW1lciA9IDAuNDU7XG4gICAgZS5zcHJpdGUuc2V0VGludCgweGZmZmZmZikuc2V0VGludE1vZGUoUGhhc2VyLlRpbnRNb2Rlcy5GSUxMKTtcbiAgICB0aGlzLnNwYXduQnVyc3QoZS54LCBlLnR5cGUgPT09ICd3aXNwJyA/IGUueSA6IGUueSAtIDM2LCAweGZmZTY4YywgMTApO1xuXG4gICAgaWYgKGUuaHAgPD0gMCkge1xuICAgICAgZS5hbGl2ZSA9IGZhbHNlO1xuICAgICAgdGhpcy5zY29yZSArPSA1MDtcbiAgICAgIHRoaXMuZ2xpbW1lcnMgKz0gMjtcbiAgICAgIGF1ZGlvU3lzdGVtLnBsYXlTZngoJ3NmeF9nbGltbWVyJywgMC44NSwgMC44NSk7XG4gICAgICB0aGlzLnNwYXduQnVyc3QoZS54LCBlLnR5cGUgPT09ICd3aXNwJyA/IGUueSA6IGUueSAtIDM2LCAweDViZjJkYywgMTYpO1xuICAgICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgICAgdGFyZ2V0czogZS5zcHJpdGUsXG4gICAgICAgIGFscGhhOiAwLFxuICAgICAgICBzY2FsZVg6IDAuMDUsXG4gICAgICAgIHNjYWxlWTogMC4wNSxcbiAgICAgICAgZHVyYXRpb246IDI0MCxcbiAgICAgICAgb25Db21wbGV0ZTogKCkgPT4gZS5zcHJpdGUuZGVzdHJveSgpLFxuICAgICAgfSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVFbmVtaWVzKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICBmb3IgKGNvbnN0IGUgb2YgdGhpcy5lbmVtaWVzKSB7XG4gICAgICBpZiAoIWUuYWxpdmUpIGNvbnRpbnVlO1xuXG4gICAgICBpZiAoZS5odXJ0VGltZXIgPiAwKSB7XG4gICAgICAgIGUuaHVydFRpbWVyIC09IGR0O1xuICAgICAgICBpZiAoZS5odXJ0VGltZXIgPD0gMCkge1xuICAgICAgICAgIGUuc3ByaXRlLmNsZWFyVGludCgpLnNldFRpbnRNb2RlKFBoYXNlci5UaW50TW9kZXMuTVVMVElQTFkpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgICBpZiAoZS5zdHVuVGltZXIgPiAwKSB7XG4gICAgICAgIGUuc3R1blRpbWVyIC09IGR0O1xuICAgICAgICBjb250aW51ZTtcbiAgICAgIH1cblxuICAgICAgZS5waGFzZSArPSBkdCAqIDIuNTtcbiAgICAgIGUueCArPSBlLnZ4ICogZHQ7XG4gICAgICBpZiAoZS54IDw9IGUucGF0cm9sTWluWCkge1xuICAgICAgICBlLnggPSBlLnBhdHJvbE1pblg7XG4gICAgICAgIGUudnggPSBNYXRoLmFicyhlLnZ4KTtcbiAgICAgIH0gZWxzZSBpZiAoZS54ID49IGUucGF0cm9sTWF4WCkge1xuICAgICAgICBlLnggPSBlLnBhdHJvbE1heFg7XG4gICAgICAgIGUudnggPSAtTWF0aC5hYnMoZS52eCk7XG4gICAgICB9XG5cbiAgICAgIGlmIChlLnR5cGUgPT09ICd3aXNwJykge1xuICAgICAgICBlLnkgPSBlLmJhc2VZICsgTWF0aC5zaW4oZS5waGFzZSkgKiBlLmZsb2F0QW1wO1xuICAgICAgfVxuXG4gICAgICBlLnNwcml0ZS5zZXRQb3NpdGlvbihlLngsIGUueSk7XG4gICAgICAvLyBCYXNlIHNwcml0ZXMgZmFjZSBsZWZ0LCBzbyBmbGlwWCB3aGVuIG1vdmluZyByaWdodFxuICAgICAgZS5zcHJpdGUuc2V0RmxpcFgoZS52eCA+IDApO1xuXG4gICAgICAvLyBQbGF5ZXIgY29udGFjdCBkYW1hZ2VcbiAgICAgIGNvbnN0IGV5ID0gZS50eXBlID09PSAnd2lzcCcgPyBlLnkgOiBlLnkgLSAzMjtcbiAgICAgIGlmIChQaGFzZXIuTWF0aC5EaXN0YW5jZS5CZXR3ZWVuKHRoaXMucHgsIHRoaXMucHkgLSAzNiwgZS54LCBleSkgPCA0Mikge1xuICAgICAgICB0aGlzLmRhbWFnZVBsYXllcigxLCBmYWxzZSwgZS54KTtcbiAgICAgIH1cbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHVwZGF0ZUJvc3MoZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGlmICghdGhpcy5sZXZlbERlZi5oYXNCb3NzIHx8ICF0aGlzLmxldmVsRGVmLmJvc3NBcmVuYSB8fCAhdGhpcy5ib3NzU3ByaXRlKSByZXR1cm47XG4gICAgY29uc3QgYmEgPSB0aGlzLmxldmVsRGVmLmJvc3NBcmVuYTtcblxuICAgIC8vIFRyaWdnZXIgYXJlbmEgbG9ja1xuICAgIGlmICghdGhpcy5ib3NzQWN0aXZlICYmICF0aGlzLmJvc3NEZWZlYXRlZCAmJiB0aGlzLnB4ID49IGJhLnRyaWdnZXJYKSB7XG4gICAgICB0aGlzLmJvc3NBY3RpdmUgPSB0cnVlO1xuICAgICAgYXVkaW9TeXN0ZW0ucGxheUJnbSgnYmdtX2Jvc3MnKTtcbiAgICAgIHRoaXMuc2hvd1R1dG9yaWFsQmFubmVyKCdCcmFtYmxlYmFjayBBd2FrZW5zIScsICdTdHJpa2UgZGlyZWN0bHkgb3IgR3JvdW5kIFBvdW5kIHRoZSBSZXNvbmFuY2UgUGxhdGVzIHRvIHN0dW4hJywgMy42KTtcbiAgICB9XG5cbiAgICBpZiAodGhpcy5ib3NzSHVydEZsYXNoID4gMCkge1xuICAgICAgdGhpcy5ib3NzSHVydEZsYXNoIC09IGR0O1xuICAgICAgaWYgKHRoaXMuYm9zc0h1cnRGbGFzaCA8PSAwICYmIHRoaXMuYm9zc1Nwcml0ZSkge1xuICAgICAgICB0aGlzLmJvc3NTcHJpdGUuY2xlYXJUaW50KCkuc2V0VGludE1vZGUoUGhhc2VyLlRpbnRNb2Rlcy5NVUxUSVBMWSk7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gVXBkYXRlIHNob2Nrd2F2ZXNcbiAgICBmb3IgKGxldCBpID0gdGhpcy5ib3NzU2hvY2t3YXZlcy5sZW5ndGggLSAxOyBpID49IDA7IGktLSkge1xuICAgICAgY29uc3Qgc3cgPSB0aGlzLmJvc3NTaG9ja3dhdmVzW2ldO1xuICAgICAgc3cueCArPSBzdy5kaXIgKiBzdy5zcGVlZCAqIGR0O1xuICAgICAgc3cubGlmZSAtPSBkdDtcbiAgICAgIHN3LmdmeC5jbGVhcigpO1xuICAgICAgc3cuZ2Z4LmZpbGxTdHlsZSgweGQ5NmJmZiwgMC43OCk7XG4gICAgICBzdy5nZnguZmlsbEVsbGlwc2Uoc3cueCwgc3cueSAtIDE0LCAzNCwgNDIpO1xuICAgICAgc3cuZ2Z4LmZpbGxTdHlsZSgweGZmZWI5YywgMC45KTtcbiAgICAgIHN3LmdmeC5maWxsRWxsaXBzZShzdy54LCBzdy55IC0gMTIsIDE2LCAyNCk7XG5cbiAgICAgIGlmIChNYXRoLmFicyh0aGlzLnB4IC0gc3cueCkgPCAyNiAmJiB0aGlzLnB5ID4gc3cueSAtIDM2KSB7XG4gICAgICAgIHRoaXMuZGFtYWdlUGxheWVyKDEsIGZhbHNlLCBzdy54KTtcbiAgICAgIH1cbiAgICAgIGlmIChzdy5saWZlIDw9IDAgfHwgc3cueCA8IGJhLmxlZnRXYWxsWCB8fCBzdy54ID4gYmEucmlnaHRXYWxsWCkge1xuICAgICAgICBzdy5nZnguZGVzdHJveSgpO1xuICAgICAgICB0aGlzLmJvc3NTaG9ja3dhdmVzLnNwbGljZShpLCAxKTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICAvLyBVcGRhdGUgdGVsZWdyYXBoZWQgdGhvcm4gLyBkZWJyaXMgYXR0YWNrc1xuICAgIGZvciAobGV0IGkgPSB0aGlzLmJvc3NUZWxlZ3JhcGhzLmxlbmd0aCAtIDE7IGkgPj0gMDsgaS0tKSB7XG4gICAgICBjb25zdCB0ID0gdGhpcy5ib3NzVGVsZWdyYXBoc1tpXTtcbiAgICAgIHQuZ2Z4LmNsZWFyKCk7XG4gICAgICBpZiAodC50aW1lciA+IDApIHtcbiAgICAgICAgdC50aW1lciAtPSBkdDtcbiAgICAgICAgY29uc3QgcGN0ID0gMSAtIHQudGltZXIgLyB0Lm1heFRpbWVyO1xuICAgICAgICB0LmdmeC5maWxsU3R5bGUoMHhkMTRhZmYsIDAuMjUgKyAwLjM1ICogcGN0KTtcbiAgICAgICAgdC5nZnguZmlsbEVsbGlwc2UodC54LCB0LnkgLSA0LCB0LncgKiAoMC40ICsgMC42ICogcGN0KSwgMTYpO1xuICAgICAgICB0LmdmeC5saW5lU3R5bGUoMiwgMHhmZjllZjcsIDAuODUpO1xuICAgICAgICB0LmdmeC5zdHJva2VFbGxpcHNlKHQueCwgdC55IC0gNCwgdC53LCAxNik7XG5cbiAgICAgICAgaWYgKHQua2luZCA9PT0gJ2RlYnJpcycgJiYgdC5kZWJyaXNZICE9PSB1bmRlZmluZWQpIHtcbiAgICAgICAgICB0LmRlYnJpc1kgKz0gKHQueSAtIHQuZGVicmlzWSkgKiBNYXRoLm1pbigxLCBkdCAqIDMuNSk7XG4gICAgICAgICAgdC5nZnguZmlsbFN0eWxlKDB4NTI0NjVlLCAwLjk1KTtcbiAgICAgICAgICB0LmdmeC5maWxsQ2lyY2xlKHQueCwgdC5kZWJyaXNZLCAyMik7XG4gICAgICAgICAgdC5nZngubGluZVN0eWxlKDIsIDB4ZmZkMjc1LCAwLjkpO1xuICAgICAgICAgIHQuZ2Z4LnN0cm9rZUNpcmNsZSh0LngsIHQuZGVicmlzWSwgMjIpO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKHQudGltZXIgPD0gMCkge1xuICAgICAgICAgIHQuYWN0aXZlSGF6YXJkVGltZXIgPSAxLjE7XG4gICAgICAgICAgaWYgKHQua2luZCA9PT0gJ3Rob3JuJykge1xuICAgICAgICAgICAgdC50aG9yblNwcml0ZSA9IHRoaXMuYWRkXG4gICAgICAgICAgICAgIC5pbWFnZSh0LngsIHQueSArIDYsICd0aG9ybl9oYXphcmQnKVxuICAgICAgICAgICAgICAuc2V0T3JpZ2luKDAuNSwgMSlcbiAgICAgICAgICAgICAgLnNldFNjYWxlKDAuMjgpXG4gICAgICAgICAgICAgIC5zZXREZXB0aCgxNik7XG4gICAgICAgICAgICBhdWRpb1N5c3RlbS5wbGF5U2Z4KCdzZnhfYm9zc19zbGFtJywgMC41NSwgMS4zNSk7XG4gICAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIGF1ZGlvU3lzdGVtLnBsYXlTZngoJ3NmeF9ncm91bmRfcG91bmQnLCAwLjY1LCAwLjkpO1xuICAgICAgICAgICAgdGhpcy5zcGF3bkJ1cnN0KHQueCwgdC55IC0gMTIsIDB4ZmZjODY0LCAxMCk7XG4gICAgICAgICAgICBpZiAoTWF0aC5hYnModGhpcy5weCAtIHQueCkgPCA0MiAmJiBNYXRoLmFicyh0aGlzLnB5IC0gdC55KSA8IDU1KSB7XG4gICAgICAgICAgICAgIHRoaXMuZGFtYWdlUGxheWVyKDEsIGZhbHNlLCB0LngpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdC5hY3RpdmVIYXphcmRUaW1lciAtPSBkdDtcbiAgICAgICAgaWYgKHQua2luZCA9PT0gJ3Rob3JuJyAmJiBNYXRoLmFicyh0aGlzLnB4IC0gdC54KSA8IDM0ICYmIHRoaXMucHkgPiB0LnkgLSA0OCkge1xuICAgICAgICAgIHRoaXMuZGFtYWdlUGxheWVyKDEsIGZhbHNlLCB0LngpO1xuICAgICAgICB9XG4gICAgICAgIGlmICh0LmFjdGl2ZUhhemFyZFRpbWVyIDw9IDApIHtcbiAgICAgICAgICB0LnRob3JuU3ByaXRlPy5kZXN0cm95KCk7XG4gICAgICAgICAgdC5nZnguZGVzdHJveSgpO1xuICAgICAgICAgIHRoaXMuYm9zc1RlbGVncmFwaHMuc3BsaWNlKGksIDEpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgaWYgKCF0aGlzLmJvc3NBY3RpdmUgfHwgdGhpcy5ib3NzRGVmZWF0ZWQpIHJldHVybjtcblxuICAgIC8vIEZhY2UgcGxheWVyXG4gICAgdGhpcy5ib3NzU3ByaXRlLnNldEZsaXBYKHRoaXMucHggPiB0aGlzLmJvc3NTcHJpdGUueCk7XG4gICAgY29uc3QgcGhhc2UgPSB0aGlzLmJvc3NIcCA8PSAzID8gMyA6IHRoaXMuYm9zc0hwIDw9IDYgPyAyIDogMTtcblxuICAgIGlmICh0aGlzLmJvc3NTdGF0ZSA9PT0gJ3N0dW5uZWQnKSB7XG4gICAgICB0aGlzLmJvc3NTdHVuVGltZXIgLT0gZHQ7XG4gICAgICB0aGlzLmJvc3NTcHJpdGUuc2V0QWxwaGEoMC43OCArIDAuMiAqIE1hdGguc2luKHRoaXMuZWxhcHNlZCAqIDE2KSk7XG4gICAgICBpZiAodGhpcy5ib3NzU3R1blRpbWVyIDw9IDApIHtcbiAgICAgICAgdGhpcy5ib3NzU3ByaXRlLnNldEFscGhhKDEpO1xuICAgICAgICB0aGlzLmJvc3NTdGF0ZSA9ICdpZGxlJztcbiAgICAgICAgdGhpcy5ib3NzVGltZXIgPSAwLjg7XG4gICAgICAgIHRoaXMuYm9zc1Nwcml0ZS5wbGF5KCdib3NzX2lkbGUnLCB0cnVlKTtcbiAgICAgIH1cbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICB0aGlzLmJvc3NUaW1lciAtPSBkdDtcbiAgICBpZiAodGhpcy5ib3NzU3RhdGUgPT09ICdpZGxlJyAmJiB0aGlzLmJvc3NUaW1lciA8PSAwKSB7XG4gICAgICBjb25zdCByb2xsID0gTWF0aC5yYW5kb20oKTtcbiAgICAgIGlmIChyb2xsIDwgMC40OCkge1xuICAgICAgICB0aGlzLmJvc3NTdGF0ZSA9ICd0ZWxlZ3JhcGhfc2xhbSc7XG4gICAgICAgIHRoaXMuYm9zc1RpbWVyID0gMC44NTtcbiAgICAgICAgdGhpcy5ib3NzU3ByaXRlLnBsYXkoJ2Jvc3NfdGVsZWdyYXBoJywgdHJ1ZSk7XG4gICAgICB9IGVsc2UgaWYgKHJvbGwgPCAwLjg0IHx8IHBoYXNlID09PSAxKSB7XG4gICAgICAgIHRoaXMuYm9zc1N0YXRlID0gJ3RlbGVncmFwaF90aG9ybnMnO1xuICAgICAgICB0aGlzLmJvc3NUaW1lciA9IDEuMTtcbiAgICAgICAgdGhpcy5zcGF3bkJvc3NUaG9ybnMocGhhc2UpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdGhpcy5ib3NzU3RhdGUgPSAnZGVicmlzJztcbiAgICAgICAgdGhpcy5ib3NzVGltZXIgPSAxLjI7XG4gICAgICAgIHRoaXMuc3Bhd25Cb3NzRGVicmlzKHBoYXNlKTtcbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKHRoaXMuYm9zc1N0YXRlID09PSAndGVsZWdyYXBoX3NsYW0nICYmIHRoaXMuYm9zc1RpbWVyIDw9IDApIHtcbiAgICAgIHRoaXMuYm9zc1N0YXRlID0gJ3NsYW0nO1xuICAgICAgdGhpcy5ib3NzVGltZXIgPSAwLjc7XG4gICAgICB0aGlzLmJvc3NTcHJpdGUucGxheSgnYm9zc19zbGFtX2hpdCcsIHRydWUpO1xuICAgICAgYXVkaW9TeXN0ZW0ucGxheVNmeCgnc2Z4X2Jvc3Nfc2xhbScpO1xuICAgICAgdGhpcy5jYW1lcmFzLm1haW4uc2hha2UoMjIwLCAwLjAxMSk7XG4gICAgICB0aGlzLnNwYXduQm9zc1Nob2Nrd2F2ZSh0aGlzLmJvc3NTcHJpdGUueCAtIDQwLCBiYS5mbG9vclksIC0xLCAzMTAgKyBwaGFzZSAqIDQwKTtcbiAgICAgIHRoaXMuc3Bhd25Cb3NzU2hvY2t3YXZlKHRoaXMuYm9zc1Nwcml0ZS54ICsgNDAsIGJhLmZsb29yWSwgMSwgMzEwICsgcGhhc2UgKiA0MCk7XG4gICAgfSBlbHNlIGlmICgodGhpcy5ib3NzU3RhdGUgPT09ICdzbGFtJyB8fCB0aGlzLmJvc3NTdGF0ZSA9PT0gJ3RlbGVncmFwaF90aG9ybnMnIHx8IHRoaXMuYm9zc1N0YXRlID09PSAnZGVicmlzJykgJiYgdGhpcy5ib3NzVGltZXIgPD0gMCkge1xuICAgICAgdGhpcy5ib3NzU3RhdGUgPSAnaWRsZSc7XG4gICAgICB0aGlzLmJvc3NUaW1lciA9IE1hdGgubWF4KDAuNzUsIDEuNiAtIHBoYXNlICogMC4yNSk7XG4gICAgICB0aGlzLmJvc3NTcHJpdGUucGxheSgnYm9zc19pZGxlJywgdHJ1ZSk7XG4gICAgfVxuXG4gICAgLy8gQ29udGFjdCBodXJ0IGNoZWNrIGFnYWluc3QgQnJhbWJsZWJhY2sgYm9keVxuICAgIGlmIChcbiAgICAgIE1hdGguYWJzKHRoaXMucHggLSB0aGlzLmJvc3NTcHJpdGUueCkgPCA2MiAmJlxuICAgICAgdGhpcy5weSA+IHRoaXMuYm9zc1Nwcml0ZS55IC0gMTY1XG4gICAgKSB7XG4gICAgICB0aGlzLmRhbWFnZVBsYXllcigxLCBmYWxzZSwgdGhpcy5ib3NzU3ByaXRlLngpO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgc3Bhd25Cb3NzU2hvY2t3YXZlKHg6IG51bWJlciwgeTogbnVtYmVyLCBkaXI6IG51bWJlciwgc3BlZWQ6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IGdmeCA9IHRoaXMuYWRkLmdyYXBoaWNzKCkuc2V0RGVwdGgoMjEpO1xuICAgIHRoaXMuYm9zc1Nob2Nrd2F2ZXMucHVzaCh7IHgsIHksIGRpciwgc3BlZWQsIGxpZmU6IDIuOCwgZ2Z4IH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBzcGF3bkJvc3NUaG9ybnMocGhhc2U6IG51bWJlcik6IHZvaWQge1xuICAgIGlmICghdGhpcy5sZXZlbERlZi5ib3NzQXJlbmEpIHJldHVybjtcbiAgICBjb25zdCBiYSA9IHRoaXMubGV2ZWxEZWYuYm9zc0FyZW5hO1xuICAgIGNvbnN0IGNvdW50ID0gMiArIHBoYXNlO1xuICAgIGZvciAobGV0IGkgPSAwOyBpIDwgY291bnQ7IGkrKykge1xuICAgICAgY29uc3QgdHggPSBpID09PSAwXG4gICAgICAgID8gUGhhc2VyLk1hdGguQ2xhbXAodGhpcy5weCwgYmEubGVmdFdhbGxYICsgNzAsIGJhLnJpZ2h0V2FsbFggLSA3MClcbiAgICAgICAgOiBQaGFzZXIuTWF0aC5CZXR3ZWVuKGJhLmxlZnRXYWxsWCArIDgwLCBiYS5yaWdodFdhbGxYIC0gOTApO1xuICAgICAgdGhpcy5ib3NzVGVsZWdyYXBocy5wdXNoKHtcbiAgICAgICAgeDogdHgsXG4gICAgICAgIHk6IGJhLmZsb29yWSxcbiAgICAgICAgdzogNzYsXG4gICAgICAgIHRpbWVyOiAwLjk1LFxuICAgICAgICBtYXhUaW1lcjogMC45NSxcbiAgICAgICAgYWN0aXZlSGF6YXJkVGltZXI6IDAsXG4gICAgICAgIGtpbmQ6ICd0aG9ybicsXG4gICAgICAgIGdmeDogdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgxNSksXG4gICAgICB9KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHNwYXduQm9zc0RlYnJpcyhwaGFzZTogbnVtYmVyKTogdm9pZCB7XG4gICAgaWYgKCF0aGlzLmxldmVsRGVmLmJvc3NBcmVuYSkgcmV0dXJuO1xuICAgIGNvbnN0IGJhID0gdGhpcy5sZXZlbERlZi5ib3NzQXJlbmE7XG4gICAgY29uc3QgY291bnQgPSAzICsgcGhhc2U7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCBjb3VudDsgaSsrKSB7XG4gICAgICBjb25zdCBkeCA9IFBoYXNlci5NYXRoLkJldHdlZW4oYmEubGVmdFdhbGxYICsgNzAsIGJhLnJpZ2h0V2FsbFggLSA3MCk7XG4gICAgICB0aGlzLmJvc3NUZWxlZ3JhcGhzLnB1c2goe1xuICAgICAgICB4OiBkeCxcbiAgICAgICAgeTogYmEuZmxvb3JZLFxuICAgICAgICB3OiA2NCxcbiAgICAgICAgdGltZXI6IDEuMDUgKyBpICogMC4xNSxcbiAgICAgICAgbWF4VGltZXI6IDEuMDUgKyBpICogMC4xNSxcbiAgICAgICAgYWN0aXZlSGF6YXJkVGltZXI6IDAsXG4gICAgICAgIGtpbmQ6ICdkZWJyaXMnLFxuICAgICAgICBkZWJyaXNZOiAxODAsXG4gICAgICAgIGdmeDogdGhpcy5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aCgxNyksXG4gICAgICB9KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGRhbWFnZUJvc3MoZG1nOiBudW1iZXIpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5ib3NzRGVmZWF0ZWQgfHwgIXRoaXMuYm9zc1Nwcml0ZSkgcmV0dXJuO1xuICAgIHRoaXMuYm9zc0hwID0gTWF0aC5tYXgoMCwgdGhpcy5ib3NzSHAgLSBkbWcpO1xuICAgIHRoaXMuYm9zc0h1cnRGbGFzaCA9IDAuMjI7XG4gICAgdGhpcy5ib3NzU3ByaXRlLnNldFRpbnQoMHhmZmZmZmYpLnNldFRpbnRNb2RlKFBoYXNlci5UaW50TW9kZXMuRklMTCk7XG4gICAgYXVkaW9TeXN0ZW0ucGxheVNmeCgnc2Z4X2dyb3VuZF9wb3VuZCcsIDAuOSwgMS4xNSk7XG4gICAgdGhpcy5zcGF3bkJ1cnN0KHRoaXMuYm9zc1Nwcml0ZS54LCB0aGlzLmJvc3NTcHJpdGUueSAtIDExMCwgMHhmZmU0OTQsIDE4KTtcblxuICAgIGlmICh0aGlzLmJvc3NIcCA8PSAwKSB7XG4gICAgICB0aGlzLmRlZmVhdEJvc3MoKTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIGRlZmVhdEJvc3MoKTogdm9pZCB7XG4gICAgdGhpcy5ib3NzRGVmZWF0ZWQgPSB0cnVlO1xuICAgIHRoaXMuYm9zc1N0YXRlID0gJ2RlZmVhdGVkJztcbiAgICB0aGlzLnNjb3JlICs9IDUwMDtcbiAgICBhdWRpb1N5c3RlbS5wbGF5U2Z4KCdzZnhfdmljdG9yeScpO1xuICAgIHRoaXMuY2FtZXJhcy5tYWluLnNoYWtlKDMyMCwgMC4wMTIpO1xuXG4gICAgLy8gQ2xlYXIgYWN0aXZlIGhhemFyZHNcbiAgICBmb3IgKGNvbnN0IHMgb2YgdGhpcy5ib3NzU2hvY2t3YXZlcykgcy5nZnguZGVzdHJveSgpO1xuICAgIHRoaXMuYm9zc1Nob2Nrd2F2ZXMgPSBbXTtcbiAgICBmb3IgKGNvbnN0IHQgb2YgdGhpcy5ib3NzVGVsZWdyYXBocykge1xuICAgICAgdC50aG9yblNwcml0ZT8uZGVzdHJveSgpO1xuICAgICAgdC5nZnguZGVzdHJveSgpO1xuICAgIH1cbiAgICB0aGlzLmJvc3NUZWxlZ3JhcGhzID0gW107XG5cbiAgICBpZiAodGhpcy5ib3NzU3ByaXRlKSB7XG4gICAgICB0aGlzLnNwYXduQnVyc3QodGhpcy5ib3NzU3ByaXRlLngsIHRoaXMuYm9zc1Nwcml0ZS55IC0gMTIwLCAweDcyZmZmMCwgMzIpO1xuICAgICAgdGhpcy50d2VlbnMuYWRkKHtcbiAgICAgICAgdGFyZ2V0czogdGhpcy5ib3NzU3ByaXRlLFxuICAgICAgICBhbHBoYTogMCxcbiAgICAgICAgeTogdGhpcy5ib3NzU3ByaXRlLnkgKyA0MCxcbiAgICAgICAgZHVyYXRpb246IDExMDAsXG4gICAgICAgIGVhc2U6ICdRdWFkLmVhc2VJbicsXG4gICAgICAgIG9uQ29tcGxldGU6ICgpID0+IHtcbiAgICAgICAgICB0aGlzLmJvc3NTcHJpdGU/LmRlc3Ryb3koKTtcbiAgICAgICAgICB0aGlzLmJvc3NTcHJpdGUgPSBudWxsO1xuICAgICAgICB9LFxuICAgICAgfSk7XG4gICAgfVxuXG4gICAgLy8gU3Bhd24gdGhlIHJhZGlhbnQgRGF3biBDaGltZSBpbiBjZW50ZXIgb2Ygc2hyaW5lIVxuICAgIGNvbnN0IGJhID0gdGhpcy5sZXZlbERlZi5ib3NzQXJlbmEhO1xuICAgIGNvbnN0IGN4ID0gKGJhLmxlZnRXYWxsWCArIGJhLnJpZ2h0V2FsbFgpIC8gMjtcbiAgICBjb25zdCBjeSA9IGJhLmZsb29yWSAtIDEyNTtcbiAgICBjb25zdCBnbG93ID0gdGhpcy5hZGRcbiAgICAgIC5pbWFnZShjeCwgY3ksICdzb2Z0X2dsb3cnKVxuICAgICAgLnNldFNjYWxlKDIuOClcbiAgICAgIC5zZXRUaW50KDB4ZmZlYThhKVxuICAgICAgLnNldEJsZW5kTW9kZShQaGFzZXIuQmxlbmRNb2Rlcy5BREQpXG4gICAgICAuc2V0RGVwdGgoMTYpO1xuICAgIGNvbnN0IHNwID0gdGhpcy5hZGQuaW1hZ2UoY3gsIGN5IC0gMTIwLCAnZGF3bl9jaGltZScpLnNldFNjYWxlKDAuMjgpLnNldERlcHRoKDE4KTtcbiAgICB0aGlzLnR3ZWVucy5hZGQoeyB0YXJnZXRzOiBzcCwgeTogY3ksIGR1cmF0aW9uOiA5NTAsIGVhc2U6ICdCb3VuY2UuZWFzZU91dCcgfSk7XG4gICAgdGhpcy5kYXduQ2hpbWVPYmogPSB7IHg6IGN4LCB5OiBjeSwgc3ByaXRlOiBzcCwgZ2xvdywgY29sbGVjdGVkOiBmYWxzZSB9O1xuICAgIHRoaXMuc2hvd1R1dG9yaWFsQmFubmVyKCdUaGUgRGF3biBDaGltZSBBcHBlYXJzIScsICdBcHByb2FjaCB0aGUgRGF3biBDaGltZSBhbmQgcHJlc3MgRSAob3IgdG91Y2ggaXQpIHRvIHJlc3RvcmUgaGFybW9ueSEnLCA1LjApO1xuICB9XG5cbiAgcHJpdmF0ZSBkYW1hZ2VQbGF5ZXIoYW1vdW50OiBudW1iZXIsIGZyb21QaXQ6IGJvb2xlYW4sIHNvdXJjZVg/OiBudW1iZXIpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5pbnZ1bG5UaW1lciA+IDAgJiYgIWZyb21QaXQpIHJldHVybjtcblxuICAgIHRoaXMubGl2ZXMgPSBNYXRoLm1heCgwLCB0aGlzLmxpdmVzIC0gYW1vdW50KTtcbiAgICBhdWRpb1N5c3RlbS5wbGF5U2Z4KCdzZnhfaHVydCcpO1xuICAgIHRoaXMuY2FtZXJhcy5tYWluLnNoYWtlKDE1MCwgMC4wMDgpO1xuICAgIHRoaXMuZ3JhcHBsZUFuY2hvciA9IG51bGw7XG4gICAgdGhpcy5hdHRhY2hlZFZpbmUgPSBudWxsO1xuICAgIHRoaXMuZ3JvdW5kUG91bmRpbmcgPSBmYWxzZTtcbiAgICB0aGlzLmdsaWRpbmcgPSBmYWxzZTtcblxuICAgIGlmICh0aGlzLmxpdmVzIDw9IDApIHtcbiAgICAgIHRoaXMudHJpZ2dlckdhbWVPdmVyKCk7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgdGhpcy5pbnZ1bG5UaW1lciA9IDEuNDtcbiAgICBpZiAoZnJvbVBpdCkge1xuICAgICAgdGhpcy5weCA9IHRoaXMuY2hlY2twb2ludFBvcy54O1xuICAgICAgdGhpcy5weSA9IHRoaXMuY2hlY2twb2ludFBvcy55IC0gMTY7XG4gICAgICB0aGlzLnB2eCA9IDA7XG4gICAgICB0aGlzLnB2eSA9IDA7XG4gICAgICB0aGlzLnNjYXJmVHJhaWwucmVzZXQodGhpcy5weCwgdGhpcy5weSAtIDQ2KTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy5odXJ0U3R1blRpbWVyID0gMC4yNTtcbiAgICAgIGNvbnN0IGtub2NrRGlyID0gc291cmNlWCAhPT0gdW5kZWZpbmVkID8gTWF0aC5zaWduKHRoaXMucHggLSBzb3VyY2VYKSB8fCAtdGhpcy5mYWNpbmcgOiAtdGhpcy5mYWNpbmc7XG4gICAgICB0aGlzLnB2eCA9IGtub2NrRGlyICogMjQwO1xuICAgICAgdGhpcy5wdnkgPSAtMzQwO1xuICAgIH1cbiAgfVxuXG4gIHByaXZhdGUgdXBkYXRlTW90ZShkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgbGV0IHRhcmdldFggPSB0aGlzLnB4IC0gdGhpcy5mYWNpbmcgKiA0MjtcbiAgICBsZXQgdGFyZ2V0WSA9IHRoaXMucHkgLSA4NCArIE1hdGguc2luKHRoaXMuZWxhcHNlZCAqIDMuNCkgKiA5O1xuXG4gICAgLy8gTW90ZSBzdWJ0bHkgZHJpZnRzIHRvd2FyZCBuZWFyYnkgdW5jb2xsZWN0ZWQgRWNobyBTZWVkcyBvciBleGl0IGdhdGUhXG4gICAgZm9yIChjb25zdCBjIG9mIHRoaXMuY29sbGVjdGlibGVzKSB7XG4gICAgICBpZiAoIWMuY29sbGVjdGVkICYmIGMudHlwZSA9PT0gJ2VjaG9fc2VlZCcpIHtcbiAgICAgICAgY29uc3QgZCA9IFBoYXNlci5NYXRoLkRpc3RhbmNlLkJldHdlZW4odGhpcy5weCwgdGhpcy5weSwgYy54LCBjLnkpO1xuICAgICAgICBpZiAoZCA8IDM0MCkge1xuICAgICAgICAgIHRhcmdldFggPSBQaGFzZXIuTWF0aC5MaW5lYXIodGhpcy5weCwgYy54LCAwLjQyKTtcbiAgICAgICAgICB0YXJnZXRZID0gUGhhc2VyLk1hdGguTGluZWFyKHRoaXMucHkgLSA2MCwgYy55LCAwLjQyKTtcbiAgICAgICAgICBicmVhaztcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIHRoaXMubW90ZVggKz0gKHRhcmdldFggLSB0aGlzLm1vdGVYKSAqIE1hdGgubWluKDEsIGR0ICogNi41KTtcbiAgICB0aGlzLm1vdGVZICs9ICh0YXJnZXRZIC0gdGhpcy5tb3RlWSkgKiBNYXRoLm1pbigxLCBkdCAqIDYuNSk7XG5cbiAgICB0aGlzLm1vdGUuc2V0UG9zaXRpb24odGhpcy5tb3RlWCwgdGhpcy5tb3RlWSk7XG4gICAgdGhpcy5tb3RlLnNldEZsaXBYKHRoaXMucHggPCB0aGlzLm1vdGVYIC0gMTAgPyB0cnVlIDogdGhpcy5weCA+IHRoaXMubW90ZVggKyAxMCA/IGZhbHNlIDogdGhpcy5mYWNpbmcgPCAwKTtcbiAgICB0aGlzLm1vdGVHbG93LnNldFBvc2l0aW9uKHRoaXMubW90ZVgsIHRoaXMubW90ZVkpO1xuICAgIHRoaXMubW90ZUdsb3cuc2V0U2NhbGUoMS4wICsgMC4xNCAqIE1hdGguc2luKHRoaXMuZWxhcHNlZCAqIDQuNSkpO1xuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVDb2xsZWN0aWJsZXNBbmRXb3JsZChkdDogbnVtYmVyKTogdm9pZCB7XG4gICAgLy8gQ29sbGVjdGlibGVzXG4gICAgZm9yIChjb25zdCBjIG9mIHRoaXMuY29sbGVjdGlibGVzKSB7XG4gICAgICBpZiAoYy5jb2xsZWN0ZWQpIGNvbnRpbnVlO1xuICAgICAgYy5waGFzZSArPSBkdCAqIDMuMjtcbiAgICAgIGMueSA9IGMuYmFzZVkgKyBNYXRoLnNpbihjLnBoYXNlKSAqIDY7XG4gICAgICBjLnNwcml0ZS5zZXRQb3NpdGlvbihjLngsIGMueSk7XG4gICAgICBjLmdsb3cuc2V0UG9zaXRpb24oYy54LCBjLnkpO1xuXG4gICAgICBpZiAoUGhhc2VyLk1hdGguRGlzdGFuY2UuQmV0d2Vlbih0aGlzLnB4LCB0aGlzLnB5IC0gMzYsIGMueCwgYy55KSA8IDQyKSB7XG4gICAgICAgIGMuY29sbGVjdGVkID0gdHJ1ZTtcbiAgICAgICAgYy5zcHJpdGUuZGVzdHJveSgpO1xuICAgICAgICBjLmdsb3cuZGVzdHJveSgpO1xuICAgICAgICBpZiAoYy50eXBlID09PSAnZ2xpbW1lcicpIHtcbiAgICAgICAgICB0aGlzLmdsaW1tZXJzICs9IDE7XG4gICAgICAgICAgdGhpcy5zY29yZSArPSAxMDtcbiAgICAgICAgICBhdWRpb1N5c3RlbS5wbGF5U2Z4KCdzZnhfZ2xpbW1lcicsIDAuODUsIDAuOTYgKyAodGhpcy5nbGltbWVycyAlIDUpICogMC4wNSk7XG4gICAgICAgICAgdGhpcy5zcGF3bkJ1cnN0KGMueCwgYy55LCAweGZmZTY4MCwgMTApO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgIHRoaXMuZWNob1NlZWRzICs9IDE7XG4gICAgICAgICAgdGhpcy5zY29yZSArPSAxNTA7XG4gICAgICAgICAgYXVkaW9TeXN0ZW0ucGxheVNmeCgnc2Z4X2VjaG9fc2VlZCcpO1xuICAgICAgICAgIHRoaXMuc3Bhd25CdXJzdChjLngsIGMueSwgMHg2MmZmZjAsIDIyKTtcbiAgICAgICAgICBpZiAoIXRoaXMuc2F2ZURhdGEuZWNob1NlZWRzQ29sbGVjdGVkLmluY2x1ZGVzKGMuaWQpKSB7XG4gICAgICAgICAgICB0aGlzLnNhdmVEYXRhLmVjaG9TZWVkc0NvbGxlY3RlZC5wdXNoKGMuaWQpO1xuICAgICAgICAgICAgcGVyc2lzdFNhdmUodGhpcy5zYXZlRGF0YSkuY2F0Y2goKCkgPT4ge30pO1xuICAgICAgICAgIH1cbiAgICAgICAgICB0aGlzLnNob3dUdXRvcmlhbEJhbm5lcignRWNobyBTZWVkIERpc2NvdmVyZWQhJywgYFNlY3JldCByZXN0b3JlZCAoJHt0aGlzLmVjaG9TZWVkc30vMyBpbiB0aGlzIGNoYXB0ZXIpYCwgMi41KTtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIC8vIEhhemFyZHMgKFRob3JucylcbiAgICBmb3IgKGNvbnN0IGggb2YgdGhpcy5sZXZlbERlZi5oYXphcmRzKSB7XG4gICAgICBpZiAoXG4gICAgICAgIHRoaXMucHggKyAxMiA+IGgueCArIDggJiZcbiAgICAgICAgdGhpcy5weCAtIDEyIDwgaC54ICsgaC53IC0gOCAmJlxuICAgICAgICB0aGlzLnB5ID4gaC55IC0gaC5oICsgOCAmJlxuICAgICAgICB0aGlzLnB5IC0gNTAgPCBoLnlcbiAgICAgICkge1xuICAgICAgICB0aGlzLmRhbWFnZVBsYXllcigxLCBmYWxzZSwgaC54ICsgaC53IC8gMik7XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gQ2hlY2twb2ludHNcbiAgICBmb3IgKGNvbnN0IGNwIG9mIHRoaXMuY2hlY2twb2ludHMpIHtcbiAgICAgIGlmICghY3AubGl0ICYmIFBoYXNlci5NYXRoLkRpc3RhbmNlLkJldHdlZW4odGhpcy5weCwgdGhpcy5weSwgY3AueCwgY3AueSkgPCA2Mikge1xuICAgICAgICBjcC5saXQgPSB0cnVlO1xuICAgICAgICBjcC5zcHJpdGUuc2V0VGV4dHVyZSgnc2hyaW5lX2xpdCcpO1xuICAgICAgICBjcC5nbG93LnNldEFscGhhKDAuNzUpO1xuICAgICAgICB0aGlzLmNoZWNrcG9pbnRQb3MgPSB7IHg6IGNwLngsIHk6IGNwLnkgfTtcbiAgICAgICAgYXVkaW9TeXN0ZW0ucGxheVNmeCgnc2Z4X3NocmluZScpO1xuICAgICAgICB0aGlzLnNwYXduQnVyc3QoY3AueCwgY3AueSAtIDQ1LCAweDVmZmZlOCwgMTYpO1xuICAgICAgfVxuICAgIH1cblxuICAgIC8vIFByZXNzdXJlIHBsYXRlIGNvb2xkb3ducyAmIGdsb3cgcHVsc2VcbiAgICBmb3IgKGNvbnN0IHBsIG9mIHRoaXMucGxhdGVzKSB7XG4gICAgICBpZiAocGwuY29vbGRvd24gPiAwKSB7XG4gICAgICAgIHBsLmNvb2xkb3duIC09IGR0O1xuICAgICAgICBpZiAocGwuY29vbGRvd24gPD0gMCkge1xuICAgICAgICAgIHBsLmdsb3cuc2V0VGludChwbC5ib3NzTm9kZSA/IDB4ZmZkMTY2IDogMHg1MmYyZGYpO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgICBwbC5nbG93LnNldEFscGhhKHBsLmNvb2xkb3duID4gMCA/IDAuMTUgOiAwLjQ1ICsgMC4yNSAqIE1hdGguc2luKHRoaXMuZWxhcHNlZCAqIDQpKTtcbiAgICB9XG5cbiAgICAvLyBTZWNyZXQgY292ZXJzIGZhZGUgb3BlbiB3aGVuIFRhdmkgZW50ZXJzXG4gICAgZm9yIChjb25zdCBzYyBvZiB0aGlzLnNlY3JldENvdmVycykge1xuICAgICAgY29uc3QgaW5zaWRlID1cbiAgICAgICAgdGhpcy5weCA+IHNjLnggLSA0NSAmJlxuICAgICAgICB0aGlzLnB4IDwgc2MueCArIHNjLncgKyA0NSAmJlxuICAgICAgICB0aGlzLnB5ID4gc2MueSAtIDIwICYmXG4gICAgICAgIHRoaXMucHkgPCBzYy55ICsgc2MuaCArIDQwO1xuICAgICAgY29uc3QgdGFyZ2V0QWxwaGEgPSBpbnNpZGUgPyAwLjEyIDogMC44ODtcbiAgICAgIHNjLnJlY3QuYWxwaGEgPSBQaGFzZXIuTWF0aC5MaW5lYXIoc2MucmVjdC5hbHBoYSwgdGFyZ2V0QWxwaGEsIE1hdGgubWluKDEsIGR0ICogOCkpO1xuICAgICAgc2MubGFiZWwuYWxwaGEgPSBQaGFzZXIuTWF0aC5MaW5lYXIoc2MubGFiZWwuYWxwaGEsIGluc2lkZSA/IDAgOiAwLjUsIE1hdGgubWluKDEsIGR0ICogOCkpO1xuICAgIH1cblxuICAgIC8vIFJlYWN0aXZlIEZsb3dlcnNcbiAgICBmb3IgKGNvbnN0IGZsIG9mIHRoaXMuZmxvd2Vycykge1xuICAgICAgaWYgKE1hdGguYWJzKHRoaXMucHggLSBmbC54KSA8IDM0ICYmIE1hdGguYWJzKHRoaXMucHkgLSBmbC55KSA8IDQyICYmIE1hdGguYWJzKHRoaXMucHZ4KSA+IDQwKSB7XG4gICAgICAgIGZsLnN3YXlWZWwgKz0gTWF0aC5zaWduKHRoaXMucHZ4KSAqIDAuMjU7XG4gICAgICB9XG4gICAgICBmbC5zd2F5VmVsICs9ICgtZmwuc3dheUFuZ2xlICogMjIgLSBmbC5zd2F5VmVsICogNSkgKiBkdDtcbiAgICAgIGZsLnN3YXlBbmdsZSA9IFBoYXNlci5NYXRoLkNsYW1wKGZsLnN3YXlBbmdsZSArIGZsLnN3YXlWZWwgKiBkdCAqIDgsIC0wLjM1LCAwLjM1KTtcbiAgICAgIGZsLnNwcml0ZS5zZXRSb3RhdGlvbihmbC5zd2F5QW5nbGUpO1xuICAgIH1cblxuICAgIC8vIENvbnRleHR1YWwgVHV0b3JpYWxzXG4gICAgZm9yIChjb25zdCB0dXQgb2YgdGhpcy5sZXZlbERlZi50dXRvcmlhbHMpIHtcbiAgICAgIGlmICghdGhpcy5zaG93blR1dG9yaWFscy5oYXModHV0LmlkKSAmJiBNYXRoLmFicyh0aGlzLnB4IC0gdHV0LngpIDwgMTIwKSB7XG4gICAgICAgIHRoaXMuc2hvd25UdXRvcmlhbHMuYWRkKHR1dC5pZCk7XG4gICAgICAgIHRoaXMuc2hvd1R1dG9yaWFsQmFubmVyKHR1dC50aXRsZSwgdHV0LmJvZHksIDQuNCk7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVJbnRlcmFjdGlvbnMoaW50ZXJhY3RKdXN0OiBib29sZWFuKTogdm9pZCB7XG4gICAgbGV0IHByb21wdFRleHQgPSAnJztcbiAgICBsZXQgcHJvbXB0WCA9IDA7XG4gICAgbGV0IHByb21wdFkgPSAwO1xuXG4gICAgLy8gRXhpdCBHYXRlIChMZXZlbHMgMSAmIDIpXG4gICAgaWYgKHRoaXMuZXhpdEdhdGVTcHJpdGUpIHtcbiAgICAgIGNvbnN0IGQgPSBQaGFzZXIuTWF0aC5EaXN0YW5jZS5CZXR3ZWVuKHRoaXMucHgsIHRoaXMucHkgLSAzMCwgdGhpcy5leGl0R2F0ZVNwcml0ZS54LCB0aGlzLmV4aXRHYXRlU3ByaXRlLnkpO1xuICAgICAgaWYgKGQgPCA4NSkge1xuICAgICAgICBwcm9tcHRUZXh0ID0gYFtFXSAke3RoaXMubGV2ZWxEZWYuZXhpdEdhdGUhLmxhYmVsfWA7XG4gICAgICAgIHByb21wdFggPSB0aGlzLmV4aXRHYXRlU3ByaXRlLng7XG4gICAgICAgIHByb21wdFkgPSB0aGlzLmV4aXRHYXRlU3ByaXRlLnkgLSA5NTtcbiAgICAgICAgaWYgKGludGVyYWN0SnVzdCkge1xuICAgICAgICAgIHRoaXMuYWR2YW5jZVRvTmV4dExldmVsKCk7XG4gICAgICAgICAgcmV0dXJuO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgfVxuXG4gICAgLy8gRGF3biBDaGltZSBWaWN0b3J5IChMZXZlbCAzKVxuICAgIGlmICh0aGlzLmRhd25DaGltZU9iaiAmJiAhdGhpcy5kYXduQ2hpbWVPYmouY29sbGVjdGVkKSB7XG4gICAgICBjb25zdCBkYyA9IHRoaXMuZGF3bkNoaW1lT2JqO1xuICAgICAgZGMuc3ByaXRlLnkgPSBkYy55ICsgTWF0aC5zaW4odGhpcy5lbGFwc2VkICogMi41KSAqIDg7XG4gICAgICBkYy5nbG93LnNldFBvc2l0aW9uKGRjLngsIGRjLnNwcml0ZS55KTtcbiAgICAgIGNvbnN0IGQgPSBQaGFzZXIuTWF0aC5EaXN0YW5jZS5CZXR3ZWVuKHRoaXMucHgsIHRoaXMucHkgLSAzMCwgZGMueCwgZGMueSk7XG4gICAgICBpZiAoZCA8IDYyKSB7XG4gICAgICAgIGRjLmNvbGxlY3RlZCA9IHRydWU7XG4gICAgICAgIHRoaXMudHJpZ2dlclZpY3RvcnkoKTtcbiAgICAgICAgcmV0dXJuO1xuICAgICAgfSBlbHNlIGlmIChkIDwgMTMwKSB7XG4gICAgICAgIHByb21wdFRleHQgPSAnW0VdIFJpbmcgdGhlIERhd24gQ2hpbWUnO1xuICAgICAgICBwcm9tcHRYID0gZGMueDtcbiAgICAgICAgcHJvbXB0WSA9IGRjLnkgLSA3NTtcbiAgICAgICAgaWYgKGludGVyYWN0SnVzdCkge1xuICAgICAgICAgIGRjLmNvbGxlY3RlZCA9IHRydWU7XG4gICAgICAgICAgdGhpcy50cmlnZ2VyVmljdG9yeSgpO1xuICAgICAgICAgIHJldHVybjtcbiAgICAgICAgfVxuICAgICAgfVxuICAgIH1cblxuICAgIC8vIEVjaG8gQW5jaG9yIGhpbnRcbiAgICBpZiAoIXByb21wdFRleHQgJiYgIXRoaXMuZ3JhcHBsZUFuY2hvcikge1xuICAgICAgZm9yIChjb25zdCBhIG9mIHRoaXMuYW5jaG9ycykge1xuICAgICAgICBpZiAoYS5raW5kID09PSAncHVsbCcgJiYgYS5hY3RpdmF0ZWQpIGNvbnRpbnVlO1xuICAgICAgICBpZiAoUGhhc2VyLk1hdGguRGlzdGFuY2UuQmV0d2Vlbih0aGlzLnB4LCB0aGlzLnB5IC0gNDAsIGEueCwgYS55KSA8IDIzMCkge1xuICAgICAgICAgIHByb21wdFRleHQgPSBhLmtpbmQgPT09ICdwdWxsJyA/ICdbS10gUHVsbCBNZWNoYW5pc20nIDogJ1tLXSBFY2hvIFRocmVhZCc7XG4gICAgICAgICAgcHJvbXB0WCA9IGEueDtcbiAgICAgICAgICBwcm9tcHRZID0gYS55IC0gNDY7XG4gICAgICAgICAgYnJlYWs7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICBpZiAocHJvbXB0VGV4dCkge1xuICAgICAgdGhpcy5pbnRlcmFjdFByb21wdC5zZXRUZXh0KHByb21wdFRleHQpLnNldFBvc2l0aW9uKHByb21wdFgsIHByb21wdFkpLnNldFZpc2libGUodHJ1ZSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIHRoaXMuaW50ZXJhY3RQcm9tcHQuc2V0VmlzaWJsZShmYWxzZSk7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSBhZHZhbmNlVG9OZXh0TGV2ZWwoKTogdm9pZCB7XG4gICAgY29uc3QgbmV4dExldmVsID0gKHRoaXMubGV2ZWxJZCArIDEpIGFzIExldmVsSWQ7XG4gICAgYXVkaW9TeXN0ZW0ucGxheVNmeCgnc2Z4X3NocmluZScpO1xuICAgIHRoaXMuc2F2ZURhdGEudW5sb2NrZWRMZXZlbCA9IE1hdGgubWF4KHRoaXMuc2F2ZURhdGEudW5sb2NrZWRMZXZlbCwgbmV4dExldmVsKSBhcyBMZXZlbElkO1xuICAgIHRoaXMuc2F2ZURhdGEuY3VycmVudExldmVsID0gbmV4dExldmVsO1xuICAgIHRoaXMuc2F2ZURhdGEudG90YWxHbGltbWVycyArPSB0aGlzLmdsaW1tZXJzO1xuICAgIHBlcnNpc3RTYXZlKHRoaXMuc2F2ZURhdGEpLmNhdGNoKCgpID0+IHt9KTtcbiAgICB0aGlzLnNjZW5lLnJlc3RhcnQoeyBsZXZlbElkOiBuZXh0TGV2ZWwsIHNhdmVEYXRhOiB0aGlzLnNhdmVEYXRhLCBjYXJyeUdsaW1tZXJzOiB0aGlzLmdsaW1tZXJzIH0pO1xuICB9XG5cbiAgcHJpdmF0ZSBzeW5jVGF2aVZpc3VhbHMoZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIHRoaXMudGF2aS5zZXRQb3NpdGlvbih0aGlzLnB4LCB0aGlzLnB5KTtcbiAgICB0aGlzLnRhdmkuc2V0RmxpcFgodGhpcy5mYWNpbmcgPCAwKTtcblxuICAgIC8vIEludnVsbmVyYWJpbGl0eSBibGlua1xuICAgIGlmICh0aGlzLmludnVsblRpbWVyID4gMCkge1xuICAgICAgdGhpcy50YXZpLnNldEFscGhhKE1hdGguZmxvb3IodGhpcy5lbGFwc2VkICogMTYpICUgMiA9PT0gMCA/IDAuNDUgOiAxKTtcbiAgICB9IGVsc2Uge1xuICAgICAgdGhpcy50YXZpLnNldEFscGhhKDEpO1xuICAgIH1cblxuICAgIC8vIERhbWFnZSB0aW50IGZsYXNoXG4gICAgaWYgKHRoaXMuaHVydFN0dW5UaW1lciA+IDApIHtcbiAgICAgIHRoaXMudGF2aS5zZXRUaW50KDB4ZmY2YjdhKS5zZXRUaW50TW9kZShQaGFzZXIuVGludE1vZGVzLkZJTEwpO1xuICAgIH0gZWxzZSB7XG4gICAgICB0aGlzLnRhdmkuY2xlYXJUaW50KCkuc2V0VGludE1vZGUoUGhhc2VyLlRpbnRNb2Rlcy5NVUxUSVBMWSk7XG4gICAgfVxuXG4gICAgLy8gU2NhcmYgcmliYm9uIGFuY2hvcmVkIG5lYXIgVGF2aSdzIHNob3VsZGVyc1xuICAgIHRoaXMuc2NhcmZUcmFpbC51cGRhdGUoXG4gICAgICBkdCxcbiAgICAgIHRoaXMucHggLSB0aGlzLmZhY2luZyAqIDgsXG4gICAgICB0aGlzLnB5IC0gNTYsXG4gICAgICB0aGlzLmZhY2luZyxcbiAgICAgIHRoaXMucHZ4LFxuICAgICAgdGhpcy5wdnksXG4gICAgICB0aGlzLmdsaWRpbmcsXG4gICAgICB0aGlzLmdyb3VuZFBvdW5kaW5nXG4gICAgKTtcblxuICAgIC8vIE1hZ2ljYWwgU3RyaWtlIENyZXNjZW50IEFyYyBWRlhcbiAgICB0aGlzLmF0dGFja1NsYXNoR2Z4LmNsZWFyKCk7XG4gICAgaWYgKHRoaXMuYXR0YWNrVGltZXIgPiAwKSB7XG4gICAgICBjb25zdCBwcm9ncmVzcyA9IDEgLSB0aGlzLmF0dGFja1RpbWVyIC8gMC4zNDtcbiAgICAgIGNvbnN0IHN4ID0gdGhpcy5weCArIHRoaXMuZmFjaW5nICogMjY7XG4gICAgICBjb25zdCBzeSA9IHRoaXMucHkgLSA0MjtcbiAgICAgIHRoaXMuYXR0YWNrU2xhc2hHZngubGluZVN0eWxlKDcsIDB4NWRmN2U0LCAoMSAtIHByb2dyZXNzKSAqIDAuOSk7XG4gICAgICB0aGlzLmF0dGFja1NsYXNoR2Z4LmJlZ2luUGF0aCgpO1xuICAgICAgY29uc3Qgc3RhcnRBID0gdGhpcy5mYWNpbmcgPiAwID8gLTEuMSA6IE1hdGguUEkgLSAxLjE7XG4gICAgICBjb25zdCBlbmRBID0gdGhpcy5mYWNpbmcgPiAwID8gMS4xIDogTWF0aC5QSSArIDEuMTtcbiAgICAgIHRoaXMuYXR0YWNrU2xhc2hHZnguYXJjKHN4LCBzeSwgNDggKyBwcm9ncmVzcyAqIDE0LCBzdGFydEEsIGVuZEEsIGZhbHNlKTtcbiAgICAgIHRoaXMuYXR0YWNrU2xhc2hHZnguc3Ryb2tlUGF0aCgpO1xuICAgICAgdGhpcy5hdHRhY2tTbGFzaEdmeC5saW5lU3R5bGUoMywgMHhmZmU4OTEsICgxIC0gcHJvZ3Jlc3MpICogMC45NSk7XG4gICAgICB0aGlzLmF0dGFja1NsYXNoR2Z4LmJlZ2luUGF0aCgpO1xuICAgICAgdGhpcy5hdHRhY2tTbGFzaEdmeC5hcmMoc3gsIHN5LCA0MCArIHByb2dyZXNzICogMTIsIHN0YXJ0QSwgZW5kQSwgZmFsc2UpO1xuICAgICAgdGhpcy5hdHRhY2tTbGFzaEdmeC5zdHJva2VQYXRoKCk7XG4gICAgfVxuXG4gICAgLy8gU3RhdGUtYWNjdXJhdGUgc3ByaXRlIC8gYW5pbWF0aW9uIHNlbGVjdGlvbiB3aXRoIDE6MSBzY2FsZSBtYXRjaGluZ1xuICAgIGNvbnN0IGJhc2VTY2FsZSA9IDAuNjQ7XG4gICAgaWYgKHRoaXMuZ2xpZGluZykge1xuICAgICAgaWYgKHRoaXMuY3VycmVudEFuaW0gIT09ICdnbGlkZScpIHtcbiAgICAgICAgdGhpcy50YXZpLnN0b3AoKTtcbiAgICAgICAgdGhpcy50YXZpLnNldFRleHR1cmUoJ3RhdmlfZ2xpZGUnKTtcbiAgICAgICAgdGhpcy50YXZpLnNldFNjYWxlKDAuMzIpO1xuICAgICAgICB0aGlzLmN1cnJlbnRBbmltID0gJ2dsaWRlJztcbiAgICAgIH1cbiAgICAgIHJldHVybjtcbiAgICB9XG5cbiAgICBpZiAodGhpcy5hdHRhY2tUaW1lciA+IDApIHtcbiAgICAgIGlmICh0aGlzLmN1cnJlbnRBbmltICE9PSAndGF2aV9hdHRhY2snKSB7XG4gICAgICAgIHRoaXMudGF2aS5zZXRTY2FsZShiYXNlU2NhbGUpO1xuICAgICAgICB0aGlzLnRhdmkucGxheSgndGF2aV9hdHRhY2snKTtcbiAgICAgICAgdGhpcy5jdXJyZW50QW5pbSA9ICd0YXZpX2F0dGFjayc7XG4gICAgICB9XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKCF0aGlzLmdyb3VuZGVkICYmIHRoaXMuZ3JvdW5kZWRGcmFtZXMgPT09IDAgJiYgIXRoaXMuYXR0YWNoZWRWaW5lICYmICF0aGlzLmdyYXBwbGVBbmNob3IpIHtcbiAgICAgIGlmICh0aGlzLnB2eSA8IC00MCkge1xuICAgICAgICBpZiAodGhpcy5jdXJyZW50QW5pbSAhPT0gJ3RhdmlfdGFrZW9mZicpIHtcbiAgICAgICAgICB0aGlzLnRhdmkuc2V0U2NhbGUoYmFzZVNjYWxlKTtcbiAgICAgICAgICB0aGlzLnRhdmkucGxheSgndGF2aV90YWtlb2ZmJyk7XG4gICAgICAgICAgdGhpcy5jdXJyZW50QW5pbSA9ICd0YXZpX3Rha2VvZmYnO1xuICAgICAgICB9XG4gICAgICB9IGVsc2Uge1xuICAgICAgICBpZiAodGhpcy5jdXJyZW50QW5pbSAhPT0gJ3RhdmlfZmFsbCcpIHtcbiAgICAgICAgICB0aGlzLnRhdmkuc2V0U2NhbGUoYmFzZVNjYWxlKTtcbiAgICAgICAgICB0aGlzLnRhdmkucGxheSgndGF2aV9mYWxsJyk7XG4gICAgICAgICAgdGhpcy5jdXJyZW50QW5pbSA9ICd0YXZpX2ZhbGwnO1xuICAgICAgICB9XG4gICAgICB9XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgaWYgKE1hdGguYWJzKHRoaXMucHZ4KSA+IDI4KSB7XG4gICAgICBpZiAodGhpcy5jdXJyZW50QW5pbSAhPT0gJ3RhdmlfcnVuJykge1xuICAgICAgICB0aGlzLnRhdmkuc2V0U2NhbGUoYmFzZVNjYWxlKTtcbiAgICAgICAgdGhpcy50YXZpLnBsYXkoJ3RhdmlfcnVuJyk7XG4gICAgICAgIHRoaXMuY3VycmVudEFuaW0gPSAndGF2aV9ydW4nO1xuICAgICAgfVxuICAgICAgdGhpcy50YXZpLmFuaW1zLnRpbWVTY2FsZSA9IFBoYXNlci5NYXRoLkNsYW1wKE1hdGguYWJzKHRoaXMucHZ4KSAvIDI4MCwgMC42NSwgMS40NSk7XG4gICAgfSBlbHNlIHtcbiAgICAgIGlmICh0aGlzLmN1cnJlbnRBbmltICE9PSAndGF2aV9pZGxlJykge1xuICAgICAgICB0aGlzLnRhdmkuc2V0U2NhbGUoYmFzZVNjYWxlICogMC44NCk7XG4gICAgICAgIHRoaXMudGF2aS5wbGF5KCd0YXZpX2lkbGUnKTtcbiAgICAgICAgdGhpcy5jdXJyZW50QW5pbSA9ICd0YXZpX2lkbGUnO1xuICAgICAgfVxuICAgICAgdGhpcy50YXZpLmFuaW1zLnRpbWVTY2FsZSA9IDE7XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVBdG1vc3BoZXJlKGR0OiBudW1iZXIpOiB2b2lkIHtcbiAgICAvLyBQYXJhbGxheCBzY3JvbGxpbmdcbiAgICB0aGlzLnNreUxheWVyLnRpbGVQb3NpdGlvblggPSB0aGlzLmNhbWVyYXMubWFpbi5zY3JvbGxYICogMC4xNjtcbiAgICB0aGlzLm1pZExheWVyLnRpbGVQb3NpdGlvblggPSB0aGlzLmNhbWVyYXMubWFpbi5zY3JvbGxYICogMC40NDtcblxuICAgIC8vIEFuaW1hdGVkIHBhaW50ZXJseSB3YXRlcmZhbGxzXG4gICAgZm9yIChjb25zdCBnZnggb2YgdGhpcy53YXRlcmZhbGxHcmFwaGljcykge1xuICAgICAgY29uc3Qgd2YgPSBnZnguZ2V0RGF0YSgnd2YnKSBhcyB7IHg6IG51bWJlcjsgeTogbnVtYmVyOyB3OiBudW1iZXI7IGg6IG51bWJlciB9O1xuICAgICAgZ2Z4LmNsZWFyKCk7XG4gICAgICBjb25zdCBjeCA9IHdmLnggKyB3Zi53IC8gMjtcbiAgICAgIGdmeC5maWxsU3R5bGUoMHg0ZmQ1ZWIsIDAuMTApO1xuICAgICAgZ2Z4LmZpbGxSb3VuZGVkUmVjdCh3Zi54ICsgOCwgd2YueSwgd2YudyAtIDE2LCB3Zi5oLCAzMik7XG4gICAgICBnZnguZmlsbFN0eWxlKDB4N2ZmMGZmLCAwLjE0KTtcbiAgICAgIGdmeC5maWxsUm91bmRlZFJlY3Qod2YueCArIHdmLncgKiAwLjIsIHdmLnksIHdmLncgKiAwLjYsIHdmLmgsIDI0KTtcbiAgICAgIGdmeC5maWxsU3R5bGUoMHhiY2ZiZmYsIDAuMTQpO1xuICAgICAgZ2Z4LmZpbGxSb3VuZGVkUmVjdCh3Zi54ICsgd2YudyAqIDAuMzQsIHdmLnksIHdmLncgKiAwLjMyLCB3Zi5oLCAxNik7XG5cbiAgICAgIGNvbnN0IG9mZnNldCA9ICh0aGlzLmVsYXBzZWQgKiAyMTApICUgOTA7XG4gICAgICBmb3IgKGxldCBzID0gMDsgcyA8IDU7IHMrKykge1xuICAgICAgICBjb25zdCByaWJib25YID0gd2YueCArIHdmLncgKiAoMC4yICsgcyAqIDAuMTUpO1xuICAgICAgICBnZngubGluZVN0eWxlKHMgPT09IDIgPyA2IDogMy41LCAweGUyZmZmZiwgcyA9PT0gMiA/IDAuNDIgOiAwLjI4KTtcbiAgICAgICAgZ2Z4LmJlZ2luUGF0aCgpO1xuICAgICAgICBmb3IgKGxldCB5eSA9IHdmLnk7IHl5IDw9IHdmLnkgKyB3Zi5oOyB5eSArPSAyNikge1xuICAgICAgICAgIGNvbnN0IHdhdmUgPSBNYXRoLnNpbigoeXkgLSBvZmZzZXQpICogMC4wNDUgKyBzICogMS4zKSAqIDU7XG4gICAgICAgICAgaWYgKHl5ID09PSB3Zi55KSBnZngubW92ZVRvKHJpYmJvblggKyB3YXZlLCB5eSk7XG4gICAgICAgICAgZWxzZSBnZngubGluZVRvKHJpYmJvblggKyB3YXZlLCB5eSk7XG4gICAgICAgIH1cbiAgICAgICAgZ2Z4LnN0cm9rZVBhdGgoKTtcbiAgICAgIH1cbiAgICAgIGdmeC5maWxsU3R5bGUoMHhjNGZiZmYsIDAuMjQgKyAwLjA4ICogTWF0aC5zaW4odGhpcy5lbGFwc2VkICogNC41KSk7XG4gICAgICBnZnguZmlsbEVsbGlwc2UoY3gsIHdmLnkgKyB3Zi5oIC0gMjQsIHdmLncgKiAxLjQsIDU0KTtcbiAgICAgIGdmeC5maWxsU3R5bGUoMHhmZmZmZmYsIDAuMTYpO1xuICAgICAgZ2Z4LmZpbGxFbGxpcHNlKGN4LCB3Zi55ICsgd2YuaCAtIDE4LCB3Zi53ICogMC44NSwgMzApO1xuICAgIH1cblxuICAgIC8vIEZsb2F0aW5nIHBhcnRpY2xlc1xuICAgIGZvciAoY29uc3QgcHQgb2YgdGhpcy5wYXJ0aWNsZXMpIHtcbiAgICAgIHB0LmltZy54ICs9IChwdC52eCArIE1hdGguc2luKHRoaXMuZWxhcHNlZCAqIDEuOCArIHB0LnBoYXNlKSAqIDgpICogZHQ7XG4gICAgICBwdC5pbWcueSArPSBwdC52eSAqIGR0O1xuICAgICAgcHQuaW1nLnNldEFscGhhKDAuMzUgKyAwLjQ1ICogKDAuNSArIDAuNSAqIE1hdGguc2luKHRoaXMuZWxhcHNlZCAqIDIuOCArIHB0LnBoYXNlKSkpO1xuICAgICAgaWYgKHB0LmltZy55IDwgMzApIHtcbiAgICAgICAgcHQuaW1nLnkgPSB0aGlzLmxldmVsRGVmLndvcmxkSGVpZ2h0IC0gNDA7XG4gICAgICB9XG4gICAgfVxuICB9XG5cbiAgcHJpdmF0ZSB1cGRhdGVDYW1lcmEoZHQ6IG51bWJlcik6IHZvaWQge1xuICAgIGNvbnN0IHsgd2lkdGgsIGhlaWdodCB9ID0gdGhpcy5zY2FsZTtcbiAgICBsZXQgdGFyZ2V0WCA9IHRoaXMucHggKyB0aGlzLmZhY2luZyAqIDk1IC0gd2lkdGggKiAwLjQ0O1xuICAgIGxldCB0YXJnZXRZID0gdGhpcy5weSAtIGhlaWdodCAqIDAuNjtcblxuICAgIGlmICh0aGlzLmJvc3NBY3RpdmUgJiYgIXRoaXMuYm9zc0RlZmVhdGVkICYmIHRoaXMubGV2ZWxEZWYuYm9zc0FyZW5hKSB7XG4gICAgICBjb25zdCBiYSA9IHRoaXMubGV2ZWxEZWYuYm9zc0FyZW5hO1xuICAgICAgdGFyZ2V0WCA9IChiYS5sZWZ0V2FsbFggKyBiYS5yaWdodFdhbGxYKSAvIDIgLSB3aWR0aCAvIDI7XG4gICAgICB0YXJnZXRZID0gYmEuZmxvb3JZIC0gaGVpZ2h0ICsgMTEwO1xuICAgIH1cblxuICAgIHRhcmdldFggPSBQaGFzZXIuTWF0aC5DbGFtcCh0YXJnZXRYLCAwLCBNYXRoLm1heCgwLCB0aGlzLmxldmVsRGVmLndvcmxkV2lkdGggLSB3aWR0aCkpO1xuICAgIHRhcmdldFkgPSBQaGFzZXIuTWF0aC5DbGFtcCh0YXJnZXRZLCAwLCBNYXRoLm1heCgwLCB0aGlzLmxldmVsRGVmLndvcmxkSGVpZ2h0IC0gaGVpZ2h0KSk7XG5cbiAgICB0aGlzLmNhbVggPSBQaGFzZXIuTWF0aC5MaW5lYXIodGhpcy5jYW1YLCB0YXJnZXRYLCBNYXRoLm1pbigxLCBkdCAqIDYuNSkpO1xuICAgIHRoaXMuY2FtWSA9IFBoYXNlci5NYXRoLkxpbmVhcih0aGlzLmNhbVksIHRhcmdldFksIE1hdGgubWluKDEsIGR0ICogNS4yKSk7XG4gICAgdGhpcy5jYW1lcmFzLm1haW4uc2Nyb2xsWCA9IHRoaXMuY2FtWDtcbiAgICB0aGlzLmNhbWVyYXMubWFpbi5zY3JvbGxZID0gdGhpcy5jYW1ZO1xuICB9XG5cbiAgcHJpdmF0ZSBzcGF3bkJ1cnN0KHg6IG51bWJlciwgeTogbnVtYmVyLCB0aW50OiBudW1iZXIsIGNvdW50OiBudW1iZXIpOiB2b2lkIHtcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IGNvdW50OyBpKyspIHtcbiAgICAgIGNvbnN0IGFuZyA9IFBoYXNlci5NYXRoLkZsb2F0QmV0d2VlbigwLCBNYXRoLlBJICogMik7XG4gICAgICBjb25zdCBzcGQgPSBQaGFzZXIuTWF0aC5GbG9hdEJldHdlZW4oNTAsIDIxMCk7XG4gICAgICBjb25zdCBkb3QgPSB0aGlzLmFkZFxuICAgICAgICAuaW1hZ2UoeCwgeSwgJ3NwYXJrX2RvdCcpXG4gICAgICAgIC5zZXRUaW50KHRpbnQpXG4gICAgICAgIC5zZXRTY2FsZShQaGFzZXIuTWF0aC5GbG9hdEJldHdlZW4oMC42LCAxLjMpKVxuICAgICAgICAuc2V0QmxlbmRNb2RlKFBoYXNlci5CbGVuZE1vZGVzLkFERClcbiAgICAgICAgLnNldERlcHRoKDI2KTtcbiAgICAgIHRoaXMudHdlZW5zLmFkZCh7XG4gICAgICAgIHRhcmdldHM6IGRvdCxcbiAgICAgICAgeDogeCArIE1hdGguY29zKGFuZykgKiBzcGQgKiAwLjQ1LFxuICAgICAgICB5OiB5ICsgTWF0aC5zaW4oYW5nKSAqIHNwZCAqIDAuNDUsXG4gICAgICAgIGFscGhhOiAwLFxuICAgICAgICBzY2FsZTogMC4xLFxuICAgICAgICBkdXJhdGlvbjogUGhhc2VyLk1hdGguQmV0d2VlbigyNjAsIDQ2MCksXG4gICAgICAgIG9uQ29tcGxldGU6ICgpID0+IGRvdC5kZXN0cm95KCksXG4gICAgICB9KTtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHBhdXNlR2FtZSgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zY3JlZW5TdGF0ZSAhPT0gJ3BsYXlpbmcnKSByZXR1cm47XG4gICAgdGhpcy5zY3JlZW5TdGF0ZSA9ICdwYXVzZWQnO1xuICAgIHNldFRvdWNoQ29udHJvbHMoJ25vbmUnKTtcbiAgICB0aGlzLnNob3dNZW51T3ZlcmxheSgnUGF1c2VkJywgJ1Rha2UgYSBicmVhdGggYmVuZWF0aCB0aGUgY2Fub3B5JywgW1xuICAgICAgeyBsYWJlbDogJ1Jlc3VtZScsIHByaW1hcnk6IHRydWUsIGFjdGlvbjogKCkgPT4gdGhpcy5yZXN1bWVHYW1lKCkgfSxcbiAgICAgIHsgbGFiZWw6ICdSZXN0YXJ0IExldmVsJywgYWN0aW9uOiAoKSA9PiB0aGlzLnNjZW5lLnJlc3RhcnQoeyBsZXZlbElkOiB0aGlzLmxldmVsSWQsIHNhdmVEYXRhOiB0aGlzLnNhdmVEYXRhIH0pIH0sXG4gICAgICB7IGxhYmVsOiAnVG9nZ2xlIE11dGUnLCBhY3Rpb246ICgpID0+IHtcbiAgICAgICAgY29uc3QgcyA9IGF1ZGlvU3lzdGVtLnRvZ2dsZU11dGUoKTtcbiAgICAgICAgdGhpcy5zYXZlRGF0YS5hdWRpbyA9IHM7XG4gICAgICAgIHRoaXMubXV0ZUJ0blRleHQuc2V0VGV4dChzLm11dGVkID8gJ09mZicgOiAnU25kJyk7XG4gICAgICAgIHRoaXMuY2xlYXJPdmVybGF5KCk7XG4gICAgICAgIHRoaXMuc2NyZWVuU3RhdGUgPSAncGxheWluZyc7XG4gICAgICAgIHRoaXMucGF1c2VHYW1lKCk7XG4gICAgICB9IH0sXG4gICAgICB7IGxhYmVsOiAnUmV0dXJuIHRvIFRpdGxlJywgYWN0aW9uOiAoKSA9PiB0aGlzLnNjZW5lLnN0YXJ0KCdUaXRsZVNjZW5lJykgfSxcbiAgICBdKTtcbiAgfVxuXG4gIHByaXZhdGUgcmVzdW1lR2FtZSgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5zY3JlZW5TdGF0ZSAhPT0gJ3BhdXNlZCcpIHJldHVybjtcbiAgICB0aGlzLmNsZWFyT3ZlcmxheSgpO1xuICAgIHRoaXMuc2NyZWVuU3RhdGUgPSAncGxheWluZyc7XG4gICAgc2V0VG91Y2hDb250cm9scygnZ2FtZXBsYXknKTtcbiAgfVxuXG4gIHByaXZhdGUgdHJpZ2dlckdhbWVPdmVyKCk6IHZvaWQge1xuICAgIHRoaXMuc2NyZWVuU3RhdGUgPSAnZ2FtZW92ZXInO1xuICAgIHNldFRvdWNoQ29udHJvbHMoJ25vbmUnKTtcbiAgICB0aGlzLnNob3dNZW51T3ZlcmxheSgnVGhlIEh1c2ggUHJldmFpbHMnLCAnVGF2aSBmZWxsIGJlZm9yZSB0aGUgRGF3biBDaGltZSBjb3VsZCByaW5nJywgW1xuICAgICAgeyBsYWJlbDogJ1JldHJ5IENoZWNrcG9pbnQnLCBwcmltYXJ5OiB0cnVlLCBhY3Rpb246ICgpID0+IHtcbiAgICAgICAgdGhpcy5jbGVhck92ZXJsYXkoKTtcbiAgICAgICAgdGhpcy5saXZlcyA9IHRoaXMubWF4TGl2ZXM7XG4gICAgICAgIHRoaXMucHggPSB0aGlzLmNoZWNrcG9pbnRQb3MueDtcbiAgICAgICAgdGhpcy5weSA9IHRoaXMuY2hlY2twb2ludFBvcy55IC0gMjA7XG4gICAgICAgIHRoaXMucHZ4ID0gMDtcbiAgICAgICAgdGhpcy5wdnkgPSAwO1xuICAgICAgICB0aGlzLmludnVsblRpbWVyID0gMS4yO1xuICAgICAgICB0aGlzLnNjYXJmVHJhaWwucmVzZXQodGhpcy5weCwgdGhpcy5weSAtIDQ2KTtcbiAgICAgICAgdGhpcy5zY3JlZW5TdGF0ZSA9ICdwbGF5aW5nJztcbiAgICAgICAgc2V0VG91Y2hDb250cm9scygnZ2FtZXBsYXknKTtcbiAgICAgIH0gfSxcbiAgICAgIHsgbGFiZWw6ICdSZXN0YXJ0IExldmVsJywgYWN0aW9uOiAoKSA9PiB0aGlzLnNjZW5lLnJlc3RhcnQoeyBsZXZlbElkOiB0aGlzLmxldmVsSWQsIHNhdmVEYXRhOiB0aGlzLnNhdmVEYXRhIH0pIH0sXG4gICAgICB7IGxhYmVsOiAnUmV0dXJuIHRvIFRpdGxlJywgYWN0aW9uOiAoKSA9PiB0aGlzLnNjZW5lLnN0YXJ0KCdUaXRsZVNjZW5lJykgfSxcbiAgICBdKTtcbiAgfVxuXG4gIHByaXZhdGUgdHJpZ2dlclZpY3RvcnkoKTogdm9pZCB7XG4gICAgdGhpcy5zY3JlZW5TdGF0ZSA9ICd2aWN0b3J5JztcbiAgICBzZXRUb3VjaENvbnRyb2xzKCdub25lJyk7XG4gICAgYXVkaW9TeXN0ZW0ucGxheVNmeCgnc2Z4X3ZpY3RvcnknKTtcbiAgICB0aGlzLnNhdmVEYXRhLnRvdGFsR2xpbW1lcnMgKz0gdGhpcy5nbGltbWVycztcbiAgICBwZXJzaXN0U2F2ZSh0aGlzLnNhdmVEYXRhKS5jYXRjaCgoKSA9PiB7fSk7XG5cbiAgICB0aGlzLnNob3dNZW51T3ZlcmxheShcbiAgICAgICdIYXJtb255IFJlc3RvcmVkIScsXG4gICAgICBgWW91IGRlZmVhdGVkIEJyYW1ibGViYWNrIGFuZCBhd2FrZW5lZCB0aGUgRGF3biBDaGltZSFcXG5HbGltbWVyczogJHt0aGlzLmdsaW1tZXJzfSAgXHUyMDIyICBFY2hvIFNlZWRzOiAke3RoaXMuZWNob1NlZWRzfS8zYCxcbiAgICAgIFtcbiAgICAgICAgeyBsYWJlbDogJ1BsYXkgQWdhaW4nLCBwcmltYXJ5OiB0cnVlLCBhY3Rpb246ICgpID0+IHRoaXMuc2NlbmUucmVzdGFydCh7IGxldmVsSWQ6IDEsIHNhdmVEYXRhOiB0aGlzLnNhdmVEYXRhIH0pIH0sXG4gICAgICAgIHsgbGFiZWw6ICdSZXR1cm4gdG8gVGl0bGUnLCBhY3Rpb246ICgpID0+IHRoaXMuc2NlbmUuc3RhcnQoJ1RpdGxlU2NlbmUnKSB9LFxuICAgICAgXVxuICAgICk7XG4gIH1cblxuICBwcml2YXRlIGNsZWFyT3ZlcmxheSgpOiB2b2lkIHtcbiAgICBpZiAodGhpcy5vdmVybGF5Q29udGFpbmVyKSB7XG4gICAgICB0aGlzLm92ZXJsYXlDb250YWluZXIuZGVzdHJveSgpO1xuICAgICAgdGhpcy5vdmVybGF5Q29udGFpbmVyID0gbnVsbDtcbiAgICB9XG4gIH1cblxuICBwcml2YXRlIHNob3dNZW51T3ZlcmxheShcbiAgICBoZWFkaW5nOiBzdHJpbmcsXG4gICAgc3VidGV4dDogc3RyaW5nLFxuICAgIGJ1dHRvbnM6IEFycmF5PHsgbGFiZWw6IHN0cmluZzsgcHJpbWFyeT86IGJvb2xlYW47IGFjdGlvbjogKCkgPT4gdm9pZCB9PlxuICApOiB2b2lkIHtcbiAgICB0aGlzLmNsZWFyT3ZlcmxheSgpO1xuICAgIGNvbnN0IHsgd2lkdGgsIGhlaWdodCB9ID0gdGhpcy5zY2FsZTtcbiAgICBjb25zdCBjb250YWluZXIgPSB0aGlzLmFkZC5jb250YWluZXIod2lkdGggLyAyLCBoZWlnaHQgLyAyKS5zZXREZXB0aCgyMDApO1xuXG4gICAgY29uc3QgZGltID0gdGhpcy5hZGQucmVjdGFuZ2xlKDAsIDAsIHdpZHRoLCBoZWlnaHQsIDB4MDUwYTE0LCAwLjc0KS5zZXRJbnRlcmFjdGl2ZSgpO1xuICAgIGNvbnN0IHBhbmVsSCA9IDE5MCArIGJ1dHRvbnMubGVuZ3RoICogNTg7XG4gICAgY29uc3QgcGFuZWwgPSB0aGlzLmFkZFxuICAgICAgLnJlY3RhbmdsZSgwLCAwLCA1MDAsIHBhbmVsSCwgMHgwZDFiMmMsIDAuOTYpXG4gICAgICAuc2V0U3Ryb2tlU3R5bGUoMiwgMHhmMmNmNzQsIDAuODgpO1xuICAgIGNvbnN0IHRpdGxlID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIC1wYW5lbEggLyAyICsgNDYsIGhlYWRpbmcsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMzRweCcsXG4gICAgICAgIGZvbnRTdHlsZTogJ2JvbGQnLFxuICAgICAgICBjb2xvcjogJyNmYmU2YTQnLFxuICAgICAgfSlcbiAgICAgIC5zZXRPcmlnaW4oMC41KTtcbiAgICBjb25zdCBib2R5ID0gdGhpcy5hZGRcbiAgICAgIC50ZXh0KDAsIC1wYW5lbEggLyAyICsgOTQsIHN1YnRleHQsIHtcbiAgICAgICAgZm9udEZhbWlseTogJ1NwZWN0cmFsLCBHZW9yZ2lhLCBzZXJpZicsXG4gICAgICAgIGZvbnRTaXplOiAnMTZweCcsXG4gICAgICAgIGNvbG9yOiAnI2NkZTdlNCcsXG4gICAgICAgIGFsaWduOiAnY2VudGVyJyxcbiAgICAgIH0pXG4gICAgICAuc2V0T3JpZ2luKDAuNSk7XG5cbiAgICBjb250YWluZXIuYWRkKFtkaW0sIHBhbmVsLCB0aXRsZSwgYm9keV0pO1xuXG4gICAgYnV0dG9ucy5mb3JFYWNoKChiLCBpKSA9PiB7XG4gICAgICBjb25zdCBieSA9IC1wYW5lbEggLyAyICsgMTU2ICsgaSAqIDU4O1xuICAgICAgY29uc3QgYmdDb2wgPSBiLnByaW1hcnkgPyAweDE4NWM1OSA6IDB4MTMyNDM3O1xuICAgICAgY29uc3QgYm9yZGVyQ29sID0gYi5wcmltYXJ5ID8gMHhmNWQ0N2QgOiAweDRmZDVjNTtcbiAgICAgIGNvbnN0IGJ0biA9IHRoaXMuYWRkXG4gICAgICAgIC5yZWN0YW5nbGUoMCwgYnksIDI4MCwgNDQsIGJnQ29sLCAwLjk1KVxuICAgICAgICAuc2V0U3Ryb2tlU3R5bGUoMiwgYm9yZGVyQ29sLCAwLjkpXG4gICAgICAgIC5zZXRJbnRlcmFjdGl2ZSh7IHVzZUhhbmRDdXJzb3I6IHRydWUgfSk7XG4gICAgICBjb25zdCB0eHQgPSB0aGlzLmFkZFxuICAgICAgICAudGV4dCgwLCBieSwgYi5sYWJlbCwge1xuICAgICAgICAgIGZvbnRGYW1pbHk6ICdTcGVjdHJhbCwgR2VvcmdpYSwgc2VyaWYnLFxuICAgICAgICAgIGZvbnRTaXplOiAnMTlweCcsXG4gICAgICAgICAgZm9udFN0eWxlOiAnYm9sZCcsXG4gICAgICAgICAgY29sb3I6IGIucHJpbWFyeSA/ICcjZmZmM2NjJyA6ICcjZGNmNGYwJyxcbiAgICAgICAgfSlcbiAgICAgICAgLnNldE9yaWdpbigwLjUpO1xuICAgICAgYnRuLm9uKCdwb2ludGVyb3ZlcicsICgpID0+IGJ0bi5zZXRGaWxsU3R5bGUoYi5wcmltYXJ5ID8gMHgyMjdkNzggOiAweDFkMzc1MiwgMSkpO1xuICAgICAgYnRuLm9uKCdwb2ludGVyb3V0JywgKCkgPT4gYnRuLnNldEZpbGxTdHlsZShiZ0NvbCwgMC45NSkpO1xuICAgICAgYnRuLm9uKCdwb2ludGVyZG93bicsICgpID0+IHtcbiAgICAgICAgYXVkaW9TeXN0ZW0ucGxheVNmeCgnc2Z4X3VpX2NsaWNrJyk7XG4gICAgICAgIGIuYWN0aW9uKCk7XG4gICAgICB9KTtcbiAgICAgIGNvbnRhaW5lci5hZGQoW2J0biwgdHh0XSk7XG4gICAgfSk7XG5cbiAgICBjb250YWluZXIuc2V0U2Nyb2xsRmFjdG9yKDAsIDAsIHRydWUpO1xuICAgIHRoaXMub3ZlcmxheUNvbnRhaW5lciA9IGNvbnRhaW5lcjtcbiAgfVxuXG4gIHByaXZhdGUgc3luY1dpbmRvd0dhbWUoKTogdm9pZCB7XG4gICAgd2luZG93LmdhbWUgPSB7XG4gICAgICBzdGF0ZToge1xuICAgICAgICBzY3JlZW46IHRoaXMuc2NyZWVuU3RhdGUsXG4gICAgICAgIHNjb3JlOiB0aGlzLnNjb3JlLFxuICAgICAgICBsaXZlczogdGhpcy5saXZlcyxcbiAgICAgICAgbGV2ZWw6IHRoaXMubGV2ZWxJZCxcbiAgICAgICAgZ2xpbW1lcnM6IHRoaXMuZ2xpbW1lcnMsXG4gICAgICAgIGVjaG9TZWVkczogdGhpcy5lY2hvU2VlZHMsXG4gICAgICAgIGJvc3NIcDogdGhpcy5ib3NzSHAsXG4gICAgICAgIGJvc3NNYXhIcDogdGhpcy5ib3NzTWF4SHAsXG4gICAgICAgIHBsYXllcjoge1xuICAgICAgICAgIHg6IE1hdGgucm91bmQodGhpcy5weCAqIDEwKSAvIDEwLFxuICAgICAgICAgIHk6IE1hdGgucm91bmQodGhpcy5weSAqIDEwKSAvIDEwLFxuICAgICAgICAgIHZ4OiBNYXRoLnJvdW5kKHRoaXMucHZ4ICogMTApIC8gMTAsXG4gICAgICAgICAgdnk6IE1hdGgucm91bmQodGhpcy5wdnkgKiAxMCkgLyAxMCxcbiAgICAgICAgICBncm91bmRlZDogdGhpcy5ncm91bmRlZCxcbiAgICAgICAgICBnbGlkaW5nOiB0aGlzLmdsaWRpbmcsXG4gICAgICAgICAgZ3JhcHBsaW5nOiBCb29sZWFuKHRoaXMuZ3JhcHBsZUFuY2hvciksXG4gICAgICAgICAgZ3JvdW5kUG91bmRpbmc6IHRoaXMuZ3JvdW5kUG91bmRpbmcsXG4gICAgICAgICAgZmFjaW5nOiB0aGlzLmZhY2luZyxcbiAgICAgICAgfSxcbiAgICAgIH0sXG4gICAgICBzaW06IChzZWNvbmRzOiBudW1iZXIpID0+IHtcbiAgICAgICAgY29uc3Qgc3RlcHMgPSBNYXRoLm1heCgxLCBNYXRoLnJvdW5kKHNlY29uZHMgLyAoMSAvIDYwKSkpO1xuICAgICAgICBjb25zdCBzdGVwRHQgPSBzZWNvbmRzIC8gc3RlcHM7XG4gICAgICAgIGZvciAobGV0IGkgPSAwOyBpIDwgc3RlcHM7IGkrKykge1xuICAgICAgICAgIHRoaXMuc3RlcFNpbXVsYXRpb24oTWF0aC5taW4oMC4wMzMsIHN0ZXBEdCkpO1xuICAgICAgICB9XG4gICAgICB9LFxuICAgICAgcGF1c2U6ICgpID0+IHRoaXMucGF1c2VHYW1lKCksXG4gICAgICByZXN1bWU6ICgpID0+IHRoaXMucmVzdW1lR2FtZSgpLFxuICAgICAgbG9hZExldmVsOiAoaWQ6IExldmVsSWQpID0+IHtcbiAgICAgICAgdGhpcy5zY2VuZS5yZXN0YXJ0KHsgbGV2ZWxJZDogaWQsIHNhdmVEYXRhOiB0aGlzLnNhdmVEYXRhIH0pO1xuICAgICAgfSxcbiAgICAgIHRlbGVwb3J0OiAoeDogbnVtYmVyLCB5OiBudW1iZXIpID0+IHtcbiAgICAgICAgdGhpcy5weCA9IHg7XG4gICAgICAgIHRoaXMucHkgPSB5O1xuICAgICAgICB0aGlzLnB2eCA9IDA7XG4gICAgICAgIHRoaXMucHZ5ID0gMDtcbiAgICAgICAgdGhpcy5zY2FyZlRyYWlsLnJlc2V0KHgsIHkgLSA0Nik7XG4gICAgICB9LFxuICAgIH07XG4gIH1cbn1cbiIsICJpbXBvcnQgUGhhc2VyIGZyb20gJ3BoYXNlcic7XG5cbmludGVyZmFjZSBTY2FyZk5vZGUge1xuICB4OiBudW1iZXI7XG4gIHk6IG51bWJlcjtcbn1cblxuLyoqXG4gKiBEeW5hbWljIG11bHRpLXNlZ21lbnQgbWFnaWNhbCBzY2FyZiBwaHlzaWNzIHJpYmJvbiBhdHRhY2hlZCB0byBUYXZpJ3Mgc2hvdWxkZXJzLlxuICogVHJhaWxzIGdyYWNlZnVsbHkgZHVyaW5nIG1vdmVtZW50LCBiaWxsb3dzIHVwd2FyZCB3aGVuIGdsaWRpbmcsIGFuZCBmbGFyZXMgd2l0aCBnb2xkZW4gdGhyZWFkIHNoaW1tZXIuXG4gKi9cbmV4cG9ydCBjbGFzcyBTY2FyZlRyYWlsIHtcbiAgcHJpdmF0ZSBub2RlczogU2NhcmZOb2RlW10gPSBbXTtcbiAgcHJpdmF0ZSBnZng6IFBoYXNlci5HYW1lT2JqZWN0cy5HcmFwaGljcztcbiAgcHJpdmF0ZSByZWFkb25seSBjb3VudCA9IDExO1xuICBwcml2YXRlIHJlYWRvbmx5IHNlZ0xlbiA9IDk7XG4gIHByaXZhdGUgdGltZSA9IDA7XG5cbiAgY29uc3RydWN0b3Ioc2NlbmU6IFBoYXNlci5TY2VuZSwgc3RhcnRYOiBudW1iZXIsIHN0YXJ0WTogbnVtYmVyLCBkZXB0aCA9IDE5KSB7XG4gICAgdGhpcy5nZnggPSBzY2VuZS5hZGQuZ3JhcGhpY3MoKS5zZXREZXB0aChkZXB0aCk7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCB0aGlzLmNvdW50OyBpKyspIHtcbiAgICAgIHRoaXMubm9kZXMucHVzaCh7IHg6IHN0YXJ0WCAtIGkgKiB0aGlzLnNlZ0xlbiwgeTogc3RhcnRZIH0pO1xuICAgIH1cbiAgfVxuXG4gIHJlc2V0KHg6IG51bWJlciwgeTogbnVtYmVyKTogdm9pZCB7XG4gICAgZm9yIChsZXQgaSA9IDA7IGkgPCB0aGlzLmNvdW50OyBpKyspIHtcbiAgICAgIHRoaXMubm9kZXNbaV0ueCA9IHggLSBpICogNDtcbiAgICAgIHRoaXMubm9kZXNbaV0ueSA9IHk7XG4gICAgfVxuICB9XG5cbiAgdXBkYXRlKFxuICAgIGR0OiBudW1iZXIsXG4gICAgYW5jaG9yWDogbnVtYmVyLFxuICAgIGFuY2hvclk6IG51bWJlcixcbiAgICBmYWNpbmc6IG51bWJlcixcbiAgICB2eDogbnVtYmVyLFxuICAgIHZ5OiBudW1iZXIsXG4gICAgZ2xpZGluZzogYm9vbGVhbixcbiAgICBncm91bmRQb3VuZGluZzogYm9vbGVhblxuICApOiB2b2lkIHtcbiAgICB0aGlzLnRpbWUgKz0gZHQ7XG4gICAgdGhpcy5ub2Rlc1swXS54ID0gYW5jaG9yWDtcbiAgICB0aGlzLm5vZGVzWzBdLnkgPSBhbmNob3JZO1xuXG4gICAgY29uc3Qgd2luZFggPSAtZmFjaW5nICogKGdsaWRpbmcgPyA5NSA6IDQ4KSAtIHZ4ICogMC4xNjtcbiAgICBjb25zdCB3aW5kWSA9IGdsaWRpbmcgPyAtMTMwIDogZ3JvdW5kUG91bmRpbmcgPyAtMTYwIDogLXZ5ICogMC4xICsgTWF0aC5zaW4odGhpcy50aW1lICogNykgKiAyNDtcblxuICAgIGZvciAobGV0IGkgPSAxOyBpIDwgdGhpcy5jb3VudDsgaSsrKSB7XG4gICAgICBjb25zdCBwcmV2ID0gdGhpcy5ub2Rlc1tpIC0gMV07XG4gICAgICBjb25zdCBjdXIgPSB0aGlzLm5vZGVzW2ldO1xuICAgICAgY29uc3Qgd2F2ZSA9IE1hdGguc2luKHRoaXMudGltZSAqIDguNSAtIGkgKiAwLjY1KSAqIChnbGlkaW5nID8gNTUgOiAyOCk7XG5cbiAgICAgIGN1ci54ICs9ICh3aW5kWCAqIDEuNCkgKiBkdDtcbiAgICAgIGN1ci55ICs9ICh3aW5kWSArIHdhdmUpICogZHQ7XG5cbiAgICAgIGNvbnN0IGR4ID0gY3VyLnggLSBwcmV2Lng7XG4gICAgICBjb25zdCBkeSA9IGN1ci55IC0gcHJldi55O1xuICAgICAgY29uc3QgZGlzdCA9IE1hdGguaHlwb3QoZHgsIGR5KSB8fCAwLjAwMTtcbiAgICAgIGNvbnN0IHRhcmdldExlbiA9IGdsaWRpbmcgPyB0aGlzLnNlZ0xlbiAqIDEuMTUgOiB0aGlzLnNlZ0xlbjtcbiAgICAgIGlmIChkaXN0ID4gdGFyZ2V0TGVuKSB7XG4gICAgICAgIGN1ci54ID0gcHJldi54ICsgKGR4IC8gZGlzdCkgKiB0YXJnZXRMZW47XG4gICAgICAgIGN1ci55ID0gcHJldi55ICsgKGR5IC8gZGlzdCkgKiB0YXJnZXRMZW47XG4gICAgICB9XG4gICAgfVxuXG4gICAgdGhpcy5yZW5kZXIoZ2xpZGluZywgZ3JvdW5kUG91bmRpbmcpO1xuICB9XG5cbiAgcHJpdmF0ZSByZW5kZXIoZ2xpZGluZzogYm9vbGVhbiwgZ3JvdW5kUG91bmRpbmc6IGJvb2xlYW4pOiB2b2lkIHtcbiAgICB0aGlzLmdmeC5jbGVhcigpO1xuXG4gICAgLy8gU29mdCBnbG93aW5nIG91dGVyIHRlYWwgYXVyYSB3aGVuIGdsaWRpbmcgb3IgcG91bmRpbmdcbiAgICBpZiAoZ2xpZGluZyB8fCBncm91bmRQb3VuZGluZykge1xuICAgICAgdGhpcy5nZngubGluZVN0eWxlKDE4LCAweDNlZjBkMCwgMC4yMik7XG4gICAgICB0aGlzLmdmeC5iZWdpblBhdGgoKTtcbiAgICAgIHRoaXMuZ2Z4Lm1vdmVUbyh0aGlzLm5vZGVzWzBdLngsIHRoaXMubm9kZXNbMF0ueSk7XG4gICAgICBmb3IgKGxldCBpID0gMTsgaSA8IHRoaXMuY291bnQ7IGkrKykge1xuICAgICAgICB0aGlzLmdmeC5saW5lVG8odGhpcy5ub2Rlc1tpXS54LCB0aGlzLm5vZGVzW2ldLnkpO1xuICAgICAgfVxuICAgICAgdGhpcy5nZnguc3Ryb2tlUGF0aCgpO1xuICAgIH1cblxuICAgIC8vIFRhcGVyZWQgdGVhbCByaWJib24gc2VnbWVudHNcbiAgICBmb3IgKGxldCBpID0gMDsgaSA8IHRoaXMuY291bnQgLSAxOyBpKyspIHtcbiAgICAgIGNvbnN0IGEgPSB0aGlzLm5vZGVzW2ldO1xuICAgICAgY29uc3QgYiA9IHRoaXMubm9kZXNbaSArIDFdO1xuICAgICAgY29uc3QgdCA9IGkgLyAodGhpcy5jb3VudCAtIDEpO1xuICAgICAgY29uc3Qgd2lkdGggPSAoMSAtIHQgKiAwLjYyKSAqIChnbGlkaW5nID8gMTQgOiAxMSk7XG4gICAgICB0aGlzLmdmeC5saW5lU3R5bGUod2lkdGgsIDB4MWU4Zjg4LCAwLjkyKTtcbiAgICAgIHRoaXMuZ2Z4LmJlZ2luUGF0aCgpO1xuICAgICAgdGhpcy5nZngubW92ZVRvKGEueCwgYS55KTtcbiAgICAgIHRoaXMuZ2Z4LmxpbmVUbyhiLngsIGIueSk7XG4gICAgICB0aGlzLmdmeC5zdHJva2VQYXRoKCk7XG5cbiAgICAgIC8vIEx1bWlub3VzIGdvbGQgc3Rhci10aHJlYWQgZWRnZVxuICAgICAgdGhpcy5nZngubGluZVN0eWxlKE1hdGgubWF4KDEuNSwgd2lkdGggKiAwLjI1KSwgMHhmNmNmNmIsIDAuODUpO1xuICAgICAgdGhpcy5nZnguYmVnaW5QYXRoKCk7XG4gICAgICB0aGlzLmdmeC5tb3ZlVG8oYS54LCBhLnkgLSB3aWR0aCAqIDAuMjIpO1xuICAgICAgdGhpcy5nZngubGluZVRvKGIueCwgYi55IC0gd2lkdGggKiAwLjIyKTtcbiAgICAgIHRoaXMuZ2Z4LnN0cm9rZVBhdGgoKTtcbiAgICB9XG4gIH1cblxuICBkZXN0cm95KCk6IHZvaWQge1xuICAgIHRoaXMuZ2Z4LmRlc3Ryb3koKTtcbiAgfVxufVxuIl0sCiAgIm1hcHBpbmdzIjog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LEVBQUUsR0FBRyxNQUFNLEdBQUcsS0FBSyxHQUFHLEtBQUssR0FBRyxLQUFLLE1BQU0sUUFBUTtBQUFBO0FBQUEsUUFDakQsRUFBRSxHQUFHLE1BQU0sR0FBRyxLQUFLLEdBQUcsS0FBSyxHQUFHLEtBQUssTUFBTSxRQUFRO0FBQUE7QUFBQSxRQUVqRCxFQUFFLEdBQUcsTUFBTSxHQUFHLEtBQUssR0FBRyxLQUFLLEdBQUcsSUFBSSxNQUFNLFFBQVE7QUFBQTtBQUFBLFFBRWhELEVBQUUsR0FBRyxNQUFNLEdBQUcsS0FBSyxHQUFHLEtBQUssR0FBRyxLQUFLLE1BQU0sUUFBUTtBQUFBO0FBQUEsUUFFakQsRUFBRSxHQUFHLE1BQU0sR0FBRyxLQUFLLEdBQUcsS0FBSyxHQUFHLEtBQUssTUFBTSxRQUFRO0FBQUE7QUFBQSxRQUVqRCxFQUFFLEdBQUcsTUFBTSxHQUFHLEtBQUssR0FBRyxLQUFLLEdBQUcsS0FBSyxNQUFNLFFBQVE7QUFBQSxRQUNqRCxFQUFFLEdBQUcsTUFBTSxHQUFHLEtBQUssR0FBRyxLQUFLLEdBQUcsSUFBSSxNQUFNLFFBQVE7QUFBQTtBQUFBLFFBRWhELEVBQUUsR0FBRyxNQUFNLEdBQUcsS0FBSyxHQUFHLEtBQUssR0FBRyxJQUFJLE1BQU0sUUFBUTtBQUFBLFFBQ2hELEVBQUUsR0FBRyxNQUFNLEdBQUcsS0FBSyxHQUFHLEtBQUssR0FBRyxJQUFJLE1BQU0sUUFBUTtBQUFBLFFBQ2hELEVBQUUsR0FBRyxNQUFNLEdBQUcsS0FBSyxHQUFHLEtBQUssR0FBRyxJQUFJLE1BQU0sUUFBUTtBQUFBO0FBQUEsUUFDaEQsRUFBRSxHQUFHLE1BQU0sR0FBRyxLQUFLLEdBQUcsS0FBSyxHQUFHLEtBQUssTUFBTSxRQUFRO0FBQUEsTUFDbkQ7QUFBQSxNQUNBLFNBQVM7QUFBQSxRQUNQLEVBQUUsR0FBRyxNQUFNLEdBQUcsS0FBSyxPQUFPLElBQUk7QUFBQSxRQUM5QixFQUFFLEdBQUcsTUFBTSxHQUFHLEtBQUssT0FBTyxJQUFJO0FBQUEsUUFDOUIsRUFBRSxHQUFHLE1BQU0sR0FBRyxLQUFLLE9BQU8sSUFBSTtBQUFBLE1BQ2hDO0FBQUEsTUFDQSxPQUFPO0FBQUEsUUFDTCxFQUFFLEdBQUcsTUFBTSxHQUFHLEtBQUssUUFBUSxJQUFJO0FBQUEsUUFDL0IsRUFBRSxHQUFHLE1BQU0sR0FBRyxLQUFLLFFBQVEsSUFBSTtBQUFBLE1BQ2pDO0FBQUEsTUFDQSxTQUFTLENBQUM7QUFBQSxNQUNWLFVBQVUsQ0FBQztBQUFBLE1BQ1gsUUFBUSxDQUFDO0FBQUEsTUFDVCxTQUFTO0FBQUEsUUFDUCxFQUFFLElBQUksU0FBUyxNQUFNLFlBQVksR0FBRyxNQUFNLEdBQUcsS0FBSyxZQUFZLE1BQU0sWUFBWSxLQUFLO0FBQUEsUUFDckYsRUFBRSxJQUFJLFNBQVMsTUFBTSxZQUFZLEdBQUcsTUFBTSxHQUFHLEtBQUssWUFBWSxNQUFNLFlBQVksS0FBSztBQUFBLFFBQ3JGLEVBQUUsSUFBSSxTQUFTLE1BQU0sWUFBWSxHQUFHLE1BQU0sR0FBRyxLQUFLLFlBQVksTUFBTSxZQUFZLEtBQUs7QUFBQSxRQUNyRixFQUFFLElBQUksU0FBUyxNQUFNLFFBQVEsR0FBRyxNQUFNLEdBQUcsS0FBSyxZQUFZLEtBQU0sWUFBWSxNQUFNLFVBQVUsR0FBRztBQUFBLE1BQ2pHO0FBQUEsTUFDQSxjQUFjO0FBQUE7QUFBQSxRQUVaLEVBQUUsSUFBSSxTQUFTLE1BQU0sV0FBVyxHQUFHLEtBQUssR0FBRyxJQUFJO0FBQUEsUUFDL0MsRUFBRSxJQUFJLFNBQVMsTUFBTSxXQUFXLEdBQUcsS0FBSyxHQUFHLElBQUk7QUFBQSxRQUMvQyxFQUFFLElBQUksU0FBUyxNQUFNLFdBQVcsR0FBRyxLQUFLLEdBQUcsSUFBSTtBQUFBLFFBQy9DLEVBQUUsSUFBSSxTQUFTLE1BQU0sV0FBVyxHQUFHLEtBQUssR0FBRyxJQUFJO0FBQUEsUUFDL0MsRUFBRSxJQUFJLFNBQVMsTUFBTSxXQUFXLEdBQUcsTUFBTSxHQUFHLElBQUk7QUFBQSxRQUNoRCxFQUFFLElBQUksU0FBUyxNQUFNLFdBQVcsR0FBRyxNQUFNLEdBQUcsSUFBSTtBQUFBLFFBQ2hELEVBQUUsSUFBSSxTQUFTLE1BQU0sV0FBVyxHQUFHLE1BQU0sR0FBRyxJQUFJO0FBQUEsUUFDaEQsRUFBRSxJQUFJLFNBQVMsTUFBTSxXQUFXLEdBQUcsTUFBTSxHQUFHLElBQUk7QUFBQSxRQUNoRCxFQUFFLElBQUksU0FBUyxNQUFNLFdBQVcsR0FBRyxNQUFNLEdBQUcsSUFBSTtBQUFBLFFBQ2hELEVBQUUsSUFBSSxVQUFVLE1BQU0sV0FBVyxHQUFHLE1BQU0sR0FBRyxJQUFJO0FBQUEsUUFDakQsRUFBRSxJQUFJLFVBQVUsTUFBTSxXQUFXLEdBQUcsTUFBTSxHQUFHLEtBQUssUUFBUSxLQUFLO0FBQUEsUUFDL0QsRUFBRSxJQUFJLFVBQVUsTUFBTSxXQUFXLEdBQUcsTUFBTSxHQUFHLEtBQUssUUFBUSxLQUFLO0FBQUEsUUFDL0QsRUFBRSxJQUFJLFVBQVUsTUFBTSxXQUFXLEdBQUcsTUFBTSxHQUFHLElBQUk7QUFBQSxRQUNqRCxFQUFFLElBQUksVUFBVSxNQUFNLFdBQVcsR0FBRyxNQUFNLEdBQUcsSUFBSTtBQUFBO0FBQUEsUUFFakQsRUFBRSxJQUFJLGFBQWEsTUFBTSxhQUFhLEdBQUcsTUFBTSxHQUFHLEtBQUssUUFBUSxLQUFLO0FBQUEsUUFDcEUsRUFBRSxJQUFJLGFBQWEsTUFBTSxhQUFhLEdBQUcsTUFBTSxHQUFHLEtBQUssUUFBUSxLQUFLO0FBQUEsUUFDcEUsRUFBRSxJQUFJLGFBQWEsTUFBTSxhQUFhLEdBQUcsTUFBTSxHQUFHLEtBQUssUUFBUSxLQUFLO0FBQUEsTUFDdEU7QUFBQSxNQUNBLGFBQWE7QUFBQSxRQUNYLEVBQUUsSUFBSSxVQUFVLEdBQUcsTUFBTSxHQUFHLElBQUk7QUFBQSxRQUNoQyxFQUFFLElBQUksVUFBVSxHQUFHLE1BQU0sR0FBRyxJQUFJO0FBQUEsTUFDbEM7QUFBQSxNQUNBLFNBQVM7QUFBQSxRQUNQLEVBQUUsR0FBRyxNQUFNLEdBQUcsS0FBSyxHQUFHLElBQUksR0FBRyxJQUFJLE1BQU0sU0FBUztBQUFBLFFBQ2hELEVBQUUsR0FBRyxNQUFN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QSxNQUNMLE1BQU0sZUFBQUEsUUFBTyxNQUFNO0FBQUEsTUFDbkIsWUFBWSxlQUFBQSxRQUFPLE1BQU07QUFBQSxJQUMzQjtBQUFBLElBQ0EsUUFBUTtBQUFBLE1BQ04sV0FBVztBQUFBLE1BQ1gsY0FBYztBQUFBLElBQ2hCO0FBQUEsSUFDQSxXQUFXO0FBQUEsTUFDVCxVQUFVLENBQUNELFVBQVM7QUFDbEIsdUNBQStCQSxLQUFJO0FBQUEsTUFDckM7QUFBQSxJQUNGO0FBQUEsSUFDQSxPQUFPLENBQUMsV0FBVyxZQUFZLFNBQVM7QUFBQSxFQUMxQztBQUVBLE1BQU0sT0FBTyxJQUFJLGVBQUFDLFFBQU8sS0FBSyxNQUFNO0FBRW5DLFNBQU8saUJBQWlCLG9CQUFvQixDQUFDLE9BQU87QUFDbEQsT0FBRyxlQUFlO0FBQUEsRUFDcEIsQ0FBQztBQUVELFNBQU8saUJBQWlCLFVBQVUsTUFBTTtBQUN0QyxRQUFJLEtBQUssWUFBWSxLQUFLLFFBQVE7QUFDaEMsV0FBSyxNQUFNLFFBQVE7QUFBQSxJQUNyQjtBQUFBLEVBQ0YsQ0FBQzsiLAogICJuYW1lcyI6IFsiaW1wb3J0X3BoYXNlciIsICJQaGFzZXIiLCAiaW1wb3J0X3BoYXNlciIsICJQaGFzZXIiLCAiaW1wb3J0X3BoYXNlciIsICJQaGFzZXIiLCAiZ2FtZSIsICJQaGFzZXIiXQp9Cg==

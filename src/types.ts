export type ScreenState = 'title' | 'playing' | 'paused' | 'gameover' | 'victory';
export type LevelId = 1 | 2 | 3;

export interface PlatformDef {
  x: number;
  y: number;
  w: number;
  h: number;
  kind?: 'solid' | 'falling' | 'moving' | 'gate';
  moveDx?: number;
  moveDy?: number;
  moveSpeed?: number;
  gateId?: string;
}

export interface EnemyDef {
  id: string;
  type: 'spriggan' | 'wisp' | 'golem';
  x: number;
  y: number;
  patrolMinX: number;
  patrolMaxX: number;
  floatAmp?: number;
}

export interface CollectibleDef {
  id: string;
  type: 'glimmer' | 'echo_seed';
  x: number;
  y: number;
  secret?: boolean;
}

export interface BounceDef {
  x: number;
  y: number;
  power?: number;
}

export interface AnchorDef {
  id: string;
  x: number;
  y: number;
  kind?: 'swing' | 'pull';
  targetGateId?: string;
}

export interface VineDef {
  x: number;
  y: number;
  length: number;
}

export interface FragileDef {
  id?: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface PressurePlateDef {
  id: string;
  x: number;
  y: number;
  targetGateId?: string;
  bossNode?: boolean;
}

export interface CheckpointDef {
  id: string;
  x: number;
  y: number;
}

export interface HazardDef {
  x: number;
  y: number;
  w: number;
  h: number;
  kind?: 'thorns' | 'spikes';
}

export interface WaterCurrentDef {
  x: number;
  y: number;
  w: number;
  h: number;
  pushX: number;
  pushY: number;
}

export interface WaterfallDef {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface SecretCoverDef {
  x: number;
  y: number;
  w: number;
  h: number;
  hintText?: string;
}

export interface TutorialDef {
  id: string;
  x: number;
  y: number;
  title: string;
  body: string;
}

export interface FlowerDef {
  x: number;
  y: number;
  scale?: number;
}

export interface LevelDef {
  id: LevelId;
  name: string;
  subtitle: string;
  worldWidth: number;
  worldHeight: number;
  spawn: { x: number; y: number };
  exitGate?: { x: number; y: number; label: string };
  skyKey: string;
  midKey: string;
  platformKey: string;
  bgmKey: string;
  ambientColor: number;
  fogTint: number;
  platforms: PlatformDef[];
  bounces: BounceDef[];
  vines: VineDef[];
  anchors: AnchorDef[];
  fragiles: FragileDef[];
  plates: PressurePlateDef[];
  enemies: EnemyDef[];
  collectibles: CollectibleDef[];
  checkpoints: CheckpointDef[];
  hazards: HazardDef[];
  currents: WaterCurrentDef[];
  waterfalls: WaterfallDef[];
  secretCovers: SecretCoverDef[];
  flowers: FlowerDef[];
  tutorials: TutorialDef[];
  hasBoss?: boolean;
  bossArena?: {
    triggerX: number;
    leftWallX: number;
    rightWallX: number;
    floorY: number;
    bossX: number;
    bossY: number;
  };
}

export interface AudioSettings {
  musicVolume: number;
  sfxVolume: number;
  muted: boolean;
}

export interface SaveData {
  schemaVersion: number;
  unlockedLevel: LevelId;
  currentLevel: LevelId;
  totalGlimmers: number;
  echoSeedsCollected: string[];
  audio: AudioSettings;
}

export interface GameHandle {
  state: {
    screen: ScreenState;
    score: number;
    lives: number;
    level: LevelId;
    glimmers: number;
    echoSeeds: number;
    bossHp: number;
    bossMaxHp: number;
    player: {
      x: number;
      y: number;
      vx: number;
      vy: number;
      grounded: boolean;
      gliding: boolean;
      grappling: boolean;
      groundPounding: boolean;
      facing: number;
    };
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  loadLevel?(levelId: LevelId): void;
  teleport?(x: number, y: number): void;
}

declare global {
  interface Window {
    game?: GameHandle;
    pillowfort?: {
      storage?: {
        get<T = unknown>(key: string, defaultValue?: T): Promise<T | null>;
        set<T>(key: string, value: T): Promise<T>;
        delete(key: string): Promise<void>;
        clear(): Promise<void>;
        keys(): Promise<string[]>;
        onAutoSave?(
          callback: (reason: string) => unknown,
          options?: { intervalMs?: number; key?: string }
        ): () => void;
      };
      gamepad?: {
        setControls(controls: unknown | null): void;
      };
      multiplayer?: unknown;
    };
  }
}

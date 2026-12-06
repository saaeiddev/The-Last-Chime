import { AudioSettings, LevelId, SaveData } from './types';

const SAVE_KEY = 'auralis_save_v1';
const MEMORY_STORE = new Map<string, unknown>();

export const DEFAULT_AUDIO: AudioSettings = {
  musicVolume: 0.55,
  sfxVolume: 0.75,
  muted: false,
};

export const DEFAULT_SAVE: SaveData = {
  schemaVersion: 1,
  unlockedLevel: 1,
  currentLevel: 1,
  totalGlimmers: 0,
  echoSeedsCollected: [],
  audio: { ...DEFAULT_AUDIO },
};

function clampLevel(val: unknown): LevelId {
  if (val === 2 || val === 3) return val;
  return 1;
}

function hydrateSave(raw: unknown): SaveData {
  if (!raw || typeof raw !== 'object') {
    return structuredClone(DEFAULT_SAVE);
  }
  const r = raw as Record<string, unknown>;
  const audioRaw = (r.audio && typeof r.audio === 'object' ? r.audio : {}) as Record<string, unknown>;
  return {
    schemaVersion: 1,
    unlockedLevel: clampLevel(r.unlockedLevel),
    currentLevel: clampLevel(r.currentLevel),
    totalGlimmers: typeof r.totalGlimmers === 'number' && Number.isFinite(r.totalGlimmers) ? Math.max(0, r.totalGlimmers) : 0,
    echoSeedsCollected: Array.isArray(r.echoSeedsCollected)
      ? r.echoSeedsCollected.filter((s): s is string => typeof s === 'string')
      : [],
    audio: {
      musicVolume: typeof audioRaw.musicVolume === 'number' && Number.isFinite(audioRaw.musicVolume)
        ? Math.min(1, Math.max(0, audioRaw.musicVolume))
        : DEFAULT_AUDIO.musicVolume,
      sfxVolume: typeof audioRaw.sfxVolume === 'number' && Number.isFinite(audioRaw.sfxVolume)
        ? Math.min(1, Math.max(0, audioRaw.sfxVolume))
        : DEFAULT_AUDIO.sfxVolume,
      muted: typeof audioRaw.muted === 'boolean' ? audioRaw.muted : DEFAULT_AUDIO.muted,
    },
  };
}

export async function loadSave(): Promise<SaveData> {
  const storage = window.pillowfort?.storage;
  if (storage) {
    try {
      const val = await Promise.race([
        storage.get<SaveData>(SAVE_KEY, undefined),
        new Promise<null>((resolve) => setTimeout(() => resolve(null), 600)),
      ]);
      if (val) return hydrateSave(val);
    } catch {
      // Fallback below
    }
  }
  try {
    const raw = window.localStorage.getItem(SAVE_KEY);
    if (raw) return hydrateSave(JSON.parse(raw));
  } catch {
    // Sandboxed iframe localStorage fallback
  }
  const mem = MEMORY_STORE.get(SAVE_KEY);
  return hydrateSave(mem);
}

export async function persistSave(data: SaveData): Promise<void> {
  const clean = hydrateSave(data);
  MEMORY_STORE.set(SAVE_KEY, clean);
  const storage = window.pillowfort?.storage;
  if (storage) {
    try {
      await storage.set(SAVE_KEY, clean);
      return;
    } catch {
      // Fall through
    }
  }
  try {
    window.localStorage.setItem(SAVE_KEY, JSON.stringify(clean));
  } catch {
    // Ignore in sandbox
  }
}

export function registerAutoSave(getSave: () => SaveData): () => void {
  const storage = window.pillowfort?.storage;
  if (storage?.onAutoSave) {
    return storage.onAutoSave(
      () => ({ [SAVE_KEY]: hydrateSave(getSave()) }),
      { intervalMs: 10000 }
    );
  }
  return () => {};
}

export function setTouchControls(mode: 'gameplay' | 'none'): void {
  if (mode === 'none') {
    window.pillowfort?.gamepad?.setControls(null);
    return;
  }
  window.pillowfort?.gamepad?.setControls({
    dpad: 'wasd',
    a: { label: 'Jump', key: 'Space' },
    b: { label: 'Strike', key: 'KeyJ' },
    x: { label: 'Thread', key: 'KeyK' },
    y: { label: 'Use', key: 'KeyE' },
  });
}

export interface HardwarePadState {
  moveX: number;
  down: boolean;
  jumpHeld: boolean;
  jumpJust: boolean;
  strikeJust: boolean;
  threadJust: boolean;
  interactJust: boolean;
  pauseJust: boolean;
}

const prevButtons = new Map<number, boolean>();

export function pollHardwareGamepad(): HardwarePadState {
  const state: HardwarePadState = {
    moveX: 0,
    down: false,
    jumpHeld: false,
    jumpJust: false,
    strikeJust: false,
    threadJust: false,
    interactJust: false,
    pauseJust: false,
  };
  if (typeof navigator === 'undefined' || !navigator.getGamepads) return state;
  const pads = navigator.getGamepads();
  const pad = pads?.[0];
  if (!pad) return state;

  const ax = pad.axes[0] ?? 0;
  const ay = pad.axes[1] ?? 0;
  if (Math.abs(ax) > 0.22) state.moveX = ax;
  if (ay > 0.55 || pad.buttons[13]?.pressed) state.down = true;
  if (pad.buttons[14]?.pressed) state.moveX = -1;
  if (pad.buttons[15]?.pressed) state.moveX = 1;

  const isPressed = (idx: number) => Boolean(pad.buttons[idx]?.pressed);
  const justPressed = (idx: number) => {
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

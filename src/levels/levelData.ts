import { LevelDef, LevelId } from '../types';

export const LEVELS: Record<LevelId, LevelDef> = {
  1: {
    id: 1,
    name: 'The Whispering Canopy',
    subtitle: 'Chapter I • Sunlit Ancient Woods',
    worldWidth: 4800,
    worldHeight: 900,
    spawn: { x: 140, y: 670 },
    exitGate: { x: 4620, y: 590, label: 'Enter Emberglass Cascades' },
    skyKey: 'l1_sky',
    midKey: 'l1_mid',
    platformKey: 'platform_forest',
    bgmKey: 'bgm_forest',
    ambientColor: 0xffe4a0,
    fogTint: 0x1e4a44,
    platforms: [
      { x: 0, y: 740, w: 920, h: 160, kind: 'solid' },
      { x: 430, y: 620, w: 230, h: 48, kind: 'solid' },
      { x: 740, y: 560, w: 200, h: 48, kind: 'solid' },
      // Gentle first gap with recovery shelf
      { x: 980, y: 690, w: 190, h: 48, kind: 'solid' },
      { x: 1190, y: 740, w: 460, h: 160, kind: 'solid' },
      // Falling branch bridge over lower root shelf
      { x: 1460, y: 615, w: 150, h: 44, kind: 'falling' },
      { x: 1670, y: 585, w: 150, h: 44, kind: 'falling' },
      { x: 1680, y: 790, w: 260, h: 110, kind: 'solid' }, // safety lower root
      { x: 1890, y: 710, w: 420, h: 190, kind: 'solid' },
      // High canopy route from bounce mushroom
      { x: 2040, y: 455, w: 310, h: 48, kind: 'solid' },
      // Checkpoint 1 plateau
      { x: 2360, y: 690, w: 420, h: 210, kind: 'solid' },
      // Vine gorge safety lower bounce island
      { x: 2940, y: 790, w: 160, h: 110, kind: 'solid' },
      // Post-vine forest cliff + secret tree hollow
      { x: 3210, y: 690, w: 660, h: 210, kind: 'solid' },
      { x: 3320, y: 535, w: 420, h: 48, kind: 'solid' },
      // Ascent toward Level 1 exit
      { x: 3920, y: 660, w: 220, h: 48, kind: 'solid' },
      { x: 4160, y: 590, w: 220, h: 48, kind: 'solid' },
      { x: 4220, y: 430, w: 200, h: 44, kind: 'solid' }, // high secret branch
      { x: 4420, y: 660, w: 380, h: 240, kind: 'solid' },
    ],
    bounces: [
      { x: 2080, y: 710, power: 790 },
      { x: 2990, y: 790, power: 790 },
      { x: 3980, y: 660, power: 750 },
    ],
    vines: [
      { x: 2880, y: 360, length: 190 },
      { x: 3080, y: 350, length: 190 },
    ],
    anchors: [],
    fragiles: [],
    plates: [],
    enemies: [
      { id: 'l1_e1', type: 'spriggan', x: 1360, y: 740, patrolMinX: 1230, patrolMaxX: 1600 },
      { id: 'l1_e2', type: 'spriggan', x: 2560, y: 690, patrolMinX: 2420, patrolMaxX: 2740 },
      { id: 'l1_e3', type: 'spriggan', x: 3520, y: 535, patrolMinX: 3350, patrolMaxX: 3700 },
      { id: 'l1_e4', type: 'wisp', x: 4120, y: 480, patrolMinX: 4000, patrolMaxX: 4300, floatAmp: 28 },
    ],
    collectibles: [
      // Glimmers guiding early jumps
      { id: 'l1_g1', type: 'glimmer', x: 340, y: 680 },
      { id: 'l1_g2', type: 'glimmer', x: 490, y: 560 },
      { id: 'l1_g3', type: 'glimmer', x: 580, y: 560 },
      { id: 'l1_g4', type: 'glimmer', x: 820, y: 500 },
      { id: 'l1_g5', type: 'glimmer', x: 1060, y: 620 },
      { id: 'l1_g6', type: 'glimmer', x: 1520, y: 540 },
      { id: 'l1_g7', type: 'glimmer', x: 1740, y: 510 },
      { id: 'l1_g8', type: 'glimmer', x: 2080, y: 540 },
      { id: 'l1_g9', type: 'glimmer', x: 2880, y: 570 },
      { id: 'l1_g10', type: 'glimmer', x: 3080, y: 560 },
      { id: 'l1_g11', type: 'glimmer', x: 3460, y: 635, secret: true },
      { id: 'l1_g12', type: 'glimmer', x: 3580, y: 635, secret: true },
      { id: 'l1_g13', type: 'glimmer', x: 4250, y: 525 },
      { id: 'l1_g14', type: 'glimmer', x: 4510, y: 590 },
      // 3 Echo Seeds
      { id: 'l1_seed_1', type: 'echo_seed', x: 2230, y: 390, secret: true },
      { id: 'l1_seed_2', type: 'echo_seed', x: 3520, y: 635, secret: true },
      { id: 'l1_seed_3', type: 'echo_seed', x: 4320, y: 370, secret: true },
    ],
    checkpoints: [
      { id: 'l1_cp1', x: 2430, y: 690 },
      { id: 'l1_cp2', x: 4470, y: 660 },
    ],
    hazards: [
      { x: 2150, y: 710, w: 95, h: 36, kind: 'thorns' },
      { x: 3680, y: 690, w: 100, h: 36, kind: 'thorns' },
    ],
    currents: [],
    waterfalls: [],
    secretCovers: [
      { x: 3320, y: 560, w: 420, h: 130, hintText: 'Hidden Hollow' },
    ],
    flowers: [
      { x: 240, y: 740, scale: 0.34 },
      { x: 640, y: 740, scale: 0.38 },
      { x: 1260, y: 740, scale: 0.32 },
      { x: 1960, y: 710, scale: 0.36 },
      { x: 2630, y: 690, scale: 0.35 },
      { x: 3290, y: 690, scale: 0.32 },
      { x: 4540, y: 660, scale: 0.36 },
    ],
    tutorials: [
      {
        id: 'tut_move',
        x: 150,
        y: 660,
        title: 'Run & Jump',
        body: 'A / D or Arrows to move • Space to Jump (hold for higher)',
      },
      {
        id: 'tut_glide',
        x: 780,
        y: 540,
        title: 'Double Jump & Scarf Glide',
        body: 'Press Space mid-air to Double Jump • Hold Space while falling to Glide',
      },
      {
        id: 'tut_strike',
        x: 1180,
        y: 680,
        title: 'Magical Strike',
        body: 'Press J to unleash a Magical Strike (works on ground or airborne)',
      },
      {
        id: 'tut_vine',
        x: 2710,
        y: 640,
        title: 'Swinging Vines',
        body: 'Jump onto a vine to swing • Press Space to leap across the chasm',
      },
      {
        id: 'tut_interact',
        x: 4460,
        y: 610,
        title: 'Ancient Gate',
        body: 'Press E at the Shrine Gate to journey onward',
      },
    ],
  },

  2: {
    id: 2,
    name: 'The Emberglass Cascades',
    subtitle: 'Chapter II • Crystal Waterfalls & Ruined Arches',
    worldWidth: 5400,
    worldHeight: 1080,
    spawn: { x: 130, y: 720 },
    exitGate: { x: 5210, y: 650, label: 'Descend to Rootbound Shrine' },
    skyKey: 'l2_sky',
    midKey: 'l2_mid',
    platformKey: 'platform_stone',
    bgmKey: 'bgm_cascades',
    ambientColor: 0x8be9ff,
    fogTint: 0x19364f,
    platforms: [
      { x: 0, y: 790, w: 660, h: 290, kind: 'solid' },
      // Landing after first Echo Thread swing
      { x: 1060, y: 760, w: 340, h: 320, kind: 'solid' },
      // Moving stone platforms
      { x: 1470, y: 720, w: 190, h: 46, kind: 'moving', moveDx: 170, moveDy: 0, moveSpeed: 1.35 },
      { x: 1840, y: 680, w: 190, h: 46, kind: 'moving', moveDx: 0, moveDy: -130, moveSpeed: 1.2 },
      // Upper crystal terrace & fragile crystal vault
      { x: 2120, y: 710, w: 260, h: 48, kind: 'solid' },
      { x: 2380, y: 900, w: 280, h: 180, kind: 'solid' }, // secret vault floor under fragile slab
      { x: 2560, y: 710, w: 360, h: 370, kind: 'solid' }, // checkpoint 1
      // Falling ruins & dual Echo Thread chasm
      { x: 2980, y: 700, w: 160, h: 44, kind: 'falling' },
      { x: 3200, y: 660, w: 160, h: 44, kind: 'falling' },
      { x: 3320, y: 380, w: 210, h: 44, kind: 'solid' }, // high secret platform
      // Mid canyon island with water current lift
      { x: 3560, y: 760, w: 460, h: 320, kind: 'solid' },
      // Puzzle bridge with Rune Gate unlocked by Echo Pull or Pressure Plate
      { x: 4060, y: 720, w: 560, h: 360, kind: 'solid' },
      { x: 4320, y: 530, w: 44, h: 190, kind: 'gate', gateId: 'gate_l2' },
      // High waterfall secret alcove
      { x: 4470, y: 465, w: 210, h: 44, kind: 'solid' },
      // Final climb to Rootbound Shrine entrance
      { x: 4670, y: 740, w: 730, h: 340, kind: 'solid' },
      { x: 4920, y: 640, w: 180, h: 44, kind: 'solid' },
    ],
    bounces: [
      { x: 2510, y: 900, power: 820 }, // hop back out of secret vault
      { x: 3880, y: 760, power: 760 },
    ],
    vines: [],
    anchors: [
      { id: 'l2_a1', x: 860, y: 520, kind: 'swing' },
      { id: 'l2_a2', x: 3140, y: 450, kind: 'swing' },
      { id: 'l2_a3', x: 3430, y: 470, kind: 'swing' },
      { id: 'l2_pull1', x: 4170, y: 540, kind: 'pull', targetGateId: 'gate_l2' },
    ],
    fragiles: [
      { x: 2380, y: 710, w: 180, h: 46 },
    ],
    plates: [
      { id: 'l2_plate1', x: 4160, y: 720, targetGateId: 'gate_l2' },
    ],
    enemies: [
      { id: 'l2_e1', type: 'wisp', x: 1220, y: 640, patrolMinX: 1090, patrolMaxX: 1360, floatAmp: 32 },
      { id: 'l2_e2', type: 'spriggan', x: 2740, y: 710, patrolMinX: 2600, patrolMaxX: 2880 },
      { id: 'l2_e3', type: 'wisp', x: 3750, y: 630, patrolMinX: 3600, patrolMaxX: 3960, floatAmp: 30 },
      { id: 'l2_e4', type: 'golem', x: 4860, y: 740, patrolMinX: 4700, patrolMaxX: 5050 },
    ],
    collectibles: [
      { id: 'l2_g1', type: 'glimmer', x: 430, y: 720 },
      { id: 'l2_g2', type: 'glimmer', x: 760, y: 600 },
      { id: 'l2_g3', type: 'glimmer', x: 960, y: 600 },
      { id: 'l2_g4', type: 'glimmer', x: 1550, y: 640 },
      { id: 'l2_g5', type: 'glimmer', x: 1930, y: 520 },
      { id: 'l2_g6', type: 'glimmer', x: 2430, y: 830, secret: true },
      { id: 'l2_g7', type: 'glimmer', x: 3140, y: 540 },
      { id: 'l2_g8', type: 'glimmer', x: 3430, y: 540 },
      { id: 'l2_g9', type: 'glimmer', x: 4220, y: 650 },
      { id: 'l2_g10', type: 'glimmer', x: 4990, y: 575 },
      // 3 Echo Seeds
      { id: 'l2_seed_1', type: 'echo_seed', x: 2480, y: 835, secret: true },
      { id: 'l2_seed_2', type: 'echo_seed', x: 3425, y: 320, secret: true },
      { id: 'l2_seed_3', type: 'echo_seed', x: 4575, y: 405, secret: true },
    ],
    checkpoints: [
      { id: 'l2_cp1', x: 2640, y: 710 },
      { id: 'l2_cp2', x: 4720, y: 740 },
    ],
    hazards: [
      { x: 1270, y: 760, w: 90, h: 36, kind: 'thorns' },
      { x: 3640, y: 760, w: 95, h: 36, kind: 'thorns' },
    ],
    currents: [
      { x: 1730, y: 520, w: 120, h: 280, pushX: 55, pushY: -220 },
      { x: 3820, y: 500, w: 130, h: 250, pushX: 70, pushY: -200 },
    ],
    waterfalls: [
      { x: 780, y: 120, w: 190, h: 960 },
      { x: 1700, y: 90, w: 180, h: 990 },
      { x: 3080, y: 100, w: 220, h: 980 },
      { x: 4440, y: 120, w: 190, h: 960 },
    ],
    secretCovers: [
      { x: 2380, y: 758, w: 180, h: 140, hintText: 'Crystal Vault' },
    ],
    flowers: [
      { x: 320, y: 790, scale: 0.34 },
      { x: 1140, y: 760, scale: 0.32 },
      { x: 2790, y: 710, scale: 0.35 },
      { x: 5100, y: 740, scale: 0.36 },
    ],
    tutorials: [
      {
        id: 'tut_thread',
        x: 520,
        y: 720,
        title: 'Echo Thread',
        body: 'Press K near a glowing cyan Anchor Ring to grapple and swing!',
      },
      {
        id: 'tut_pound',
        x: 2150,
        y: 650,
        title: 'Ground Pound',
        body: 'Press S or Down Arrow in mid-air to Ground Pound cracked crystal & switches!',
      },
      {
        id: 'tut_pull',
        x: 4070,
        y: 660,
        title: 'Crystal Mechanism',
        body: 'Press K at the Rune Ring or Ground Pound the stone plate to open the gate!',
      },
    ],
  },

  3: {
    id: 3,
    name: 'The Rootbound Shrine',
    subtitle: 'Chapter III • Heart of the Ancient Tree & Brambleback',
    worldWidth: 5200,
    worldHeight: 960,
    spawn: { x: 140, y: 700 },
    skyKey: 'l3_sky',
    midKey: 'l3_mid',
    platformKey: 'platform_shrine',
    bgmKey: 'bgm_cascades',
    ambientColor: 0x5bf0dc,
    fogTint: 0x101c33,
    hasBoss: true,
    bossArena: {
      triggerX: 3920,
      leftWallX: 3820,
      rightWallX: 5080,
      floorY: 780,
      bossX: 4820,
      bossY: 780,
    },
    platforms: [
      { x: 0, y: 780, w: 800, h: 180, kind: 'solid' },
      // Ruined steps & golem courtyard
      { x: 860, y: 710, w: 200, h: 44, kind: 'solid' },
      { x: 1120, y: 780, w: 540, h: 180, kind: 'solid' },
      { x: 1310, y: 495, w: 200, h: 44, kind: 'solid' }, // secret upper arch
      // Temple gate & pressure plate chamber
      { x: 1720, y: 760, w: 820, h: 200, kind: 'solid' },
      { x: 2090, y: 515, w: 220, h: 44, kind: 'solid' },
      { x: 2300, y: 570, w: 46, h: 190, kind: 'gate', gateId: 'gate_l3' },
      // Subterranean Echo Thread chasm
      { x: 2630, y: 700, w: 180, h: 44, kind: 'moving', moveDx: 140, moveDy: 0, moveSpeed: 1.4 },
      { x: 3140, y: 690, w: 170, h: 44, kind: 'falling' },
      { x: 3180, y: 455, w: 210, h: 44, kind: 'solid' }, // secret root alcove
      // Sanctuary checkpoint before Boss Arena
      { x: 3440, y: 780, w: 1760, h: 180, kind: 'solid' },
      // Boss Arena side resonance ledges
      { x: 3950, y: 615, w: 210, h: 42, kind: 'solid' },
      { x: 4720, y: 615, w: 210, h: 42, kind: 'solid' },
    ],
    bounces: [
      { x: 1180, y: 780, power: 790 },
      { x: 3880, y: 780, power: 720 },
    ],
    vines: [],
    anchors: [
      { id: 'l3_a1', x: 2960, y: 480, kind: 'swing' },
      { id: 'l3_boss_anchor', x: 4450, y: 430, kind: 'swing' },
    ],
    fragiles: [],
    plates: [
      { id: 'l3_plate_gate', x: 1920, y: 760, targetGateId: 'gate_l3' },
      { id: 'l3_boss_node_l', x: 4055, y: 615, bossNode: true },
      { id: 'l3_boss_node_r', x: 4825, y: 615, bossNode: true },
    ],
    enemies: [
      { id: 'l3_e1', type: 'golem', x: 1450, y: 780, patrolMinX: 1260, patrolMaxX: 1620 },
      { id: 'l3_e2', type: 'wisp', x: 2150, y: 430, patrolMinX: 2040, patrolMaxX: 2300, floatAmp: 25 },
      { id: 'l3_e3', type: 'spriggan', x: 2040, y: 760, patrolMinX: 1820, patrolMaxX: 2220 },
      { id: 'l3_e4', type: 'golem', x: 3620, y: 780, patrolMinX: 3480, patrolMaxX: 3760 },
    ],
    collectibles: [
      { id: 'l3_g1', type: 'glimmer', x: 520, y: 715 },
      { id: 'l3_g2', type: 'glimmer', x: 960, y: 645 },
      { id: 'l3_g3', type: 'glimmer', x: 1410, y: 435 },
      { id: 'l3_g4', type: 'glimmer', x: 1920, y: 685 },
      { id: 'l3_g5', type: 'glimmer', x: 2700, y: 625 },
      { id: 'l3_g6', type: 'glimmer', x: 2960, y: 550 },
      { id: 'l3_g7', type: 'glimmer', x: 3560, y: 710 },
      // 3 Echo Seeds
      { id: 'l3_seed_1', type: 'echo_seed', x: 1410, y: 435, secret: true },
      { id: 'l3_seed_2', type: 'echo_seed', x: 2200, y: 455, secret: true },
      { id: 'l3_seed_3', type: 'echo_seed', x: 3285, y: 395, secret: true },
    ],
    checkpoints: [
      { id: 'l3_cp1', x: 2450, y: 760 },
      { id: 'l3_cp2', x: 3770, y: 780 },
    ],
    hazards: [
      { x: 1290, y: 780, w: 90, h: 36, kind: 'thorns' },
      { x: 1790, y: 760, w: 80, h: 36, kind: 'thorns' },
      { x: 2380, y: 760, w: 80, h: 36, kind: 'thorns' },
    ],
    currents: [],
    waterfalls: [],
    secretCovers: [],
    flowers: [
      { x: 310, y: 780, scale: 0.34 },
      { x: 2490, y: 760, scale: 0.32 },
      { x: 3820, y: 780, scale: 0.34 },
    ],
    tutorials: [
      {
        id: 'tut_boss_hint',
        x: 3760,
        y: 720,
        title: 'Guardian Ahead: Brambleback',
        body: 'Strike directly (J) or Ground Pound (S) the raised Resonance Plates to stun!',
      },
    ],
  },
};

import Phaser from 'phaser';

interface ScarfNode {
  x: number;
  y: number;
}

/**
 * Dynamic multi-segment magical scarf physics ribbon attached to Tavi's shoulders.
 * Trails gracefully during movement, billows upward when gliding, and flares with golden thread shimmer.
 */
export class ScarfTrail {
  private nodes: ScarfNode[] = [];
  private gfx: Phaser.GameObjects.Graphics;
  private readonly count = 11;
  private readonly segLen = 9;
  private time = 0;

  constructor(scene: Phaser.Scene, startX: number, startY: number, depth = 19) {
    this.gfx = scene.add.graphics().setDepth(depth);
    for (let i = 0; i < this.count; i++) {
      this.nodes.push({ x: startX - i * this.segLen, y: startY });
    }
  }

  reset(x: number, y: number): void {
    for (let i = 0; i < this.count; i++) {
      this.nodes[i].x = x - i * 4;
      this.nodes[i].y = y;
    }
  }

  update(
    dt: number,
    anchorX: number,
    anchorY: number,
    facing: number,
    vx: number,
    vy: number,
    gliding: boolean,
    groundPounding: boolean
  ): void {
    this.time += dt;
    this.nodes[0].x = anchorX;
    this.nodes[0].y = anchorY;

    const windX = -facing * (gliding ? 95 : 48) - vx * 0.16;
    const windY = gliding ? -130 : groundPounding ? -160 : -vy * 0.1 + Math.sin(this.time * 7) * 24;

    for (let i = 1; i < this.count; i++) {
      const prev = this.nodes[i - 1];
      const cur = this.nodes[i];
      const wave = Math.sin(this.time * 8.5 - i * 0.65) * (gliding ? 55 : 28);

      cur.x += (windX * 1.4) * dt;
      cur.y += (windY + wave) * dt;

      const dx = cur.x - prev.x;
      const dy = cur.y - prev.y;
      const dist = Math.hypot(dx, dy) || 0.001;
      const targetLen = gliding ? this.segLen * 1.15 : this.segLen;
      if (dist > targetLen) {
        cur.x = prev.x + (dx / dist) * targetLen;
        cur.y = prev.y + (dy / dist) * targetLen;
      }
    }

    this.render(gliding, groundPounding);
  }

  private render(gliding: boolean, groundPounding: boolean): void {
    this.gfx.clear();

    // Soft glowing outer teal aura when gliding or pounding
    if (gliding || groundPounding) {
      this.gfx.lineStyle(18, 0x3ef0d0, 0.22);
      this.gfx.beginPath();
      this.gfx.moveTo(this.nodes[0].x, this.nodes[0].y);
      for (let i = 1; i < this.count; i++) {
        this.gfx.lineTo(this.nodes[i].x, this.nodes[i].y);
      }
      this.gfx.strokePath();
    }

    // Tapered teal ribbon segments
    for (let i = 0; i < this.count - 1; i++) {
      const a = this.nodes[i];
      const b = this.nodes[i + 1];
      const t = i / (this.count - 1);
      const width = (1 - t * 0.62) * (gliding ? 14 : 11);
      this.gfx.lineStyle(width, 0x1e8f88, 0.92);
      this.gfx.beginPath();
      this.gfx.moveTo(a.x, a.y);
      this.gfx.lineTo(b.x, b.y);
      this.gfx.strokePath();

      // Luminous gold star-thread edge
      this.gfx.lineStyle(Math.max(1.5, width * 0.25), 0xf6cf6b, 0.85);
      this.gfx.beginPath();
      this.gfx.moveTo(a.x, a.y - width * 0.22);
      this.gfx.lineTo(b.x, b.y - width * 0.22);
      this.gfx.strokePath();
    }
  }

  destroy(): void {
    this.gfx.destroy();
  }
}

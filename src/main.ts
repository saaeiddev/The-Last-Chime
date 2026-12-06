import Phaser from 'phaser';
import { BootScene } from './scenes/BootScene';
import { TitleScene } from './scenes/TitleScene';
import { GameScene } from './scenes/GameScene';

function enableTileSpriteHardwareRepeat(game: Phaser.Game): void {
  const renderer = game.renderer as { renderNodes?: { getNode?: (name: string) => Record<string, unknown> } };
  const nodes = renderer?.renderNodes;
  const submitter = nodes?.getNode?.('SubmitterTileSprite') as { _renderOptions?: { wrapFrame?: boolean } } | undefined;
  const texturer = nodes?.getNode?.('TexturerTileSprite') as {
    _hwRepeatPatched?: boolean;
    run?: (ctx: unknown, go: { isCropped?: boolean }, el: unknown) => void;
    frame?: {
      source?: { glTexture?: { wrapS?: number; wrapT?: number } };
      u0?: number;
      v0?: number;
      u1?: number;
      v1?: number;
    };
    uvMatrix?: { quad: number[] };
  } | undefined;
  if (!submitter || !texturer || texturer._hwRepeatPatched || !texturer.run) return;
  texturer._hwRepeatPatched = true;
  const origRun = texturer.run;
  texturer.run = function (ctx: unknown, go: { isCropped?: boolean }, el: unknown) {
    origRun.call(this, ctx, go, el);
    const f = this.frame;
    const glTex = f?.source?.glTexture;
    const hwRepeat =
      !go.isCropped &&
      glTex?.wrapS === Phaser.Textures.WrapMode.REPEAT &&
      glTex?.wrapT === Phaser.Textures.WrapMode.REPEAT &&
      f?.u0 === 0 &&
      f?.v0 === 1 &&
      f?.u1 === 1 &&
      f?.v1 === 0;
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

const config: Phaser.Types.Core.GameConfig = {
  type: Phaser.AUTO,
  parent: 'game-root',
  width: 1280,
  height: 720,
  backgroundColor: '#070b14',
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
  },
  render: {
    antialias: true,
    mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
  },
  callbacks: {
    postBoot: (game) => {
      enableTileSpriteHardwareRepeat(game);
    },
  },
  scene: [BootScene, TitleScene, GameScene],
};

const game = new Phaser.Game(config);

window.addEventListener('webglcontextlost', (ev) => {
  ev.preventDefault();
});

window.addEventListener('resize', () => {
  if (game.isBooted && game.canvas) {
    game.scale.refresh();
  }
});

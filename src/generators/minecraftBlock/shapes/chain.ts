import { type Generator, type Region } from "@genroot/builder/modules/generator";
import * as Face from "../face";

export const chainOrigin: [number, number] = [160, 129];
const chainWidth = 128;
const chainStripWidth = 12;
const chainSourceStrips: { x: number; flip?: "Horizontal" }[] = [
  { x: 0 },
  { x: 3, flip: "Horizontal" },
  { x: 3 },
  { x: 1.5 },
  { x: 1.5, flip: "Horizontal" },
  { x: 4.5 },
  { x: 4.5, flip: "Horizontal" },
  { x: 0, flip: "Horizontal" },
];

export function drawChain(
  generator: Generator,
  blockId: string,
  ox: number,
  oy: number,
  showFolds: boolean
) {
  const region: Region = [
    ox + chainOrigin[0] - 32,
    oy + chainOrigin[1] - 1,
    chainWidth,
    chainWidth,
  ];
  const faceId = `ChainFace${blockId}`;
  Face.defineInputRegion(generator, faceId, region);

  const firstStripX = region[0] + (chainWidth - chainSourceStrips.length * chainStripWidth) / 2;
  chainSourceStrips.forEach(({ x, flip }, index) => {
    Face.drawFace(
      generator,
      faceId,
      [x, 0, 1.5, 16],
      [firstStripX + index * chainStripWidth, region[1], chainStripWidth, chainWidth],
      flip ? { flip } : undefined
    );
  });

  if (showFolds) {
    for (let seam = 1; seam < chainSourceStrips.length; seam++) {
      const x = firstStripX + seam * chainStripWidth;
      generator.drawFoldLine([x, region[1]], [x, region[1] + chainWidth], false);
    }
  }
}

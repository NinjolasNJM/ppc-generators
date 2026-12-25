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

function splitSourceStrip(sourceX: number, flipped: boolean) {
  const firstPixel = Math.floor(sourceX);
  const startsHalfway = sourceX - firstPixel === 0.5;

  if (startsHalfway) {
    return flipped
      ? [
          { sourceX: firstPixel + 1, destinationWidth: 8 },
          { sourceX: firstPixel, destinationWidth: 4 },
        ]
      : [
          { sourceX: firstPixel, destinationWidth: 4 },
          { sourceX: firstPixel + 1, destinationWidth: 8 },
        ];
  }

  return flipped
    ? [
        { sourceX: firstPixel + 1, destinationWidth: 4 },
        { sourceX: firstPixel, destinationWidth: 8 },
      ]
    : [
        { sourceX: firstPixel, destinationWidth: 8 },
        { sourceX: firstPixel + 1, destinationWidth: 4 },
      ];
}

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
    let destinationX = firstStripX + index * chainStripWidth;
    for (const part of splitSourceStrip(x, flip === "Horizontal")) {
      Face.drawFace(
        generator,
        faceId,
        [part.sourceX, 0, 1, 16],
        [destinationX, region[1], part.destinationWidth, chainWidth]
      );
      destinationX += part.destinationWidth;
    }
  });

  if (showFolds) {
    for (let seam = 1; seam < chainSourceStrips.length; seam++) {
      const x = firstStripX + seam * chainStripWidth;
      generator.drawFoldLine([x, region[1]], [x, region[1] + chainWidth], false);
    }
  }
}

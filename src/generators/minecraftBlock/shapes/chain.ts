import { type Generator, type Region } from "@genroot/builder/modules/generator";
import * as Face from "../face";

const size = 128;
const sw = 12;

export function drawChain(
  generator: Generator,
  blockId: string,
  ox: number,
  oy: number,
  showFolds: boolean
) {
  const region: Region = [ox + 128, oy + 128, size, size];
  const faceId = "Block" + blockId + "Chain";
  Face.defineInputRegion(generator, faceId, region);

  // The eight 12-pixel strips are centered in the region.
  const sx = ox + 128 + (size - 8 * sw) / 2;

  // Source x 0: one full pixel, then half of the next pixel.
  Face.drawFace(generator, faceId, [0, 0, 1, 16], [sx, oy + 128, 8, size]);
  Face.drawFace(generator, faceId, [1, 0, 1, 16], [sx + 8, oy + 128, 4, size]);

  // Source x 3, flipped: half of pixel 4, then pixel 3.
  Face.drawFace(generator, faceId, [4, 0, 1, 16], [sx + 12, oy + 128, 4, size], { flip: "Horizontal" });
  Face.drawFace(generator, faceId, [3, 0, 1, 16], [sx + 16, oy + 128, 8, size], { flip: "Horizontal" });

  // Source x 3: one full pixel, then half of the next pixel.
  Face.drawFace(generator, faceId, [3, 0, 1, 16], [sx + 24, oy + 128, 8, size]);
  Face.drawFace(generator, faceId, [4, 0, 1, 16], [sx + 32, oy + 128, 4, size]);

  // Source x 1.5: half of pixel 1, then pixel 2.
  Face.drawFace(generator, faceId, [1, 0, 1, 16], [sx + 36, oy + 128, 4, size]);
  Face.drawFace(generator, faceId, [2, 0, 1, 16], [sx + 40, oy + 128, 8, size]);

  // Source x 1.5, flipped: pixel 2, then half of pixel 1.
  Face.drawFace(generator, faceId, [2, 0, 1, 16], [sx + 48, oy + 128, 8, size], { flip: "Horizontal" });
  Face.drawFace(generator, faceId, [1, 0, 1, 16], [sx + 56, oy + 128, 4, size], { flip: "Horizontal" });

  // Source x 4.5: half of pixel 4, then pixel 5.
  Face.drawFace(generator, faceId, [4, 0, 1, 16], [sx + 60, oy + 128, 4, size]);
  Face.drawFace(generator, faceId, [5, 0, 1, 16], [sx + 64, oy + 128, 8, size]);

  // Source x 4.5, flipped: pixel 5, then half of pixel 4.
  Face.drawFace(generator, faceId, [5, 0, 1, 16], [sx + 72, oy + 128, 8, size], { flip: "Horizontal" });
  Face.drawFace(generator, faceId, [4, 0, 1, 16], [sx + 80, oy + 128, 4, size], { flip: "Horizontal" });

  // Source x 0, flipped: half of pixel 1, then pixel 0.
  Face.drawFace(generator, faceId, [1, 0, 1, 16], [sx + 84, oy + 128, 4, size], { flip: "Horizontal" });
  Face.drawFace(generator, faceId, [0, 0, 1, 16], [sx + 88, oy + 128, 8, size], { flip: "Horizontal" });

  if (showFolds) {
    for (let seam = 1; seam < 8; seam++) {
      const foldX = sx + seam * sw;
      generator.drawFoldLine([foldX, oy + 128], [foldX, oy + 128 + size], false);
    }
  }
}

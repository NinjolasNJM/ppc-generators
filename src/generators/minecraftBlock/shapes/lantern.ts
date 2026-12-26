import { type Generator, type Region } from "@genroot/builder/modules/generator";
import { drawCuboidFolds } from "../../_common/cuboidFolds";
import { drawCuboidTabs } from "../../_common/cuboidTabs";
import * as Face from "../face";

type Faces = {
  top: Region;
  bottom: Region;
  right: Region;
  front: Region;
  left: Region;
  back: Region;
};

// These positions are relative to ox and oy.
export const x1 = 80;
export const y1 = 144;
export const x2 = 104;
export const y2 = 48;

const [bw, bh, bd] = [48, 56, 48];
const [tw, th, td] = [32, 16, 32];

const size = 128;
const cw = 12;
const ch = 48;

function makeFaces(x: number, y: number, w: number, h: number, d: number): Faces {
  return {
    top: [x + d, y, w, d],
    bottom: [x + d, y + d + h, w, d],
    right: [x, y + d, d, h],
    front: [x + d, y + d, w, h],
    left: [x + d + w, y + d, d, h],
    back: [x + d * 2 + w, y + d, w, h],
  };
}

export function drawLantern(
  generator: Generator,
  blockId: string,
  ox: number,
  oy: number,
  showFolds: boolean
) {
  const faceId = "Block" + blockId + "Lantern";
  const bx = ox + x1;
  const by = oy + y1;
  const tx = ox + x2;
  const ty = oy + y2;
  const bodyFaces = makeFaces(bx, by, bw, bh, bd);
  const topFaces = makeFaces(tx, ty, tw, th, td);

  Face.defineInputRegion(generator, faceId, bodyFaces.front);

  Face.drawFace(generator, faceId, [0, 9, 6, 6], bodyFaces.top);
  Face.drawFace(generator, faceId, [0, 9, 6, 6], bodyFaces.bottom);
  Face.drawFace(generator, faceId, [0, 2, 6, 7], bodyFaces.right);
  Face.drawFace(generator, faceId, [0, 2, 6, 7], bodyFaces.front);
  Face.drawFace(generator, faceId, [0, 2, 6, 7], bodyFaces.left);
  Face.drawFace(generator, faceId, [0, 2, 6, 7], bodyFaces.back);

  Face.drawFace(generator, faceId, [1, 10, 4, 4], topFaces.top);
  Face.drawFace(generator, faceId, [1, 10, 4, 4], topFaces.bottom);
  Face.drawFace(generator, faceId, [1, 0, 4, 2], topFaces.right);
  Face.drawFace(generator, faceId, [1, 0, 4, 2], topFaces.front);
  Face.drawFace(generator, faceId, [1, 0, 4, 2], topFaces.left);
  Face.drawFace(generator, faceId, [1, 0, 4, 2], topFaces.back);

  // Chain. If another type is chain, then move the x and y to be right below it.

  // The eight 12-pixel strips are centered in the region.
  const otherBlockId = blockId === "1" ? "2" : "1";
  const chainBelow = generator.getSelectInputValue("Number of Blocks") === "2" && generator.getSelectInputValue(`Block ${otherBlockId} Type`) === "Chain";
  const cx = chainBelow ? ox + 128 + (size - 8 * cw) / 2 : ox + 320;
  const cy = chainBelow ? 16 + 400 * (Number(otherBlockId) - 1) + 256 : oy + 120;
  // (11, 0), (11, 6)f, (11, 6), (12.5, 0), (12.5, 0)f, (12.5, 6), (12.5, 6)f, (11, 0)f

  // (11, 0): one full pixel, then half of the next pixel.
  Face.drawFace(generator, faceId, [11, 0, 1, 6], [cx, cy, 8, ch]);
  Face.drawFace(generator, faceId, [12, 0, 1, 6], [cx + 8, cy, 4, ch]);

  // (11, 6) flipped: half of pixel 12, then pixel 11.
  Face.drawFace(generator, faceId, [12, 6, 1, 6], [cx + 12, cy, 4, ch], { flip: "Horizontal" });
  Face.drawFace(generator, faceId, [11, 6, 1, 6], [cx + 16, cy, 8, ch], { flip: "Horizontal" });

  // (11, 6): one full pixel, then half of the next pixel.
  Face.drawFace(generator, faceId, [11, 6, 1, 6], [cx + 24, cy, 8, ch]);
  Face.drawFace(generator, faceId, [12, 6, 1, 6], [cx + 32, cy, 4, ch]);

  // (12.5, 0): half of pixel 12, then pixel 13.
  Face.drawFace(generator, faceId, [12, 0, 1, 6], [cx + 36, cy, 4, ch]);
  Face.drawFace(generator, faceId, [13, 0, 1, 6], [cx + 40, cy, 8, ch]);

  // (12.5, 0) flipped: pixel 13, then half of pixel 12.
  Face.drawFace(generator, faceId, [13, 0, 1, 6], [cx + 48, cy, 8, ch], { flip: "Horizontal" });
  Face.drawFace(generator, faceId, [12, 0, 1, 6], [cx + 56, cy, 4, ch], { flip: "Horizontal" });

  // (12.5, 6): half of pixel 12, then pixel 13.
  Face.drawFace(generator, faceId, [12, 6, 1, 6], [cx + 60, cy, 4, ch]);
  Face.drawFace(generator, faceId, [13, 6, 1, 6], [cx + 64, cy, 8, ch]);

  // (12.5, 6) flipped: pixel 13, then half of pixel 12.
  Face.drawFace(generator, faceId, [13, 6, 1, 6], [cx + 72, cy, 8, ch], { flip: "Horizontal" });
  Face.drawFace(generator, faceId, [12, 6, 1, 6], [cx + 80, cy, 4, ch], { flip: "Horizontal" });

  // (11, 0) flipped: half of pixel 12, then pixel 11.
  Face.drawFace(generator, faceId, [12, 0, 1, 6], [cx + 84, cy, 4, ch], { flip: "Horizontal" });
  Face.drawFace(generator, faceId, [11, 0, 1, 6], [cx + 88, cy, 8, ch], { flip: "Horizontal" });

  if (showFolds) {
    for (let seam = 1; seam < 8; seam++) {
      const foldX = cx + seam * cw;
      generator.drawFoldLine([foldX, cy], [foldX, cy + ch], false);
    }
  }

  drawCuboidTabs(generator, [bx, by], [bw, bh, bd], {
    maxHeight: 12,
  });
  drawCuboidTabs(generator, [tx, ty], [tw, th, td], {
    maxHeight: 8,
  });

  if (showFolds) {
    drawCuboidFolds(generator, [bx, by], [bw, bh, bd], {
      orientation: "West",
      foldType: "light",
    });
    drawCuboidFolds(generator, [tx, ty], [tw, th, td], {
      orientation: "West",
      foldType: "light",
    });
  }
}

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

import { type Generator, type Region } from "@genroot/builder/modules/generator";
import { drawCuboidFolds } from "../../_common/cuboidFolds";
import { drawCuboidTabs } from "../../_common/cuboidTabs";
import * as Face from "../face";

type Orientation = "North" | "East" | "South" | "West";
type Dimensions = [number, number, number];
type LanternFaces = {
  top: Region;
  bottom: Region;
  right: Region;
  front: Region;
  left: Region;
  back: Region;
};

// Keep these independent anchors easy to adjust while tuning the sheet layout.
export const x1 = 80;
export const y1 = 144;
export const x2 = 104;
export const y2 = 48;

const bodyDimensions: Dimensions = [48, 56, 48];
const topDimensions: Dimensions = [32, 16, 32];

function makeFaces(
  [x, y]: [number, number],
  [w, h, d]: Dimensions,
  orientation: Orientation = "West"
): LanternFaces {
  switch (orientation) {
    case "East":
      return {
        top: [x + w + d, y, w, d],
        bottom: [x + w + d, y + d + h, w, d],
        right: [x + w, y + d, d, h],
        front: [x + w + d, y + d, w, h],
        left: [x + w * 2 + d, y + d, d, h],
        back: [x, y + d, w, h],
      };
    case "North":
      return {
        top: [x + d, y, w, d],
        bottom: [x + d, y + d + h, w, d],
        right: [x, y + d, d, h],
        front: [x + d, y + d, w, h],
        left: [x + d + w, y + d, d, h],
        back: [x + d, y + d * 2 + h, w, h],
      };
    case "South":
      return {
        top: [x + d, y + h, w, d],
        bottom: [x + d, y + h * 2 + d, w, d],
        right: [x, y + h + d, d, h],
        front: [x + d, y + h + d, w, h],
        left: [x + d + w, y + h + d, d, h],
        back: [x + d, y, w, h],
      };
    case "West":
      return {
        top: [x + d, y, w, d],
        bottom: [x + d, y + d + h, w, d],
        right: [x, y + d, d, h],
        front: [x + d, y + d, w, h],
        left: [x + d + w, y + d, d, h],
        back: [x + d * 2 + w, y + d, w, h],
      };
  }
}

const bodySources: LanternFaces = {
  top: [0, 9, 6, 6],
  bottom: [0, 9, 6, 6],
  right: [0, 2, 6, 7],
  front: [0, 2, 6, 7],
  left: [0, 2, 6, 7],
  back: [0, 2, 6, 7],
};

const topSources: LanternFaces = {
  top: [1, 10, 4, 4],
  bottom: [1, 10, 4, 4],
  right: [1, 0, 4, 2],
  front: [1, 0, 4, 2],
  left: [1, 0, 4, 2],
  back: [1, 0, 4, 2],
};

function drawCuboid(
  generator: Generator,
  faceId: string,
  position: [number, number],
  dimensions: Dimensions,
  sources: LanternFaces,
  maxHeight: number,
  showFolds: boolean
) {
  const faces = makeFaces(position, dimensions, "West");
  Face.drawFace(generator, faceId, sources.top, faces.top);
  Face.drawFace(generator, faceId, sources.bottom, faces.bottom);
  Face.drawFace(generator, faceId, sources.right, faces.right);
  Face.drawFace(generator, faceId, sources.front, faces.front);
  Face.drawFace(generator, faceId, sources.left, faces.left);
  Face.drawFace(generator, faceId, sources.back, faces.back);
  drawCuboidTabs(generator, position, dimensions, {
    orientation: "West",
    baseDimensions: [128, 128, 128],
    maxHeight,
  });
  if (showFolds) {
    drawCuboidFolds(generator, position, dimensions, {
      orientation: "West",
      foldType: "light",
    });
  }
}

export function drawLantern(
  generator: Generator,
  blockId: string,
  ox: number,
  oy: number,
  showFolds: boolean
) {
  const faceId = `LanternFace${blockId}`;
  const bodyPosition: [number, number] = [ox + x1, oy + y1];
  const topPosition: [number, number] = [ox + x2, oy + y2];
  const bodyFaces = makeFaces(bodyPosition, bodyDimensions, "West");
  Face.defineInputRegion(generator, faceId, bodyFaces.front);

  drawCuboid(generator, faceId, bodyPosition, bodyDimensions, bodySources, 12, showFolds);
  drawCuboid(generator, faceId, topPosition, topDimensions, topSources, 8, showFolds);
}

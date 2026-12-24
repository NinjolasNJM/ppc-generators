import {
  type Generator,
  type Region,
} from "@genroot/builder/modules/generator";
import { drawCuboidFolds } from "../../_common/cuboidFolds";
import { drawCuboidTabs } from "../../_common/cuboidTabs";
import * as Face from "../face";

type Faces = {
  // fence post

  top: Region;
  bottom: Region;
  right: Region;
  front: Region;
  left: Region;
  back: Region;

  // short fence rail 1

  stop1: Region;
  sbottom1: Region;
  sright1: Region;
  sfront1: Region;
  sleft1: Region;
  sback1: Region;

  // short fence rail 2

  stop2: Region;
  sbottom2: Region;
  sright2: Region;
  sfront2: Region;
  sleft2: Region;
  sback2: Region;

  // long fence rail 1

  ltop1: Region;
  lbottom1: Region;
  lright1: Region;
  lfront1: Region;
  lleft1: Region;
  lback1: Region;
  l2top1: Region;
  l2bottom1: Region;
  l2front1: Region;
  l2back1: Region;

  // long fence rail 2

  ltop2: Region;
  lbottom2: Region;
  lright2: Region;
  lfront2: Region;
  lleft2: Region;
  lback2: Region;
  l2top2: Region;
  l2bottom2: Region;
  l2front2: Region;
  l2back2: Region;
};

const size = 128;
const size2 = 16;
const size3 = 24;
const sizel = 96;
const x0 = 160;
const x1 = -1;
const x2 = 320;
const y1 = 96;
const y2 = 208;

function makeFaces(ox: number, oy: number): Faces {
  return {
    // fence post
    top: [ox + x0 + size / 4, oy + (size * 3) / 4, size / 4, size / 4],
    bottom: [ox + x0 + size / 4, oy + size * 2, size / 4, size / 4],
    right: [ox + x0 + size / 2, oy + size, size / 4, size],
    front: [ox + x0 + size / 4, oy + size, size / 4, size],
    left: [ox + x0, oy + size, size / 4, size],
    back: [ox + x0 + (size * 3) / 4, oy + size, size / 4, size],
    // short fence rail 1
    stop1: [ox + x1 + size2, oy + y1, sizel / 2, size2],
    sbottom1: [ox + x1 + size2, oy + y1 + size2 + size3, sizel / 2, size2],
    sright1: [ox + x1 + size2 + sizel / 2, oy + y1 + size2, size2, size3],
    sfront1: [ox + x1 + size2, oy + y1 + size2, sizel / 2, size3],
    sleft1: [ox + x1, oy + y1 + size2, size2, size3],
    sback1: [ox + x1 + size2, oy + y1 + size2 * 2 + size3, sizel / 2, size3],
    // short fence rail 2
    stop2: [ox + x1 + size2, oy + y2, sizel / 2, size2],
    sbottom2: [ox + x1 + size2, oy + y2 + size2 + size3, sizel / 2, size2],
    sright2: [ox + x1 + size2 + sizel / 2, oy + y2 + size2, size2, size3],
    sfront2: [ox + x1 + size2, oy + y2 + size2, sizel / 2, size3],
    sleft2: [ox + x1, oy + y2 + size2, size2, size3],
    sback2: [ox + x1 + size2, oy + y2 + size2 * 2 + size3, sizel / 2, size3],
    // long fence rail 1
    ltop1: [ox + x2 + size2, oy + y1, sizel / 2, size2],
    lbottom1: [ox + x2 + size2, oy + y1 + size2 + size3, sizel / 2, size2],
    lright1: [ox + x2 + size2 + sizel, oy + y1 + size2, size2, size3],
    lfront1: [ox + x2 + size2, oy + y1 + size2, sizel / 2, size3],
    lleft1: [ox + x2, oy + y1 + size2, size2, size3],
    lback1: [ox + x2 + size2, oy + y1 + size2 * 2 + size3, sizel / 2, size3],
    l2top1: [ox + x2 + size2 + sizel / 2, oy + y1, sizel / 2, size2],
    l2bottom1: [
      ox + x2 + size2 + sizel / 2,
      oy + y1 + size2 + size3,
      sizel / 2,
      size2,
    ],
    l2front1: [ox + x2 + size2 + sizel / 2, oy + y1 + size2, sizel / 2, size3],
    l2back1: [
      ox + x2 + size2 + sizel / 2,
      oy + y1 + size2 * 2 + size3,
      sizel / 2,
      size3,
    ],
    // long fence rail 2
    ltop2: [ox + x2 + size2, oy + y2, sizel / 2, size2],
    lbottom2: [ox + x2 + size2, oy + y2 + size2 + size3, sizel / 2, size2],
    lright2: [ox + x2 + size2 + sizel, oy + y2 + size2, size2, size3],
    lfront2: [ox + x2 + size2, oy + y2 + size2, sizel / 2, size3],
    lleft2: [ox + x2, oy + y2 + size2, size2, size3],
    lback2: [ox + x2 + size2, oy + y2 + size2 * 2 + size3, sizel / 2, size3],
    l2top2: [ox + x2 + size2 + sizel / 2, oy + y2, sizel / 2, size2],
    l2bottom2: [
      ox + x2 + size2 + sizel / 2,
      oy + y2 + size2 + size3,
      sizel / 2,
      size2,
    ],
    l2front2: [ox + x2 + size2 + sizel / 2, oy + y2 + size2, sizel / 2, size3],
    l2back2: [
      ox + x2 + size2 + sizel / 2,
      oy + y2 + size2 * 2 + size3,
      sizel / 2,
      size3,
    ],
  };
}

type RailDraw = {
  face: "Top" | "Bottom" | "Right" | "Front" | "Left" | "Back";
  source: Region;
  destination: Region;
  rotate?: number;
};

function shiftRegion([x, y, width, height]: Region, dx: number): Region {
  return [x + dx, y, width, height];
}

function drawRailPair(
  generator: Generator,
  blockId: string,
  regions: Faces,
  type: string,
  destinationX: number
) {
  const sourceAnchorX = type === "Long" ? x2 : x1;
  const dx = destinationX - sourceAnchorX;
  const rails: RailDraw[][] = type === "Long"
    ? [
        [
          { face: "Top", source: [10, 7, 6, 2], destination: regions.ltop1 },
          { face: "Bottom", source: [10, 7, 6, 2], destination: regions.lbottom1 },
          { face: "Right", source: [7, 1, 2, 3], destination: regions.lright1 },
          { face: "Front", source: [10, 1, 6, 3], destination: regions.lfront1 },
          { face: "Left", source: [7, 1, 2, 3], destination: regions.lleft1 },
          { face: "Back", source: [0, 1, 6, 3], destination: regions.lback1, rotate: 180 },
          { face: "Top", source: [0, 7, 6, 2], destination: regions.l2top1 },
          { face: "Bottom", source: [0, 7, 6, 2], destination: regions.l2bottom1 },
          { face: "Front", source: [0, 1, 6, 3], destination: regions.l2front1 },
          { face: "Back", source: [7, 1, 6, 3], destination: regions.l2back1, rotate: 180 },
        ],
        [
          { face: "Top", source: [10, 7, 6, 2], destination: regions.ltop2 },
          { face: "Bottom", source: [10, 7, 6, 2], destination: regions.lbottom2 },
          { face: "Right", source: [7, 7, 2, 3], destination: regions.lright2 },
          { face: "Front", source: [10, 7, 6, 3], destination: regions.lfront2 },
          { face: "Left", source: [7, 7, 2, 3], destination: regions.lleft2 },
          { face: "Back", source: [0, 7, 6, 3], destination: regions.lback2, rotate: 180 },
          { face: "Top", source: [0, 7, 6, 2], destination: regions.l2top2 },
          { face: "Bottom", source: [0, 7, 6, 2], destination: regions.l2bottom2 },
          { face: "Front", source: [0, 7, 6, 3], destination: regions.l2front2 },
          { face: "Back", source: [7, 7, 6, 3], destination: regions.l2back2, rotate: 180 },
        ],
      ]
    : [
        [
          { face: "Top", source: [10, 7, 6, 2], destination: regions.stop1 },
          { face: "Bottom", source: [10, 7, 6, 2], destination: regions.sbottom1 },
          { face: "Right", source: [7, 1, 2, 3], destination: regions.sright1 },
          { face: "Front", source: [10, 1, 6, 3], destination: regions.sfront1 },
          { face: "Left", source: [7, 1, 2, 3], destination: regions.sleft1 },
          { face: "Back", source: [0, 1, 6, 3], destination: regions.sback1, rotate: 180 },
        ],
        [
          { face: "Top", source: [10, 7, 6, 2], destination: regions.stop2 },
          { face: "Bottom", source: [10, 7, 6, 2], destination: regions.sbottom2 },
          { face: "Right", source: [7, 7, 2, 3], destination: regions.sright2 },
          { face: "Front", source: [10, 7, 6, 3], destination: regions.sfront2 },
          { face: "Left", source: [7, 7, 2, 3], destination: regions.sleft2 },
          { face: "Back", source: [0, 7, 6, 3], destination: regions.sback2, rotate: 180 },
        ],
      ];

  for (const rail of rails) {
    for (const draw of rail) {
      Face.drawFace(
        generator,
        `FenceFace${draw.face}${blockId}`,
        draw.source,
        shiftRegion(draw.destination, dx),
        draw.rotate === undefined ? undefined : { rotate: draw.rotate }
      );
    }
  }
}

function drawRailTabsAndFolds(
  generator: Generator,
  position: [number, number],
  type: string,
  showFolds: boolean,
  baseDimensions: [number, number, number]
) {
  const dimensions: [number, number, number] = [
    type === "Long" ? sizel : sizel / 2,
    size3,
    size2,
  ];
  drawCuboidTabs(generator, position, dimensions, {
    orientation: "North",
    baseDimensions,
    maxHeight: 8,
  });
  if (showFolds) {
    drawCuboidFolds(generator, position, dimensions, {
      orientation: "North",
      foldType: "light",
    });
  }
}

export function drawFence(
  generator: Generator,
  blockId: string,
  ox: number,
  oy: number,
  showFolds: boolean
) {
  const regions = makeFaces(ox, oy);

  Face.defineInputRegion(generator, "FenceFaceTop" + blockId, regions.top);
  Face.defineInputRegion(
    generator,
    "FenceFaceBottom" + blockId,
    regions.bottom
  );
  Face.defineInputRegion(generator, "FenceFaceRight" + blockId, regions.right);
  Face.defineInputRegion(generator, "FenceFaceFront" + blockId, regions.front);
  Face.defineInputRegion(generator, "FenceFaceLeft" + blockId, regions.left);
  Face.defineInputRegion(generator, "FenceFaceBack" + blockId, regions.back);

  Face.drawFace(generator, "FenceFaceTop" + blockId, [6, 6, 4, 4], regions.top);
  Face.drawFace(
    generator,
    "FenceFaceBottom" + blockId,
    [6, 6, 4, 4],
    regions.bottom
  );
  Face.drawFace(
    generator,
    "FenceFaceRight" + blockId,
    [6, 0, 4, 16],
    regions.right
  );
  Face.drawFace(
    generator,
    "FenceFaceFront" + blockId,
    [6, 0, 4, 16],
    regions.front
  );
  Face.drawFace(
    generator,
    "FenceFaceLeft" + blockId,
    [6, 0, 4, 16],
    regions.left
  );
  Face.drawFace(
    generator,
    "FenceFaceBack" + blockId,
    [6, 0, 4, 16],
    regions.back
  );

  const rightRailInputId = "Block " + blockId + " Right Rail Type";
  const leftRailInputId = "Block " + blockId + " Left Rail Type";

  const rightRailType = generator.getSelectInputValue(rightRailInputId) ?? "Short";
  const leftRailType = generator.getSelectInputValue(leftRailInputId) ?? "Long";
  const railControlHeight = y2 - y1 + size2 * 2 + size3 * 2;

  generator.defineRegionInput(
    [ox + x1, oy + y1, size, railControlHeight],
    () => generator.setSelectInputValue(
      rightRailInputId,
      rightRailType === "Short" ? "Long" : "Short"
    ),
    rightRailInputId
  );
  generator.defineRegionInput(
    [ox + x2, oy + y1, size, railControlHeight],
    () => generator.setSelectInputValue(
      leftRailInputId,
      leftRailType === "Short" ? "Long" : "Short"
    ),
    leftRailInputId
  );

  drawRailPair(generator, blockId, regions, rightRailType, x1);
  drawRailPair(generator, blockId, regions, leftRailType, x2);

  const baseDimensions: [number, number, number] = [128, 128, 128];

  drawCuboidTabs(generator, [ox + x0, oy + 96], [32, 128, 32], {
    orientation: "West",
    baseDimensions,
  });
  drawRailTabsAndFolds(generator, [ox + x1, oy + y1], rightRailType, showFolds, baseDimensions);
  drawRailTabsAndFolds(generator, [ox + x1, oy + y2], rightRailType, showFolds, baseDimensions);
  drawRailTabsAndFolds(generator, [ox + x2, oy + y1], leftRailType, showFolds, baseDimensions);
  drawRailTabsAndFolds(generator, [ox + x2, oy + y2], leftRailType, showFolds, baseDimensions);

  if (showFolds) {
    drawCuboidFolds(generator, [ox + x0, oy + 96], [32, 128, 32], {
      orientation: "West",
      foldType: "light",
    });
  }
}

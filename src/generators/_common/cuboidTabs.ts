import {
  type Generator,
  type Region,
} from "@genroot/builder/modules/generator";
import {
  type TabOrientation,
  type TabType,
} from "@genroot/builder/modules/renderers/drawTab";
import { type Dimensions, type Position, type Rectangle } from "./cuboid";

const maxEdgeRegionThickness = (16 * 800) / 100 / 4;

export type CuboidTabFace = "right" | "left" | "back" | "front" | "top" | "bottom";
export type CuboidTabEdge = "Top" | "Bottom" | "Left" | "Right";
export type CuboidTabOrientation = "East" | "West" | "North" | "South";

export type CuboidTabPlacement = {
  face: CuboidTabFace;
  edge: CuboidTabEdge;
};

export type CuboidTabOptions = {
  baseDimensions?: Dimensions;
  maxHeight?: number;
  orientation?: CuboidTabOrientation;
  placements?: CuboidTabPlacement[];
  showFoldLine?: boolean;
  tabAngle?: number;
  tabType?: TabType;
  tabColor?: string;
};

// Edit these lists independently to change the tab layout for an orientation.
export const cuboidTabPlacementsByOrientation: Record<
  CuboidTabOrientation,
  CuboidTabPlacement[]
> = {
  West: [
    { face: "right", edge: "Top" }, { face: "right", edge: "Bottom" },
    { face: "right", edge: "Left" }, { face: "left", edge: "Top" },
    { face: "left", edge: "Bottom" }, { face: "back", edge: "Top" },
    { face: "back", edge: "Bottom" },
  ],
  East: [
    { face: "back", edge: "Top" }, { face: "back", edge: "Bottom" },
    { face: "right", edge: "Top" }, { face: "right", edge: "Bottom" },
    { face: "left", edge: "Top" }, { face: "left", edge: "Bottom" },
    { face: "left", edge: "Right" },
  ],
  North: [
    { face: "top", edge: "Top" }, { face: "top", edge: "Right" },
    { face: "top", edge: "Left" }, { face: "bottom", edge: "Right" },
    { face: "bottom", edge: "Left" }, { face: "back", edge: "Right" },
    { face: "back", edge: "Left" },
  ],
  South: [
    { face: "top", edge: "Right" }, { face: "top", edge: "Left" },
    { face: "bottom", edge: "Right" }, { face: "bottom", edge: "Left" },
    { face: "bottom", edge: "Bottom" }, { face: "back", edge: "Right" },
    { face: "back", edge: "Left" },
  ],
};

export function getDioramaEdgeTabThickness(
  baseSize: number,
  faceSize: number,
  maxHeight = Number.POSITIVE_INFINITY
): number {
  return Math.min(baseSize / 4, maxEdgeRegionThickness, faceSize / 2, maxHeight);
}

function makeWestCuboidFaces(
  [x, y]: Position,
  [w, h, d]: Dimensions,
  [baseW, , baseD]: Dimensions
): Record<
  CuboidTabFace,
  {
    baseHeight: number;
    baseWidth: number;
    rectangle: Rectangle;
  }
> {
  return {
    right: {
      baseWidth: baseD,
      baseHeight: baseD,
      rectangle: [x, y + d, d, h],
    },
    left: {
      baseWidth: baseD,
      baseHeight: baseD,
      rectangle: [x + d + w, y + d, d, h],
    },
    back: {
      baseWidth: baseW,
      baseHeight: baseD,
      rectangle: [x + d * 2 + w, y + d, w, h],
    },
    front: { baseWidth: baseW, baseHeight: baseD, rectangle: [x + d, y + d, w, h] },
    top: { baseWidth: baseW, baseHeight: baseD, rectangle: [x + d, y, w, d] },
    bottom: { baseWidth: baseW, baseHeight: baseD, rectangle: [x + d, y + d + h, w, d] },
  };
}

function makeEastCuboidFaces(
  [x, y]: Position,
  [w, h, d]: Dimensions,
  [baseW, , baseD]: Dimensions
): ReturnType<typeof makeWestCuboidFaces> {
  return {
    right: { baseWidth: baseD, baseHeight: baseD, rectangle: [x + w, y + d, d, h] },
    left: { baseWidth: baseD, baseHeight: baseD, rectangle: [x + w * 2 + d, y + d, d, h] },
    back: { baseWidth: baseW, baseHeight: baseD, rectangle: [x, y + d, w, h] },
    front: { baseWidth: baseW, baseHeight: baseD, rectangle: [x + w + d, y + d, w, h] },
    top: { baseWidth: baseW, baseHeight: baseD, rectangle: [x + w + d, y, w, d] },
    bottom: { baseWidth: baseW, baseHeight: baseD, rectangle: [x + w + d, y + d + h, w, d] },
  };
}

function makeNorthCuboidFaces(
  [x, y]: Position,
  [w, h, d]: Dimensions,
  [baseW, , baseD]: Dimensions
): ReturnType<typeof makeWestCuboidFaces> {
  return {
    top: { baseWidth: baseW, baseHeight: baseD, rectangle: [x + d, y, w, d] },
    bottom: { baseWidth: baseW, baseHeight: baseD, rectangle: [x + d, y + d + h, w, d] },
    right: { baseWidth: baseD, baseHeight: baseD, rectangle: [x, y + d, d, h] },
    left: { baseWidth: baseD, baseHeight: baseD, rectangle: [x + d + w, y + d, d, h] },
    front: { baseWidth: baseW, baseHeight: baseD, rectangle: [x + d, y + d, w, h] },
    back: { baseWidth: baseW, baseHeight: baseD, rectangle: [x + d, y + d * 2 + h, w, h] },
  };
}

function makeSouthCuboidFaces(
  [x, y]: Position,
  [w, h, d]: Dimensions,
  [baseW, , baseD]: Dimensions
): ReturnType<typeof makeWestCuboidFaces> {
  return {
    top: { baseWidth: baseW, baseHeight: baseD, rectangle: [x + d, y + h, w, d] },
    bottom: { baseWidth: baseW, baseHeight: baseD, rectangle: [x + d, y + h * 2 + d, w, d] },
    right: { baseWidth: baseD, baseHeight: baseD, rectangle: [x, y + h + d, d, h] },
    left: { baseWidth: baseD, baseHeight: baseD, rectangle: [x + d + w, y + h + d, d, h] },
    front: { baseWidth: baseW, baseHeight: baseD, rectangle: [x + d, y + h + d, w, h] },
    back: { baseWidth: baseW, baseHeight: baseD, rectangle: [x + d, y, w, h] },
  };
}

function makeTabRegion(
  [x, y, width, height]: Rectangle,
  edge: CuboidTabEdge,
  baseWidth: number,
  baseHeight: number,
  horizontalFaceSize: number,
  maxHeight?: number
): { region: Region; orientation: TabOrientation } {
  const horizontalThickness = getDioramaEdgeTabThickness(
    baseHeight,
    horizontalFaceSize,
    maxHeight
  );
  const verticalThickness = getDioramaEdgeTabThickness(baseWidth, width, maxHeight);

  switch (edge) {
    case "Top":
      return {
        region: [x, y - horizontalThickness, width, horizontalThickness],
        orientation: "North",
      };
    case "Bottom":
      return {
        region: [x, y + height, width, horizontalThickness],
        orientation: "South",
      };
    case "Left":
      return {
        region: [x - verticalThickness, y, verticalThickness, height],
        orientation: "West",
      };
    case "Right":
      return {
        region: [x + width, y, verticalThickness, height],
        orientation: "East",
      };
  }
}

export function drawCuboidTabs(
  generator: Generator,
  position: Position,
  dimensions: Dimensions,
  options: CuboidTabOptions = {}
) {
  const orientation = options.orientation ?? "West";
  const baseDimensions = options.baseDimensions ?? dimensions;
  const faceLayouts = {
    East: makeEastCuboidFaces,
    West: makeWestCuboidFaces,
    North: makeNorthCuboidFaces,
    South: makeSouthCuboidFaces,
  } satisfies Record<CuboidTabOrientation, typeof makeWestCuboidFaces>;
  const faces = faceLayouts[orientation](position, dimensions, baseDimensions);
  const placements = options.placements ?? cuboidTabPlacementsByOrientation[orientation];

  placements.forEach(({ face, edge }) => {
    const { baseHeight, baseWidth, rectangle } = faces[face];
    const { region, orientation } = makeTabRegion(
      rectangle,
      edge,
      baseWidth,
      baseHeight,
      dimensions[2],
      options.maxHeight
    );
    const tabOptions: [boolean, number, TabType] = [
      options.showFoldLine ?? false,
      options.tabAngle ?? 45,
      options.tabType ?? "Regular",
    ];
    const tabColor = options.tabColor;
    if (tabColor) {
      generator.drawTab(region, orientation, ...tabOptions, tabColor);
    } else {
      generator.drawTab(region, orientation, ...tabOptions);
    }
  });
}

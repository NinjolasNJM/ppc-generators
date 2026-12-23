import { type Generator, type Region } from "@genroot/builder/modules/generator";
// import { drawCuboidFolds } from "../../_common/cuboidFolds";
// import { drawCuboidTabs } from "../../_common/cuboidTabs";
import * as Face from "../face";

type CuboidFaces = {
  top: Region;
  bottom: Region;
  right: Region;
  front: Region;
  left: Region;
  back: Region;
};

type Faces = CuboidFaces & {
  top2: Region;
  bottom2: Region;
  right2: Region;
  front2: Region;
  left2: Region;
  back2: Region;
};

type LeftInnerFaces = {
  bottom: Region;
  left: Region;
  top: Region;
};

type RightInnerFaces = {
  bottom: Region;
  right: Region;
  top: Region;
};

type Cuboid = {
  position: [number, number];
  dimensions: [number, number, number];
  orientation: "East" | "West";
};

type GateShape = "Apart" | "Together";

const gateParts: { rightRail: Cuboid; leftRail: Cuboid; rightGate: Cuboid; leftGate: Cuboid; togetherGate: Cuboid } = {
  rightRail: {
    position: [15, 112],
    dimensions: [16, 88, 16],
    orientation: "West",
  },
  leftRail: {
    position: [393, 112],
    dimensions: [16, 88, 16],
    orientation: "East",
  },
  rightGate: {
    position: [100, 112],
    dimensions: [48, 72, 16],
    orientation: "West",
  },
  leftGate: {
    position: [244, 112],
    dimensions: [48, 72, 16],
    orientation: "East",
  },
  togetherGate: {
    position: [128, 112],
    dimensions: [96, 72, 16],
    orientation: "West",
  },
};

export function makeFaces(
  x: number,
  y: number,
  [w, h, d]: Cuboid["dimensions"],
  orientation: Cuboid["orientation"] = "West"
): CuboidFaces {
  if (orientation === "East") {
    return {
      top: [x + w + d, y, w, d],
      bottom: [x + w + d, y + d + h, w, d],
      right: [x + w, y + d, d, h],
      front: [x + w + d, y + d, w, h],
      left: [x + w * 2 + d, y + d, d, h],
      back: [x, y + d, w, h],
    };
  }

  return {
    top: [x + d, y, w, d],
    bottom: [x + d, y + d + h, w, d],
    right: [x, y + d, d, h],
    front: [x + d, y + d, w, h],
    left: [x + w + d, y + d, d, h],
    back: [x + w + d * 2, y + d, w, h],
  };
}

function makeApartFaces(rightGate: CuboidFaces, leftGate: CuboidFaces): Faces {
  return {
    ...rightGate,
    top2: leftGate.top,
    bottom2: leftGate.bottom,
    right2: leftGate.right,
    front2: leftGate.front,
    left2: leftGate.left,
    back2: leftGate.back,
  };
}

export function drawGate(
  generator: Generator,
  blockId: string,
  ox: number,
  oy: number,
  showFolds: boolean
) {
  // The gate fold artwork is not available yet, so folds are intentionally hidden.
  void showFolds;
  const shapeId = `Block ${blockId} Shape`;
  generator.defineSelectInput(shapeId, ["Apart", "Together"]);
  const shape = generator.getSelectInputValue(shapeId) as GateShape | null;

  const rightRail = gateParts.rightRail;
  const rightRailFaces = makeFaces(
    ox + rightRail.position[0],
    oy + rightRail.position[1],
    rightRail.dimensions,
    rightRail.orientation
  );
  const leftRail = gateParts.leftRail;
  const leftRailFaces = makeFaces(
    ox + leftRail.position[0],
    oy + leftRail.position[1],
    leftRail.dimensions,
    leftRail.orientation
  );
  const rightGate = gateParts.rightGate;
  const rightGateFaces = makeFaces(
    ox + rightGate.position[0],
    oy + rightGate.position[1],
    rightGate.dimensions,
    rightGate.orientation
  );
  const leftGate = gateParts.leftGate;
  const leftGateFaces = makeFaces(
    ox + leftGate.position[0],
    oy + leftGate.position[1],
    leftGate.dimensions,
    leftGate.orientation
  );
  const togetherGate = gateParts.togetherGate;
  const gateFaces = makeFaces(
    ox + togetherGate.position[0],
    oy + togetherGate.position[1],
    togetherGate.dimensions,
    togetherGate.orientation
  );

  const topId = `GateFaceTop${blockId}`;
  const bottomId = `GateFaceBottom${blockId}`;
  const rightId = `GateFaceRight${blockId}`;
  const frontId = `GateFaceFront${blockId}`;
  const leftId = `GateFaceLeft${blockId}`;
  const backId = `GateFaceBack${blockId}`;

  if (shape === "Together") {
    Face.defineInputRegion(generator, topId, gateFaces.top);
    Face.defineInputRegion(generator, bottomId, gateFaces.bottom);
    Face.defineInputRegion(generator, rightId, gateFaces.right);
    Face.defineInputRegion(generator, frontId, gateFaces.front);
    Face.defineInputRegion(generator, leftId, gateFaces.left);
    Face.defineInputRegion(generator, backId, gateFaces.back);
  } else {
    const apartFaces = makeApartFaces(rightGateFaces, leftGateFaces);
    Face.defineInputRegion(generator, topId, apartFaces.top);
    Face.defineInputRegion(generator, bottomId, apartFaces.bottom);
    Face.defineInputRegion(generator, rightId, apartFaces.right);
    Face.defineInputRegion(generator, frontId, apartFaces.front);
    Face.defineInputRegion(generator, leftId, apartFaces.left);
    Face.defineInputRegion(generator, backId, apartFaces.back);
    Face.defineInputRegion(generator, topId, apartFaces.top2);
    Face.defineInputRegion(generator, bottomId, apartFaces.bottom2);
    Face.defineInputRegion(generator, rightId, apartFaces.right2);
    Face.defineInputRegion(generator, frontId, apartFaces.front2);
    Face.defineInputRegion(generator, leftId, apartFaces.left2);
    Face.defineInputRegion(generator, backId, apartFaces.back2);
  }

  // The posts and gate halves share these six editable gate face controls.
  Face.drawFace(generator, topId, [0, 7, 2, 2], rightRailFaces.top);
  Face.drawFace(generator, bottomId, [0, 7, 2, 2], rightRailFaces.bottom);
  Face.drawFace(generator, rightId, [7, 0, 2, 11], rightRailFaces.right);
  Face.drawFace(generator, frontId, [0, 0, 2, 11], rightRailFaces.front);
  Face.drawFace(generator, leftId, [7, 0, 2, 11], rightRailFaces.left);
  Face.drawFace(generator, backId, [0, 0, 2, 11], rightRailFaces.back);

  Face.drawFace(generator, topId, [14, 7, 2, 2], leftRailFaces.top);
  Face.drawFace(generator, bottomId, [14, 7, 2, 2], leftRailFaces.bottom);
  Face.drawFace(generator, rightId, [7, 0, 2, 11], leftRailFaces.right);
  Face.drawFace(generator, frontId, [14, 0, 2, 11], leftRailFaces.front);
  Face.drawFace(generator, leftId, [7, 0, 2, 11], leftRailFaces.left);
  Face.drawFace(generator, backId, [14, 0, 2, 11], leftRailFaces.back);

  if (shape === "Together") {
    Face.drawFace(generator, topId, [2, 7, 12, 2], gateFaces.top);
    Face.drawFace(generator, bottomId, [2, 7, 12, 2], gateFaces.bottom);
    Face.drawFace(
      generator,
      rightId,
      [7, 1, 2, 3],
      [gateFaces.right[0], gateFaces.right[1], gateFaces.right[2], 24]
    );
    Face.drawFace(generator, frontId, [2, 1, 12, 9], gateFaces.front);
    Face.drawFace(
      generator,
      leftId,
      [7, 1, 2, 3],
      [gateFaces.left[0], gateFaces.left[1], gateFaces.left[2], 24]
    );
    Face.drawFace(generator, backId, [2, 1, 12, 9], gateFaces.back);

    // Draws base cuboid and then has the insides of the gate drawn over it.
    const [gx, gy] = [ox + 128, oy + 112];

    const rightInnerFaces: RightInnerFaces = {
      bottom: [gx - 8, gy + 48, 32, 16],
      right: [gx, gy + 72, 16, 24],
      top: [gx - 8, gy + 104, 32, 16],
    };
    const leftInnerFaces: LeftInnerFaces = {
      bottom: [gx + 104, gy + 48, 32, 16],
      left: [gx + 112, gy + 72, 16, 24],
      top: [gx + 104, gy + 104, 32, 16],
    };

    // Draw the inner parts in the same face inputs as their corresponding faces.
    Face.drawFace(generator, bottomId, [2, 7, 4, 2], rightInnerFaces.bottom, { rotate: 90 });
    Face.drawFace(generator, rightId, [7, 4, 2, 3], rightInnerFaces.right);
    Face.drawFace(generator, topId, [2, 7, 4, 2], rightInnerFaces.top, { rotate: -90 });
    Face.drawFace(generator, bottomId, [10, 7, 4, 2], leftInnerFaces.bottom, { rotate: -90 });
    Face.drawFace(generator, leftId, [7, 4, 2, 3], leftInnerFaces.left);
    Face.drawFace(generator, topId, [10, 7, 4, 2], leftInnerFaces.top, { rotate: 90 });

    Face.drawFace(
      generator,
      rightId,
      [7, 8, 2, 3],
      [gateFaces.right[0], rightInnerFaces.top[1] + rightInnerFaces.top[3] + 16, gateFaces.right[2], 24]
    );
    Face.drawFace(
      generator,
      leftId,
      [7, 8, 2, 3],
      [gateFaces.left[0], leftInnerFaces.top[1] + leftInnerFaces.top[3] + 16, gateFaces.left[2], 24]
    );


  } else {
    Face.drawFace(generator, topId, [2, 7, 6, 2], rightGateFaces.top);
    Face.drawFace(generator, bottomId, [2, 7, 6, 2], rightGateFaces.bottom);
    Face.drawFace(
      generator,
      rightId,
      [7, 1, 2, 3],
      [rightGateFaces.right[0], rightGateFaces.right[1], rightGateFaces.right[2], 24]
    );
    Face.drawFace(generator, frontId, [2, 1, 6, 9], rightGateFaces.front);
    Face.drawFace(generator, leftId, [7, 1, 2, 9], rightGateFaces.left);
    Face.drawFace(generator, backId, [2, 1, 6, 9], rightGateFaces.back);

    Face.drawFace(generator, topId, [8, 7, 6, 2], leftGateFaces.top);
    Face.drawFace(generator, bottomId, [8, 7, 6, 2], leftGateFaces.bottom);
    Face.drawFace(generator, rightId, [7, 1, 2, 9], leftGateFaces.right);
    Face.drawFace(generator, frontId, [8, 1, 6, 9], leftGateFaces.front);
    Face.drawFace(
      generator,
      leftId,
      [7, 1, 2, 3],
      [leftGateFaces.left[0], leftGateFaces.left[1], leftGateFaces.left[2], 24]
    );
    Face.drawFace(generator, backId, [8, 1, 6, 9], leftGateFaces.back);

        // Draws base cuboid and then has the insides of the gate drawn over it.
    const [rx, ry] = [ox + rightGate.position[0], oy + rightGate.position[1]];
    const [lx, ly] = [ox + leftGate.position[0], oy + leftGate.position[1]];
    generator.fillRectangle([rx, ry + 40, 16, 48], "#ffffff"); // cover right side
    generator.fillRectangle([lx + 112, ly + 40, 16, 48], "#ffffff"); // cover left side

    generator.fillRectangle([rx + 16, ry + 40, 32, 24], "#ffffff"); // right front
    generator.fillRectangle([lx + 80, ly + 40, 32, 24], "#ffffff"); // left front
    generator.fillRectangle([rx + 96, ry + 40, 32, 24], "#ffffff"); // right back
    generator.fillRectangle([lx, ly + 40, 32, 24], "#ffffff"); // left back

    const rightInnerFaces: RightInnerFaces = {
      bottom: [rx - 8, ry + 48, 32, 16],
      right: [rx, ry + 72, 16, 24],
      top: [rx - 8, ry + 104, 32, 16],
    };
    const leftInnerFaces: LeftInnerFaces = {
      bottom: [lx + 104, ly + 48, 32, 16],
      left: [lx + 112, ly + 72, 16, 24],
      top: [lx + 104, ly + 104, 32, 16],
    };

    Face.drawFace(generator, bottomId, [2, 7, 4, 2], rightInnerFaces.bottom, { rotate: 90 });
    Face.drawFace(generator, rightId, [7, 4, 2, 3], rightInnerFaces.right);
    Face.drawFace(generator, topId, [2, 7, 4, 2], rightInnerFaces.top, { rotate: -90 });
    Face.drawFace(generator, bottomId, [10, 7, 4, 2], leftInnerFaces.bottom, { rotate: -90 });
    Face.drawFace(generator, leftId, [7, 4, 2, 3], leftInnerFaces.left);
    Face.drawFace(generator, topId, [10, 7, 4, 2], leftInnerFaces.top, { rotate: 90 });

    Face.drawFace(
      generator,
      rightId,
      [7, 8, 2, 3],
      [rightGateFaces.right[0], rightInnerFaces.top[1] + rightInnerFaces.top[3] + 16, rightGateFaces.right[2], 24]
    );
    Face.drawFace(
      generator,
      leftId,
      [7, 8, 2, 3],
      [leftGateFaces.left[0], leftInnerFaces.top[1] + leftInnerFaces.top[3] + 16, leftGateFaces.left[2], 24]
    );
  }

  // Keep the generated tab layout available as a fallback for later revisions.
  // Previous generated tab layout, retained while the image layouts are used:
  // drawCuboidTabs(generator, [ox, oy], rightRail.dimensions, {
  //   orientation: rightRail.orientation,
  //   baseDimensions: [128, 128, 128],
  // });
  // drawCuboidTabs(generator, [ox + 344, oy], leftRail.dimensions, {
  //   orientation: leftRail.orientation,
  //   baseDimensions: [128, 128, 128],
  // });
  // if (shape === "Together") {
  //   drawCuboidTabs(generator, [ox + 96, oy + 136], togetherGate.dimensions, {
  //     orientation: togetherGate.orientation,
  //     baseDimensions: [128, 128, 128],
  //   });
  // } else {
  //   drawCuboidTabs(generator, [ox + rightGate.position[0], oy + 136], rightGate.dimensions, {
  //     orientation: rightGate.orientation,
  //     baseDimensions: [128, 128, 128],
  //   });
  //   drawCuboidTabs(generator, [ox + leftGate.position[0], oy + 136], leftGate.dimensions, {
  //     orientation: leftGate.orientation,
  //     baseDimensions: [128, 128, 128],
  //   });
  // }
  generator.drawImage(
    shape === "Together" ? "Tabs-Gate-Together" : "Tabs-Gate-Apart",
    [ox - 32, oy - 1]
  );

  // Draw Folds
  if (showFolds) {
    generator.drawImage(
      shape === "Together" ? "Folds-Gate-Together" : "Folds-Gate-Apart",
      [ox - 32, oy - 1]
    );
  }
  // The previous generated fold layout is kept here as a reference until then.
  // drawCuboidFolds(generator, [ox, oy], rightRail.dimensions, {
  //   orientation: rightRail.orientation,
  //   foldType: "light",
  // });
  // drawCuboidFolds(generator, [ox + 344, oy], leftRail.dimensions, {
  //   orientation: leftRail.orientation,
  //   foldType: "light",
  // });
  // if (shape === "Together") {
  //   drawCuboidFolds(generator, [ox + 96, oy + 136], togetherGate.dimensions, {
  //     orientation: togetherGate.orientation,
  //     foldType: "light",
  //   });
  // } else {
  //   drawCuboidFolds(generator, [ox + rightGate.position[0], oy + 136], rightGate.dimensions, {
  //     orientation: rightGate.orientation,
  //     foldType: "light",
  //   });
  //   drawCuboidFolds(generator, [ox + leftGate.position[0], oy + 136], leftGate.dimensions, {
  //     orientation: leftGate.orientation,
  //     foldType: "light",
  //   });
  // }
}

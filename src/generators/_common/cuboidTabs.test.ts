import { describe, expect, it, vi } from "vitest";
import { type Generator } from "@genroot/builder/modules/generator";
import {
  cuboidTabPlacementsByOrientation,
  drawCuboidTabs,
  getDioramaEdgeTabThickness,
} from "./cuboidTabs";

function makeGenerator(): Generator {
  return {
    drawTab: vi.fn(),
  } as unknown as Generator;
}

describe("cuboidTabs", () => {
  it("uses the diorama edge tab thickness rule", () => {
    expect(getDioramaEdgeTabThickness(168, 168)).toBe(32);
    expect(getDioramaEdgeTabThickness(128, 16)).toBe(8);
  });

  it("draws default tabs on the right, left, and back faces", () => {
    const generator = makeGenerator();

    drawCuboidTabs(generator, [10, 20], [30, 40, 50]);

    expect(generator.drawTab).toHaveBeenCalledTimes(7);
    expect(generator.drawTab).toHaveBeenNthCalledWith(
      1,
      [10, 57.5, 50, 12.5],
      "North",
      false,
      45,
      "Regular"
    );
    expect(generator.drawTab).toHaveBeenNthCalledWith(
      2,
      [10, 110, 50, 12.5],
      "South",
      false,
      45,
      "Regular"
    );
    expect(generator.drawTab).toHaveBeenNthCalledWith(
      3,
      [-2.5, 70, 12.5, 40],
      "West",
      false,
      45,
      "Regular"
    );
    expect(generator.drawTab).toHaveBeenNthCalledWith(
      6,
      [140, 57.5, 30, 12.5],
      "North",
      false,
      45,
      "Regular"
    );
  });

  it("keeps small cuboid tabs proportional to their face", () => {
    const generator = makeGenerator();

    drawCuboidTabs(generator, [10, 20], [4, 8, 4]);

    expect(generator.drawTab).toHaveBeenNthCalledWith(
      1,
      [10, 23, 4, 1],
      "North",
      false,
      45,
      "Regular"
    );
    expect(generator.drawTab).toHaveBeenNthCalledWith(
      3,
      [9, 24, 1, 8],
      "West",
      false,
      45,
      "Regular"
    );
  });

  it("matches diorama tab thickness when a larger base size is provided", () => {
    const generator = makeGenerator();

    drawCuboidTabs(generator, [10, 20], [30, 40, 50], {
      baseDimensions: [128, 128, 128],
    });

    expect(generator.drawTab).toHaveBeenNthCalledWith(
      1,
      [10, 45, 50, 25],
      "North",
      false,
      45,
      "Regular"
    );
    expect(generator.drawTab).toHaveBeenNthCalledWith(
      3,
      [-15, 70, 25, 40],
      "West",
      false,
      45,
      "Regular"
    );
    expect(generator.drawTab).toHaveBeenNthCalledWith(
      6,
      [140, 45, 30, 25],
      "North",
      false,
      45,
      "Regular"
    );
  });

  it("caps tab height when maxHeight is provided", () => {
    const generator = makeGenerator();

    drawCuboidTabs(generator, [10, 20], [30, 40, 50], {
      baseDimensions: [128, 128, 128],
      placements: [
        { face: "back", edge: "Top" },
        { face: "back", edge: "Left" },
      ],
      maxHeight: 8,
    });

    expect(generator.drawTab).toHaveBeenNthCalledWith(
      1,
      [140, 62, 30, 8],
      "North",
      false,
      45,
      "Regular"
    );
    expect(generator.drawTab).toHaveBeenNthCalledWith(
      2,
      [132, 70, 8, 40],
      "West",
      false,
      45,
      "Regular"
    );
  });

  it("supports custom placements and tab options", () => {
    const generator = makeGenerator();

    drawCuboidTabs(generator, [10, 20], [30, 40, 50], {
      placements: [{ face: "back", edge: "Right" }],
      showFoldLine: true,
      tabAngle: 60,
      tabType: "Left",
    });

    expect(generator.drawTab).toHaveBeenCalledTimes(1);
    expect(generator.drawTab).toHaveBeenCalledWith(
      [170, 70, 7.5, 40],
      "East",
      true,
      60,
      "Left"
    );
  });

  it("places East-facing cuboid tabs with the back face on the left", () => {
    const generator = makeGenerator();

    drawCuboidTabs(generator, [10, 20], [30, 40, 50], { orientation: "East" });

    expect(generator.drawTab).toHaveBeenNthCalledWith(
      1,
      [10, 57.5, 30, 12.5],
      "North",
      false,
      45,
      "Regular",
    );
    expect(generator.drawTab).toHaveBeenNthCalledWith(
      3,
      [40, 57.5, 50, 12.5],
      "North",
      false,
      45,
      "Regular"
    );
    expect(generator.drawTab).toHaveBeenNthCalledWith(
      7,
      [170, 70, 12.5, 40],
      "East",
      false,
      45,
      "Regular"
    );
  });

  it("has independently editable default placements for all four orientations", () => {
    expect(Object.keys(cuboidTabPlacementsByOrientation).sort()).toEqual([
      "East", "North", "South", "West",
    ]);
    expect(cuboidTabPlacementsByOrientation.East).not.toBe(
      cuboidTabPlacementsByOrientation.West
    );
    expect(cuboidTabPlacementsByOrientation.North).not.toBe(
      cuboidTabPlacementsByOrientation.South
    );
  });

  it("builds all six faces for each orientation", () => {
    const faces = ["right", "left", "back", "front", "top", "bottom"] as const;

    for (const orientation of ["East", "West", "North", "South"] as const) {
      const generator = makeGenerator();

      drawCuboidTabs(generator, [10, 20], [30, 40, 50], {
        orientation,
        placements: faces.map((face) => ({ face, edge: "Top" as const })),
      });

      expect(generator.drawTab).toHaveBeenCalledTimes(faces.length);
      for (const call of vi.mocked(generator.drawTab).mock.calls) {
        expect(call[0]).toEqual(expect.any(Array));
      }
    }
  });

  it("places South-facing tabs on the South-oriented cuboid net", () => {
    const generator = makeGenerator();

    drawCuboidTabs(generator, [10, 20], [30, 40, 50], {
      orientation: "South",
      baseDimensions: [128, 128, 128],
    });

    expect(generator.drawTab).toHaveBeenNthCalledWith(
      1,
      [90, 60, 15, 50],
      "East",
      false,
      45,
      "Regular"
    );
    expect(generator.drawTab).toHaveBeenNthCalledWith(
      7,
      [45, 20, 15, 40],
      "West",
      false,
      45,
      "Regular"
    );
  });

  it("places North-facing tabs on the North-oriented cuboid net", () => {
    const generator = makeGenerator();

    drawCuboidTabs(generator, [10, 20], [30, 40, 50], {
      orientation: "North",
      baseDimensions: [128, 128, 128],
    });

    expect(generator.drawTab).toHaveBeenNthCalledWith(
      1,
      [60, -5, 30, 25],
      "North",
      false,
      45,
      "Regular"
    );
    expect(generator.drawTab).toHaveBeenNthCalledWith(
      6,
      [90, 160, 15, 40],
      "East",
      false,
      45,
      "Regular"
    );
  });
});

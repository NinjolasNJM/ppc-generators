import { describe, expect, it, vi } from "vitest";
import { type Generator } from "@genroot/builder/modules/generator";
import { drawFence } from "./fence";

function makeGenerator(): Generator {
  return {
    defineRegionInput: vi.fn(),
    drawTab: vi.fn(),
    drawFoldLine: vi.fn(),
    drawImage: vi.fn(),
    getStringInputValue: () => null,
  } as unknown as Generator;
}

describe("drawFence", () => {
  it("draws five generated cuboid tab layouts by default", () => {
    const generator = makeGenerator();

    drawFence(generator, "1", 57, 16, true);

    expect(generator.drawTab).toHaveBeenCalledTimes(35);
    expect(generator.drawTab).toHaveBeenNthCalledWith(
      1,
      [185, 128, 32, 16],
      "North",
      false,
      45,
      "Regular"
    );
    expect(generator.drawTab).toHaveBeenNthCalledWith(
      8,
      [72, 104, 48, 8],
      "North",
      false,
      45,
      "Regular"
    );
    expect(generator.drawFoldLine).toHaveBeenCalled();
    expect(generator.drawImage).not.toHaveBeenCalled();
  });

  it("uses the existing tab and fold images when image drawing is enabled", () => {
    const generator = makeGenerator();

    drawFence(generator, "1", 57, 16, true, true);

    expect(generator.drawImage).toHaveBeenCalledWith("Tabs-Fence", [25, 15]);
    expect(generator.drawImage).toHaveBeenCalledWith("Folds-Fence", [25, 15]);
    expect(generator.drawTab).not.toHaveBeenCalled();
    expect(generator.drawFoldLine).not.toHaveBeenCalled();
  });

  it("uses generated tabs without folds when Show Folds is off", () => {
    const generator = makeGenerator();

    drawFence(generator, "1", 57, 16, false);

    expect(generator.drawTab).toHaveBeenCalledTimes(35);
    expect(generator.drawFoldLine).not.toHaveBeenCalled();
    expect(generator.drawImage).not.toHaveBeenCalled();
  });
});

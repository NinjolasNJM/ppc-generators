import { describe, expect, it, vi } from "vitest";
import { type Generator } from "@genroot/builder/modules/generator";
import { drawFence } from "./fence";

function makeGenerator(selectValues: Record<string, string> = {}): Generator {
  return {
    defineRegionInput: vi.fn(),
    defineSelectInput: vi.fn(),
    getSelectInputValue: (id: string) => selectValues[id] ?? null,
    setSelectInputValue: vi.fn(),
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

  it("defines clickable rail type selectors for the right and left pairs", () => {
    const generator = makeGenerator();

    drawFence(generator, "1", 57, 16, true);

    expect(generator.defineSelectInput).toHaveBeenCalledWith(
      "Block 1 Right Rail Type",
      ["Short", "Long"]
    );
    expect(generator.defineSelectInput).toHaveBeenCalledWith(
      "Block 1 Left Rail Type",
      ["Short", "Long"]
    );

    const regionCalls = vi.mocked(generator.defineRegionInput).mock.calls;
    const rightRailControl = regionCalls.at(-2);
    const leftRailControl = regionCalls.at(-1);
    expect(rightRailControl?.[2]).toBe("Block 1 Right Rail Type");
    expect(leftRailControl?.[2]).toBe("Block 1 Left Rail Type");

    rightRailControl?.[1]();
    leftRailControl?.[1]();
    expect(generator.setSelectInputValue).toHaveBeenCalledWith(
      "Block 1 Right Rail Type",
      "Long"
    );
    expect(generator.setSelectInputValue).toHaveBeenCalledWith(
      "Block 1 Left Rail Type",
      "Short"
    );
  });

  it("sizes rail tabs and folds from each side's selected type", () => {
    const generator = makeGenerator({
      "Block 1 Right Rail Type": "Long",
      "Block 1 Left Rail Type": "Short",
    });

    drawFence(generator, "1", 57, 16, true);

    expect(generator.drawTab).toHaveBeenNthCalledWith(
      8,
      [72, 104, 96, 8],
      "North",
      false,
      45,
      "Regular"
    );
    expect(generator.drawTab).toHaveBeenNthCalledWith(
      22,
      [393, 104, 48, 8],
      "North",
      false,
      45,
      "Regular"
    );
    expect(generator.drawFoldLine).toHaveBeenNthCalledWith(
      9,
      [72, 167],
      [168, 167],
      true
    );
  });

  it("uses generated tabs without folds when Show Folds is off", () => {
    const generator = makeGenerator();

    drawFence(generator, "1", 57, 16, false);

    expect(generator.drawTab).toHaveBeenCalledTimes(35);
    expect(generator.drawFoldLine).not.toHaveBeenCalled();
    expect(generator.drawImage).not.toHaveBeenCalled();
  });
});

import { describe, expect, it, vi } from "vitest";
import { type Generator } from "@genroot/builder/modules/generator";
import { encodeSelectedTextures } from "@genroot/builder/ui/texturePicker/selectedTexture";
import { drawGate, makeFaces } from "./gate";

const faceTextures = encodeSelectedTextures([
  {
    textureDefId: "test-texture",
    frame: {
      id: "frame",
      label: "frame",
      rectangle: [0, 0, 16, 16],
      crop: [0, 0, 16, 16],
    },
    rotation: "Rot0",
    flip: "None",
    blend: null,
  },
]);

function makeGenerator(shape: "Apart" | "Together" = "Apart"): Generator {
  return {
    defineSelectInput: vi.fn(),
    defineRegionInput: vi.fn(),
    drawTab: vi.fn(),
    drawFoldLine: vi.fn(),
    fillRectangle: vi.fn(),
    drawTexture: vi.fn(),
    drawImage: vi.fn(),
    getSelectInputValue: () => shape,
    getStringInputValue: (id: string) =>
      id.startsWith("GateFace") ? faceTextures : null,
  } as unknown as Generator;
}

describe("drawGate", () => {
  it("lays out East-facing faces with the back on the left and bottom one depth up", () => {
    expect(makeFaces(10, 20, [30, 40, 8], "East")).toEqual({
      top: [48, 20, 30, 8],
      bottom: [48, 68, 30, 8],
      right: [40, 28, 8, 40],
      front: [48, 28, 30, 40],
      left: [78, 28, 8, 40],
      back: [10, 28, 30, 40],
    });
  });

  it("offers the Apart layout and draws editable parts with tabs and generated folds", () => {
    const generator = makeGenerator();

    drawGate(generator, "1", 57, 16, true);

    expect(generator.defineSelectInput).toHaveBeenCalledWith(
      "Block 1 Shape",
      ["Apart", "Together"]
    );
    expect(generator.defineRegionInput).toHaveBeenCalledTimes(12);
    const registeredRegions = vi.mocked(generator.defineRegionInput).mock.calls.map(
      ([region]) => region
    );
    expect(registeredRegions[3]).toEqual([145, 168, 48, 72]);
    expect(registeredRegions[9]).toEqual([337, 168, 48, 72]);

    const rightNetBounds = registeredRegions.slice(0, 6).reduce<[number, number]>(
      ([minX, maxX], [x, , width]) => [Math.min(minX, x), Math.max(maxX, x + width)],
      [Infinity, -Infinity]
    );
    const leftNetBounds = registeredRegions.slice(6, 12).reduce<[number, number]>(
      ([minX, maxX], [x, , width]) => [Math.min(minX, x), Math.max(maxX, x + width)],
      [Infinity, -Infinity]
    );
    expect(leftNetBounds[0] - rightNetBounds[1]).toBe(16);
    expect((rightNetBounds[0] + leftNetBounds[1]) / 2).toBe(265);
    expect(generator.drawTab).not.toHaveBeenCalled();
    expect(generator.drawFoldLine).not.toHaveBeenCalled();
    expect(generator.drawImage).toHaveBeenCalledWith("Tabs-Gate-Apart", [25, 15]);
  });

  it("omits generated fold lines when Show Folds is off", () => {
    const generator = makeGenerator();

    drawGate(generator, "1", 57, 16, false);

    expect(generator.drawTab).not.toHaveBeenCalled();
    expect(generator.drawFoldLine).not.toHaveBeenCalled();
  });

  it("uses the generator instance to fill the Together gate rectangle", () => {
    const generator = makeGenerator("Together");

    drawGate(generator, "1", 57, 16, false);

    expect(generator.drawImage).toHaveBeenCalledWith("Tabs-Gate-Together", [25, 15]);
    expect(generator.fillRectangle).toHaveBeenCalledWith([153, 192, 16, 48], "#FFFFFF");
  });

  it("draws each Together inner face at its custom location", () => {
    const generator = makeGenerator("Together");

    drawGate(generator, "1", 57, 16, false);

    for (const destination of [
      [145, 200, 32, 16],
      [153, 224, 16, 24],
      [145, 256, 32, 16],
      [257, 200, 32, 16],
      [265, 224, 16, 24],
      [257, 256, 32, 16],
    ]) {
      expect(generator.drawTexture).toHaveBeenCalledWith(
        "test-texture",
        expect.any(Array),
        destination,
        expect.any(Object)
      );
    }
  });

  it("draws inner faces on both Apart gate halves", () => {
    const generator = makeGenerator("Apart");

    drawGate(generator, "1", 57, 16, false);

    for (const destination of [
      [121, 200, 32, 16],
      [129, 224, 16, 24],
      [121, 256, 32, 16],
      [377, 200, 32, 16],
      [385, 224, 16, 24],
      [377, 256, 32, 16],
    ]) {
      expect(generator.drawTexture).toHaveBeenCalledWith(
        "test-texture",
        expect.any(Array),
        destination,
        expect.any(Object)
      );
    }
  });
});

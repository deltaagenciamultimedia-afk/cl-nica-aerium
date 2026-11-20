import { describe, expect, it } from "vitest";
import { cableProgress, createCableGeometry } from "./stethoscope-motion";

describe("Site-wide stethoscope journey", () => {
  it("extends and retracts the cable with scrolling", () => {
    const top = cableProgress(0, 800, 3000, 260, 2800);
    const middle = cableProgress(1100, 800, 3000, 260, 2800);
    expect(top).toBeGreaterThan(0);
    expect(middle).toBeGreaterThan(top);
    expect(cableProgress(2200, 800, 3000, 260, 2800)).toBe(1);
    expect(cableProgress(-50, 800, 3000, 260, 2800)).toBe(top);
  });

  it("terminates at the measured footer appointment target", () => {
    const geometry = createCableGeometry({ width: 1280, height: 3000, endX: 800, endY: 2810 });
    expect(geometry.d.endsWith("800 2810")).toBe(true);
    expect(geometry.endX).toBe(800);
    expect(geometry.endY).toBe(2810);
  });

  it("adapts the instrument to a narrow screen without leaving the page", () => {
    const mobile = createCableGeometry({ width: 320, height: 4000, endX: 285, endY: 3900 });
    expect(mobile.headX).toBe(255);
    expect(mobile.scale).toBe(0.56);
    expect(mobile.d).toContain("314");
  });

  it("shows the complete static cable under reduced motion", () => {
    expect(cableProgress(0, 800, 3000, 260, 2800, true)).toBe(1);
    expect(cableProgress(0, 800, 700, 260, 600)).toBe(1);
  });
});
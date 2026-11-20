import { describe, expect, it } from "vitest";
import { coverGeometry, cursorInfluence, elementReaction, elementsAtTime, elementScrollOffset, particlesAtTime, scrollMotion, shouldPlayHeroVideo } from "./hero-motion";

describe("Homepage video motion", () => {
  it("responds on a virus and not outside its surrounding area", () => {
    expect(cursorInfluence(0, 40)).toBe(1);
    expect(cursorInfluence(90, 40)).toBe(0);
    expect(cursorInfluence(20, 40)).toBeGreaterThan(0);
  });

  it("moves the video with scrolling in both directions", () => {
    expect(scrollMotion(0, 800)).toEqual({ offset: 0, scale: 1.035 });
    expect(scrollMotion(400, 800).offset).toBe(42.5);
    expect(scrollMotion(800, 800).offset).toBe(85);
    expect(scrollMotion(-50, 800).offset).toBe(0);
  });

  it("maps the actual video into a cover background without stretching", () => {
    expect(coverGeometry(1280, 720, 1280, 720)).toEqual({ scale: 1, x: 0, y: 0 });
    const mobile = coverGeometry(390, 800, 1280, 720, 0.65);
    expect(mobile.scale * 720).toBe(800);
    expect(mobile.x).toBeLessThan(0);
  });

  it("uses the real clip's tracked virus positions", () => {
    const first = particlesAtTime(0)[0];
    expect(first?.x).toBe(0.16217);
    expect(first?.y).toBe(0.32938);
    expect(particlesAtTime(2)[0]?.x).not.toBe(first?.x);
  });

  it("never autoplays when reduced motion is requested", () => {
    expect(shouldPlayHeroVideo(true, false, true, false)).toBe(false);
    expect(shouldPlayHeroVideo(false, false, true, false)).toBe(true);
  });

  it("pauses offscreen, in a hidden tab, and after an explicit pause", () => {
    expect(shouldPlayHeroVideo(false, false, false, false)).toBe(false);
    expect(shouldPlayHeroVideo(false, false, true, true)).toBe(false);
    expect(shouldPlayHeroVideo(false, true, true, false)).toBe(false);
  });

  it.each(["virus", "leaf", "sphere"])("reacts to the cursor on each floating %s, not just viruses", (kind) => {
    const element = elementsAtTime(0).find((item) => item.kind === kind);
    expect(element).toBeDefined();
    if (!element) throw new Error(`Missing tracked ${kind}`);
    expect(elementReaction(element, element.x, element.y, 0, true).influence).toBe(1);
    expect(elementReaction(element, element.x, element.y, 0, true).scale).toBe(1.18);
    expect(elementReaction(element, element.x + 1, element.y, 0, true).influence).toBe(0);
    expect(elementReaction(element, element.x, element.y, 0, false).scale).toBe(1);
  });

  it("moves the surrounding elements downward separately from the woman and reverses on scroll up", () => {
    expect(elementScrollOffset(0, 800)).toBe(0);
    expect(elementScrollOffset(400, 800)).toBe(180);
    expect(elementScrollOffset(800, 800)).toBeCloseTo(224);
    expect(elementScrollOffset(-50, 800)).toBe(0);
    const leaf = elementsAtTime(0).find((element) => element.kind === "leaf");
    if (!leaf) throw new Error("Missing tracked leaf");
    expect(elementReaction(leaf, 0, 0, 0.2, false).y).toBeCloseTo(leaf.y + 0.2);
    expect(elementReaction(leaf, 0, 0, 0, false).y).toBe(leaf.y);
  });

  it("hits the displayed element position after scrolling, not its old video position", () => {
    const sphere = elementsAtTime(0).find((element) => element.kind === "sphere");
    if (!sphere) throw new Error("Missing tracked sphere");
    expect(elementReaction(sphere, sphere.x, sphere.y + 0.25, 0.25, true).influence).toBe(1);
    expect(elementReaction(sphere, sphere.x, sphere.y, 0.25, true).influence).toBe(0);
  });
});
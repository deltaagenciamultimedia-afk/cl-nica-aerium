import { describe, expect, it } from "vitest";
import { coverGeometry, cursorInfluence, particlesAtTime, scrollMotion, shouldPlayHeroVideo } from "./hero-motion";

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
});
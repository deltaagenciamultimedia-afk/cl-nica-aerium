import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { startScrollReveal } from "./scroll-reveal";

describe("Scroll reveal lifecycle", () => {
  let reduced = false;
  let change: (() => void) | undefined;
  let intersect: IntersectionObserverCallback;
  let cleanup: (() => void) | undefined;
  const animations = new Map<Element, { play: ReturnType<typeof vi.fn>; pause: ReturnType<typeof vi.fn>; cancel: ReturnType<typeof vi.fn>; currentTime: number; onfinish: (() => void) | null }>();
  const observe = vi.fn();
  const unobserve = vi.fn();

  beforeEach(() => {
    reduced = false;
    animations.clear();
    vi.useFakeTimers();
    vi.stubGlobal("IntersectionObserver", class {
      constructor(callback: IntersectionObserverCallback) { intersect = callback; }
      observe = observe;
      unobserve = unobserve;
      disconnect = vi.fn();
    });
    vi.spyOn(window, "matchMedia").mockImplementation(() => ({
      get matches() { return reduced; },
      addEventListener: (_: string, listener: () => void) => { change = listener; },
      removeEventListener: vi.fn(),
    } as unknown as MediaQueryList));
    vi.spyOn(window, "requestAnimationFrame").mockImplementation((callback) => window.setTimeout(() => callback(0), 1));
    vi.spyOn(window, "cancelAnimationFrame").mockImplementation((id) => window.clearTimeout(id));
    Object.defineProperty(Element.prototype, "animate", { configurable: true, value: vi.fn(function(this: Element) {
      const animation = { play: vi.fn(), pause: vi.fn(), cancel: vi.fn(), currentTime: 0, onfinish: null };
      animations.set(this, animation);
      return animation;
    }) });
    vi.spyOn(Element.prototype, "getBoundingClientRect").mockImplementation(() => ({ top: 1400, bottom: 1500, height: 100, width: 100, x: 0, y: 1400, left: 0, right: 100, toJSON: () => ({}) }));
    document.body.innerHTML = '<main><div data-reveal id="outer"><span data-reveal id="nested"></span></div></main><footer><div data-reveal id="footer"></div></footer>';
  });
  afterEach(() => {
    cleanup?.();
    cleanup = undefined;
    vi.useRealTimers();
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
    document.body.innerHTML = "";
  });

  it("waits for viewport entry and includes the footer without nested animation", () => {
    cleanup = startScrollReveal();
    vi.runOnlyPendingTimers();
    const outer = document.querySelector('#outer');
    if (!outer) throw new Error('missing test target');
    expect(animations.size).toBe(2);
    expect(animations.get(outer)?.play).not.toHaveBeenCalled();
    intersect([{ target: outer, isIntersecting: true } as IntersectionObserverEntry], {} as IntersectionObserver);
    expect(animations.get(outer)?.play).toHaveBeenCalledOnce();
    expect(unobserve).toHaveBeenCalledWith(outer);
  });

  it("cancels pending motion immediately when reduced motion changes", () => {
    cleanup = startScrollReveal();
    vi.runOnlyPendingTimers();
    reduced = true;
    change?.();
    for (const animation of animations.values()) expect(animation.cancel).toHaveBeenCalledOnce();
  });

  it("keeps everything visible without motion when reduced motion is enabled", () => {
    reduced = true;
    cleanup = startScrollReveal();
    vi.runOnlyPendingTimers();
    expect(animations.size).toBe(0);
  });

  it("reveals a focused control instead of leaving it hidden", () => {
    cleanup = startScrollReveal();
    vi.runOnlyPendingTimers();
    const outer = document.querySelector('#outer');
    outer?.dispatchEvent(new FocusEvent('focusin', { bubbles: true }));
    if (!outer) throw new Error('missing test target');
    expect(animations.get(outer)?.cancel).toHaveBeenCalledOnce();
  });

  it("observes newly mounted route content", async () => {
    cleanup = startScrollReveal();
    vi.runOnlyPendingTimers();
    const target = document.createElement('p');
    target.setAttribute('data-reveal', '');
    document.querySelector('main')?.replaceChildren(target);
    await Promise.resolve();
    vi.runOnlyPendingTimers();
    expect(animations.has(target)).toBe(true);
  });
});
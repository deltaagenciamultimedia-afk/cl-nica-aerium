import { cleanup, renderHook } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useScrollReveal } from "./use-scroll-reveal";

const location = vi.hoisted(() => ({ pathname: "/" }));
vi.mock("@tanstack/react-router", () => ({
  useRouterState: ({ select }: { select: (state: { location: { pathname: string } }) => string }) => select({ location }),
}));

describe("shared scroll observer", () => {
  const observe = vi.fn();
  const disconnect = vi.fn();
  const unobserve = vi.fn();
  const createObserver = vi.fn();
  let reduced = false;
  let preferenceChanged: (() => void) | undefined;
  let entriesChanged: IntersectionObserverCallback | undefined;
  let fixture: HTMLElement;

  beforeEach(() => {
    vi.clearAllMocks();
    location.pathname = "/";
    reduced = false;
    preferenceChanged = undefined;
    entriesChanged = undefined;
    vi.stubGlobal("matchMedia", () => ({
      get matches() { return reduced; },
      addEventListener: (_event: string, listener: () => void) => { preferenceChanged = listener; },
      removeEventListener: vi.fn(),
    }));
    vi.stubGlobal("IntersectionObserver", class {
      observe = observe;
      disconnect = disconnect;
      unobserve = unobserve;
      constructor(callback: IntersectionObserverCallback) {
        entriesChanged = callback;
        createObserver();
      }
    });
    fixture = document.createElement("main");
    fixture.innerHTML = '<section><h2 data-reveal></h2><div data-reveal><p data-reveal></p></div></section>';
    document.body.append(fixture);
  });

  afterEach(() => {
    cleanup();
    fixture.remove();
    vi.unstubAllGlobals();
  });

  it("observes independent blocks rather than duplicating nested animation targets", () => {
    renderHook(() => useScrollReveal());
    expect(observe).toHaveBeenCalledTimes(2);
    expect(observe).toHaveBeenNthCalledWith(1, fixture.querySelector("h2"));
    expect(observe).toHaveBeenNthCalledWith(2, fixture.querySelector("div"));
  });

  it("stops observing a block after its first entrance", () => {
    renderHook(() => useScrollReveal());
    const target = fixture.querySelector("h2");
    if (!target || !entriesChanged) throw new Error("Observer was not initialized");
    const rect = target.getBoundingClientRect();
    const entry: IntersectionObserverEntry = {
      target,
      isIntersecting: true,
      boundingClientRect: rect,
      intersectionRect: rect,
      intersectionRatio: 1,
      rootBounds: null,
      time: 0,
    };
    entriesChanged([entry], new IntersectionObserver(() => {}));
    expect(unobserve).toHaveBeenCalledWith(target);
  });

  it("does not start animations when reduced motion is enabled", () => {
    reduced = true;
    renderHook(() => useScrollReveal());
    expect(createObserver).not.toHaveBeenCalled();
    expect(observe).not.toHaveBeenCalled();
  });

  it("stops the observer when reduced motion is enabled during a visit", () => {
    renderHook(() => useScrollReveal());
    reduced = true;
    preferenceChanged?.();
    expect(disconnect).toHaveBeenCalledTimes(1);
    expect(createObserver).toHaveBeenCalledTimes(1);
  });

  it("restarts observation for the next page and disconnects on unmount", () => {
    const { rerender, unmount } = renderHook(() => useScrollReveal());
    location.pathname = "/agenda";
    rerender();
    expect(createObserver).toHaveBeenCalledTimes(2);
    expect(disconnect).toHaveBeenCalledTimes(1);
    unmount();
    expect(disconnect).toHaveBeenCalledTimes(2);
  });
});
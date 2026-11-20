/** Animate through the browser's animation API, never React-owned DOM attributes. */
export function startScrollReveal(root: Document = document) {
  const view = root.defaultView;
  if (!view || !view.IntersectionObserver || !view.MutationObserver) return () => {};
  const preference = view.matchMedia("(prefers-reduced-motion: reduce)");
  const pending = new Map<HTMLElement, Animation>();
  const completed = new WeakSet<HTMLElement>();
  const groups = new WeakMap<Element, number>();
  let frame = 0;

  const finish = (element: HTMLElement) => {
    completed.add(element);
    const animation = pending.get(element);
    pending.delete(element);
    animation?.cancel();
    observer.unobserve(element);
  };
  const observer = new view.IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting || !(entry.target instanceof HTMLElement)) continue;
      const animation = pending.get(entry.target);
      if (!animation) continue;
      observer.unobserve(entry.target);
      animation.play();
    }
  }, { threshold: 0.08, rootMargin: "0px 0px -5% 0px" });

  const scan = () => {
    frame = 0;
    if (preference.matches) return;
    for (const [element] of pending) {
      if (!element.isConnected) finish(element);
    }
    for (const element of root.querySelectorAll<HTMLElement>("main [data-reveal], footer [data-reveal]")) {
      if (completed.has(element) || pending.has(element) || element.parentElement?.closest("[data-reveal]")) continue;
      if (typeof element.animate !== "function") continue;
      const bounds = element.getBoundingClientRect();
      if (bounds.bottom <= 0) {
        completed.add(element);
        continue;
      }
      const parent = element.parentElement;
      const step = parent ? (groups.get(parent) ?? 0) : 0;
      if (parent) groups.set(parent, step + 1);
      const animation = element.animate([
        { opacity: 0, translate: "0 24px" },
        { opacity: 1, translate: "0 0" },
      ], { duration: 650, delay: (step % 4) * 65, easing: "cubic-bezier(0.2, 0.7, 0.2, 1)", fill: "both" });
      animation.pause();
      animation.currentTime = 0;
      animation.onfinish = () => finish(element);
      pending.set(element, animation);
      observer.observe(element);
      // Covers short pages and already-visible controls without waiting for scroll.
      if (bounds.top < view.innerHeight * 0.95) animation.play();
    }
  };
  const schedule = () => { if (!frame) frame = view.requestAnimationFrame(scan); };
  const showFocused = (event: FocusEvent) => {
    if (!(event.target instanceof Element)) return;
    const element = event.target.closest<HTMLElement>("[data-reveal]");
    if (element && pending.has(element)) finish(element);
  };
  const updatePreference = () => {
    if (preference.matches) {
      observer.disconnect();
      for (const animation of pending.values()) animation.cancel();
      pending.clear();
    } else schedule();
  };
  const mutations = new view.MutationObserver(schedule);
  mutations.observe(root.body, { childList: true, subtree: true });
  root.addEventListener("focusin", showFocused);
  preference.addEventListener("change", updatePreference);
  schedule();

  return () => {
    view.cancelAnimationFrame(frame);
    observer.disconnect();
    mutations.disconnect();
    root.removeEventListener("focusin", showFocused);
    preference.removeEventListener("change", updatePreference);
    for (const animation of pending.values()) animation.cancel();
    pending.clear();
  };
}
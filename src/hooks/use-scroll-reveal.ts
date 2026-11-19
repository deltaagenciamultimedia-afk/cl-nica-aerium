import { useEffect } from "react";
import { useRouterState } from "@tanstack/react-router";

// Adds a fade-up animation to page blocks as they scroll into view.
export function useScrollReveal() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("main section > *, main section > * > *"))
      .filter((el) => !el.closest(".reveal") || el.parentElement?.tagName === "SECTION");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add("reveal-in"); io.unobserve(e.target); }
      }),
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    els.forEach((el, i) => {
      if (el.parentElement?.tagName === "SECTION") return; // animate inner items individually
      el.classList.add("reveal");
      el.style.transitionDelay = `${(i % 4) * 80}ms`;
      io.observe(el);
    });
    return () => io.disconnect();
  }, [path]);
}

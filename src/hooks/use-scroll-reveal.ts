import { useEffect } from "react";
import { useRouterState } from "@tanstack/react-router";

// Explicit targets avoid hiding entire sections or stacking parent/child motion.
export function useScrollReveal() {
  const path = useRouterState({ select: (s) => s.location.pathname });
  useEffect(() => {
    const targets = Array.from(document.querySelectorAll<HTMLElement>("main [data-reveal], footer [data-reveal]"))
      .filter((el) => !el.parentElement?.closest("[data-reveal]"));
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let observer: IntersectionObserver | undefined;
    const clear = () => {
      observer?.disconnect();
      targets.forEach((el) => {
        el.classList.remove("reveal", "reveal-in");
        el.removeAttribute("data-reveal-step");
      });
    };
    const observe = () => {
      clear();
      if (motion.matches || typeof IntersectionObserver === "undefined") return;
      observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("reveal-in");
          observer?.unobserve(entry.target);
        });
      }, { threshold: 0, rootMargin: "0px 0px -24px 0px" });
      targets.forEach((el) => {
        const siblings = Array.from(el.parentElement?.children ?? []).filter((sibling) => targets.includes(sibling as HTMLElement));
        el.setAttribute("data-reveal-step", String(Math.min(siblings.indexOf(el), 3)));
        el.classList.add("reveal");
        observer?.observe(el);
      });
    };
    observe();
    motion.addEventListener("change", observe);
    return () => {
      clear();
      motion.removeEventListener("change", observe);
    };
  }, [path]);
}

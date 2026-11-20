import { useEffect, useId, useRef, useState } from "react";
import { useRouterState } from "@tanstack/react-router";
import { cableProgress, createCableGeometry, type CableLayout } from "@/lib/stethoscope-motion";

/** Decorative SVG is measured only after hydration and never captures pointer events. */
export function ScrollStethoscope() {
  const path = useRouterState({ select: (state) => state.location.pathname });
  const id = useId().replace(/:/g, "");
  const [layout, setLayout] = useState<CableLayout | null>(null);
  const cableRef = useRef<SVGPathElement>(null);
  const highlightRef = useRef<SVGPathElement>(null);
  const tipRef = useRef<SVGGElement>(null);
  const endRef = useRef<SVGGElement>(null);

  useEffect(() => {
    const footer = document.querySelector("[data-cable-destination]");
    if (!(footer instanceof HTMLElement)) return;
    let frame = 0;
    let active = true;
    const measure = () => {
      frame = 0;
      if (!active) return;
      const bounds = footer.getBoundingClientRect();
      const width = document.documentElement.clientWidth;
      const next = {
        width,
        // An older, taller SVG must not keep a shorter route artificially scrollable.
        height: Math.max(window.innerHeight, Math.ceil(document.body.getBoundingClientRect().height)),
        endX: bounds.left + bounds.width - 18,
        endY: bounds.bottom + window.scrollY + 11,
      };
      setLayout((previous) => previous && Object.keys(next).every((key) => previous[key as keyof CableLayout] === next[key as keyof CableLayout]) ? previous : next);
    };
    const schedule = () => { if (active && !frame) frame = window.requestAnimationFrame(measure); };
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);
    observer.observe(footer);
    window.addEventListener("resize", schedule);
    document.fonts.ready.then(schedule);
    schedule();
    return () => {
      active = false;
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", schedule);
    };
  }, [path]);

  useEffect(() => {
    const cable = cableRef.current;
    const highlight = highlightRef.current;
    const tip = tipRef.current;
    const terminal = endRef.current;
    if (!layout || !cable || !highlight || !tip || !terminal) return;
    const length = cable.getTotalLength();
    const geometry = createCableGeometry(layout);
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const update = () => {
      frame = 0;
      const progress = cableProgress(window.scrollY, window.innerHeight, layout.height, geometry.startY, layout.endY, preference.matches);
      for (const line of [cable, highlight]) {
        line.style.strokeDasharray = `${length} ${length}`;
        line.style.strokeDashoffset = `${length * (1 - progress)}`;
      }
      const point = cable.getPointAtLength(length * progress);
      tip.setAttribute("transform", `translate(${point.x} ${point.y})`);
      tip.style.opacity = preference.matches || progress > 0.997 ? "0" : "1";
      terminal.style.opacity = progress > 0.97 ? "1" : "0";
    };
    const schedule = () => { if (!frame) frame = window.requestAnimationFrame(update); };
    window.addEventListener("scroll", schedule, { passive: true });
    preference.addEventListener("change", schedule);
    update();
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      preference.removeEventListener("change", schedule);
    };
  }, [layout]);

  if (!layout) return null;
  const geometry = createCableGeometry(layout);

  return (
    <svg className="scroll-stethoscope" width={layout.width} height={layout.height} viewBox={`0 0 ${layout.width} ${layout.height}`} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${id}-tube`} x1="0" y1="0" x2="1" y2="1">
          <stop className="stethoscope-stop-primary" offset="0" />
          <stop className="stethoscope-stop-accent" offset="0.55" />
          <stop className="stethoscope-stop-primary" offset="1" />
        </linearGradient>
        <linearGradient id={`${id}-metal`} x1="0" y1="0" x2="1" y2="0">
          <stop className="stethoscope-stop-metal" offset="0" />
          <stop className="stethoscope-stop-shine" offset="0.35" />
          <stop className="stethoscope-stop-metal" offset="0.65" />
          <stop className="stethoscope-stop-shine" offset="1" />
        </linearGradient>
      </defs>

      <path ref={cableRef} d={geometry.d} className="stethoscope-cable" stroke={`url(#${id}-tube)`} />
      <path ref={highlightRef} d={geometry.d} className="stethoscope-cable-highlight" />

      <g transform={`translate(${geometry.headX} ${geometry.headY}) scale(${geometry.scale})`}>
        <path d="M -25 17 C -56 39 -59 82 -40 105 C -29 120 -12 132 0 132 C 12 132 29 120 40 105 C 59 82 56 39 25 17" className="stethoscope-tubing" stroke={`url(#${id}-tube)`} />
        <path d="M -25 17 C -56 39 -59 82 -40 105 M 25 17 C 56 39 59 82 40 105" className="stethoscope-metal" stroke={`url(#${id}-metal)`} />
        <path d="M -25 17 L -20 9 M 25 17 L 20 9" className="stethoscope-ear-tips" />
        <path d="M -39 89 Q 0 115 39 89" className="stethoscope-spring" stroke={`url(#${id}-metal)`} />
        <path d="M -37 106 Q -15 130 0 132 Q 15 130 37 106" className="stethoscope-head-highlight" />
      </g>

      <g ref={tipRef} className="stethoscope-travel-tip"><circle r="4.5" /></g>
      <g ref={endRef} className="stethoscope-terminal" transform={`translate(${layout.endX} ${layout.endY})`}>
        <path d="M 0 0 L 0 -9" className="stethoscope-metal" stroke={`url(#${id}-metal)`} />
        <ellipse cy="-3" rx="17" ry="8" className="stethoscope-diaphragm-rim" fill={`url(#${id}-metal)`} />
        <ellipse cy="-5" rx="13" ry="5.5" className="stethoscope-diaphragm" />
        <ellipse cy="-6" rx="8" ry="2.7" className="stethoscope-diaphragm-shine" />
      </g>
    </svg>
  );
}
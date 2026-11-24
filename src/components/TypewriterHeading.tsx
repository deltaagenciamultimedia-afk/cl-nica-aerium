import { useEffect, useLayoutEffect, useState } from "react";
import { splitTypedText, typedCountAt } from "@/lib/typing";
import { cn } from "@/lib/utils";

/** Layout effects only run in the browser, so the server keeps the plain effect. */
const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

type TypewriterHeadingProps = {
  plain: string;
  accent: string;
  id?: string;
  className?: string;
  charMs?: number;
  startDelayMs?: number;
};

export function TypewriterHeading({
  plain,
  accent,
  id,
  className,
  charMs = 44,
  startDelayMs = 420,
}: TypewriterHeadingProps) {
  const total = plain.length + accent.length;
  const [count, setCount] = useState(0);
  const [typing, setTyping] = useState(false);

  useIsoLayoutEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (preference.matches || typeof window.requestAnimationFrame !== "function") {
      setCount(total);
      return;
    }
    setCount(0);
    setTyping(true);
    const start = performance.now() + startDelayMs;
    let frame = 0;
    const tick = (now: number) => {
      const next = typedCountAt(now - start, charMs, total);
      setCount(next);
      if (next < total) frame = window.requestAnimationFrame(tick);
      else setTyping(false);
    };
    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, [charMs, startDelayMs, total]);

  const typed = splitTypedText(plain, accent, count);

  return (
    <h1 id={id} className={cn("relative", className)}>
      {/* Keeps the final height so nothing below jumps while the title writes itself. */}
      <span className="hero-title-plain">
        {plain}
        <span className="text-accent">{accent}</span>
      </span>
      <span aria-hidden="true" className="absolute inset-0 block">
        {typed.plain}
        <span className="text-accent">{typed.accent}</span>
        {typing && <span className="hero-caret" />}
      </span>
    </h1>
  );
}

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { splitTypedText, typedChars, typedCountAt } from "@/lib/typing";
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
  onComplete?: () => void;
};

export function TypewriterHeading({
  plain,
  accent,
  id,
  className,
  charMs = 58,
  startDelayMs = 380,
  onComplete,
}: TypewriterHeadingProps) {
  const total = plain.length + accent.length;
  const [count, setCount] = useState(0);
  const [typing, setTyping] = useState(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useIsoLayoutEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (preference.matches || typeof window.requestAnimationFrame !== "function") {
      setCount(total);
      onCompleteRef.current?.();
      return;
    }
    setCount(0);
    setTyping(true);
    const start = performance.now() + startDelayMs;
    let frame = 0;
    const tick = (now: number) => {
      const next = typedCountAt(now - start, charMs, total);
      setCount(next);
      if (next < total) {
        frame = window.requestAnimationFrame(tick);
      } else {
        setTyping(false);
        onCompleteRef.current?.();
      }
    };
    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, [charMs, startDelayMs, total]);

  const visible = typedChars(plain, accent, count);
  const last = visible.length > 0 ? visible[visible.length - 1] : undefined;
  const rest = splitTypedText(plain, accent, count - (last ? 1 : 0));

  return (
    <h1 id={id} className={cn("relative", className)}>
      {/* Keeps the final height so nothing below jumps while the title writes itself. */}
      <span className="hero-title-plain">
        {plain}
        <span className="text-accent">{accent}</span>
      </span>
      <span aria-hidden="true" className="absolute inset-0 block">
        {rest.plain}
        <span className="text-accent">{rest.accent}</span>
        {last &&
          (last.char === " " ? (
            last.char
          ) : (
            <span key={count} className={cn("hero-char", last.accent && "text-accent")}>
              {last.char}
            </span>
          ))}
        {typing && <span className="hero-caret" />}
      </span>
    </h1>
  );
}

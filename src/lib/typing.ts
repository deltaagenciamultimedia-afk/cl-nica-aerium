export function typedCountAt(elapsedMs: number, charMs: number, totalChars: number) {
  if (totalChars <= 0) return 0;
  if (charMs <= 0 || elapsedMs <= 0) return 0;
  return Math.min(totalChars, Math.floor(elapsedMs / charMs));
}

export function splitTypedText(plain: string, accent: string, count: number) {
  const typed = Math.max(0, Math.min(plain.length + accent.length, count));
  return {
    plain: plain.slice(0, Math.min(plain.length, typed)),
    accent: accent.slice(0, Math.max(0, typed - plain.length)),
  };
}

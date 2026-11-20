export type CableLayout = {
  width: number;
  height: number;
  endX: number;
  endY: number;
};

/** A narrow edge route keeps the instrument clear of reading and touch targets. */
export function createCableGeometry({ width, height, endX, endY }: CableLayout) {
  const compact = width < 768;
  const scale = compact ? 0.56 : 0.9;
  const headX = width - (compact ? 65 : 102);
  const headY = compact ? 104 : 142;
  const startX = headX;
  const startY = headY + 132 * scale;
  const edge = width - (compact ? 6 : 12);
  const amplitude = compact ? 3 : Math.min(10, Math.max(4, (width - 1280) / 8));
  const turnY = Math.max(startY + 120, endY - 42);
  let d = `M ${startX} ${startY} C ${startX} ${startY + 54} ${edge} ${startY + 42} ${edge} ${startY + 110}`;
  let y = startY + 110;
  while (y + 320 < turnY) {
    d += ` C ${edge - amplitude} ${y + 85} ${edge - amplitude} ${y + 235} ${edge} ${y + 320}`;
    y += 320;
  }
  d += ` C ${edge + amplitude * 0.4} ${y + (turnY - y) * 0.4} ${edge} ${turnY - 24} ${edge - 22} ${turnY}`;
  d += ` C ${edge - 80} ${endY + 48} ${endX + 55} ${endY + 48} ${endX} ${endY}`;
  return { d, headX, headY, scale, startY, height, endX, endY };
}

/** Reveal continuously in both directions; always connect at the bottom of the page. */
export function cableProgress(scrollY: number, viewportHeight: number, pageHeight: number, startY: number, endY: number, reducedMotion = false) {
  if (reducedMotion) return 1;
  const maxScroll = Math.max(0, pageHeight - viewportHeight);
  if (maxScroll === 0 || scrollY >= maxScroll - 2) return 1;
  const initial = Math.min(0.32, Math.max(0.025, (viewportHeight * 0.7 - startY) / Math.max(1, endY - startY)));
  const fraction = Math.min(1, Math.max(0, scrollY / maxScroll));
  return initial + (1 - initial) * fraction;
}
import samples from "@/lib/hero-particles.json";

export type HeroParticle = { x: number; y: number; radius: number };

export function coverGeometry(width: number, height: number, sourceWidth: number, sourceHeight: number, positionX = 0.5) {
  const scale = Math.max(width / sourceWidth, height / sourceHeight);
  const mediaWidth = sourceWidth * scale;
  const mediaHeight = sourceHeight * scale;
  return { scale, x: (width - mediaWidth) * positionX, y: (height - mediaHeight) / 2 };
}

export function particlesAtTime(time: number): HeroParticle[] {
  let sampleIndex = 0;
  for (let index = 0; index < samples.length; index++) {
    if ((samples[index]?.time ?? Infinity) > time) break;
    sampleIndex = index;
  }
  const current = samples[sampleIndex];
  if (!current) return [];
  const next = samples[sampleIndex + 1];
  const progress = next ? Math.min(1, Math.max(0, (time - current.time) / (next.time - current.time))) : 0;

  return current.particles.map(([x = 0, y = 0, radius = 0]) => {
    const nearest = next?.particles.reduce<number[] | undefined>((best, candidate) => {
      const distance = Math.hypot((candidate[0] ?? 0) - x, (candidate[1] ?? 0) - y);
      const previousDistance = best ? Math.hypot((best[0] ?? 0) - x, (best[1] ?? 0) - y) : Infinity;
      return distance < previousDistance && distance < 0.08 ? candidate : best;
    }, undefined);
    return {
      x: x + ((nearest?.[0] ?? x) - x) * progress,
      y: y + ((nearest?.[1] ?? y) - y) * progress,
      radius: radius + ((nearest?.[2] ?? radius) - radius) * progress,
    };
  });
}

export function cursorInfluence(distance: number, radius: number) {
  if (radius <= 0) return 0;
  return Math.max(0, 1 - distance / (radius * 1.8));
}

export function scrollMotion(scrollY: number, heroHeight: number) {
  const progress = Math.min(1, Math.max(0, scrollY / Math.max(1, heroHeight)));
  return { offset: progress * 85, scale: 1.035 + progress * 0.045 };
}

export function shouldPlayHeroVideo(reducedMotion: boolean, manuallyPaused: boolean, visible: boolean, hidden: boolean) {
  return !reducedMotion && !manuallyPaused && visible && !hidden;
}
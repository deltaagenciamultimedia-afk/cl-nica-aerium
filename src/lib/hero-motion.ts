import samples from "@/lib/hero-particles.json";
import elementSamples from "@/lib/hero-elements.json";

export type HeroParticle = { x: number; y: number; radius: number };
export type HeroElement = {
  kind: string;
  x: number;
  y: number;
  width: number;
  height: number;
  outline: number[][];
};

export function elementsAtTime(time: number): HeroElement[] {
  const index = Math.min(elementSamples.length - 1, Math.max(0, Math.floor(time * 12)));
  const sample = elementSamples[index];
  if (!sample) return [];
  const next = elementSamples[index + 1];
  const progress = next ? Math.min(1, Math.max(0, (time - sample.time) / (next.time - sample.time))) : 0;
  return sample.elements.map((element) => {
    const nearest = next?.elements.reduce<HeroElement | undefined>((best, candidate) => {
      if (candidate.kind !== element.kind) return best;
      const distance = Math.hypot(candidate.x - element.x, candidate.y - element.y);
      const previous = best ? Math.hypot(best.x - element.x, best.y - element.y) : Infinity;
      return distance < previous && distance < 0.045 ? candidate : best;
    }, undefined);
    return {
      ...element,
      x: element.x + ((nearest?.x ?? element.x) - element.x) * progress,
      y: element.y + ((nearest?.y ?? element.y) - element.y) * progress,
      width: element.width + ((nearest?.width ?? element.width) - element.width) * progress,
      height: element.height + ((nearest?.height ?? element.height) - element.height) * progress,
    };
  });
}

export function elementScrollOffset(scrollY: number, heroHeight: number) {
  return Math.min(Math.max(0, scrollY) * 0.45, Math.max(0, heroHeight) * 0.28);
}

export function elementReaction(element: HeroElement, pointerX: number, pointerY: number, scrollOffset: number, active: boolean) {
  const radius = Math.max(element.width, element.height * 720 / 1280) * 0.5;
  const y = element.y + scrollOffset;
  const distance = Math.hypot(element.x - pointerX, (y - pointerY) * 720 / 1280);
  const influence = active ? cursorInfluence(distance, Math.max(radius, 0.008)) : 0;
  const direction = Math.max(distance, 0.00001);
  return {
    influence,
    scale: 1 + influence * 0.18,
    x: element.x + (element.x - pointerX) / direction * influence * 0.006,
    y: y + (y - pointerY) / direction * influence * 0.006,
  };
}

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
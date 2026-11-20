import { coverGeometry, elementReaction, elementsAtTime } from "@/lib/hero-motion";

type SceneOptions = {
  ctx: CanvasRenderingContext2D;
  patch: HTMLCanvasElement;
  video: HTMLVideoElement;
  background: HTMLVideoElement;
  width: number;
  height: number;
  scrollOffset: number;
  pointerX: number;
  pointerY: number;
  pointerStrength: number;
  accent: string;
};

/** Composite the real clip's silhouettes over its reconstructed background. */
export function renderHeroElements(options: SceneOptions) {
  const { ctx, patch, video, background, width, height, scrollOffset, pointerX, pointerY, pointerStrength, accent } = options;
  const patchCtx = patch.getContext("2d");
  if (!patchCtx || video.readyState < 2 || background.readyState < 2) return;
  const geometry = coverGeometry(width, height, video.videoWidth, video.videoHeight, width < 768 ? 0.65 : 0.5);
  const sourcePointerX = (pointerX - geometry.x) / (video.videoWidth * geometry.scale);
  const sourcePointerY = (pointerY - geometry.y) / (video.videoHeight * geometry.scale);
  const sourceScroll = scrollOffset / (video.videoHeight * geometry.scale);
  ctx.drawImage(background, geometry.x, geometry.y, video.videoWidth * geometry.scale, video.videoHeight * geometry.scale);

  for (const element of elementsAtTime(video.currentTime)) {
    const reaction = elementReaction(element, sourcePointerX, sourcePointerY, sourceScroll, pointerStrength > 0.01);
    const influence = reaction.influence * pointerStrength;
    const padding = 7;
    const patchWidth = Math.ceil(element.width * video.videoWidth + padding * 2);
    const patchHeight = Math.ceil(element.height * video.videoHeight + padding * 2);
    if (patch.width !== patchWidth) patch.width = patchWidth;
    if (patch.height !== patchHeight) patch.height = patchHeight;
    const sourceX = element.x * video.videoWidth - patchWidth / 2;
    const sourceY = element.y * video.videoHeight - patchHeight / 2;
    patchCtx.clearRect(0, 0, patchWidth, patchHeight);
    patchCtx.globalCompositeOperation = "source-over";
    patchCtx.drawImage(video, sourceX, sourceY, patchWidth, patchHeight, 0, 0, patchWidth, patchHeight);
    patchCtx.globalCompositeOperation = "destination-in";
    patchCtx.filter = "blur(1px)";
    patchCtx.fillStyle = accent;
    patchCtx.beginPath();
    element.outline.forEach(([x = 0, y = 0], index) => {
      const px = patchWidth / 2 + x * video.videoWidth;
      const py = patchHeight / 2 + y * video.videoHeight;
      if (index === 0) patchCtx.moveTo(px, py);
      else patchCtx.lineTo(px, py);
    });
    patchCtx.closePath();
    patchCtx.fill();
    patchCtx.filter = "none";

    const scale = geometry.scale * (1 + influence * 0.18);
    const x = geometry.x + (element.x + (reaction.x - element.x) * pointerStrength) * video.videoWidth * geometry.scale;
    const y = geometry.y + (element.y + sourceScroll + (reaction.y - element.y - sourceScroll) * pointerStrength) * video.videoHeight * geometry.scale;
    ctx.save();
    ctx.shadowColor = accent;
    ctx.shadowBlur = influence * 18;
    ctx.filter = `brightness(${1 + influence * 0.12})`;
    ctx.drawImage(patch, x - patchWidth * scale / 2, y - patchHeight * scale / 2, patchWidth * scale, patchHeight * scale);
    ctx.restore();
  }
}
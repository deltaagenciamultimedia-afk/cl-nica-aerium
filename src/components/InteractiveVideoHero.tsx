import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, CalendarCheck, Pause, Play } from "lucide-react";
import videoAsset from "@/assets/aerium-salud.mp4.asset.json";
import posterAsset from "@/assets/aerium-salud-poster.jpg.asset.json";
import { Button } from "@/components/ui/button";
import { TypewriterHeading } from "@/components/TypewriterHeading";
import { bookingUrl } from "@/lib/site";
import { coverGeometry, cursorInfluence, particlesAtTime, scrollMotion, shouldPlayHeroVideo } from "@/lib/hero-motion";
import { cn } from "@/lib/utils";

export function InteractiveVideoHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [paused, setPaused] = useState(false);
  const [failed, setFailed] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [titleDone, setTitleDone] = useState(false);
  const pausedRef = useRef(false);

  useEffect(() => {
    const section = sectionRef.current;
    const media = mediaRef.current;
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!section || !media || !video || !canvas) return;
    const ctx = canvas.getContext("2d");
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    let frame = 0;
    let visible = true;
    let rect = media.getBoundingClientRect();
    let pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    const pointer = { x: 0, y: 0, active: false };
    let strength = 0;
    let activeParticle = { x: 0, y: 0, radius: 0 };
    const patch = document.createElement("canvas");
    patch.width = 256;
    patch.height = 256;
    const patchCtx = patch.getContext("2d");
    const accent = getComputedStyle(section).getPropertyValue("--accent").trim();

    const resize = () => {
      rect = media.getBoundingClientRect();
      pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(media.offsetWidth * pixelRatio);
      canvas.height = Math.round(media.offsetHeight * pixelRatio);
      ctx?.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    };
    const syncMotion = () => {
      if (preference.matches) {
        video.pause();
        media.style.removeProperty("transform");
        return;
      }
      const motion = scrollMotion(Math.max(0, -section.getBoundingClientRect().top), section.offsetHeight);
      media.style.transform = `translate3d(0, ${motion.offset}px, 0) scale(${motion.scale})`;
      rect = media.getBoundingClientRect();
    };
    const play = () => {
      if (shouldPlayHeroVideo(preference.matches, pausedRef.current, visible, document.hidden)) {
        void video.play().then(() => {
          if (!shouldPlayHeroVideo(preference.matches, pausedRef.current, visible, document.hidden)) video.pause();
        }).catch(() => {
          if (!preference.matches && visible && !pausedRef.current) setPaused(true);
        });
      } else video.pause();
    };
    const render = () => {
      frame = 0;
      syncMotion();
      if (ctx) ctx.clearRect(0, 0, media.offsetWidth, media.offsetHeight);
      if (!visible || preference.matches || document.hidden) return;
      if (ctx && patchCtx && finePointer.matches && video.readyState >= 2) {
        const width = media.offsetWidth;
        const height = media.offsetHeight;
        const geometry = coverGeometry(width, height, video.videoWidth, video.videoHeight, width < 768 ? 0.65 : 0.5);
        const pointerX = (pointer.x - rect.left) * width / rect.width;
        const pointerY = (pointer.y - rect.top) * height / rect.height;
        let target = 0;
        for (const particle of particlesAtTime(video.currentTime)) {
          const x = geometry.x + particle.x * video.videoWidth * geometry.scale;
          const y = geometry.y + particle.y * video.videoHeight * geometry.scale;
          const radius = particle.radius * video.videoWidth * geometry.scale;
          const influence = pointer.active ? cursorInfluence(Math.hypot(x - pointerX, y - pointerY), radius) : 0;
          if (influence > target) {
            target = influence;
            activeParticle = { x, y, radius };
          }
        }
        strength += (target - strength) * 0.16;
        if (strength > 0.01 && activeParticle.radius > 0) {
          const { x, y, radius } = activeParticle;
          const sampleRadius = radius * 1.35;
          const sourceX = (x - geometry.x - sampleRadius) / geometry.scale;
          const sourceY = (y - geometry.y - sampleRadius) / geometry.scale;
          const sourceSize = sampleRadius * 2 / geometry.scale;
          patchCtx.clearRect(0, 0, 256, 256);
          patchCtx.globalCompositeOperation = "source-over";
          patchCtx.drawImage(video, sourceX, sourceY, sourceSize, sourceSize, 0, 0, 256, 256);
          patchCtx.globalCompositeOperation = "destination-in";
          const feather = patchCtx.createRadialGradient(128, 128, 78, 128, 128, 128);
          feather.addColorStop(0, accent);
          feather.addColorStop(1, "transparent");
          patchCtx.fillStyle = feather;
          patchCtx.fillRect(0, 0, 256, 256);
          const enlarged = sampleRadius * (1 + strength * 0.22);
          const distance = Math.max(1, Math.hypot(x - pointerX, y - pointerY));
          const driftX = (x - pointerX) / distance * strength * 7;
          const driftY = (y - pointerY) / distance * strength * 7;
          ctx.save();
          ctx.globalAlpha = Math.min(1, strength * 2.5);
          ctx.drawImage(patch, x - enlarged + driftX, y - enlarged + driftY, enlarged * 2, enlarged * 2);
          ctx.globalAlpha = strength * 0.5;
          ctx.strokeStyle = accent;
          ctx.shadowColor = accent;
          ctx.shadowBlur = 15;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(x + driftX, y + driftY, radius * (1.15 + strength * 0.12), 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }
      }
      if ((pointer.active && finePointer.matches) || strength > 0.01) {
        frame = window.requestAnimationFrame(render);
      }
    };
    const schedule = () => { if (!frame) frame = window.requestAnimationFrame(render); };
    const move = (event: PointerEvent) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.active = event.pointerType === "mouse";
      schedule();
    };
    const leave = () => { pointer.active = false; };
    const updatePreference = () => {
      setReducedMotion(preference.matches);
      pointer.active = false;
      strength = 0;
      play();
      schedule();
    };
    const visibility = () => { play(); schedule(); };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? false;
      play();
      schedule();
    });
    const sizeObserver = new ResizeObserver(() => { resize(); schedule(); });
    resize();
    observer.observe(section);
    sizeObserver.observe(media);
    updatePreference();
    section.addEventListener("pointermove", move, { passive: true });
    section.addEventListener("pointerleave", leave);
    window.addEventListener("scroll", schedule, { passive: true });
    document.addEventListener("visibilitychange", visibility);
    preference.addEventListener("change", updatePreference);
    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      sizeObserver.disconnect();
      video.pause();
      section.removeEventListener("pointermove", move);
      section.removeEventListener("pointerleave", leave);
      window.removeEventListener("scroll", schedule);
      document.removeEventListener("visibilitychange", visibility);
      preference.removeEventListener("change", updatePreference);
    };
  }, []);

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    pausedRef.current = !paused;
    if (pausedRef.current) {
      video.pause();
      setPaused(true);
    } else {
      void video.play().then(() => setPaused(false)).catch(() => setPaused(true));
    }
  };

  return (
    <section ref={sectionRef} className="video-hero" aria-labelledby="hero-title">
      <div ref={mediaRef} className="video-hero-media" aria-hidden="true">
        <img src={posterAsset.url} alt="" width={1280} height={720} className="video-hero-poster" fetchPriority="high" />
        <video ref={videoRef} src={videoAsset.url} poster={posterAsset.url} muted loop playsInline preload="auto" className={failed ? "video-hero-video is-unavailable" : "video-hero-video"} onError={() => setFailed(true)} />
        <canvas ref={canvasRef} className="video-hero-reaction" />
      </div>
      <div className="video-hero-wash" aria-hidden="true" />
      <div className="video-hero-content mx-auto w-full max-w-7xl px-5">
        <div className="video-hero-copy">
          <p data-reveal className="hero-brand-name font-display font-medium text-primary">Aerium Medical Center</p>
          <TypewriterHeading
            id="hero-title"
            plain="Especialistas en lo que más importa: "
            accent="tu salud."
            className="mt-5 font-semibold text-primary"
            onComplete={() => setTitleDone(true)}
          />
          <p className={cn("hero-sequenced hero-description mt-6 max-w-lg text-foreground/80", titleDone && "is-visible")}>
            Atención especializada, integral y de alta calidad para el cuidado de la salud respiratoria, alérgica, infecciosa y del sueño.
          </p>
          <div className={cn("hero-sequenced hero-actions mt-8 flex flex-wrap gap-3", titleDone && "is-visible")}>
            <Button asChild className="interactive-cta interactive-link h-auto rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-soft backdrop-blur-sm hover:bg-primary/90">
              <a href={bookingUrl} target="_blank" rel="noreferrer"><CalendarCheck className="h-4 w-4" />Reservar en línea <ArrowUpRight className="h-4 w-4" /></a>
            </Button>
            <Button asChild variant="outline" className="interactive-link h-auto rounded-full border-primary/25 bg-background/70 px-6 py-3 text-sm font-semibold text-primary backdrop-blur-sm hover:bg-secondary hover:text-primary">
              <Link to="/especialidades">Ver especialidades <ArrowRight className="h-4 w-4" /></Link>
            </Button>
          </div>
        </div>
      </div>
      {!failed && !reducedMotion && (
        <Button variant="outline" size="icon" onClick={togglePlayback} className="video-hero-playback rounded-full border-primary/20 bg-background/75 text-primary backdrop-blur-sm hover:bg-background" aria-label={paused ? "Reproducir video de portada" : "Pausar video de portada"} title={paused ? "Reproducir video" : "Pausar video"}>
          {paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
        </Button>
      )}
    </section>
  );
}
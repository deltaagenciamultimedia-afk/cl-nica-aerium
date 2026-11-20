import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Pause, Play } from "lucide-react";
import videoAsset from "@/assets/aerium-salud.mp4.asset.json";
import posterAsset from "@/assets/aerium-salud-poster.jpg.asset.json";
import backgroundAsset from "@/assets/aerium-background.mp4.asset.json";
import { CtaButton } from "@/components/SiteChrome";
import { Button } from "@/components/ui/button";
import { elementScrollOffset, scrollMotion, shouldPlayHeroVideo } from "@/lib/hero-motion";
import { renderHeroElements } from "@/lib/hero-renderer";

export function InteractiveVideoHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const backgroundRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [paused, setPaused] = useState(false);
  const [failed, setFailed] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const pausedRef = useRef(false);

  useEffect(() => {
    const section = sectionRef.current;
    const media = mediaRef.current;
    const video = videoRef.current;
    const background = backgroundRef.current;
    const canvas = canvasRef.current;
    if (!section || !media || !video || !background || !canvas) return;
    const ctx = canvas.getContext("2d");
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    let frame = 0;
    let visible = true;
    let disposed = false;
    let rect = media.getBoundingClientRect();
    let pointerStrength = 0;
    const pointer = { x: 0, y: 0, active: false };
    const patch = document.createElement("canvas");
    const accent = getComputedStyle(section).getPropertyValue("--accent").trim();

    const resize = () => {
      rect = media.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(media.offsetWidth * ratio);
      canvas.height = Math.round(media.offsetHeight * ratio);
      ctx?.setTransform(ratio, 0, 0, ratio, 0, 0);
    };
    const render = () => {
      frame = 0;
      if (disposed) return;
      if (ctx) ctx.clearRect(0, 0, media.offsetWidth, media.offsetHeight);
      if (preference.matches) {
        media.style.removeProperty("transform");
        return;
      }
      const scrollY = Math.max(0, -section.getBoundingClientRect().top);
      const motion = scrollMotion(scrollY, section.offsetHeight);
      media.style.transform = `translate3d(0, ${motion.offset}px, 0) scale(${motion.scale})`;
      rect = media.getBoundingClientRect();
      if (!visible || document.hidden) return;
      if (!background.seeking && background.readyState >= 2 && Math.abs(background.currentTime - video.currentTime) > 0.12) {
        background.currentTime = video.currentTime;
      }
      pointerStrength += ((pointer.active && finePointer.matches ? 1 : 0) - pointerStrength) * 0.16;
      const offset = elementScrollOffset(scrollY, section.offsetHeight);
      if (ctx && (pointerStrength > 0.01 || offset > 0.1)) {
        renderHeroElements({
          ctx, patch, video, background,
          width: media.offsetWidth,
          height: media.offsetHeight,
          scrollOffset: offset,
          pointerX: (pointer.x - rect.left) * media.offsetWidth / rect.width,
          pointerY: (pointer.y - rect.top) * media.offsetHeight / rect.height,
          pointerStrength,
          accent,
        });
      }
      if (!video.paused || pointer.active || pointerStrength > 0.01) {
        frame = window.requestAnimationFrame(render);
      }
    };
    const schedule = () => { if (!frame && !disposed) frame = window.requestAnimationFrame(render); };
    const play = () => {
      if (shouldPlayHeroVideo(preference.matches, pausedRef.current, visible, document.hidden)) {
        void video.play().then(() => {
          if (disposed || !shouldPlayHeroVideo(preference.matches, pausedRef.current, visible, document.hidden)) video.pause();
          else schedule();
        }).catch(() => {
          if (!disposed && !preference.matches && visible && !pausedRef.current) setPaused(true);
        });
        void background.play().then(() => {
          if (disposed || !shouldPlayHeroVideo(preference.matches, pausedRef.current, visible, document.hidden)) background.pause();
        }).catch(() => { /* The untouched original video remains the fallback. */ });
      } else {
        video.pause();
        background.pause();
      }
    };
    const move = (event: PointerEvent) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.active = event.pointerType === "mouse";
      schedule();
    };
    const leave = () => { pointer.active = false; schedule(); };
    const updatePreference = () => {
      setReducedMotion(preference.matches);
      pointer.active = false;
      pointerStrength = 0;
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
    video.addEventListener("play", schedule);
    video.addEventListener("seeked", schedule);
    background.addEventListener("loadeddata", schedule);
    window.addEventListener("scroll", schedule, { passive: true });
    document.addEventListener("visibilitychange", visibility);
    preference.addEventListener("change", updatePreference);
    return () => {
      disposed = true;
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      sizeObserver.disconnect();
      video.pause();
      background.pause();
      section.removeEventListener("pointermove", move);
      section.removeEventListener("pointerleave", leave);
      video.removeEventListener("play", schedule);
      video.removeEventListener("seeked", schedule);
      background.removeEventListener("loadeddata", schedule);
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
      backgroundRef.current?.pause();
      setPaused(true);
    } else {
      void video.play().then(() => setPaused(false)).catch(() => setPaused(true));
      void backgroundRef.current?.play().catch(() => {});
    }
  };

  return (
    <section ref={sectionRef} className="video-hero" aria-labelledby="hero-title">
      <div ref={mediaRef} className="video-hero-media" aria-hidden="true">
        <img src={posterAsset.url} alt="" width={1280} height={720} className="video-hero-poster" fetchPriority="high" />
        <video ref={videoRef} src={videoAsset.url} poster={posterAsset.url} muted loop playsInline preload="auto" className={failed ? "video-hero-video is-unavailable" : "video-hero-video"} onError={() => setFailed(true)} />
        <video ref={backgroundRef} src={backgroundAsset.url} muted loop playsInline preload="auto" className="video-hero-background-source" />
        <canvas ref={canvasRef} className="video-hero-reaction" />
      </div>
      <div className="video-hero-wash" aria-hidden="true" />
      <div className="video-hero-content mx-auto w-full max-w-7xl px-5">
        <div className="video-hero-copy">
          <p data-reveal className="hero-brand-name font-display font-medium text-primary">Aerium Medical Center</p>
          <h1 data-reveal id="hero-title" className="mt-5 font-semibold text-primary">
            Especialistas en lo que más importa: <span className="text-accent">tu salud.</span>
          </h1>
          <p data-reveal className="hero-description mt-6 max-w-lg text-foreground/80">
            Atención especializada, integral y de alta calidad para el cuidado de la salud respiratoria, alérgica, infecciosa y del sueño.
          </p>
          <div data-reveal className="hero-actions mt-8 flex flex-wrap gap-3">
            <CtaButton />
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
import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Menu, X, Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import logo from "@/assets/logo-aerium.png.asset.json";
import { contact, whatsappLink } from "@/lib/site";
import { Button } from "@/components/ui/button";

const nav = [
  { to: "/", label: "La Clínica" },
  { to: "/especialidades", label: "Especialidades" },
  { to: "/agenda", label: "Agenda" },
  { to: "/contacto", label: "Contacto" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const path = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    setOpen(false);
    let frame = 0;
    const update = () => {
      const distance = document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(window.scrollY > 24);
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${distance > 0 ? Math.min(1, Math.max(0, window.scrollY / distance)) : 0})`;
      }
      frame = 0;
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [path]);

  useEffect(() => {
    if (!open) return;
    const dismiss = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        headerRef.current?.querySelector<HTMLButtonElement>("[aria-controls='mobile-navigation']")?.focus();
      }
    };
    const outside = (event: PointerEvent) => {
      if (event.target instanceof Node && !headerRef.current?.contains(event.target)) setOpen(false);
    };
    const desktop = window.matchMedia("(min-width: 768px)");
    const closeOnDesktop = () => { if (desktop.matches) setOpen(false); };
    document.addEventListener("keydown", dismiss);
    document.addEventListener("pointerdown", outside);
    desktop.addEventListener("change", closeOnDesktop);
    return () => {
      document.removeEventListener("keydown", dismiss);
      document.removeEventListener("pointerdown", outside);
      desktop.removeEventListener("change", closeOnDesktop);
    };
  }, [open]);

  return (
    <header ref={headerRef} className={`site-header fixed inset-x-0 top-0 z-40 ${scrolled ? "is-scrolled" : ""} ${open ? "is-open" : ""}`}>
      <div ref={progressRef} className="scroll-progress" aria-hidden="true" />
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5">
        <Link to="/" onClick={() => setOpen(false)} aria-label="Aerium Medical Center, inicio" className="site-logo">
          <img src={logo.url} alt="Aerium Medical Center" width={1416} height={709} className="h-14 w-auto" />
        </Link>
        <nav aria-label="Menú principal" className="hidden items-center gap-6 md:flex lg:gap-8">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} activeOptions={{ exact: n.to === "/" }} className="nav-link text-sm font-medium text-foreground/80" activeProps={{ className: "is-active text-accent", "aria-current": "page" }}>
              {n.label}
            </Link>
          ))}
          <CtaButton />
        </nav>
        <Button variant="ghost" size="icon" className="rounded-full text-primary md:hidden" onClick={() => setOpen(!open)} aria-label={open ? "Cerrar menú" : "Abrir menú"} aria-expanded={open} aria-controls="mobile-navigation">
          {open ? <X /> : <Menu />}
        </Button>
      </div>
      {open && (
        <nav id="mobile-navigation" aria-label="Menú móvil" className="mobile-navigation flex max-h-[calc(100dvh-5rem)] flex-col gap-2 overflow-y-auto px-5 pb-6 pt-2 md:hidden">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} activeOptions={{ exact: n.to === "/" }} onClick={() => setOpen(false)} className="nav-link w-fit py-3 font-medium" activeProps={{ className: "is-active text-accent", "aria-current": "page" }}>
              {n.label}
            </Link>
          ))}
          <CtaButton onClick={() => setOpen(false)} />
        </nav>
      )}
    </header>
  );
}

export function CtaButton({ variant = "solid", onClick }: { variant?: "solid" | "light"; onClick?: () => void }) {
  const cls =
    variant === "light"
      ? "bg-card text-primary hover:bg-secondary"
      : "bg-brand text-primary-foreground hover:opacity-90";
  return (
    <Button asChild className={`interactive-cta h-auto rounded-full px-6 py-3 text-sm font-semibold shadow-soft ${cls}`}>
      <Link to="/agenda" onClick={onClick}>Solicitar cita médica</Link>
    </Button>
  );
}

export function PageHero({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: string }) {
  return (
    <section className="page-hero bg-soft">
      <div className="mx-auto max-w-7xl px-5 pb-20 pt-40">
        <p data-reveal className="eyebrow">{eyebrow}</p>
        <h1 data-reveal className="mt-4 max-w-3xl text-4xl font-semibold text-primary md:text-5xl">{title}</h1>
        {intro && <p data-reveal className="mt-5 max-w-2xl text-lg text-muted-foreground">{intro}</p>}
      </div>
    </section>
  );
}

export function CtaBand() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-20">
      <div data-reveal className="bg-brand flex flex-col items-start justify-between gap-6 rounded-3xl p-10 text-primary-foreground md:flex-row md:items-center md:p-14">
        <div>
          <h2 className="text-3xl font-semibold">Cuidamos tu salud en cada etapa de la vida.</h2>
          <p className="mt-2 opacity-85">Solicita tu cita y nuestro equipo te confirmará por el canal que prefieras.</p>
        </div>
        <CtaButton variant="light" />
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-3">
        <div data-reveal>
          <img src={logo.url} alt="Aerium Medical Center" width={1416} height={709} className="h-16 w-auto" />
          <p className="mt-4 text-sm text-muted-foreground">Especialistas en lo que más importa: tu salud.</p>
        </div>
        <div data-reveal className="space-y-2 text-sm">
          <p className="eyebrow mb-3">Secciones</p>
          {nav.map((n) => (
            <Link key={n.to} to={n.to} className="block text-foreground/80 hover:text-accent">{n.label}</Link>
          ))}
        </div>
        <div data-reveal className="space-y-3 text-sm text-foreground/80">
          <p className="eyebrow mb-3">Contacto</p>
          <p className="flex gap-2"><MapPin className="h-4 w-4 shrink-0 text-accent" />{contact.address}</p>
          <p className="flex gap-2"><Phone className="h-4 w-4 text-accent" />{contact.phones.join(" · ")}</p>
          <p className="flex gap-2"><Mail className="h-4 w-4 text-accent" />{contact.email}</p>
        </div>
      </div>
      <p className="border-t border-border py-5 text-center text-xs text-muted-foreground">© {new Date().getFullYear()} Aerium Medical Center</p>
      <Button asChild size="icon" className="whatsapp-button fixed bottom-5 right-5 z-50 h-14 w-14 rounded-full bg-accent text-accent-foreground shadow-soft hover:bg-accent">
        <a href={whatsappLink("Hola, quisiera información sobre Aerium Medical Center.")} target="_blank" rel="noreferrer" aria-label="Escríbenos por WhatsApp" title="Escríbenos por WhatsApp"><MessageCircle /></a>
      </Button>
    </footer>
  );
}

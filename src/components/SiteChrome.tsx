import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X, Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import logo from "@/assets/aerium-logo.jpg.asset.json";
import { contact, whatsappLink } from "@/lib/site";
import { Reveal, ScrollProgressBar } from "@/components/Motion";

const nav = [
  { to: "/la-clinica", label: "La Clínica" },
  { to: "/especialidades", label: "Especialidades" },
  { to: "/agenda", label: "Agenda" },
  { to: "/contacto", label: "Contacto" },
] as const;

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 bg-background/85 backdrop-blur">
      <ScrollProgressBar />
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5">
        <Link to="/" aria-label="Aerium Medical Center, inicio">
          <img src={logo.url} alt="Aerium Medical Center" className="h-14 w-auto mix-blend-multiply" />
        </Link>
        <nav className="hidden items-center gap-8 md:flex">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} className="text-sm font-medium text-foreground/80 transition-colors hover:text-accent" activeProps={{ className: "text-accent" }}>
              {n.label}
            </Link>
          ))}
          <CtaButton />
        </nav>
        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Abrir menú">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav className="flex flex-col gap-4 border-t border-border px-5 py-5 md:hidden">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="font-medium">
              {n.label}
            </Link>
          ))}
          <CtaButton />
        </nav>
      )}
    </header>
  );
}

export function CtaButton({ variant = "solid" }: { variant?: "solid" | "light" }) {
  const cls =
    variant === "light"
      ? "bg-card text-primary hover:bg-secondary"
      : "bg-brand text-primary-foreground hover:opacity-90";
  return (
    <Link to="/agenda" className={`inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold shadow-soft transition ${cls}`}>
      Solicitar cita médica
    </Link>
  );
}

export function PageHero({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: string }) {
  return (
    <section className="bg-soft">
      <div className="mx-auto max-w-7xl px-5 py-20">
        <Reveal><p className="eyebrow">{eyebrow}</p></Reveal>
        <Reveal delay={100}><h1 className="mt-4 max-w-3xl text-5xl font-normal text-primary md:text-6xl">{title}</h1></Reveal>
        {intro && <Reveal delay={200}><p className="mt-5 max-w-2xl text-lg text-muted-foreground">{intro}</p></Reveal>}
      </div>
    </section>
  );
}

export function CtaBand() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-20">
      <Reveal dir="zoom" className="bg-brand flex flex-col items-start justify-between gap-6 rounded-3xl p-10 text-primary-foreground md:flex-row md:items-center md:p-14">
        <div>
          <h2 className="text-3xl font-semibold">Cuidamos tu salud en cada etapa de la vida.</h2>
          <p className="mt-2 opacity-85">Solicita tu cita y nuestro equipo te confirmará por el canal que prefieras.</p>
        </div>
        <CtaButton variant="light" />
      </Reveal>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-3">
        <div>
          <img src={logo.url} alt="Aerium Medical Center" className="h-16 w-auto" />
          <p className="mt-4 text-sm text-muted-foreground">Especialistas en lo que más importa: tu salud.</p>
        </div>
        <div className="space-y-2 text-sm">
          <p className="eyebrow mb-3">Secciones</p>
          {nav.map((n) => (
            <Link key={n.to} to={n.to} className="block text-foreground/80 hover:text-accent">{n.label}</Link>
          ))}
        </div>
        <div className="space-y-3 text-sm text-foreground/80">
          <p className="eyebrow mb-3">Contacto</p>
          <p className="flex gap-2"><MapPin className="h-4 w-4 shrink-0 text-accent" />{contact.address}</p>
          <p className="flex gap-2"><Phone className="h-4 w-4 text-accent" />{contact.phones.join(" · ")}</p>
          <p className="flex gap-2"><Mail className="h-4 w-4 text-accent" />{contact.email}</p>
        </div>
      </div>
      <p className="border-t border-border py-5 text-center text-xs text-muted-foreground">© {new Date().getFullYear()} Aerium Medical Center</p>
      <a href={whatsappLink("Hola, quisiera información sobre Aerium Medical Center.")} target="_blank" rel="noreferrer" aria-label="Escríbenos por WhatsApp" className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-soft transition hover:scale-105">
        <MessageCircle />
      </a>
    </footer>
  );
}

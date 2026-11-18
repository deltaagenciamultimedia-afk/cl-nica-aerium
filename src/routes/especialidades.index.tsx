import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/Motion";
import { CtaBand, PageHero } from "@/components/SiteChrome";
import { specialties } from "@/lib/site";

export const Route = createFileRoute("/especialidades/")({
  head: () => ({
    meta: [
      { title: "Especialidades | Aerium Medical Center" },
      { name: "description", content: "Alergología, Infectología, Pruebas Respiratorias, Estudios de Sueño y Consultas por Especialistas." },
      { property: "og:title", content: "Especialidades | Aerium Medical Center" },
      { property: "og:description", content: "Conoce el portafolio de servicios de Aerium Medical Center." },
    ],
  }),
  component: Especialidades,
});

function Especialidades() {
  return (
    <>
      <PageHero eyebrow="Especialidades" title="Portafolio de servicios" intro="Cinco líneas de atención para el cuidado de tu salud respiratoria, alérgica, infecciosa y del sueño." />
      <section className="mx-auto grid max-w-7xl gap-5 px-5 py-20 md:grid-cols-2">
        {specialties.map((s, i) => (
          <Reveal key={s.slug} delay={(i % 2) * 120}><Link to="/especialidades/$slug" params={{ slug: s.slug }} className="group block h-full rounded-3xl border border-border bg-card p-8 transition hover:shadow-soft">
            <h2 className="text-2xl font-semibold text-primary">{s.name}</h2>
            <p className="mt-2 font-medium text-accent">{s.tagline}</p>
            <p className="mt-4 text-muted-foreground">{s.description}</p>
            <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary">Ver servicios <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span>
          </Link></Reveal>
        ))}
      </section>
      <CtaBand />
    </>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { CtaBand, PageHero } from "@/components/SiteChrome";

export const Route = createFileRoute("/la-clinica")({
  head: () => ({
    meta: [
      { title: "La Clínica | Aerium Medical Center" },
      { name: "description", content: "Quiénes somos, nuestro enfoque y paquetes de atención a la medida en Aerium Medical Center." },
      { property: "og:title", content: "La Clínica | Aerium Medical Center" },
      { property: "og:description", content: "Atención segura, humanizada y basada en la mejor evidencia científica." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LaClinica,
});

const approach = [
  ["Atención integral", "Acompañamiento en las distintas etapas de la vida."],
  ["Diagnóstico preciso", "Apoyo de tecnología diagnóstica avanzada."],
  ["Equipos especializados", "Profesionales con amplia experiencia en sus áreas."],
  ["Coordinación entre especialidades", "Un abordaje articulado para un manejo completo."],
  ["Atención a la medida", "Paquetes según las necesidades del paciente y/o asegurador."],
];
const packages = [
  ["Paquetes preventivos", "Para una detección temprana."],
  ["Paquetes diagnósticos", "Para un abordaje integral."],
  ["Paquetes de seguimiento", "Para el control de enfermedades crónicas."],
];
const why = [
  "Atención especializada y oportuna",
  "Alta calidad y seguridad",
  "Experiencia centrada en el paciente",
  "Soluciones flexibles para pacientes, aseguradores y empresas",
];

function LaClinica() {
  return (
    <>
      <PageHero eyebrow="La Clínica" title="Quiénes somos" intro="En Aerium Medical Center ofrecemos una atención especializada, integral y de alta calidad, con un equipo multidisciplinario y tecnología diagnóstica avanzada para el cuidado de la salud respiratoria, alérgica, infecciosa y del sueño." />
      <section className="mx-auto max-w-7xl px-5 py-20">
        <p data-reveal className="eyebrow">Nuestro enfoque</p>
        <h2 data-reveal className="mt-3 max-w-3xl text-3xl font-semibold text-primary">Atención segura, humanizada y basada en la mejor evidencia científica.</h2>
        <p data-reveal className="mt-4 max-w-2xl text-muted-foreground">Con un enfoque en prevención, diagnóstico oportuno y tratamiento personalizado.</p>
        <div className="mt-10 grid gap-5 md:grid-cols-3 lg:grid-cols-5">
          {approach.map(([t, d]) => (
            <div data-reveal key={t} className="interactive-card rounded-3xl border border-border bg-card p-6">
              <h3 className="font-semibold text-primary">{t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="bg-soft">
        <div className="mx-auto max-w-7xl px-5 py-20">
          <p data-reveal className="eyebrow">Soluciones a tu medida</p>
          <h2 data-reveal className="mt-3 max-w-3xl text-3xl font-semibold text-primary">Paquetes de atención personalizados</h2>
          <p data-reveal className="mt-4 max-w-2xl text-muted-foreground">Según las necesidades del paciente y/o asegurador: consultas, pruebas diagnósticas y seguimiento especializado.</p>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {packages.map(([t, d], i) => (
              <div data-reveal key={t} className="interactive-card rounded-3xl bg-card p-8 shadow-soft">
                <span className="font-display text-4xl font-semibold text-accent">0{i + 1}</span>
                <h3 className="mt-4 text-xl font-semibold text-primary">{t}</h3>
                <p className="mt-2 text-muted-foreground">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 py-20">
        <p data-reveal className="eyebrow">¿Por qué elegir Aerium Medical Center?</p>
        <ul className="mt-8 grid gap-4 md:grid-cols-2">
          {why.map((w) => (
            <li data-reveal key={w} className="flex items-center gap-3 text-lg text-primary">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary text-accent"><Check className="h-4 w-4" /></span>{w}
            </li>
          ))}
        </ul>
      </section>
      <CtaBand />
    </>
  );
}

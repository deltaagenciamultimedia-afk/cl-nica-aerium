import { createFileRoute, Link } from "@tanstack/react-router";
import { Stethoscope, Microscope, HeartHandshake, UserRound, ArrowRight } from "lucide-react";
import hero from "@/assets/clinica-hero.jpg";
import { CtaBand, CtaButton } from "@/components/SiteChrome";
import { specialties } from "@/lib/site";
import { SpecialtyCard } from "@/components/SpecialtyCard";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Aerium Medical Center | Especialistas en tu salud" },
      { name: "description", content: "Alergología, infectología, pruebas respiratorias, estudios de sueño y consultas especializadas en Aerium Medical Center." },
      { property: "og:title", content: "Aerium Medical Center | Especialistas en tu salud" },
      { property: "og:description", content: "Atención especializada, tecnología diagnóstica y enfoque integral." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const pillars = [
  { icon: Stethoscope, label: "Atención especializada" },
  { icon: Microscope, label: "Tecnología diagnóstica" },
  { icon: HeartHandshake, label: "Enfoque integral" },
  { icon: UserRound, label: "Experiencia centrada en el paciente" },
];

function Index() {
  return (
    <>
      <section className="page-hero bg-soft">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-16 pt-36 md:grid-cols-2 md:pb-24 md:pt-44">
          <div>
            <p data-reveal className="eyebrow">Aerium Medical Center</p>
            <h1 data-reveal className="mt-5 text-4xl font-semibold leading-tight text-primary md:text-6xl">
              Especialistas en lo que más importa: <span className="text-accent">tu salud.</span>
            </h1>
            <p data-reveal className="mt-6 max-w-lg text-lg text-muted-foreground">
              Atención especializada, integral y de alta calidad para el cuidado de la salud respiratoria, alérgica, infecciosa y del sueño.
            </p>
            <div data-reveal className="mt-8 flex flex-wrap gap-4">
              <CtaButton />
              <Button asChild variant="outline" className="interactive-link h-auto rounded-full border-primary/20 bg-transparent px-6 py-3 text-sm font-semibold text-primary hover:bg-secondary hover:text-primary">
                <Link to="/especialidades">Ver especialidades <ArrowRight className="h-4 w-4" /></Link>
              </Button>
            </div>
          </div>
          <img data-reveal src={hero} alt="Especialista de Aerium atendiendo a una paciente" width={1600} height={1008} className="aspect-[4/3] w-full rounded-3xl object-cover shadow-soft" />
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-5 py-16 md:grid-cols-4">
        {pillars.map(({ icon: Icon, label }) => (
          <div data-reveal key={label} className="pillar-item flex flex-col items-start gap-3">
            <span className="pillar-icon flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary text-accent"><Icon /></span>
            <p className="font-display font-medium text-primary">{label}</p>
          </div>
        ))}
      </section>

      <section className="mx-auto max-w-7xl px-5 py-10">
        <p data-reveal className="eyebrow">Especialidades</p>
        <h2 data-reveal className="mt-3 text-3xl font-semibold text-primary md:text-4xl">Más que servicios, soluciones integrales en salud.</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {specialties.map((s) => <SpecialtyCard key={s.slug} s={s} />)}
        </div>
      </section>
      <CtaBand />
    </>
  );
}

import { createFileRoute, Link } from "@tanstack/react-router";
import { Stethoscope, Microscope, HeartHandshake, UserRound, ArrowRight } from "lucide-react";
import hero from "@/assets/clinica-hero.jpg";
import { CtaBand, CtaButton } from "@/components/SiteChrome";
import { specialties } from "@/lib/site";
import { SpecialtyCard } from "@/components/SpecialtyCard";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Aerium Medical Center | Especialistas en tu salud" },
      { name: "description", content: "Alergología, infectología, pruebas respiratorias, estudios de sueño y consultas especializadas en Aerium Medical Center." },
      { property: "og:title", content: "Aerium Medical Center | Especialistas en tu salud" },
      { property: "og:description", content: "Atención especializada, tecnología diagnóstica y enfoque integral." },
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
      <section className="bg-soft">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 md:grid-cols-2 md:py-24">
          <div>
            <p className="eyebrow">Aerium Medical Center</p>
            <h1 className="mt-5 text-4xl font-semibold leading-tight text-primary md:text-6xl">
              Especialistas en lo que más importa: <span className="text-accent">tu salud.</span>
            </h1>
            <p className="mt-6 max-w-lg text-lg text-muted-foreground">
              Atención especializada, integral y de alta calidad para el cuidado de la salud respiratoria, alérgica, infecciosa y del sueño.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <CtaButton />
              <Link to="/especialidades" className="inline-flex items-center gap-2 rounded-full border border-primary/20 px-6 py-3 text-sm font-semibold text-primary hover:bg-secondary">
                Ver especialidades <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
          <img src={hero} alt="Especialista de Aerium atendiendo a una paciente" width={1600} height={1008} className="aspect-[4/3] w-full rounded-3xl object-cover shadow-soft" />
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-5 py-16 md:grid-cols-4">
        {pillars.map(({ icon: Icon, label }) => (
          <div key={label} className="flex flex-col items-start gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary text-accent"><Icon /></span>
            <p className="font-display font-medium text-primary">{label}</p>
          </div>
        ))}
      </section>

      <section className="mx-auto max-w-7xl px-5 py-10">
        <p className="eyebrow">Especialidades</p>
        <h2 className="mt-3 text-3xl font-semibold text-primary md:text-4xl">Más que servicios, soluciones integrales en salud.</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {specialties.map((s) => <SpecialtyCard key={s.slug} s={s} />)}
        </div>
      </section>
      <CtaBand />
    </>
  );
}

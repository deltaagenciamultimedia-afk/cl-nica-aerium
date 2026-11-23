import { createFileRoute } from "@tanstack/react-router";
import { SpecialtyCard } from "@/components/SpecialtyCard";
import { CtaBand, PageHero } from "@/components/SiteChrome";
import { specialties } from "@/lib/site";

export const Route = createFileRoute("/especialidades/")({
  head: () => ({
    meta: [
      { title: "Especialidades | Aerium Medical Center" },
      { name: "description", content: "Alergología, Infectología, Pruebas Respiratorias, Estudios de Sueño y Consultas por Especialistas." },
      { property: "og:title", content: "Especialidades | Aerium Medical Center" },
      { property: "og:description", content: "Conoce el portafolio de servicios de Aerium Medical Center." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Especialidades,
});

function Especialidades() {
  return (
    <>
      <PageHero eyebrow="Especialidades" title="Nuestras especialidades" intro="Cinco líneas de atención para el cuidado de tu salud respiratoria, alérgica, infecciosa y del sueño." />
      <section className="mx-auto grid max-w-6xl gap-5 px-5 py-6 md:py-10 md:grid-cols-2 lg:grid-cols-3">
        {specialties.map((s) => <SpecialtyCard key={s.slug} s={s} />)}
      </section>
      <CtaBand />
    </>
  );
}

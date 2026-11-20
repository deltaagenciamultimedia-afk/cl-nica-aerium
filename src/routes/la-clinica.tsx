import { createFileRoute } from "@tanstack/react-router";
import { CtaBand, PageHero } from "@/components/SiteChrome";
import { ClinicOverview } from "@/components/ClinicOverview";
import { clinic } from "@/lib/site";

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

function LaClinica() {
  return (
    <>
      <PageHero eyebrow="La Clínica" title="Quiénes somos" intro={clinic.prevention} />
      <ClinicOverview />
      <CtaBand />
    </>
  );
}

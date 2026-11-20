import { createFileRoute } from "@tanstack/react-router";
import { CtaBand } from "@/components/SiteChrome";
import { ClinicOverview } from "@/components/ClinicOverview";
import { InteractiveVideoHero } from "@/components/InteractiveVideoHero";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Aerium Medical Center | La Clínica y tu salud" },
      { name: "description", content: "Conoce Aerium Medical Center: nuestro equipo multidisciplinario, enfoque integral, paquetes de atención y especialidades para el cuidado de tu salud." },
      { property: "og:title", content: "Aerium Medical Center | La Clínica y tu salud" },
      { property: "og:description", content: "Atención segura y humanizada, tecnología diagnóstica y paquetes de atención personalizados." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <InteractiveVideoHero />

      <ClinicOverview />

      <CtaBand />
    </>
  );
}

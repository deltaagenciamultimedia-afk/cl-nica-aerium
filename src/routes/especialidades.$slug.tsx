import { createFileRoute, notFound } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { CtaButton, PageHero } from "@/components/SiteChrome";
import { specialties } from "@/lib/site";

export const Route = createFileRoute("/especialidades/$slug")({
  loader: ({ params }) => {
    const s = specialties.find((x) => x.slug === params.slug);
    if (!s) throw notFound();
    return s;
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.name} | Aerium Medical Center` },
          { name: "description", content: loaderData.tagline },
          { property: "og:title", content: `${loaderData.name} | Aerium Medical Center` },
          { property: "og:description", content: loaderData.tagline },
          { property: "og:type", content: "website" },
          { name: "twitter:card", content: "summary_large_image" },
        ]
      : [{ title: "Especialidad no encontrada" }, { name: "robots", content: "noindex" }],
  }),
  component: Specialty,
});

function Specialty() {
  const s = Route.useLoaderData();
  return (
    <>
      <PageHero eyebrow="Especialidades" title={s.name} intro={s.tagline} />
      <section className="mx-auto grid max-w-7xl gap-8 px-5 py-8 md:gap-12 md:py-12 md:grid-cols-[1.3fr_1fr]">
        <div>
          <p data-reveal className="text-lg text-foreground/85">{s.description}</p>
          <h2 data-reveal className="mt-12 text-2xl font-semibold text-primary">{s.servicesTitle}</h2>
          <div className="mt-6 space-y-4">
            {s.services.map((sv) => (
              <div data-reveal key={sv.name} className="interactive-card rounded-2xl border border-border bg-card p-5">
                <h3 className="font-semibold text-primary">{sv.name}</h3>
                {sv.detail && <p className="mt-1 text-sm text-muted-foreground">{sv.detail}</p>}
              </div>
            ))}
          </div>
        </div>
        <aside className="h-fit rounded-3xl bg-soft p-8">
          <h2 data-reveal className="text-2xl font-semibold text-primary">¿Para qué sirve?</h2>
          <ul className="mt-6 space-y-3">
            {s.benefits.map((b) => (
              <li data-reveal key={b} className="flex gap-3"><Check className="mt-0.5 h-5 w-5 shrink-0 text-accent" />{b}</li>
            ))}
          </ul>
          <p data-reveal className="mt-8 border-t border-border pt-6 font-display font-medium text-primary">{s.closing}</p>
          <div data-reveal className="mt-6"><CtaButton specialtySlug={s.slug} /></div>
        </aside>
      </section>
    </>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { MapPin, Phone, Mail, Clock, MessageCircle } from "lucide-react";
import { CtaBand, PageHero } from "@/components/SiteChrome";
import { contact, whatsappLink } from "@/lib/site";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/contacto")({
  head: () => ({
    meta: [
      { title: "Contacto | Aerium Medical Center" },
      { name: "description", content: "Dirección, teléfonos, WhatsApp, correo y horarios de Aerium Medical Center." },
      { property: "og:title", content: "Contacto | Aerium Medical Center" },
      { property: "og:description", content: "Comunícate con Aerium Medical Center." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contacto,
});

function Contacto() {
  const items = [
    { icon: MapPin, label: "Dirección", value: contact.address },
    { icon: Phone, label: "Teléfonos", value: contact.phones.join(" · ") },
    { icon: Mail, label: "Correo", value: contact.email },
    { icon: Clock, label: "Horario", value: contact.hours },
  ];
  return (
    <>
      <PageHero eyebrow="Contacto" title="Estamos para atenderte" />
      <section className="mx-auto grid max-w-7xl gap-8 px-5 py-8 md:gap-10 md:py-12 lg:grid-cols-2">
        <div className="space-y-4">
          {items.map(({ icon: Icon, label, value }) => (
            <div data-reveal key={label} className="flex gap-4 rounded-2xl border border-border bg-card p-5">
              <Icon className="shrink-0 text-accent" />
              <div className="min-w-0"><p className="font-semibold text-primary">{label}</p><p className="break-words text-muted-foreground">{value}</p></div>
            </div>
          ))}
          <div data-reveal className="w-fit">
            <Button asChild className="interactive-cta h-auto rounded-full bg-accent px-6 py-3 font-semibold text-accent-foreground hover:bg-accent">
              <a href={whatsappLink("Hola, quisiera información.")} target="_blank" rel="noreferrer"><MessageCircle className="h-5 w-5" />WhatsApp</a>
            </Button>
          </div>
        </div>
        <iframe data-reveal title="Mapa de ubicación" className="h-[420px] w-full rounded-3xl border border-border" loading="lazy" src={`https://www.google.com/maps?q=${encodeURIComponent(contact.address)}&output=embed`} />
      </section>
      <CtaBand />
    </>
  );
}

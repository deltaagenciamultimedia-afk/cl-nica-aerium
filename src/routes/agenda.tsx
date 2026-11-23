import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, ArrowUpRight, Phone, Mail, MessageCircle, Clock, CalendarCheck } from "lucide-react";
import { PageHero } from "@/components/SiteChrome";
import { bookingUrl, contact, specialties, whatsappLink } from "@/lib/site";
import { validateAppointmentSearch } from "@/lib/appointments";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

export const Route = createFileRoute("/agenda")({
  validateSearch: validateAppointmentSearch,
  head: () => ({
    meta: [
      { title: "Agenda tu cita | Aerium Medical Center" },
      { name: "description", content: "Escríbenos por WhatsApp y te confirmamos fecha y hora." },
      { property: "og:title", content: "Agenda tu cita | Aerium Medical Center" },
      { property: "og:description", content: "Solicitud de citas por WhatsApp." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Agenda,
});

const opciones = [
  "Alergología",
  "Infectología",
  "Pruebas respiratorias",
  "Estudios de sueño",
  "Consultas por especialistas",
  "No sé cuál necesito",
];

function Agenda() {
  const { especialidad } = Route.useSearch();
  const specialty = specialties.find((item) => item.slug === especialidad);
  const initialSelection = opciones.find((option) => option.toLowerCase() === specialty?.name.toLowerCase()) ?? "No sé cuál necesito";
  return <AppointmentForm key={especialidad ?? "orientation"} initialSelection={initialSelection} />;
}

function appointmentMessage(option: string) {
  return option === "No sé cuál necesito"
    ? "Hola, vengo de la web de Aerium Medical Center. Quiero agendar una cita pero no sé con qué especialidad."
    : `Hola, vengo de la web de Aerium Medical Center. Quiero agendar una cita de ${option.toLowerCase()}.`;
}

function AppointmentForm({ initialSelection }: { initialSelection: string }) {
  const [sel, setSel] = useState(initialSelection);
  const [mensaje, setMensaje] = useState(() => appointmentMessage(initialSelection));
  const elegir = (o: string) => {
    setSel(o);
    setMensaje(appointmentMessage(o));
  };
  const accion = sel === "No sé cuál necesito" ? "Pedir orientación" : `Agendar ${sel.toLowerCase()}`;
  return (
    <>
      <PageHero eyebrow="Agenda" title="Agenda tu cita." intro="Escríbenos por WhatsApp y te confirmamos fecha y hora." />
      <section className="mx-auto grid max-w-7xl gap-8 px-5 py-8 md:gap-10 md:py-12 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <p data-reveal id="specialty-label" className="text-sm font-medium text-primary">¿Qué especialidad necesitas?</p>
          <div data-reveal role="group" aria-labelledby="specialty-label" className="mt-4 flex flex-wrap gap-2.5">
            {opciones.map((o) => (
              <Button
                key={o}
                variant="outline"
                onClick={() => elegir(o)}
                aria-pressed={sel === o}
                className={`specialty-choice gap-0 rounded-full border px-3 py-2.5 text-sm font-medium md:px-4 ${
                  sel === o
                    ? "border-transparent bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground"
                    : "border-border bg-card text-foreground/80 hover:border-accent hover:bg-secondary hover:text-primary"
                }`}
              >
                <span className={`mr-2 inline-block h-1.5 w-1.5 rounded-full align-middle ${sel === o ? "bg-accent" : "bg-accent/60"}`} />
                {o}
              </Button>
            ))}
          </div>

          <label data-reveal htmlFor="appointment-message" className="eyebrow mt-8 block">Tu mensaje</label>
          <Textarea
            data-reveal
            id="appointment-message"
            value={mensaje}
            onChange={(e) => setMensaje(e.target.value)}
            rows={3}
            className="mt-3 w-full max-w-lg rounded-r-xl border border-border border-l-2 border-l-accent bg-card px-4 py-3 text-foreground outline-none focus:ring-2 focus:ring-ring/30"
          />
          <div data-reveal className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-4">
            <Button asChild className="interactive-cta interactive-link bg-brand h-auto max-w-full whitespace-normal rounded-full px-6 py-3 font-semibold text-primary-foreground shadow-soft hover:opacity-90">
              <a href={whatsappLink(mensaje)} target="_blank" rel="noreferrer">{accion} <ArrowRight className="h-4 w-4" /></a>
            </Button>
            <Button asChild className="interactive-cta interactive-link h-auto rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground shadow-soft hover:bg-primary/90">
              <a href={bookingUrl} target="_blank" rel="noreferrer"><CalendarCheck className="h-4 w-4" />Reservar en línea <ArrowUpRight className="h-4 w-4" /></a>
            </Button>
            <div>
              <p className="eyebrow">WhatsApp y teléfono</p>
              <a href={`tel:+57${(contact.phones[0] ?? "").replace(/\s/g, "")}`} className="mt-1 block text-lg font-medium text-primary hover:text-accent">+57 {contact.phones[0]}</a>
            </div>
          </div>
          <p data-reveal className="mt-6 text-sm text-muted-foreground">Se abre WhatsApp con este mensaje listo. Puedes editarlo antes de enviarlo.</p>
        </div>

        <aside className="space-y-5">
          <h2 data-reveal className="text-2xl font-semibold text-primary">Canales directos</h2>
          <a data-reveal href={`tel:+57${(contact.phones[0] ?? "").replace(/\s/g, "")}`} className="interactive-card flex items-center gap-3 rounded-2xl border border-border bg-card p-5"><Phone className="shrink-0 text-accent" /><span className="min-w-0 break-words">{contact.phones.join(" · ")}</span></a>
          <a data-reveal href={whatsappLink("Hola, quiero agendar una cita.")} target="_blank" rel="noreferrer" className="interactive-card flex items-center gap-3 rounded-2xl border border-border bg-card p-5"><MessageCircle className="shrink-0 text-accent" />Escríbenos por WhatsApp</a>
          <a data-reveal href={bookingUrl} target="_blank" rel="noreferrer" className="interactive-card flex items-center gap-3 rounded-2xl border border-border bg-card p-5"><CalendarCheck className="shrink-0 text-accent" />Reservar en línea con fecha y hora</a>
          <a data-reveal href={`mailto:${contact.email}`} className="interactive-card flex items-center gap-3 rounded-2xl border border-border bg-card p-5"><Mail className="shrink-0 text-accent" /><span className="min-w-0 break-all">{contact.email}</span></a>
          <div data-reveal className="bg-soft flex gap-3 rounded-2xl p-5"><Clock className="shrink-0 text-accent" /><div><p className="font-semibold text-primary">Asignación de citas</p><p className="text-sm text-muted-foreground">{contact.hours}</p></div></div>
        </aside>
      </section>
    </>
  );
}

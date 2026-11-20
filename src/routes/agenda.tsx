import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, Phone, Mail, MessageCircle, Clock } from "lucide-react";
import { PageHero } from "@/components/SiteChrome";
import { contact, whatsappLink } from "@/lib/site";

export const Route = createFileRoute("/agenda")({
  head: () => ({
    meta: [
      { title: "Agenda tu cita | Aerium Medical Center" },
      { name: "description", content: "Escríbenos por WhatsApp y te confirmamos fecha y hora." },
      { property: "og:title", content: "Agenda tu cita | Aerium Medical Center" },
      { property: "og:description", content: "Solicitud de citas por WhatsApp." },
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
  const [sel, setSel] = useState("No sé cuál necesito");
  const [mensaje, setMensaje] = useState(
    "Hola, vengo de la web de Aerium Medical Center. Quiero agendar una cita pero no sé con qué especialidad.",
  );
  const elegir = (o: string) => {
    setSel(o);
    setMensaje(
      o === "No sé cuál necesito"
        ? "Hola, vengo de la web de Aerium Medical Center. Quiero agendar una cita pero no sé con qué especialidad."
        : `Hola, vengo de la web de Aerium Medical Center. Quiero agendar una cita de ${o.toLowerCase()}.`,
    );
  };
  const accion = sel === "No sé cuál necesito" ? "Pedir orientación" : `Agendar ${sel.toLowerCase()}`;
  return (
    <>
      <PageHero eyebrow="Agenda" title="Agenda tu cita." intro="Escríbenos por WhatsApp y te confirmamos fecha y hora." />
      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-20 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="text-sm font-medium text-primary">¿Qué especialidad necesitas?</p>
          <div className="mt-4 flex flex-wrap gap-3">
            {opciones.map((o) => (
              <button
                key={o}
                onClick={() => elegir(o)}
                className={`rounded-full border px-4 py-2.5 text-sm font-medium transition ${
                  sel === o
                    ? "border-transparent bg-primary text-primary-foreground"
                    : "border-border bg-card text-foreground/80 hover:border-accent hover:text-primary"
                }`}
              >
                <span className={`mr-2 inline-block h-1.5 w-1.5 rounded-full align-middle ${sel === o ? "bg-accent" : "bg-accent/60"}`} />
                {o}
              </button>
            ))}
          </div>

          <p className="eyebrow mt-12">Tu mensaje</p>
          <textarea
            value={mensaje}
            onChange={(e) => setMensaje(e.target.value)}
            rows={3}
            className="mt-4 w-full max-w-lg rounded-r-xl border border-border border-l-2 border-l-accent bg-card px-4 py-3 text-foreground outline-none focus:ring-2 focus:ring-ring/30"
          />
          <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-4">
            <a href={whatsappLink(mensaje)} target="_blank" rel="noreferrer" className="bg-brand inline-flex items-center gap-2 rounded-full px-6 py-3 font-semibold text-primary-foreground shadow-soft transition hover:opacity-90">
              {accion} <ArrowRight className="h-4 w-4" />
            </a>
            <div>
              <p className="eyebrow">WhatsApp y teléfono</p>
              <a href={`tel:+57${(contact.phones[0] ?? "").replace(/\s/g, "")}`} className="mt-1 block text-lg font-medium text-primary hover:text-accent">+57 {contact.phones[0]}</a>
            </div>
          </div>
          <p className="mt-6 text-sm text-muted-foreground">Se abre WhatsApp con este mensaje listo. Puedes editarlo antes de enviarlo.</p>
        </div>

        <aside className="space-y-5">
          <h2 className="text-2xl font-semibold text-primary">Canales directos</h2>
          <a href={`tel:+57${(contact.phones[0] ?? "").replace(/\s/g, "")}`} className="flex items-center gap-3 rounded-2xl border border-border bg-card p-5"><Phone className="text-accent" />{contact.phones.join(" · ")}</a>
          <a href={whatsappLink("Hola, quiero agendar una cita.")} target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-2xl border border-border bg-card p-5"><MessageCircle className="text-accent" />Escríbenos por WhatsApp</a>
          <a href={`mailto:${contact.email}`} className="flex items-center gap-3 rounded-2xl border border-border bg-card p-5"><Mail className="text-accent" />{contact.email}</a>
          <div className="bg-soft flex gap-3 rounded-2xl p-5"><Clock className="shrink-0 text-accent" /><div><p className="font-semibold text-primary">Asignación de citas</p><p className="text-sm text-muted-foreground">{contact.hours}</p></div></div>
        </aside>
      </section>
    </>
  );
}

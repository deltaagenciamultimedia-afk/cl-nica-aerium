import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import onda from "@/assets/agenda-onda.jpg";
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
    <section className="hero-agenda text-primary-foreground">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 py-20 md:grid-cols-2 md:py-28">
        <div>
          <p className="ink-35 text-sm">
            <Link to="/" className="hover:text-primary-foreground">Inicio</Link> <span className="ink-18">/</span> Agenda
          </p>
          <p className="eyebrow mt-10 flex items-center gap-3"><span className="inline-block h-px w-8 bg-accent" />Agenda</p>
          <h1 className="mt-5 text-5xl font-semibold leading-tight md:text-6xl">Agenda tu cita.</h1>
          <p className="ink-60 mt-5 max-w-md text-lg">Escríbenos por WhatsApp y te confirmamos fecha y hora.</p>

          <p className="ink-80 mt-10 text-sm font-medium">¿Qué especialidad necesitas?</p>
          <div className="mt-4 flex max-w-lg flex-wrap gap-3">
            {opciones.map((o) => (
              <button
                key={o}
                onClick={() => elegir(o)}
                className={`rounded-full border px-4 py-2.5 text-sm font-medium transition ${
                  sel === o
                    ? "border-transparent bg-primary-foreground text-primary"
                    : "border-ink-20 bg-ink-6 ink-80 hover:border-ink-20 hover:text-primary-foreground"
                }`}
              >
                <span className={`mr-2 inline-block h-1.5 w-1.5 rounded-full align-middle ${sel === o ? "bg-accent" : "bg-accent/60"}`} />
                {o}
              </button>
            ))}
          </div>

          <p className="eyebrow mt-14">Tu mensaje</p>
          <textarea
            value={mensaje}
            onChange={(e) => setMensaje(e.target.value)}
            rows={3}
            className="bg-ink-6 border-l-2 border-accent mt-4 w-full max-w-lg rounded-r-xl px-4 py-3 text-primary-foreground outline-none"
          />
          <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-4">
            <a href={whatsappLink(mensaje)} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-semibold text-primary transition hover:opacity-90">
              {accion} <ArrowRight className="h-4 w-4" />
            </a>
            <div>
              <p className="eyebrow">WhatsApp y teléfono</p>
              <a href={`tel:+57${(contact.phones[0] ?? "").replace(/\s/g, "")}`} className="mt-1 block text-lg font-medium hover:text-accent">+57 {contact.phones[0]}</a>
            </div>
          </div>
          <p className="ink-35 mt-6 text-sm">Se abre WhatsApp con este mensaje listo. Puedes editarlo antes de enviarlo.</p>
        </div>
        <div className="hidden items-center md:flex">
          <img src={onda} alt="Onda de luz de la marca Aerium" width={1024} height={1024} className="aspect-square w-full rounded-3xl object-cover shadow-soft" />
        </div>
      </div>
    </section>
  );
}

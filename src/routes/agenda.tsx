import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Phone, Mail, MessageCircle, Clock } from "lucide-react";
import { PageHero } from "@/components/SiteChrome";
import { contact, specialties, whatsappLink } from "@/lib/site";

export const Route = createFileRoute("/agenda")({
  head: () => ({
    meta: [
      { title: "Agenda tu cita | Aerium Medical Center" },
      { name: "description", content: "Solicita tu cita médica en Aerium Medical Center de forma sencilla." },
      { property: "og:title", content: "Agenda tu cita | Aerium Medical Center" },
      { property: "og:description", content: "Solicitud de citas y canales de atención." },
    ],
  }),
  component: Agenda,
});

const field = "w-full rounded-xl border border-input bg-card px-4 py-3 text-sm outline-none focus:border-accent focus:ring-2 focus:ring-ring/30";

function Agenda() {
  const [sent, setSent] = useState(false);
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.currentTarget)) as { nombre: string; documento: string; telefono: string; correo: string; servicio: string; tipo: string; asegurador: string; fecha: string; franja: string; motivo: string };
    const msg = [
      "Hola, quiero solicitar una cita en Aerium Medical Center.",
      `Nombre: ${d.nombre}`, `Documento: ${d.documento}`, `Teléfono: ${d.telefono}`,
      d.correo && `Correo: ${d.correo}`, `Servicio: ${d.servicio}`, `Tipo: ${d.tipo}`,
      `Asegurador/particular: ${d.asegurador}`, d.fecha && `Fecha preferida: ${d.fecha} (${d.franja})`,
      d.motivo && `Motivo: ${d.motivo}`,
    ].filter(Boolean).join("\n");
    window.open(whatsappLink(msg), "_blank");
    setSent(true);
  }
  return (
    <>
      <PageHero eyebrow="Agenda" title="Solicita tu cita médica" intro="Selecciona el servicio, completa tus datos y nuestro equipo confirmará tu cita por el canal registrado." />
      <section className="mx-auto grid max-w-7xl gap-10 px-5 py-20 lg:grid-cols-[1.4fr_1fr]">
        <form onSubmit={submit} className="grid gap-4 rounded-3xl border border-border bg-card p-8 shadow-soft md:grid-cols-2">
          <input required name="nombre" placeholder="Nombre completo *" className={field} />
          <input required name="documento" placeholder="Documento de identidad *" className={field} />
          <input required name="telefono" type="tel" placeholder="Teléfono / WhatsApp *" className={field} />
          <input name="correo" type="email" placeholder="Correo electrónico" className={field} />
          <select required name="servicio" className={field} defaultValue="">
            <option value="" disabled>Especialidad o servicio *</option>
            {specialties.map((s) => (
              <optgroup key={s.slug} label={s.name}>
                {s.services.map((sv) => <option key={sv.name} value={`${s.name} – ${sv.name}`}>{sv.name}</option>)}
              </optgroup>
            ))}
          </select>
          <select name="tipo" className={field}><option>Primera vez</option><option>Control</option></select>
          <select name="asegurador" className={field}><option>Particular</option><option>Asegurador / EPS / prepagada</option></select>
          <div className="grid grid-cols-2 gap-2">
            <input name="fecha" type="date" className={field} aria-label="Fecha preferida" />
            <select name="franja" className={field} aria-label="Franja horaria"><option>Mañana</option><option>Tarde</option></select>
          </div>
          <textarea name="motivo" rows={3} placeholder="Motivo de consulta (opcional)" className={`${field} md:col-span-2`} />
          <label className="flex gap-2 text-xs text-muted-foreground md:col-span-2">
            <input required type="checkbox" className="mt-0.5" /> Autorizo el tratamiento de mis datos personales conforme a la política de privacidad.
          </label>
          <button className="bg-brand rounded-full px-6 py-3 font-semibold text-primary-foreground transition hover:opacity-90 md:col-span-2">Enviar solicitud</button>
          {sent && <p className="text-sm text-accent md:col-span-2">¡Gracias! Termina el envío en WhatsApp y te confirmaremos tu cita.</p>}
        </form>
        <aside className="space-y-5">
          <h2 className="text-2xl font-semibold text-primary">Canales directos</h2>
          <a href={`tel:+57${(contact.phones[0] ?? "").replace(/\s/g, "")}`} className="flex items-center gap-3 rounded-2xl border border-border bg-card p-5"><Phone className="text-accent" />{contact.phones.join(" · ")}</a>
          <a href={whatsappLink("Hola, quiero agendar una cita.")} target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-2xl border border-border bg-card p-5"><MessageCircle className="text-accent" />Escríbenos por WhatsApp</a>
          <a href={`mailto:${contact.email}`} className="flex items-center gap-3 rounded-2xl border border-border bg-card p-5"><Mail className="text-accent" />{contact.email}</a>
          <div className="flex gap-3 rounded-2xl bg-soft p-5"><Clock className="shrink-0 text-accent" /><div><p className="font-semibold text-primary">Asignación de citas</p><p className="text-sm text-muted-foreground">{contact.hours}</p></div></div>
        </aside>
      </section>
    </>
  );
}

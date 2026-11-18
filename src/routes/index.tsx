import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import recepcion from "@/assets/aerium-recepcion.jpg.asset.json";
import hero from "@/assets/clinica-hero.jpg";
import { CtaButton } from "@/components/SiteChrome";
import { Reveal, useScrollProgress } from "@/components/Motion";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { contact, specialties, whatsappLink } from "@/lib/site";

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

const symptoms = [
  ["Estornudos o rinitis que no se van con el cambio de estación.", "alergologia"],
  ["Una infección que no mejora como esperabas.", "infectologia"],
  ["Te falta el aire o tienes tos que no cede.", "pruebas-respiratorias"],
  ["Roncas, te despiertas cansado o dejas de respirar al dormir.", "estudios-de-sueno"],
  ["Varios diagnósticos y ganas de verlos juntos.", "consultas-por-especialistas"],
] as const;

const steps = [
  ["Elige la especialidad.", "Si no sabes cuál, te ayudamos."],
  ["Escríbenos.", "Toca «Solicitar cita» y cuéntanos qué necesitas."],
  ["Confirmamos tu cita.", "Te respondemos con fecha y hora."],
];

const faqs = [
  ["¿Cómo agendo una cita?", "Llena el formulario de Agenda o escríbenos por WhatsApp contándonos qué especialidad necesitas. Te confirmamos fecha y hora."],
  ["¿Atienden con aseguradores o de forma particular?", "Sí, diseñamos soluciones para pacientes particulares, aseguradores y empresas. Escríbenos y te confirmamos las opciones para tu caso."],
  ["¿Atienden niños?", "Sí. Contamos con pediatría y atendemos alergias en niños, adolescentes y adultos."],
  ["¿Qué llevo a la cita?", "Tu documento y los exámenes o fórmulas que tengas. Si tienes dudas, te guiamos al agendar."],
];

function Index() {
  const nameOf = (slug: string) => specialties.find((s) => s.slug === slug)?.name ?? "";
  const [heroRef, hp] = useScrollProgress<HTMLDivElement>();
  const [clinicRef, cp] = useScrollProgress<HTMLDivElement>();

  return (
    <>
      {/* Hero */}
      <section className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-16 md:grid-cols-[1.3fr_1fr] md:py-28">
        <div>
          <Reveal><p className="eyebrow flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-accent" />Atención especializada e integral</p></Reveal>
          <Reveal delay={120}>
            <h1 className="mt-6 text-5xl font-normal leading-[1.02] text-primary md:text-7xl">
              Especialistas en lo que más importa: <span className="font-medium text-accent">tu salud.</span>
            </h1>
          </Reveal>
          <Reveal delay={240}>
            <p className="mt-7 max-w-xl text-lg text-muted-foreground">
              Alergología, infectología, pruebas respiratorias, estudios de sueño y consultas por especialistas, con tecnología diagnóstica avanzada.
            </p>
          </Reveal>
          <Reveal delay={360} className="mt-9 flex flex-wrap gap-3">
            <CtaButton />
            <Link to="/especialidades" className="inline-flex items-center rounded-full border border-border bg-card px-6 py-3 text-sm font-semibold text-primary hover:bg-secondary">Ver especialidades</Link>
          </Reveal>
        </div>
        <div ref={heroRef} className="relative mx-auto w-full max-w-sm">
          <Reveal dir="zoom">
            <div className="arch overflow-hidden shadow-soft">
              <img src={recepcion.url} alt="Recepción de Aerium Medical Center con el logo iluminado" className="aspect-[3/4] w-full object-cover" style={{ transform: `scale(1.15) translateY(${(hp - 0.5) * -40}px)` }} />
            </div>
          </Reveal>
          <div className="arch absolute -right-6 -top-6 -z-10 h-full w-full border-2 border-accent/40" style={{ transform: `translateY(${(hp - 0.5) * 50}px)` }} />
        </div>
      </section>

      {/* Especialidades numeradas */}
      <section className="mx-auto max-w-7xl px-5 py-20">
        <Reveal><p className="eyebrow flex items-center gap-3"><span className="h-px w-8 bg-accent" />Especialidades</p></Reveal>
        <ol className="mt-10 divide-y divide-border border-y border-border">
          {specialties.map((s, i) => (
            <Reveal as="li" key={s.slug} delay={i * 80}>
              <Link to="/especialidades/$slug" params={{ slug: s.slug }} className="group grid grid-cols-[3rem_1fr_auto] items-center gap-4 py-7 transition-colors hover:bg-card md:grid-cols-[5rem_1fr_1.4fr_auto] md:px-4">
                <span className="font-display text-sm text-accent">0{i + 1}</span>
                <span className="font-display text-2xl text-primary md:text-4xl">{s.name}</span>
                <span className="hidden text-muted-foreground md:block">{s.tagline}</span>
                <ArrowUpRight className="h-6 w-6 text-primary transition group-hover:rotate-45 group-hover:text-accent" />
              </Link>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* Guía de síntomas */}
      <section className="bg-card">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-24 md:grid-cols-[1fr_1.6fr]">
          <Reveal dir="left">
            <p className="eyebrow">¿Con quién consulto?</p>
            <h2 className="mt-4 text-4xl font-normal text-primary md:text-5xl">Cuéntanos qué sientes.</h2>
            <p className="mt-5 text-sm text-muted-foreground">Esto es una guía, no un diagnóstico. En la cita te orientamos.</p>
          </Reveal>
          <ul className="space-y-3">
            {symptoms.map(([text, slug], i) => (
              <Reveal as="li" key={slug} dir="right" delay={i * 90}>
                <Link to="/especialidades/$slug" params={{ slug }} className="group flex items-center justify-between gap-6 rounded-2xl border border-border bg-background px-6 py-5 transition hover:border-accent hover:shadow-soft">
                  <span className="text-primary">{text}</span>
                  <span className="shrink-0 text-sm font-semibold text-accent">{nameOf(slug)} <ArrowRight className="inline h-4 w-4 transition group-hover:translate-x-1" /></span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* La clínica con parallax */}
      <section ref={clinicRef} className="relative overflow-hidden">
        <img src={hero} alt="" aria-hidden width={1600} height={1008} loading="lazy" className="absolute inset-0 h-[130%] w-full object-cover" style={{ transform: `translateY(${(cp - 0.5) * -160}px)` }} />
        <div className="absolute inset-0 bg-primary/70" />
        <div className="relative mx-auto max-w-7xl px-5 py-32 text-primary-foreground">
          <Reveal><p className="eyebrow !text-primary-foreground/80">La clínica</p></Reveal>
          <Reveal delay={120}><h2 className="mt-4 max-w-2xl text-4xl font-normal md:text-6xl">Más que servicios, soluciones integrales en salud.</h2></Reveal>
          <Reveal delay={240}><p className="mt-5 max-w-xl opacity-85">Atención segura, humanizada y basada en la mejor evidencia científica.</p></Reveal>
          <Reveal delay={360} className="mt-8">
            <Link to="/la-clinica" className="inline-flex items-center gap-2 rounded-full bg-card px-6 py-3 text-sm font-semibold text-primary">Conocer la clínica <ArrowRight className="h-4 w-4" /></Link>
          </Reveal>
        </div>
      </section>

      {/* Pasos */}
      <section className="mx-auto max-w-7xl px-5 py-24">
        <Reveal><p className="eyebrow">Agenda en tres pasos</p></Reveal>
        <ol className="mt-10 grid gap-6 md:grid-cols-3">
          {steps.map(([t, d], i) => (
            <Reveal as="li" key={t} delay={i * 150} className="rounded-3xl border border-border bg-card p-8">
              <span className="font-display text-5xl font-light text-accent">0{i + 1}</span>
              <h3 className="mt-6 text-2xl font-normal text-primary">{t}</h3>
              <p className="mt-2 text-muted-foreground">{d}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-5 pb-24">
        <Reveal><h2 className="text-4xl font-normal text-primary">Preguntas frecuentes</h2></Reveal>
        <Reveal delay={120}>
          <Accordion type="single" collapsible className="mt-8">
            {faqs.map(([q, a]) => (
              <AccordionItem key={q} value={q ?? ""}>
                <AccordionTrigger className="text-left text-lg text-primary">{q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </section>

      {/* Agenda CTA */}
      <section className="mx-auto max-w-7xl px-5 pb-24">
        <Reveal dir="zoom" className="bg-brand rounded-[2.5rem] px-8 py-20 text-center text-primary-foreground">
          <p className="eyebrow !text-primary-foreground/80">Agenda</p>
          <h2 className="mx-auto mt-4 max-w-2xl text-4xl font-normal md:text-6xl">Tu primera cita empieza con un mensaje.</h2>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <CtaButton variant="light" />
            <a href={whatsappLink("Hola, vengo de la web de Aerium Medical Center. Quiero agendar una cita.")} target="_blank" rel="noreferrer" className="inline-flex items-center rounded-full border border-primary-foreground/40 px-6 py-3 text-sm font-semibold">WhatsApp +57 {contact.phones[0]}</a>
          </div>
        </Reveal>
      </section>
    </>
  );
}

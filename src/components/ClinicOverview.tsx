import { Check, HeartHandshake, Microscope, RefreshCcw, ShieldCheck, SlidersHorizontal, Stethoscope, Users, type LucideIcon } from "lucide-react";
import { clinic } from "@/lib/site";

const approachIcons: LucideIcon[] = [HeartHandshake, Stethoscope, Users, ShieldCheck, SlidersHorizontal];
const packageIcons: LucideIcon[] = [ShieldCheck, Microscope, RefreshCcw];

export function ClinicOverview() {
  return (
    <>
      <section aria-labelledby="clinic-heading" className="mx-auto max-w-7xl px-5 py-14 md:py-20">
        <div className="grid items-start gap-10 md:grid-cols-[1.1fr_1fr] md:gap-14">
          <div>
            <p data-reveal className="eyebrow">La Clínica · Quiénes somos</p>
            <h2 data-reveal id="clinic-heading" className="mt-3 text-3xl font-semibold leading-snug text-primary md:text-4xl">{clinic.focus}</h2>
            <p data-reveal className="mt-5 text-lg text-muted-foreground">{clinic.about}</p>
            <p data-reveal className="mt-4 border-l-2 border-accent pl-4 text-sm font-medium text-primary">{clinic.prevention}</p>
          </div>
          <div className="glow-brand rounded-3xl border border-border bg-card p-6 shadow-soft md:p-8">
            <h3 data-reveal className="font-display text-lg font-semibold text-primary">Nuestro enfoque</h3>
            <ul className="mt-5 space-y-5">
              {clinic.approach.map(({ title, detail }, index) => {
                const Icon = approachIcons[index % approachIcons.length] ?? HeartHandshake;
                return (
                  <li data-reveal key={title} className="flex gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-secondary text-accent">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h4 className="font-semibold text-primary">{title}</h4>
                      <p className="mt-0.5 text-sm text-muted-foreground">{detail}</p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      <section aria-labelledby="clinic-packages-heading" className="bg-soft">
        <div className="mx-auto max-w-7xl px-5 py-14 md:py-16">
          <div className="grid gap-4 md:grid-cols-2 md:gap-12">
            <div>
              <p data-reveal className="eyebrow">Soluciones a tu medida</p>
              <h2 data-reveal id="clinic-packages-heading" className="mt-2 text-2xl font-semibold text-primary md:text-3xl">Paquetes de atención personalizados</h2>
            </div>
            <p data-reveal className="self-end text-muted-foreground">{clinic.packagesIntro}</p>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {clinic.packages.map(({ title, detail }, index) => {
              const Icon = packageIcons[index % packageIcons.length] ?? ShieldCheck;
              return (
                <div data-reveal key={title} className="interactive-card rounded-2xl border border-border bg-card p-6">
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-secondary text-accent">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="font-display text-3xl font-semibold text-accent/40">0{index + 1}</span>
                  </div>
                  <h3 className="mt-4 font-semibold text-primary">{title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{detail}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section aria-labelledby="clinic-why-heading" className="bg-primary text-primary-foreground">
        <div className="mx-auto max-w-7xl px-5 py-14 md:py-16">
          <p data-reveal className="eyebrow text-accent">Nuestra promesa</p>
          <h2 data-reveal id="clinic-why-heading" className="mt-2 max-w-xl text-2xl font-semibold md:text-3xl">¿Por qué elegir Aerium Medical Center?</h2>
          <ul className="mt-8 grid gap-x-10 gap-y-5 md:grid-cols-2">
            {clinic.reasons.map((reason) => (
              <li data-reveal key={reason} className="flex items-center gap-3 rounded-xl border border-primary-foreground/15 bg-primary-foreground/5 px-5 py-4 text-sm font-medium">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground">
                  <Check className="h-4 w-4" aria-hidden="true" />
                </span>
                {reason}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

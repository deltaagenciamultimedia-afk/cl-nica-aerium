import { Check } from "lucide-react";
import { clinic } from "@/lib/site";

export function ClinicOverview() {
  return (
    <>
      <section aria-labelledby="clinic-heading" className="mx-auto grid max-w-7xl gap-8 px-5 py-12 md:grid-cols-2 md:gap-12 md:py-14">
        <div>
          <p data-reveal className="eyebrow">La Clínica · Quiénes somos</p>
          <h2 data-reveal id="clinic-heading" className="mt-3 text-3xl font-semibold text-primary">{clinic.focus}</h2>
          <p data-reveal className="mt-4 text-muted-foreground">{clinic.about}</p>
          <p data-reveal className="mt-3 text-sm text-muted-foreground">{clinic.prevention}</p>
        </div>
        <div>
          <h3 data-reveal className="font-display text-lg font-semibold text-primary">Nuestro enfoque</h3>
          <ul className="mt-3 divide-y divide-border">
            {clinic.approach.map(({ title, detail }) => (
              <li data-reveal key={title} className="flex gap-3 py-3">
                <Check className="mt-1 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <div>
                  <h4 className="font-semibold text-primary">{title}</h4>
                  <p className="mt-0.5 text-sm text-muted-foreground">{detail}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section aria-labelledby="clinic-packages-heading" className="bg-soft">
        <div className="mx-auto max-w-7xl px-5 py-10 md:py-12">
          <div className="grid gap-3 md:grid-cols-2 md:gap-12">
            <div>
              <p data-reveal className="eyebrow">Soluciones a tu medida</p>
              <h2 data-reveal id="clinic-packages-heading" className="mt-2 text-2xl font-semibold text-primary">Paquetes de atención personalizados</h2>
            </div>
            <p data-reveal className="self-end text-muted-foreground">{clinic.packagesIntro}</p>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {clinic.packages.map(({ title, detail }, index) => (
              <div data-reveal key={title} className="interactive-card flex gap-4 rounded-lg border border-border bg-card p-5">
                <span className="font-display text-2xl font-semibold text-accent">0{index + 1}</span>
                <div>
                  <h3 className="font-semibold text-primary">{title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{detail}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 border-t border-border pt-6">
            <h3 data-reveal className="font-display text-lg font-semibold text-primary">¿Por qué elegir Aerium Medical Center?</h3>
            <ul className="mt-4 grid gap-x-8 gap-y-3 md:grid-cols-2">
              {clinic.reasons.map((reason) => (
                <li data-reveal key={reason} className="flex gap-2 text-sm text-primary">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  {reason}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
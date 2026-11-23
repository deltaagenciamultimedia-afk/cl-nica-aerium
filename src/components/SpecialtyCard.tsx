import { Link } from "@tanstack/react-router";
import { ArrowRight, ShieldCheck, Microscope, Wind, Moon, Users, type LucideIcon } from "lucide-react";
import type { Specialty } from "@/lib/site";
import alergologia from "@/assets/esp-alergologia.jpg";
import infectologia from "@/assets/esp-infectologia.jpg";
import respiratorias from "@/assets/esp-respiratorias.jpg";
import sueno from "@/assets/esp-sueno.jpg";
import especialistas from "@/assets/esp-especialistas.jpg";

const visuals: Record<string, { img: string; icon: LucideIcon; category: string }> = {
  alergologia: { img: alergologia, icon: ShieldCheck, category: "Especialidad clínica" },
  infectologia: { img: infectologia, icon: Microscope, category: "Especialidad clínica" },
  "pruebas-respiratorias": { img: respiratorias, icon: Wind, category: "Unidad diagnóstica" },
  "estudios-de-sueno": { img: sueno, icon: Moon, category: "Unidad diagnóstica" },
  "consultas-por-especialistas": { img: especialistas, icon: Users, category: "Equipo multidisciplinario" },
};

export function SpecialtyCard({ s }: { s: Specialty }) {
  const v = visuals[s.slug];
  const Icon = v?.icon ?? ShieldCheck;
  return (
    <Link data-reveal to="/especialidades/$slug" params={{ slug: s.slug }} className="specialty-card group flex flex-col overflow-hidden rounded-2xl border border-border bg-card">
      {v && (
        <div className="relative aspect-[16/10] overflow-hidden">
          <img src={v.img} alt={s.name} width={1024} height={768} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
          <span aria-hidden className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-primary/55 via-primary/18 to-transparent" />
          <span aria-hidden className="absolute bottom-3 left-3 grid h-8 w-8 place-items-center rounded-lg bg-card shadow-soft">
            <Icon className="h-4 w-4 text-accent" />
          </span>
        </div>
      )}
      <div className="flex flex-1 flex-col p-5">
        <p className="font-display text-[11px] font-semibold uppercase tracking-[0.18em] text-accent">{v?.category}</p>
        <h3 className="mt-1.5 text-lg font-semibold text-primary">{s.name}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground min-h-[2.75rem]">{s.tagline}</p>
        <span className="mt-4 inline-flex items-center gap-2 border-t border-border pt-3 text-[13px] font-semibold text-accent">
          Conocer servicio <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}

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
    <Link to="/especialidades/$slug" params={{ slug: s.slug }} className="group flex flex-col overflow-hidden rounded-3xl border border-border bg-card transition hover:-translate-y-1 hover:shadow-soft">
      {v && (
        <div className="aspect-[4/3] overflow-hidden">
          <img src={v.img} alt={s.name} width={1024} height={768} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
        </div>
      )}
      <div className="flex flex-1 flex-col p-7">
        <p className="flex items-center gap-2 text-sm text-muted-foreground"><Icon className="h-4 w-4 text-accent" />{v?.category}</p>
        <h3 className="mt-3 text-2xl font-semibold text-primary">{s.name}</h3>
        <p className="mt-3 flex-1 text-muted-foreground">{s.tagline}</p>
        <span className="mt-6 inline-flex items-center gap-2 border-t border-border pt-5 font-semibold text-accent">
          Conocer servicio <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}

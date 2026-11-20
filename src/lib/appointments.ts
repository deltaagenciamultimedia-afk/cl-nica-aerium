import { specialties } from "@/lib/site";

export type AppointmentSearch = { especialidad?: string };

export function validateAppointmentSearch(search: Record<string, unknown>): AppointmentSearch {
  const slug = search["especialidad"];
  if (typeof slug !== "string" || !specialties.some((specialty) => specialty.slug === slug)) return {};
  return { especialidad: slug };
}
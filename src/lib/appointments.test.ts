import { describe, expect, it } from "vitest";
import { validateAppointmentSearch } from "./appointments";

describe("Appointment specialty selection", () => {
  it.each([
    "alergologia",
    "infectologia",
    "pruebas-respiratorias",
    "estudios-de-sueno",
    "consultas-por-especialistas",
  ])("preserves the requested %s specialty", (slug) => {
    expect(validateAppointmentSearch({ especialidad: slug })).toEqual({ especialidad: slug });
  });

  it("does not select a specialty on direct visits", () => {
    expect(validateAppointmentSearch({})).toEqual({});
  });

  it.each(["no-existe", "", 123, null, ["alergologia"]])("ignores an invalid specialty: %s", (value) => {
    expect(validateAppointmentSearch({ especialidad: value })).toEqual({});
  });
});
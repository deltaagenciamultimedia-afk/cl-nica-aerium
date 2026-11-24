import { describe, expect, it } from "vitest";
import { splitTypedText, typedCountAt } from "./typing";

const PLAIN = "Especialistas en lo que más importa: ";
const ACCENT = "tu salud.";

describe("Portada: escritura del título", () => {
  it("avanza un carácter por intervalo y nunca se pasa del total", () => {
    expect(typedCountAt(0, 40, 46)).toBe(0);
    expect(typedCountAt(-100, 40, 46)).toBe(0);
    expect(typedCountAt(40, 40, 46)).toBe(1);
    expect(typedCountAt(1000, 40, 46)).toBe(25);
    expect(typedCountAt(99999, 40, 46)).toBe(46);
  });

  it("muestra el título completo apenas termina la animación", () => {
    expect(typedCountAt(40 * 46, 40, 46)).toBe(46);
    expect(typedCountAt(40 * 45, 40, 46)).toBe(45);
  });

  it("pasa del texto normal al resaltado sin duplicar letras", () => {
    expect(splitTypedText(PLAIN, ACCENT, 0)).toEqual({ plain: "", accent: "" });
    expect(splitTypedText(PLAIN, ACCENT, 5)).toEqual({ plain: "Espec", accent: "" });
    expect(splitTypedText(PLAIN, ACCENT, PLAIN.length)).toEqual({ plain: PLAIN, accent: "" });
    expect(splitTypedText(PLAIN, ACCENT, PLAIN.length + 2)).toEqual({ plain: PLAIN, accent: "tu" });
    expect(splitTypedText(PLAIN, ACCENT, PLAIN.length + ACCENT.length)).toEqual({ plain: PLAIN, accent: ACCENT });
    expect(splitTypedText(PLAIN, ACCENT, 9999)).toEqual({ plain: PLAIN, accent: ACCENT });
  });

  it("mantiene el título íntegro al sumar las dos partes", () => {
    const full = splitTypedText(PLAIN, ACCENT, PLAIN.length + ACCENT.length);
    expect(full.plain + full.accent).toBe(PLAIN + ACCENT);
  });
});

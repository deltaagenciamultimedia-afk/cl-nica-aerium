import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { ComponentType } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Route } from "@/routes/agenda";

const search = vi.hoisted(() => ({ especialidad: undefined as string | undefined }));

vi.mock("@tanstack/react-router", () => ({
  createFileRoute: () => (options: unknown) => ({ options, useSearch: () => search }),
}));
vi.mock("@/components/SiteChrome", () => ({ PageHero: () => null }));

const Agenda = Route.options.component as ComponentType;

afterEach(() => {
  cleanup();
  search.especialidad = undefined;
});

describe("Appointment page selection", () => {
  it.each([
    ["alergologia", "Alergología"],
    ["infectologia", "Infectología"],
    ["pruebas-respiratorias", "Pruebas respiratorias"],
    ["estudios-de-sueno", "Estudios de sueño"],
    ["consultas-por-especialistas", "Consultas por especialistas"],
  ])("preselects %s from the requested specialty", (slug, name) => {
    search.especialidad = slug;
    render(<Agenda />);
    expect(screen.getByRole("button", { name })).toHaveAttribute("aria-pressed", "true");
  });

  it("offers orientation on a direct visit", () => {
    render(<Agenda />);
    expect(screen.getByRole("button", { name: "No sé cuál necesito" })).toHaveAttribute("aria-pressed", "true");
  });

  it("allows changing the preselected specialty", () => {
    search.especialidad = "alergologia";
    render(<Agenda />);
    fireEvent.click(screen.getByRole("button", { name: "Infectología" }));
    expect(screen.getByRole("button", { name: "Infectología" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("button", { name: "Alergología" })).toHaveAttribute("aria-pressed", "false");
  });

  it("preserves an edited request in the WhatsApp destination", () => {
    search.especialidad = "alergologia";
    render(<Agenda />);
    const request = "Quiero consultar disponibilidad el martes & miércoles.";
    fireEvent.change(screen.getByRole("textbox"), { target: { value: request } });
    const link = screen.getByRole<HTMLAnchorElement>("link", { name: "Agendar alergología" });
    expect(new URL(link.href).searchParams.get("text")).toBe(request);
  });

  it("points every online booking control to the clinic scheduling link", () => {
    render(<Agenda />);
    const links = screen.getAllByRole<HTMLAnchorElement>("link", { name: /Reservar en línea/i });
    expect(links.length).toBeGreaterThan(0);
    for (const link of links) {
      expect(link).toHaveAttribute("href", "https://ff.healthatom.io/ivIXlb");
      expect(link).toHaveAttribute("target", "_blank");
    }
  });

  it("updates the selection when another specialty is opened on the same page", () => {
    search.especialidad = "alergologia";
    const { rerender } = render(<Agenda />);
    search.especialidad = "estudios-de-sueno";
    rerender(<Agenda />);
    expect(screen.getByRole("button", { name: "Estudios de sueño" })).toHaveAttribute("aria-pressed", "true");
  });
});
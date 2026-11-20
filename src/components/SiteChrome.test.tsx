import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { ReactNode } from "react";
import { contact } from "@/lib/site";
import { CtaButton, Header } from "./SiteChrome";

vi.mock("@tanstack/react-router", () => ({
  useRouterState: () => "/",
  Link: ({ to, search, children, onClick }: { to: string; search?: Record<string, string>; children: ReactNode; onClick?: () => void }) => {
    const query = new URLSearchParams(search).toString();
    return <a href={`${to}${query ? `?${query}` : ""}`} onClick={onClick}>{children}</a>;
  },
}));

afterEach(cleanup);

describe("Appointment button destinations", () => {
  it("sends the desktop menu appointment request directly to WhatsApp", () => {
    render(<Header />);
    const link = within(screen.getByRole("navigation", { name: "Menú principal" })).getByRole<HTMLAnchorElement>("link", { name: "Solicitar cita médica" });
    const destination = new URL(link.href);
    expect(destination.origin).toBe("https://wa.me");
    expect(destination.pathname).toBe(`/${contact.whatsapp}`);
    expect(destination.searchParams.get("text")).toContain("Quiero solicitar una cita médica.");
  });

  it("sends the mobile menu request to WhatsApp and closes the menu", () => {
    render(<Header />);
    fireEvent.click(screen.getByRole("button", { name: "Abrir menú" }));
    const link = within(screen.getByRole("navigation", { name: "Menú móvil" })).getByRole<HTMLAnchorElement>("link", { name: "Solicitar cita médica" });
    expect(new URL(link.href).origin).toBe("https://wa.me");
    expect(new URL(link.href).pathname).toBe(`/${contact.whatsapp}`);
    link.addEventListener("click", (event) => event.preventDefault(), { once: true });
    fireEvent.click(link);
    expect(screen.getByRole("button", { name: "Abrir menú" }).getAttribute("aria-expanded")).toBe("false");
  });

  it("keeps other appointment buttons pointed at the appointment page", () => {
    render(<CtaButton />);
    const link = screen.getByRole<HTMLAnchorElement>("link", { name: "Solicitar cita médica" });
    expect(new URL(link.href).pathname).toBe("/agenda");
    expect(new URL(link.href).search).toBe("");
  });

  it.each(["alergologia", "infectologia", "pruebas-respiratorias", "estudios-de-sueno", "consultas-por-especialistas"])("passes %s to the appointment page", (slug) => {
    render(<CtaButton specialtySlug={slug} />);
    const destination = new URL(screen.getByRole<HTMLAnchorElement>("link", { name: "Solicitar cita médica" }).href);
    expect(destination.pathname).toBe("/agenda");
    expect(destination.searchParams.get("especialidad")).toBe(slug);
  });
});
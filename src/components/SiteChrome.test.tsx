import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { ReactNode } from "react";
import { contact } from "@/lib/site";
import { CtaButton, Footer, Header } from "./SiteChrome";

vi.mock("@tanstack/react-router", () => ({
  useRouterState: () => "/",
  Link: ({ to, children, onClick }: { to: string; children: ReactNode; onClick?: () => void }) => <a href={to} onClick={onClick}>{children}</a>,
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
  });

  it("ends the footer journey at a working appointment-page link", () => {
    render(<Footer />);
    const link = screen.getByRole<HTMLAnchorElement>("link", { name: "Solicitar cita médica" });
    expect(new URL(link.href).pathname).toBe("/agenda");
  });
});
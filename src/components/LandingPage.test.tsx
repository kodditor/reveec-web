import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { LandingPage } from "@/components/LandingPage";
import { landingCopy } from "@/content/landing";

vi.mock("@tanstack/react-router", () => ({
  Link: ({ to, children }: { to: string; children: React.ReactNode }) => (
    <a href={to}>{children}</a>
  ),
}));

describe("LandingPage", () => {
  it("renders hero copy and CTAs from the content module", () => {
    render(<LandingPage />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(landingCopy.hero.headline);
    expect(screen.getByText(landingCopy.hero.subhead)).toBeInTheDocument();
    expect(
      screen.getAllByRole("link", { name: landingCopy.hero.primaryCta.label }).length,
    ).toBeGreaterThan(0);
    expect(
      screen.getAllByRole("link", { name: landingCopy.hero.secondaryCta.label }).length,
    ).toBeGreaterThan(0);
  });

  it("includes required sections", () => {
    render(<LandingPage />);
    for (const title of [
      landingCopy.problem.title,
      landingCopy.howItWorks.title,
      landingCopy.dossier.title,
      landingCopy.brokers.title,
      landingCopy.pricing.title,
      landingCopy.freeOffer.title,
      landingCopy.faq.title,
    ]) {
      expect(screen.getAllByRole("heading", { name: title }).length).toBeGreaterThan(0);
    }
  });
});

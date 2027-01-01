import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { FreeDossierForm } from "@/components/FreeDossierForm";
import { freeDossierFormCopy } from "@/content/landing";

vi.mock("@tanstack/react-router", () => ({
  Link: ({ to, children }: { to: string; children: React.ReactNode }) => (
    <a href={to}>{children}</a>
  ),
}));

describe("FreeDossierForm", () => {
  it("renders lead fields and TODO success path", async () => {
    const user = userEvent.setup();
    render(<FreeDossierForm />);

    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(freeDossierFormCopy.title);
    await user.type(screen.getByLabelText(freeDossierFormCopy.fields.name.label), "Ada Broker");
    await user.type(
      screen.getByLabelText(freeDossierFormCopy.fields.email.label),
      "ada@example.com",
    );
    await user.type(
      screen.getByLabelText(freeDossierFormCopy.fields.brokerage.label),
      "Example Brokerage",
    );
    await user.type(
      screen.getByLabelText(freeDossierFormCopy.fields.note.label),
      "Finished good HS 8708; one BOM + supplier PDFs.",
    );
    await user.click(screen.getByRole("button", { name: freeDossierFormCopy.submitLabel }));
    expect(screen.getByRole("status")).toHaveTextContent(/\/api\/v1\/leads/);
  });
});

import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { MockOnboardingFlow } from "@/components/onboarding/OnboardingFlow";

vi.mock("@tanstack/react-router", async () => {
  const actual =
    await vi.importActual<typeof import("@tanstack/react-router")>("@tanstack/react-router");
  return {
    ...actual,
    useNavigate: () => vi.fn(),
    Link: ({ children, to, ...props }: { children: React.ReactNode; to: string }) => (
      <a href={to} {...props}>
        {children}
      </a>
    ),
  };
});

describe("MockOnboardingFlow", () => {
  it("shows validation errors for empty submit", async () => {
    const user = userEvent.setup();
    render(<MockOnboardingFlow />);

    await user.click(screen.getByRole("button", { name: /continue/i }));

    expect(await screen.findByText(/organization name needs at least 2/i)).toBeInTheDocument();
    expect(screen.getByText(/first name is required/i)).toBeInTheDocument();
    expect(screen.getByText(/last name is required/i)).toBeInTheDocument();
  });

  it("advances to check-inbox after a valid submit", async () => {
    const user = userEvent.setup();
    render(<MockOnboardingFlow />);

    await user.type(screen.getByLabelText(/organization name/i), "Pacific Customs");
    await user.type(screen.getByLabelText(/first name/i), "Ada");
    await user.type(screen.getByLabelText(/last name/i), "Ng");
    await user.type(screen.getByLabelText(/email address/i), "ada@pacific.example");
    await user.click(screen.getByRole("button", { name: /continue/i }));

    expect(await screen.findByRole("heading", { name: /check your inbox/i })).toBeInTheDocument();
    expect(screen.getAllByText(/ada@pacific.example/i).length).toBeGreaterThan(0);
  });
});

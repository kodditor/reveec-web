import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { Button } from "@/components/ui/Button";
import { CitationChip } from "@/components/ui/CitationChip";
import { FlagCard } from "@/components/ui/FlagCard";
import { StageTimeline } from "@/components/ui/StageTimeline";
import { StatusBadge } from "@/components/ui/StatusBadge";

describe("design system components", () => {
  it("renders button variants", () => {
    render(<Button variant="secondary">Secondary</Button>);
    expect(screen.getByRole("button", { name: "Secondary" })).toBeInTheDocument();
  });

  it("maps verdict FAIL onto the blocked tone label", () => {
    render(<StatusBadge kind="verdict" value="FAIL" />);
    expect(screen.getByText("Fail")).toBeInTheDocument();
  });

  it("reveals citation detail from the chip", async () => {
    const user = userEvent.setup();
    render(<CitationChip label="GN 11" detail="Product-specific rule of origin." />);
    expect(screen.queryByRole("note")).not.toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "GN 11" }));
    expect(screen.getByRole("note")).toHaveTextContent("Product-specific rule of origin.");
  });

  it("shows a plain-English flag note", () => {
    render(
      <FlagCard
        title="Supplier cert"
        note="Supplier cert for part 3 doesn't cover 2026 shipments."
      />,
    );
    expect(screen.getByText(/doesn't cover 2026 shipments/)).toBeInTheDocument();
  });

  it("marks a running timeline stage", () => {
    render(
      <StageTimeline stages={[{ id: "rvc", name: "RvcEngine", status: "RUNNING" }]} compact />,
    );
    expect(screen.getByText("Running")).toBeInTheDocument();
  });
});

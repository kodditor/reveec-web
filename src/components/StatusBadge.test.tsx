import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { StatusBadge } from "@/components/StatusBadge";

describe("StatusBadge", () => {
  it("renders verdict labels", () => {
    render(<StatusBadge kind="verdict" value="BROKER_VERIFICATION_REQUIRED" />);
    expect(screen.getByText("Broker review")).toBeInTheDocument();
  });

  it("renders stage statuses", () => {
    render(<StatusBadge kind="stage" value="SKIPPED" />);
    expect(screen.getByText("SKIPPED")).toBeInTheDocument();
  });
});

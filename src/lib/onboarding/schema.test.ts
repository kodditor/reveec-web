import { describe, expect, it } from "vitest";
import { validateOnboardingDetails } from "@/lib/onboarding/schema";

describe("validateOnboardingDetails", () => {
  it("accepts a complete form", () => {
    const result = validateOnboardingDetails({
      orgName: "Pacific Customs",
      firstName: "Ada",
      lastName: "Ng",
      email: "ada@pacific.example",
    });
    expect(result.ok).toBe(true);
  });

  it("returns friendly field errors", () => {
    const result = validateOnboardingDetails({
      orgName: "A",
      firstName: "",
      lastName: "",
      email: "not-an-email",
    });
    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.errors.orgName).toMatch(/at least 2/i);
      expect(result.errors.firstName).toMatch(/required/i);
      expect(result.errors.lastName).toMatch(/required/i);
      expect(result.errors.email).toMatch(/valid/i);
    }
  });
});

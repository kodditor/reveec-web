import { describe, expect, it } from "vitest";
import { loadConfig } from "@/config";

describe("loadConfig", () => {
  it("defaults to mock mode with auth bypass when Clerk key is absent", () => {
    const config = loadConfig({
      VITE_USE_MOCK: "true",
      VITE_CLERK_PUBLISHABLE_KEY: "",
    });

    expect(config.features.useMock).toBe(true);
    expect(config.features.authBypass).toBe(true);
    expect(config.api.basePath).toBe("/api/v1");
  });

  it("requires a pk_ Clerk key when auth bypass is off", () => {
    expect(() =>
      loadConfig({
        VITE_USE_MOCK: "false",
        VITE_AUTH_BYPASS: "false",
        VITE_CLERK_PUBLISHABLE_KEY: "not-a-key",
      }),
    ).toThrow(/VITE_CLERK_PUBLISHABLE_KEY/);
  });

  it("accepts a publishable key when not bypassing", () => {
    const config = loadConfig({
      VITE_USE_MOCK: "false",
      VITE_AUTH_BYPASS: "false",
      VITE_CLERK_PUBLISHABLE_KEY: "pk_test_example",
    });

    expect(config.features.authBypass).toBe(false);
    expect(config.clerk.publishableKey).toBe("pk_test_example");
  });
});

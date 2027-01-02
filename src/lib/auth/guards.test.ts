import { isRedirect } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";
import { redirectIfAuthenticated, requireActiveOrg, requireSignedIn } from "@/lib/auth/guards";
import type { AuthContextValue } from "@/lib/auth/types";

function auth(partial: Partial<AuthContextValue>): AuthContextValue {
  return {
    isLoaded: true,
    isSignedIn: false,
    userId: null,
    orgId: null,
    orgSlug: null,
    orgRole: null,
    authBypass: false,
    ...partial,
  };
}

function expectRedirectTo(run: () => void, path: string) {
  try {
    run();
    throw new Error("expected redirect");
  } catch (err) {
    expect(isRedirect(err)).toBe(true);
    expect(JSON.stringify(err)).toContain(path);
  }
}

describe("auth guards", () => {
  it("requireSignedIn redirects anonymous users to sign-in", () => {
    expectRedirectTo(() => requireSignedIn(auth({ isSignedIn: false })), "/sign-in");
  });

  it("requireActiveOrg sends signed-in users without an org to get-started", () => {
    expectRedirectTo(
      () => requireActiveOrg(auth({ isSignedIn: true, userId: "u1", orgId: null })),
      "/get-started",
    );
  });

  it("redirectIfAuthenticated sends org-less signed-in users to get-started", () => {
    expectRedirectTo(
      () => redirectIfAuthenticated(auth({ isSignedIn: true, userId: "u1", orgId: null })),
      "/get-started",
    );
  });

  it("bypass skips redirects", () => {
    expect(() =>
      requireActiveOrg(auth({ authBypass: true, isSignedIn: false, orgId: null })),
    ).not.toThrow();
  });
});

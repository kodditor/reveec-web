import { redirect } from "@tanstack/react-router";
import type { AuthContextValue } from "@/lib/auth/types";

export function requireSignedIn(auth: AuthContextValue) {
  if (!auth.isLoaded) {
    return;
  }
  if (auth.authBypass) {
    return;
  }
  if (!auth.isSignedIn) {
    throw redirect({ to: "/sign-in" });
  }
}

export function requireActiveOrg(auth: AuthContextValue) {
  requireSignedIn(auth);
  if (!auth.isLoaded || auth.authBypass) {
    return;
  }
  if (!auth.orgId) {
    throw redirect({ to: "/get-started" });
  }
}

export function redirectIfAuthenticated(auth: AuthContextValue) {
  if (!auth.isLoaded || auth.authBypass) {
    return;
  }
  if (auth.isSignedIn && auth.orgId) {
    throw redirect({ to: "/app" });
  }
  if (auth.isSignedIn && !auth.orgId) {
    throw redirect({ to: "/get-started" });
  }
}

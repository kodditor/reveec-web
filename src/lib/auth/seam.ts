/**
 * Auth seam (intentionally unimplemented).
 *
 * Planned integration (see docs/architecture.md + docs/open-questions.md):
 * - Session cookie or Bearer token attached in src/lib/api/client.ts
 * - Route guards via TanStack Router `beforeLoad`
 * - Workspace membership / role claims for broker vs importer UI
 *
 * Do not invent an auth provider here until product chooses one.
 */

export type AuthUser = {
  id: string;
  email: string;
  displayName: string;
  workspaceId: string;
  role: "broker_admin" | "broker_user" | "importer";
};

export type AuthSession = {
  user: AuthUser | null;
  status: "anonymous" | "authenticated" | "loading";
};

export function getAuthSession(): AuthSession {
  return { user: null, status: "anonymous" };
}

export function requireAuth(): AuthUser {
  throw new Error("Auth not configured. See src/lib/auth/seam.ts and docs/open-questions.md.");
}

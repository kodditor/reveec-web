export type AuthContextValue = {
  isLoaded: boolean;
  isSignedIn: boolean;
  userId: string | null;
  orgId: string | null;
  orgSlug: string | null;
  orgRole: string | null;
  authBypass: boolean;
};

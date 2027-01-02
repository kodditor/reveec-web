import { ClerkProvider, useAuth, useOrganization } from "@clerk/react";
import { createContext, useContext, useMemo, type ReactNode } from "react";
import config from "@/config";
import type { AuthContextValue } from "@/lib/auth/types";

const BYPASS_AUTH: AuthContextValue = {
  isLoaded: true,
  isSignedIn: true,
  userId: "user_bypass",
  orgId: "org_bypass_pacific",
  orgSlug: "pacific-customs",
  orgRole: "org:admin",
  authBypass: true,
};

const AuthReactContext = createContext<AuthContextValue>(BYPASS_AUTH);

export function useRouterAuth(): AuthContextValue {
  return useContext(AuthReactContext);
}

function ClerkAuthBridge({ children }: { children: ReactNode }) {
  const auth = useAuth();
  const { organization, membership } = useOrganization();

  const value = useMemo<AuthContextValue>(
    () => ({
      isLoaded: auth.isLoaded,
      isSignedIn: Boolean(auth.isSignedIn),
      userId: auth.userId ?? null,
      orgId: auth.orgId ?? organization?.id ?? null,
      orgSlug: auth.orgSlug ?? organization?.slug ?? null,
      orgRole: auth.orgRole ?? membership?.role ?? null,
      authBypass: false,
    }),
    [
      auth.isLoaded,
      auth.isSignedIn,
      auth.userId,
      auth.orgId,
      auth.orgSlug,
      auth.orgRole,
      organization?.id,
      organization?.slug,
      membership?.role,
    ],
  );

  return <AuthReactContext.Provider value={value}>{children}</AuthReactContext.Provider>;
}

function BypassAuthBridge({ children }: { children: ReactNode }) {
  return <AuthReactContext.Provider value={BYPASS_AUTH}>{children}</AuthReactContext.Provider>;
}

export function AppAuthProvider({ children }: { children: ReactNode }) {
  if (config.features.authBypass) {
    return <BypassAuthBridge>{children}</BypassAuthBridge>;
  }

  return (
    <ClerkProvider
      publishableKey={config.clerk.publishableKey}
      signInUrl={config.clerk.signInUrl}
      signUpUrl={config.clerk.signUpUrl}
      afterSignOutUrl="/sign-in"
      taskUrls={{
        "choose-organization": "/get-started",
      }}
    >
      <ClerkAuthBridge>{children}</ClerkAuthBridge>
    </ClerkProvider>
  );
}

import { createFileRoute, redirect } from "@tanstack/react-router";
import { OnboardingFlow } from "@/components/onboarding/OnboardingFlow";
import config from "@/config";

export const Route = createFileRoute("/get-started")({
  beforeLoad: ({ context }) => {
    // Design-review mock path stays clickable even when bypass pretends to be signed in.
    if (config.features.authBypass) {
      return;
    }
    if (!context.auth.isLoaded) {
      return;
    }
    if (context.auth.isSignedIn && context.auth.orgId) {
      throw redirect({ to: "/app" });
    }
  },
  component: GetStartedPage,
});

function GetStartedPage() {
  const auth = Route.useRouteContext().auth;
  const startInWorkspace = !config.features.authBypass && auth.isSignedIn && !auth.orgId;

  return <OnboardingFlow startInWorkspace={startInWorkspace} />;
}

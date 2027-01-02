import { createFileRoute, redirect } from "@tanstack/react-router";
import { requireSignedIn } from "@/lib/auth/guards";

/** Organization completion moved into `/get-started` onboarding. */
export const Route = createFileRoute("/org")({
  beforeLoad: ({ context }) => {
    requireSignedIn(context.auth);
    if (context.auth.orgId && !context.auth.authBypass) {
      throw redirect({ to: "/app" });
    }
    throw redirect({ to: "/get-started" });
  },
  component: () => null,
});

import { createFileRoute } from "@tanstack/react-router";
import config from "@/config";
import { ClerkVerifyEmailLink } from "@/components/onboarding/ClerkVerifyEmailLink";
import { OnboardingShell } from "@/components/onboarding/OnboardingShell";
import { Link } from "@tanstack/react-router";
import { buttonClass } from "@/components/ui/Button";

export const Route = createFileRoute("/get-started/verify")({
  component: VerifyEmailLinkPage,
});

function VerifyEmailLinkPage() {
  if (config.features.authBypass) {
    return (
      <OnboardingShell
        step="verify"
        title="Email verified (mock)"
        subtitle="Mock mode does not open a real Clerk email link."
        footer={
          <Link className={buttonClass({ variant: "link" })} to="/get-started">
            Back to get started
          </Link>
        }
      >
        <p className="text-muted">You can close this tab.</p>
      </OnboardingShell>
    );
  }

  return <ClerkVerifyEmailLink />;
}

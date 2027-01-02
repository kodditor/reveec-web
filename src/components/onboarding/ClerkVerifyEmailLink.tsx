import { EmailLinkErrorCodeStatus, isEmailLinkError } from "@clerk/react/errors";
import { useClerk } from "@clerk/react";
import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { OnboardingShell } from "@/components/onboarding/OnboardingShell";
import { buttonClass } from "@/components/ui/Button";

type Status =
  | "loading"
  | "verified"
  | "verified_same_client"
  | "expired"
  | "failed"
  | "client_mismatch";

export function ClerkVerifyEmailLink() {
  const { handleEmailLinkVerification, loaded } = useClerk();
  const [status, setStatus] = useState<Status>("loading");

  useEffect(() => {
    if (!loaded) return;

    let cancelled = false;
    void (async () => {
      try {
        const protocol = window.location.protocol;
        const host = window.location.host;
        await handleEmailLinkVerification({
          redirectUrl: `${protocol}//${host}/get-started`,
          onVerifiedOnOtherDevice: () => {
            if (!cancelled) setStatus("verified");
          },
        });
        if (!cancelled) setStatus("verified_same_client");
      } catch (err) {
        if (cancelled) return;
        if (err instanceof Error && isEmailLinkError(err)) {
          if (err.code === EmailLinkErrorCodeStatus.Expired) {
            setStatus("expired");
            return;
          }
          if (err.code === EmailLinkErrorCodeStatus.ClientMismatch) {
            setStatus("client_mismatch");
            return;
          }
        }
        setStatus("failed");
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [handleEmailLinkVerification, loaded]);

  return (
    <OnboardingShell
      step="verify"
      title={
        status === "loading"
          ? "Verifying your email"
          : status === "verified" || status === "verified_same_client"
            ? "Email verified"
            : "Could not verify"
      }
      subtitle={
        status === "loading"
          ? "One moment while we confirm the link…"
          : status === "verified"
            ? "You can close this tab and return to the browser where you started."
            : status === "verified_same_client"
              ? "Continue setting up your workspace."
              : status === "expired"
                ? "This link has expired. Request a new one."
                : status === "client_mismatch"
                  ? "Open the link on the same device and browser where you started."
                  : "The email link could not be verified."
      }
      footer={
        <Link className={buttonClass({ variant: "link" })} to="/get-started">
          Back to get started
        </Link>
      }
    >
      {status === "verified_same_client" ? (
        <Link className={buttonClass({ variant: "primary" })} to="/get-started">
          Continue
        </Link>
      ) : null}
      {status === "loading" ? (
        <div className="h-1.5 overflow-hidden rounded-full bg-subtle">
          <div className="h-full w-1/2 animate-pulse rounded-full bg-primary" />
        </div>
      ) : null}
    </OnboardingShell>
  );
}

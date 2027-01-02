import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import {
  BorderCrossing,
  DocumentsBom,
  DossierSeal,
  StageStack,
} from "@/components/illustrations/iso";
import { StepIndicator, type OnboardingStepId } from "@/components/onboarding/StepIndicator";
import { buttonClass } from "@/components/ui/Button";
import { Container } from "@/components/ui/Layout";
import config from "@/config";
import { cn } from "@/lib/cn";

function IllustrationForStep({ step }: { step: OnboardingStepId }) {
  if (step === "verify") return <DocumentsBom />;
  if (step === "workspace") return <DossierSeal />;
  return <StageStack />;
}

export function OnboardingShell({
  step,
  title,
  subtitle,
  children,
  footer,
  className,
}: {
  step: OnboardingStepId;
  title: string;
  subtitle?: string;
  children: ReactNode;
  footer?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("min-h-screen bg-paper text-ink", className)}>
      <header className="border-b border-hairline bg-surface">
        <Container className="flex items-center justify-between gap-4 py-3">
          <Link to="/" className="font-display text-h3 text-ink no-underline">
            {config.app.name}
          </Link>
          <Link className={buttonClass({ variant: "ghost", size: "sm" })} to="/sign-in">
            Sign in
          </Link>
        </Container>
      </header>

      <Container className="py-8 lg:py-12">
        <div className="grid items-stretch gap-8 lg:grid-cols-2 lg:gap-12">
          <aside className="order-1 lg:order-2">
            <div className="overflow-hidden rounded-lg border border-hairline bg-gradient-to-br from-subtle via-paper to-primary-tint/60 p-4 sm:p-6 lg:sticky lg:top-8 lg:min-h-[28rem]">
              <div className="mx-auto h-36 w-full max-w-sm sm:h-44 lg:h-80">
                <IllustrationForStep step={step} />
              </div>
              <p className="mt-3 text-center text-caption text-muted lg:mt-6">
                {step === "details" && "Stages stack cleanly — tariff shift and RVC stay separate."}
                {step === "verify" && "Documents and citations stay linked to every number."}
                {step === "workspace" && "When the workspace is ready, the dossier seal is yours."}
              </p>
            </div>
          </aside>

          <div className="order-2 flex flex-col lg:order-1">
            <StepIndicator current={step} />
            <h1
              id="onboarding-title"
              tabIndex={-1}
              className="mt-6 font-display text-h1 text-ink outline-none"
            >
              {title}
            </h1>
            {subtitle ? <p className="mt-2 max-w-md text-body text-muted">{subtitle}</p> : null}
            <div className="mt-8 flex-1">{children}</div>
            {footer ? (
              <div className="mt-8 border-t border-hairline pt-4 text-small">{footer}</div>
            ) : null}
          </div>
        </div>
      </Container>
    </div>
  );
}

/** Compact vignette for landing hero reuse. */
export function LandingIsoVignette({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-lg border border-hairline bg-gradient-to-br from-subtle via-paper to-primary-tint/50 p-4",
        className,
      )}
    >
      <div className="mx-auto h-48 w-full max-w-md sm:h-56">
        <BorderCrossing />
      </div>
    </div>
  );
}

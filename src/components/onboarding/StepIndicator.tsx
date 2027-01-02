import { cn } from "@/lib/cn";

const STEPS = [
  { id: "details", label: "Your details" },
  { id: "verify", label: "Verify email" },
  { id: "workspace", label: "Workspace ready" },
] as const;

export type OnboardingStepId = (typeof STEPS)[number]["id"];

export function StepIndicator({ current }: { current: OnboardingStepId }) {
  const currentIndex = STEPS.findIndex((s) => s.id === current);

  return (
    <ol className="flex flex-wrap items-center gap-2 text-caption" aria-label="Onboarding steps">
      {STEPS.map((step, index) => {
        const done = index < currentIndex;
        const active = index === currentIndex;
        return (
          <li key={step.id} className="flex items-center gap-2">
            {index > 0 ? <span className="text-hairline" aria-hidden="true">{`→`}</span> : null}
            <span
              className={cn(
                "inline-flex items-center gap-1.5 rounded-md px-2 py-1",
                active && "bg-primary-tint text-primary",
                done && "text-muted",
                !active && !done && "text-muted",
              )}
              aria-current={active ? "step" : undefined}
            >
              <span
                className={cn(
                  "inline-flex h-4 w-4 items-center justify-center rounded-full font-mono text-[10px]",
                  active && "bg-primary text-white",
                  done && "bg-status-pass text-white",
                  !active && !done && "bg-subtle text-muted",
                )}
                aria-hidden="true"
              >
                {done ? "✓" : index + 1}
              </span>
              {step.label}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

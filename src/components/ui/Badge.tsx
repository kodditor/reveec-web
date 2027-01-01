import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export type BadgeTone = "pass" | "flagged" | "blocked" | "skipped" | "primary" | "neutral";

const toneClass: Record<BadgeTone, string> = {
  pass: "border-status-pass-border bg-status-pass-bg text-status-pass-text",
  flagged: "border-status-flagged-border bg-status-flagged-bg text-status-flagged-text",
  blocked: "border-status-blocked-border bg-status-blocked-bg text-status-blocked-text",
  skipped: "border-status-skipped-border bg-status-skipped-bg text-status-skipped-text",
  primary: "border-primary/20 bg-primary-tint text-primary",
  neutral: "border-hairline bg-subtle text-muted",
};

export function Badge({
  tone = "neutral",
  children,
  className,
}: {
  tone?: BadgeTone;
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border px-2 py-0.5 text-caption font-medium",
        toneClass[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

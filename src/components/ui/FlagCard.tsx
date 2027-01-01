import type { ReactNode } from "react";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { CitationChip } from "@/components/ui/CitationChip";
import { cn } from "@/lib/cn";

export function FlagCard({
  title,
  note,
  action,
  citationLabel,
  citationDetail,
  tone = "flagged",
  className,
}: {
  title: string;
  note: string;
  action?: ReactNode;
  citationLabel?: string;
  citationDetail?: string;
  tone?: "flagged" | "blocked";
  className?: string;
}) {
  return (
    <Card
      className={cn(
        tone === "blocked"
          ? "border-status-blocked-border bg-status-blocked-bg"
          : "border-status-flagged-border bg-status-flagged-bg",
        className,
      )}
    >
      <div className="flex flex-wrap items-center gap-2">
        <Badge tone={tone}>{tone === "blocked" ? "Blocked" : "Needs a fix"}</Badge>
        <h3 className="text-small font-medium text-ink">{title}</h3>
      </div>
      <p className="mt-2 text-small text-ink">{note}</p>
      {citationLabel && citationDetail ? (
        <div className="mt-3">
          <CitationChip label={citationLabel} detail={citationDetail} />
        </div>
      ) : null}
      {action ? <div className="mt-3">{action}</div> : null}
    </Card>
  );
}

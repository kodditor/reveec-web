import type { StageResult, StageStatus } from "@/lib/api/schemas";
import { CitationChip } from "@/components/ui/CitationChip";
import { FlagCard } from "@/components/ui/FlagCard";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { cn } from "@/lib/cn";

export type TimelineStage = {
  id: string;
  name: string;
  status: StageStatus | "RUNNING";
  durationMs?: number;
  flags?: StageResult["flags"];
  auditNotes?: StageResult["auditNotes"];
};

export function StageTimeline({
  stages,
  isRerunning,
  rerunReason,
  compact = false,
}: {
  stages: TimelineStage[] | StageResult[];
  isRerunning?: boolean;
  rerunReason?: string | null;
  compact?: boolean;
}) {
  const items: TimelineStage[] = stages.map((stage) =>
    "stage" in stage
      ? {
          id: stage.stage,
          name: stage.stage,
          status: stage.status,
          durationMs: stage.durationMs,
          flags: stage.flags,
          auditNotes: stage.auditNotes,
        }
      : stage,
  );

  return (
    <section className="space-y-3">
      {isRerunning ? (
        <p className="rounded-md border border-primary/20 bg-primary-tint px-3 py-2 text-small text-primary">
          Re-running{rerunReason ? `: ${rerunReason}` : "…"}
        </p>
      ) : null}

      <ol className="space-y-3">
        {items.map((stage, index) => {
          const running = stage.status === "RUNNING";
          return (
            <li
              key={stage.id}
              className={cn(
                "rounded-md border bg-surface p-4",
                running ? "border-primary/30" : "border-hairline",
              )}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <span className="font-mono tabular text-caption text-muted">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-small font-medium text-ink">{stage.name}</h3>
                  {stage.status === "RUNNING" ? (
                    <span className="inline-flex items-center gap-2 text-caption text-primary">
                      <span
                        className="size-2 rounded-full bg-primary motion-safe:animate-pulse"
                        aria-hidden
                      />
                      Running
                    </span>
                  ) : (
                    <StatusBadge kind="stage" value={stage.status} />
                  )}
                </div>
                {stage.durationMs != null ? (
                  <span className="font-mono tabular text-caption text-muted">
                    {stage.durationMs} ms
                  </span>
                ) : null}
              </div>

              {!compact && stage.flags && stage.flags.length > 0 ? (
                <ul className="mt-3 space-y-2">
                  {stage.flags.map((flag) => (
                    <li key={`${flag.code}-${flag.skuLineId ?? "sku"}`}>
                      <FlagCard
                        tone={flag.severity === "BLOCKER" ? "blocked" : "flagged"}
                        title={flag.code}
                        note={
                          flag.remediation ? `${flag.message} ${flag.remediation}` : flag.message
                        }
                        citationLabel={flag.citation}
                        citationDetail={flag.citation ?? flag.message}
                      />
                    </li>
                  ))}
                </ul>
              ) : null}

              {!compact && stage.auditNotes && stage.auditNotes.length > 0 ? (
                <details className="mt-3">
                  <summary className="cursor-pointer text-small text-muted">
                    Audit notes ({stage.auditNotes.length})
                  </summary>
                  <ul className="mt-2 space-y-2 border-l border-hairline pl-3">
                    {stage.auditNotes.map((note) => (
                      <li key={`${note.heading}-${note.createdAt}`} className="text-small">
                        <div className="font-medium text-ink">{note.heading}</div>
                        <CitationChip label={note.citation} detail={note.body} />
                        {note.formula ? (
                          <code className="mt-1 block font-mono tabular text-caption text-ink">
                            {note.formula}
                          </code>
                        ) : null}
                        <p className="mt-1 text-muted">{note.body}</p>
                      </li>
                    ))}
                  </ul>
                </details>
              ) : null}
            </li>
          );
        })}
      </ol>
    </section>
  );
}

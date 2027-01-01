import type { StageResult } from "@/lib/api/schemas";
import { StatusBadge } from "@/components/StatusBadge";

export function StageTimeline({
  stages,
  isRerunning,
  rerunReason,
}: {
  stages: StageResult[];
  isRerunning?: boolean;
  rerunReason?: string | null;
}) {
  return (
    <section className="space-y-3">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div>
          <h2 className="font-display text-xl text-stone-900">Pipeline stages</h2>
          <p className="text-sm text-stone-600">
            Each stage returns a StageResult with status, flags, and audit notes.
          </p>
        </div>
        {isRerunning ? (
          <p className="rounded-md bg-sky-50 px-3 py-1.5 text-sm text-sky-900 ring-1 ring-sky-200">
            Re-running{rerunReason ? `: ${rerunReason}` : "…"}
          </p>
        ) : null}
      </div>

      <ol className="space-y-3">
        {stages.map((stage, index) => (
          <li
            key={stage.stage}
            className="rounded-lg border border-stone-300/70 bg-white/75 p-4 shadow-[0_1px_0_rgba(28,25,23,0.04)]"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs text-stone-400">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="font-medium text-stone-900">{stage.stage}</h3>
                <StatusBadge kind="stage" value={stage.status} />
              </div>
              <span className="text-xs text-stone-500">{stage.durationMs} ms</span>
            </div>

            {stage.flags.length > 0 ? (
              <ul className="mt-3 space-y-2">
                {stage.flags.map((flag) => (
                  <li
                    key={`${flag.code}-${flag.skuLineId ?? "sku"}`}
                    className="rounded-md bg-stone-50 px-3 py-2 text-sm"
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs text-stone-500">{flag.severity}</span>
                      <span className="text-xs tracking-wide text-stone-500 uppercase">
                        {flag.severity}
                      </span>
                    </div>
                    <p className="mt-1 text-stone-800">{flag.message}</p>
                    {flag.remediation ? (
                      <p className="mt-1 text-amber-900">Fix: {flag.remediation}</p>
                    ) : null}
                    {flag.citation ? (
                      <p className="mt-1 text-xs text-stone-500">{flag.citation}</p>
                    ) : null}
                  </li>
                ))}
              </ul>
            ) : null}

            {stage.auditNotes.length > 0 ? (
              <details className="mt-3">
                <summary className="cursor-pointer text-sm text-stone-600">
                  Audit notes ({stage.auditNotes.length})
                </summary>
                <ul className="mt-2 space-y-2 border-l-2 border-stone-200 pl-3">
                  {stage.auditNotes.map((note) => (
                    <li key={`${note.heading}-${note.createdAt}`} className="text-sm">
                      <div className="font-medium text-stone-800">{note.heading}</div>
                      <div className="text-xs text-stone-500">{note.citation}</div>
                      {note.formula ? (
                        <code className="mt-1 block font-mono text-xs text-stone-700">
                          {note.formula}
                        </code>
                      ) : null}
                      <p className="mt-1 text-stone-700">{note.body}</p>
                    </li>
                  ))}
                </ul>
              </details>
            ) : null}
          </li>
        ))}
      </ol>
    </section>
  );
}

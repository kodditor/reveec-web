import type { StageStatus, VerdictState } from "@/lib/api/schemas";

const verdictStyles: Record<VerdictState, string> = {
  PASS: "bg-emerald-100 text-emerald-900 ring-emerald-200",
  FAIL: "bg-rose-100 text-rose-900 ring-rose-200",
  BROKER_VERIFICATION_REQUIRED: "bg-amber-100 text-amber-950 ring-amber-200",
  RUNNING: "bg-sky-100 text-sky-900 ring-sky-200",
  NOT_STARTED: "bg-stone-100 text-stone-700 ring-stone-200",
};

const stageStyles: Record<StageStatus, string> = {
  PASS: "bg-emerald-100 text-emerald-900 ring-emerald-200",
  FLAGGED: "bg-amber-100 text-amber-950 ring-amber-200",
  BLOCKED: "bg-rose-100 text-rose-900 ring-rose-200",
  SKIPPED: "bg-stone-100 text-stone-600 ring-stone-200",
};

const verdictLabels: Record<VerdictState, string> = {
  PASS: "Pass",
  FAIL: "Fail",
  BROKER_VERIFICATION_REQUIRED: "Broker review",
  RUNNING: "Running",
  NOT_STARTED: "Not started",
};

type Props = { kind: "verdict"; value: VerdictState } | { kind: "stage"; value: StageStatus };

export function StatusBadge(props: Props) {
  if (props.kind === "verdict") {
    return (
      <span
        className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium ring-1 ring-inset ${verdictStyles[props.value]}`}
      >
        {verdictLabels[props.value]}
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center rounded-md px-2 py-0.5 text-xs font-medium ring-1 ring-inset ${stageStyles[props.value]}`}
    >
      {props.value}
    </span>
  );
}

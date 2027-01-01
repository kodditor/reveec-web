import type { StageStatus, VerdictState } from "@/lib/api/schemas";
import { Badge, type BadgeTone } from "@/components/ui/Badge";

const stageTone: Record<StageStatus, BadgeTone> = {
  PASS: "pass",
  FLAGGED: "flagged",
  BLOCKED: "blocked",
  SKIPPED: "skipped",
};

const verdictTone: Record<VerdictState, BadgeTone> = {
  PASS: "pass",
  FAIL: "blocked",
  BROKER_VERIFICATION_REQUIRED: "flagged",
  RUNNING: "primary",
  NOT_STARTED: "skipped",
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
    return <Badge tone={verdictTone[props.value]}>{verdictLabels[props.value]}</Badge>;
  }

  return <Badge tone={stageTone[props.value]}>{props.value}</Badge>;
}

import { z } from "zod";
import { StageResultSchema, VerdictStateSchema } from "@/lib/api/schemas";

/**
 * Canonical SSE payloads from docs/shared/sse.md (reveec-core).
 * Named event `stage` → data is a StageResult.
 * Named event `run` / `heartbeat` → envelope with `data` object.
 */

export const RunStatusSchema = z.enum(["QUEUED", "RUNNING", "COMPLETED", "FAILED"]);

export const StageEventSchema = z.object({
  type: z.literal("stage"),
  stageResult: StageResultSchema,
});

export const RunEventSchema = z.object({
  type: z.literal("run"),
  id: z.string().optional(),
  runId: z.string(),
  at: z.string().optional(),
  data: z.object({
    status: RunStatusSchema,
    verdict: VerdictStateSchema.optional(),
    message: z.string().optional(),
  }),
});

export const HeartbeatEventSchema = z.object({
  type: z.literal("heartbeat"),
  id: z.string().optional(),
  runId: z.string().optional(),
  at: z.string().optional(),
  data: z.object({
    ts: z.string(),
  }),
});

export const RunSseEventSchema = z.discriminatedUnion("type", [
  StageEventSchema,
  RunEventSchema,
  HeartbeatEventSchema,
]);

export type StageEvent = z.infer<typeof StageEventSchema>;
export type RunEvent = z.infer<typeof RunEventSchema>;
export type HeartbeatEvent = z.infer<typeof HeartbeatEventSchema>;
export type RunSseEvent = z.infer<typeof RunSseEventSchema>;

export function parseRunSseData(eventName: string, data: string): RunSseEvent | null {
  try {
    const json: unknown = JSON.parse(data);

    if (eventName === "stage") {
      const stageResult = StageResultSchema.parse(json);
      return { type: "stage", stageResult };
    }

    if (eventName === "run") {
      const envelope = z
        .object({
          id: z.string().optional(),
          type: z.literal("run").optional(),
          runId: z.string(),
          at: z.string().optional(),
          data: z.object({
            status: RunStatusSchema,
            verdict: VerdictStateSchema.optional(),
            message: z.string().optional(),
          }),
        })
        .parse(json);
      return {
        type: "run",
        id: envelope.id,
        runId: envelope.runId,
        at: envelope.at,
        data: envelope.data,
      };
    }

    if (eventName === "heartbeat") {
      const envelope = z
        .object({
          id: z.string().optional(),
          type: z.literal("heartbeat").optional(),
          runId: z.string().optional(),
          at: z.string().optional(),
          data: z.object({ ts: z.string() }),
        })
        .parse(json);
      return {
        type: "heartbeat",
        id: envelope.id,
        runId: envelope.runId,
        at: envelope.at,
        data: envelope.data,
      };
    }

    return RunSseEventSchema.parse(json);
  } catch {
    return null;
  }
}

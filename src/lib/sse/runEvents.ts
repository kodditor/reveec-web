import { z } from "zod";
import { StageResultSchema, VerdictStateSchema } from "@/lib/api/schemas";

export const StageEventSchema = z.object({
  type: z.literal("stage"),
  runId: z.string(),
  skuId: z.string(),
  stageResult: StageResultSchema,
});

export const RunEventSchema = z.object({
  type: z.literal("run"),
  runId: z.string(),
  skuId: z.string(),
  status: z.enum(["QUEUED", "RUNNING", "COMPLETED", "FAILED"]),
  verdict: VerdictStateSchema.optional(),
  reason: z.string().nullable().optional(),
});

export const HeartbeatEventSchema = z.object({
  type: z.literal("heartbeat"),
  ts: z.string(),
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
    if (eventName === "stage" || eventName === "run" || eventName === "heartbeat") {
      return RunSseEventSchema.parse(
        typeof json === "object" && json !== null ? { ...(json as object), type: eventName } : json,
      );
    }
    return RunSseEventSchema.parse(json);
  } catch {
    return null;
  }
}

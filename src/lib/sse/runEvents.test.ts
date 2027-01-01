import { describe, expect, it } from "vitest";
import { parseRunSseData } from "@/lib/sse/runEvents";

describe("parseRunSseData", () => {
  it("parses stage events", () => {
    const parsed = parseRunSseData(
      "stage",
      JSON.stringify({
        runId: "run_1",
        skuId: "sku_1",
        stageResult: {
          skuId: "sku_1",
          stage: "IntakeNormalizer",
          inputHash: "abc",
          status: "PASS",
          flags: [],
          auditNotes: [],
          durationMs: 10,
          computedAt: "2027-01-01T00:00:00.000Z",
        },
      }),
    );

    expect(parsed?.type).toBe("stage");
    if (parsed?.type === "stage") {
      expect(parsed.stageResult.stage).toBe("IntakeNormalizer");
    }
  });

  it("parses heartbeat events", () => {
    const parsed = parseRunSseData("heartbeat", JSON.stringify({ ts: "2027-01-01T00:00:00.000Z" }));
    expect(parsed).toEqual({ type: "heartbeat", ts: "2027-01-01T00:00:00.000Z" });
  });
});

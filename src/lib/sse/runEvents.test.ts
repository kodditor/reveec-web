import { describe, expect, it } from "vitest";
import { parseRunSseData } from "@/lib/sse/runEvents";

describe("parseRunSseData", () => {
  it("parses stage events as StageResult payloads", () => {
    const parsed = parseRunSseData(
      "stage",
      JSON.stringify({
        skuId: "sku_1",
        stage: "IntakeNormalizer",
        inputHash: "abc",
        status: "PASS",
        flags: [],
        auditNotes: [],
        durationMs: 10,
        computedAt: "2027-01-01T00:00:00.000Z",
      }),
    );

    expect(parsed?.type).toBe("stage");
    if (parsed?.type === "stage") {
      expect(parsed.stageResult.stage).toBe("IntakeNormalizer");
    }
  });

  it("parses run envelopes", () => {
    const parsed = parseRunSseData(
      "run",
      JSON.stringify({
        id: "1",
        type: "run",
        runId: "run_1",
        at: "2027-01-01T00:00:00.000Z",
        data: { status: "COMPLETED", verdict: "PASS" },
      }),
    );

    expect(parsed?.type).toBe("run");
    if (parsed?.type === "run") {
      expect(parsed.data.status).toBe("COMPLETED");
      expect(parsed.data.verdict).toBe("PASS");
    }
  });

  it("parses heartbeat envelopes", () => {
    const parsed = parseRunSseData(
      "heartbeat",
      JSON.stringify({
        id: "hb",
        type: "heartbeat",
        runId: "run_1",
        at: "2027-01-01T00:00:00.000Z",
        data: { ts: "2027-01-01T00:00:00.000Z" },
      }),
    );
    expect(parsed?.type).toBe("heartbeat");
    if (parsed?.type === "heartbeat") {
      expect(parsed.data.ts).toBe("2027-01-01T00:00:00.000Z");
    }
  });
});

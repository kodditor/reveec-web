import { useQueryClient } from "@tanstack/react-query";
import { useEffect, useRef } from "react";
import config from "@/config";
import { runEventsUrl } from "@/lib/api/client";
import type { SkuDetail, StageResult } from "@/lib/api/schemas";
import { MockRunEventSource } from "@/lib/sse/mockEventSource";
import { parseRunSseData, type RunSseEvent } from "@/lib/sse/runEvents";

type Options = {
  runId: string | null | undefined;
  skuId: string;
  enabled?: boolean;
};

/**
 * Subscribe to qualification run progress over SSE (docs/shared/sse.md).
 * Events: `stage` (StageResult), `run`, `heartbeat`. Last-Event-ID reconnect.
 */
export function useRunEvents({ runId, skuId, enabled = true }: Options) {
  const queryClient = useQueryClient();
  const lastEventIdRef = useRef<string | null>(null);

  useEffect(() => {
    if (!enabled || !runId) {
      return;
    }

    let closed = false;
    let source: EventSource | MockRunEventSource | null = null;
    let reconnectTimer: ReturnType<typeof setTimeout> | undefined;

    const applyEvent = (parsed: RunSseEvent) => {
      if (parsed.type === "heartbeat") {
        return;
      }

      queryClient.setQueryData<SkuDetail>(["sku", skuId], (current) => {
        if (!current) return current;

        if (parsed.type === "run") {
          const { status, verdict, message } = parsed.data;
          return {
            ...current,
            verdict: verdict ?? current.verdict,
            isRerunning: status === "QUEUED" || status === "RUNNING",
            rerunReason: message ?? current.rerunReason,
            activeRunId: parsed.runId,
          };
        }

        const stages = upsertStage(current.stages, parsed.stageResult);
        return {
          ...current,
          stages,
          isRerunning: true,
          activeRunId: runId,
        };
      });
    };

    const connect = () => {
      if (closed) return;

      const url = buildUrl(runId, skuId, lastEventIdRef.current);
      source = config.features.useMock
        ? new MockRunEventSource(url)
        : new EventSource(url, { withCredentials: true });

      const onNamedEvent = (event: Event) => {
        const message = event as MessageEvent<string>;
        if (message.lastEventId) {
          lastEventIdRef.current = message.lastEventId;
        }
        const parsed = parseRunSseData(message.type || "message", message.data);
        if (parsed) applyEvent(parsed);
      };

      source.addEventListener("stage", onNamedEvent);
      source.addEventListener("run", onNamedEvent);
      source.addEventListener("heartbeat", onNamedEvent);

      source.onerror = () => {
        source?.close();
        source = null;
        if (closed) return;
        reconnectTimer = setTimeout(connect, 1500);
      };
    };

    connect();

    return () => {
      closed = true;
      if (reconnectTimer) clearTimeout(reconnectTimer);
      source?.close();
    };
  }, [enabled, queryClient, runId, skuId]);
}

function buildUrl(runId: string, skuId: string, lastEventId: string | null) {
  const base = runEventsUrl(runId);
  const params = new URLSearchParams({ skuId });
  if (lastEventId) {
    params.set("lastEventId", lastEventId);
  }
  return `${base}?${params.toString()}`;
}

function upsertStage(stages: StageResult[], next: StageResult): StageResult[] {
  const index = stages.findIndex((stage) => stage.stage === next.stage);
  if (index === -1) {
    return [...stages, next];
  }
  const copy = stages.slice();
  copy[index] = next;
  return copy;
}

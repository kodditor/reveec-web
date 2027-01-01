import type { StageResult } from "@/lib/api/schemas";
import { getMockSkuDetail } from "@/lib/mock/data";
import type { RunSseEvent } from "@/lib/sse/runEvents";

type Listener = (event: MessageEvent<string>) => void;

/**
 * Minimal EventSource-compatible mock that replays stage results for demos.
 * Supports Last-Event-ID by skipping already-sent stage indexes.
 */
export class MockRunEventSource {
  static readonly CONNECTING = 0;
  static readonly OPEN = 1;
  static readonly CLOSED = 2;

  readonly url: string;
  readyState = MockRunEventSource.CONNECTING;
  onopen: ((ev: Event) => void) | null = null;
  onmessage: Listener | null = null;
  onerror: ((ev: Event) => void) | null = null;

  private listeners = new Map<string, Set<Listener>>();
  private timers: ReturnType<typeof setTimeout>[] = [];
  private closed = false;

  constructor(url: string) {
    this.url = url;
    queueMicrotask(() => this.start());
  }

  addEventListener(type: string, listener: EventListenerOrEventListenerObject) {
    const fn = listener as Listener;
    const set = this.listeners.get(type) ?? new Set();
    set.add(fn);
    this.listeners.set(type, set);
  }

  removeEventListener(type: string, listener: EventListenerOrEventListenerObject) {
    this.listeners.get(type)?.delete(listener as Listener);
  }

  close() {
    this.closed = true;
    this.readyState = MockRunEventSource.CLOSED;
    for (const timer of this.timers) clearTimeout(timer);
    this.timers = [];
  }

  private start() {
    if (this.closed) return;
    this.readyState = MockRunEventSource.OPEN;
    this.onopen?.(new Event("open"));

    const skuId = new URL(this.url, "http://local.mock").searchParams.get("skuId") ?? "sku_8537_01";
    const lastId = Number(
      new URL(this.url, "http://local.mock").searchParams.get("lastEventId") ?? "0",
    );
    const detail = getMockSkuDetail(skuId);
    const stages = detail.stages;

    this.emit(
      "run",
      {
        type: "run",
        runId: "run_mock_001",
        skuId,
        status: "RUNNING",
        verdict: "RUNNING",
        reason: "Mock SSE replay",
      },
      0,
    );

    stages.forEach((stageResult, index) => {
      const eventId = index + 1;
      if (eventId <= lastId) return;
      this.schedule(450 * eventId, () => {
        this.emit(
          "stage",
          {
            type: "stage",
            runId: "run_mock_001",
            skuId,
            stageResult: animateStage(stageResult, eventId),
          },
          eventId,
        );
      });
    });

    this.schedule(450 * (stages.length + 1), () => {
      this.emit(
        "run",
        {
          type: "run",
          runId: "run_mock_001",
          skuId,
          status: "COMPLETED",
          verdict: detail.verdict,
          reason: null,
        },
        stages.length + 1,
      );
    });

    this.schedule(2000, () => {
      this.emit("heartbeat", { type: "heartbeat", ts: new Date().toISOString() }, -1);
    });
  }

  private schedule(ms: number, fn: () => void) {
    this.timers.push(setTimeout(fn, ms));
  }

  private emit(type: string, payload: RunSseEvent, id: number) {
    if (this.closed) return;
    const data = JSON.stringify(payload);
    const event = new MessageEvent(type, {
      data,
      lastEventId: id >= 0 ? String(id) : "",
    });
    this.onmessage?.(event);
    for (const listener of this.listeners.get(type) ?? []) {
      listener(event);
    }
  }
}

function animateStage(stage: StageResult, eventId: number): StageResult {
  return {
    ...stage,
    computedAt: new Date().toISOString(),
    durationMs: stage.durationMs + eventId,
  };
}

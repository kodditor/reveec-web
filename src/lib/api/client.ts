import config from "@/config";
import {
  DossierSchema,
  MeSchema,
  SkuDetailSchema,
  WorkspaceHomeSchema,
  type Dossier,
  type MeResponse,
  type SkuDetail,
  type WorkspaceHome,
} from "@/lib/api/schemas";
import { getMockSkuDetail, mockDossier, mockMe, mockWorkspace } from "@/lib/mock/data";

function apiUrl(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${config.api.basePath}${normalized}`;
}

async function getJson<T>(path: string, parse: (data: unknown) => T): Promise<T> {
  const response = await fetch(apiUrl(path), {
    headers: { Accept: "application/json" },
    credentials: "include",
  });

  if (!response.ok) {
    throw new Error(`API ${path} failed: ${response.status} ${response.statusText}`);
  }

  return parse(await response.json());
}

/** Active user + org + workspace (lazy-provisioned). Call after onboarding org activation. */
export async function fetchMe(): Promise<MeResponse> {
  if (config.features.useMock) {
    await delay(120);
    return mockMe;
  }

  return getJson("/me", (data) => MeSchema.parse(data));
}

export async function fetchWorkspaceHome(): Promise<WorkspaceHome> {
  if (config.features.useMock) {
    await delay(180);
    return mockWorkspace;
  }

  return getJson("/workspace", (data) => WorkspaceHomeSchema.parse(data));
}

export async function fetchSkuDetail(skuId: string): Promise<SkuDetail> {
  if (config.features.useMock) {
    await delay(220);
    return getMockSkuDetail(skuId);
  }

  return getJson(`/skus/${encodeURIComponent(skuId)}`, (data) => SkuDetailSchema.parse(data));
}

export async function fetchDossier(skuId: string): Promise<Dossier> {
  if (config.features.useMock) {
    await delay(160);
    return { ...mockDossier, skuId };
  }

  return getJson(`/skus/${encodeURIComponent(skuId)}/dossier`, (data) => DossierSchema.parse(data));
}

/** Placeholder upload seam — wire to multipart uploads when core is ready. */
export async function uploadIntake(_form: FormData): Promise<{ jobId: string; runId: string }> {
  if (config.features.useMock) {
    await delay(400);
    return { jobId: "mock_job_001", runId: "run_mock_001" };
  }

  const response = await fetch(apiUrl("/uploads"), {
    method: "POST",
    body: _form,
    credentials: "include",
  });

  if (!response.ok) {
    throw new Error(`Upload failed: ${response.status}`);
  }

  return (await response.json()) as { jobId: string; runId: string };
}

export function runEventsUrl(runId: string): string {
  return apiUrl(`/runs/${encodeURIComponent(runId)}/events`);
}

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

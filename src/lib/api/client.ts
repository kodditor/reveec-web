import {
  DossierSchema,
  SkuDetailSchema,
  WorkspaceHomeSchema,
  type Dossier,
  type SkuDetail,
  type WorkspaceHome,
} from "@/lib/api/schemas";
import { getMockSkuDetail, mockDossier, mockWorkspace } from "@/lib/mock/data";

const isMockMode = () => import.meta.env.VITE_USE_MOCK !== "false";

async function getJson<T>(path: string, parse: (data: unknown) => T): Promise<T> {
  const response = await fetch(path, {
    headers: { Accept: "application/json" },
  });

  if (!response.ok) {
    throw new Error(`API ${path} failed: ${response.status} ${response.statusText}`);
  }

  return parse(await response.json());
}

export async function fetchWorkspaceHome(): Promise<WorkspaceHome> {
  if (isMockMode()) {
    await delay(180);
    return mockWorkspace;
  }

  return getJson("/api/workspace", (data) => WorkspaceHomeSchema.parse(data));
}

export async function fetchSkuDetail(skuId: string): Promise<SkuDetail> {
  if (isMockMode()) {
    await delay(220);
    return getMockSkuDetail(skuId);
  }

  return getJson(`/api/skus/${encodeURIComponent(skuId)}`, (data) => SkuDetailSchema.parse(data));
}

export async function fetchDossier(skuId: string): Promise<Dossier> {
  if (isMockMode()) {
    await delay(160);
    return { ...mockDossier, skuId };
  }

  return getJson(`/api/skus/${encodeURIComponent(skuId)}/dossier`, (data) =>
    DossierSchema.parse(data),
  );
}

/** Placeholder upload seam — wire to multipart /api/uploads when core is ready. */
export async function uploadIntake(_form: FormData): Promise<{ jobId: string }> {
  if (isMockMode()) {
    await delay(400);
    return { jobId: "mock_job_001" };
  }

  const response = await fetch("/api/uploads", {
    method: "POST",
    body: _form,
  });

  if (!response.ok) {
    throw new Error(`Upload failed: ${response.status}`);
  }

  return (await response.json()) as { jobId: string };
}

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

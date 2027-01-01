import { useQuery } from "@tanstack/react-query";
import { Link, createFileRoute } from "@tanstack/react-router";
import { BomTable } from "@/components/BomTable";
import { StageTimeline } from "@/components/StageTimeline";
import { StatusBadge } from "@/components/StatusBadge";
import { CitationChip } from "@/components/ui/CitationChip";
import { fetchSkuDetail } from "@/lib/api/client";
import { useRunEvents } from "@/lib/sse/useRunEvents";

export const Route = createFileRoute("/app/skus/$skuId")({
  component: SkuDetailPage,
});

function SkuDetailPage() {
  const { skuId } = Route.useParams();
  const { data, isLoading, error } = useQuery({
    queryKey: ["sku", skuId],
    queryFn: () => fetchSkuDetail(skuId),
  });

  useRunEvents({
    runId: data?.activeRunId,
    skuId,
    enabled: Boolean(data?.activeRunId),
  });

  if (isLoading) {
    return <p className="text-stone-600">Loading SKU…</p>;
  }

  if (error || !data) {
    return (
      <p className="text-rose-800">
        Could not load SKU. {error instanceof Error ? error.message : null}
      </p>
    );
  }

  return (
    <div className="space-y-8">
      <header className="space-y-3">
        <Link to="/app" className="text-sm text-stone-500 no-underline hover:text-stone-800">
          ← Workspace
        </Link>
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2">
            <p className="text-sm text-stone-500">{data.clientName}</p>
            <h1 className="font-display text-4xl tracking-tight">{data.skuCode}</h1>
            <p className="max-w-2xl text-stone-600">{data.description}</p>
          </div>
          <div className="space-y-2 text-right">
            <StatusBadge kind="verdict" value={data.verdict} />
            <div className="flex flex-col items-end gap-1 text-small text-muted">
              <span className="font-mono tabular">HS {data.finishedHs}</span>
              {data.ruleId ? (
                <CitationChip
                  label={data.ruleId}
                  detail="Rule id from the qualification run. Open the stage audit notes for the GN 11 citation."
                />
              ) : null}
            </div>
          </div>
        </div>
        <div className="flex flex-wrap gap-4 text-sm text-stone-700">
          <span>
            TV {data.valuation.tv.toLocaleString(undefined, { style: "currency", currency: "USD" })}
          </span>
          <span>
            NC{" "}
            {data.valuation.nc == null
              ? "—"
              : data.valuation.nc.toLocaleString(undefined, {
                  style: "currency",
                  currency: "USD",
                })}
          </span>
          {data.rvcTvActual != null ? (
            <span className="inline-flex items-center gap-2">
              <span className="font-mono tabular">RVC TV {data.rvcTvActual.toFixed(1)}%</span>
              <CitationChip
                label="RVC TV"
                detail="Transaction-value Regional Value Content from the RVC engine stage. See that stage's audit notes for the formula."
              />
            </span>
          ) : null}
          {data.rvcTvPotential != null ? (
            <span>Potential RVC TV {data.rvcTvPotential.toFixed(1)}%</span>
          ) : null}
          <Link
            to="/app/skus/$skuId/dossier"
            params={{ skuId: data.id }}
            className="font-medium text-[#0f2a2e] underline-offset-2 hover:underline"
          >
            View dossier
          </Link>
        </div>
      </header>

      <section className="space-y-3">
        <h2 className="font-display text-xl">Bill of materials</h2>
        <BomTable lines={data.bomLines} />
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-xl">Documents</h2>
        <ul className="divide-y divide-stone-200 rounded-lg border border-stone-300/80 bg-white/70">
          {data.documents.map((doc) => (
            <li
              key={doc.id}
              className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-sm"
            >
              <div>
                <div className="font-medium">{doc.filename}</div>
                <div className="text-xs text-stone-500">
                  {doc.kind} · {doc.status}
                  {doc.sha256 ? ` · ${doc.sha256}` : ""}
                </div>
              </div>
              <time className="text-xs text-stone-500">
                {new Date(doc.uploadedAt).toLocaleString()}
              </time>
            </li>
          ))}
        </ul>
      </section>

      <StageTimeline
        stages={data.stages}
        isRerunning={data.isRerunning}
        rerunReason={data.rerunReason}
      />
    </div>
  );
}

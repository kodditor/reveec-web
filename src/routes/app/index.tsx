import { useQuery } from "@tanstack/react-query";
import { Link, createFileRoute } from "@tanstack/react-router";
import { StatusBadge } from "@/components/StatusBadge";
import { fetchMe, fetchWorkspaceHome } from "@/lib/api/client";
import { formatDate } from "@/lib/date";

export const Route = createFileRoute("/app/")({
  component: WorkspaceHomePage,
});

function WorkspaceHomePage() {
  const meQuery = useQuery({
    queryKey: ["me"],
    queryFn: fetchMe,
  });
  const { data, isLoading, error } = useQuery({
    queryKey: ["workspace"],
    queryFn: fetchWorkspaceHome,
  });

  if (isLoading || meQuery.isLoading) {
    return <p className="text-stone-600">Loading workspace…</p>;
  }

  if (error || !data) {
    return (
      <p className="text-rose-800">
        Could not load workspace. {error instanceof Error ? error.message : null}
      </p>
    );
  }

  const firmName = meQuery.data?.workspace.firmName ?? data.firmName;
  const firstName = meQuery.data?.user.firstName;

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <p className="text-caption tracking-[0.16em] text-muted uppercase">Broker workspace</p>
        <h1 className="font-display text-h1 tracking-tight text-ink">{firmName}</h1>
        <p className="max-w-2xl text-muted">
          {firstName ? `Welcome back, ${firstName}. ` : null}
          Client SKUs with live qualification status. Open a SKU to inspect BOM lines, supplier
          documents, and the stage-by-stage pipeline result.
        </p>
      </header>

      <div className="overflow-hidden rounded-md border border-hairline bg-surface">
        <table className="min-w-full text-left text-small">
          <thead className="border-b border-hairline bg-subtle text-caption tracking-wide text-muted uppercase">
            <tr>
              <th className="px-4 py-3 font-medium">SKU</th>
              <th className="px-4 py-3 font-medium">Client</th>
              <th className="px-4 py-3 font-medium">Finished HS</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Flags</th>
              <th className="px-4 py-3 font-medium">Updated</th>
            </tr>
          </thead>
          <tbody>
            {data.skus.map((sku) => (
              <tr key={sku.id} className="border-b border-hairline last:border-0">
                <td className="px-4 py-3">
                  <Link
                    to="/app/skus/$skuId"
                    params={{ skuId: sku.id }}
                    className="font-medium text-primary underline-offset-2 hover:underline"
                  >
                    {sku.skuCode}
                  </Link>
                  <div className="text-caption text-muted">{sku.description}</div>
                </td>
                <td className="px-4 py-3">{sku.clientName}</td>
                <td className="px-4 py-3 font-mono tabular text-caption">{sku.finishedHs}</td>
                <td className="px-4 py-3">
                  <StatusBadge kind="verdict" value={sku.verdict} />
                </td>
                <td className="px-4 py-3">{sku.flagCount}</td>
                <td className="px-4 py-3 text-muted">{formatDate(sku.updatedAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

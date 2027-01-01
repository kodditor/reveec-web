import { useQuery } from "@tanstack/react-query";
import { Link, createFileRoute } from "@tanstack/react-router";
import { StatusBadge } from "@/components/StatusBadge";
import { fetchWorkspaceHome } from "@/lib/api/client";
import { requireActiveOrg } from "@/lib/auth/guards";

export const Route = createFileRoute("/")({
  beforeLoad: ({ context }) => {
    requireActiveOrg(context.auth);
  },
  component: WorkspaceHomePage,
});

function WorkspaceHomePage() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["workspace"],
    queryFn: fetchWorkspaceHome,
  });

  if (isLoading) {
    return <p className="text-stone-600">Loading workspace…</p>;
  }

  if (error || !data) {
    return (
      <p className="text-rose-800">
        Could not load workspace. {error instanceof Error ? error.message : null}
      </p>
    );
  }

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <p className="text-sm tracking-[0.16em] text-stone-500 uppercase">Broker workspace</p>
        <h1 className="font-display text-4xl tracking-tight text-stone-900">{data.firmName}</h1>
        <p className="max-w-2xl text-stone-600">
          Client SKUs with live qualification status. Open a SKU to inspect BOM lines, supplier
          documents, and the stage-by-stage pipeline result.
        </p>
      </header>

      <div className="overflow-hidden rounded-lg border border-stone-300/80 bg-white/70">
        <table className="min-w-full text-left text-sm">
          <thead className="border-b border-stone-200 bg-stone-50/80 text-xs tracking-wide text-stone-500 uppercase">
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
              <tr key={sku.id} className="border-b border-stone-100 last:border-0">
                <td className="px-4 py-3">
                  <Link
                    to="/skus/$skuId"
                    params={{ skuId: sku.id }}
                    className="font-medium text-[#0f2a2e] underline-offset-2 hover:underline"
                  >
                    {sku.skuCode}
                  </Link>
                  <div className="text-xs text-stone-500">{sku.description}</div>
                </td>
                <td className="px-4 py-3">{sku.clientName}</td>
                <td className="px-4 py-3 font-mono text-xs">{sku.finishedHs}</td>
                <td className="px-4 py-3">
                  <StatusBadge kind="verdict" value={sku.verdict} />
                </td>
                <td className="px-4 py-3">{sku.flagCount}</td>
                <td className="px-4 py-3 text-stone-500">
                  {new Date(sku.updatedAt).toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

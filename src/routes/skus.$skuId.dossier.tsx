import { useQuery } from "@tanstack/react-query";
import { Link, createFileRoute } from "@tanstack/react-router";
import { StatusBadge } from "@/components/StatusBadge";
import { fetchDossier } from "@/lib/api/client";
import { requireActiveOrg } from "@/lib/auth/guards";

export const Route = createFileRoute("/skus/$skuId/dossier")({
  beforeLoad: ({ context }) => {
    requireActiveOrg(context.auth);
  },
  component: DossierPage,
});

function DossierPage() {
  const { skuId } = Route.useParams();
  const { data, isLoading, error } = useQuery({
    queryKey: ["dossier", skuId],
    queryFn: () => fetchDossier(skuId),
  });

  if (isLoading) {
    return <p className="text-stone-600">Loading dossier…</p>;
  }

  if (error || !data) {
    return (
      <p className="text-rose-800">
        Could not load dossier. {error instanceof Error ? error.message : null}
      </p>
    );
  }

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <Link
          to="/skus/$skuId"
          params={{ skuId }}
          className="text-sm text-stone-500 no-underline hover:text-stone-800"
        >
          ← SKU detail
        </Link>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="font-display text-4xl tracking-tight">Qualification dossier</h1>
          <StatusBadge kind="verdict" value={data.verdict} />
        </div>
        <p className="text-stone-600">
          Version {data.version}. Includes audit-ready notes plus the 9 certification data elements
          of 19 CFR § 182.12.
        </p>
      </header>

      <div className="flex flex-wrap gap-3">
        <a
          href={data.downloadUrl}
          className="rounded-md bg-[#0f2a2e] px-4 py-2 text-sm font-medium text-[#f4efe4] no-underline"
        >
          Download PDF (mock)
        </a>
        {data.excelDownloadUrl ? (
          <a
            href={data.excelDownloadUrl}
            className="rounded-md border border-stone-400 bg-white/70 px-4 py-2 text-sm font-medium no-underline"
          >
            Download Excel (mock)
          </a>
        ) : null}
      </div>

      <section className="overflow-hidden rounded-lg border border-stone-300/80 bg-white/75">
        <h2 className="border-b border-stone-200 px-4 py-3 font-display text-xl">
          19 CFR § 182.12 elements
        </h2>
        <ol className="divide-y divide-stone-100">
          {data.certificationElements.map((item) => (
            <li key={item.element} className="grid gap-1 px-4 py-3 sm:grid-cols-[3rem_1fr]">
              <span className="font-mono text-xs text-stone-400">{item.element}</span>
              <div>
                <div className="text-sm font-medium text-stone-900">{item.label}</div>
                <div className="text-sm text-stone-600">{item.value}</div>
              </div>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}

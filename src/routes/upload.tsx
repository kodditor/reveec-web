import { useMutation } from "@tanstack/react-query";
import { Link, createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { uploadIntake } from "@/lib/api/client";
import { requireActiveOrg } from "@/lib/auth/guards";

export const Route = createFileRoute("/upload")({
  beforeLoad: ({ context }) => {
    requireActiveOrg(context.auth);
  },
  component: UploadPage,
});

function UploadPage() {
  const [jobId, setJobId] = useState<string | null>(null);
  const [runId, setRunId] = useState<string | null>(null);
  const mutation = useMutation({
    mutationFn: uploadIntake,
    onSuccess: (result) => {
      setJobId(result.jobId);
      setRunId(result.runId);
    },
  });

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    mutation.mutate(form);
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <header className="space-y-2">
        <p className="text-sm tracking-[0.16em] text-stone-500 uppercase">Intake</p>
        <h1 className="font-display text-4xl tracking-tight">Upload BOM + supplier PDFs</h1>
        <p className="text-stone-600">
          Placeholder upload flow. In production this posts multipart files under{" "}
          <code className="rounded bg-stone-200/70 px-1">/api/v1/…</code>, receives a run id, and
          opens the SKU pipeline view as SSE stage events arrive.
        </p>
      </header>

      <form
        onSubmit={onSubmit}
        className="space-y-4 rounded-lg border border-stone-300/80 bg-white/75 p-5"
      >
        <label className="block space-y-1 text-sm">
          <span className="font-medium">Client / importer name</span>
          <input
            name="clientName"
            required
            className="w-full rounded-md border border-stone-300 bg-white px-3 py-2"
            placeholder="Monterrey Drive Systems SA"
          />
        </label>
        <label className="block space-y-1 text-sm">
          <span className="font-medium">SKU code</span>
          <input
            name="skuCode"
            required
            className="w-full rounded-md border border-stone-300 bg-white px-3 py-2"
            placeholder="PNL-400V-MX"
          />
        </label>
        <label className="block space-y-1 text-sm">
          <span className="font-medium">BOM spreadsheet</span>
          <input
            name="bom"
            type="file"
            accept=".csv,.xlsx,.xls"
            required
            className="block w-full text-sm"
          />
        </label>
        <label className="block space-y-1 text-sm">
          <span className="font-medium">Supplier PDFs</span>
          <input
            name="documents"
            type="file"
            accept="application/pdf"
            multiple
            className="block w-full text-sm"
          />
        </label>
        <button
          type="submit"
          disabled={mutation.isPending}
          className="rounded-md bg-[#0f2a2e] px-4 py-2 text-sm font-medium text-[#f4efe4] disabled:opacity-60"
        >
          {mutation.isPending ? "Uploading…" : "Start qualification (mock)"}
        </button>
      </form>

      {jobId ? (
        <div className="rounded-md border border-emerald-300 bg-emerald-50 px-4 py-3 text-sm text-emerald-950">
          Accepted job <code>{jobId}</code>
          {runId ? (
            <>
              {" "}
              / run <code>{runId}</code>
            </>
          ) : null}
          .{" "}
          <Link
            to="/skus/$skuId"
            params={{ skuId: "sku_8537_01" }}
            className="font-medium underline"
          >
            Open sample SKU detail
          </Link>
        </div>
      ) : null}
    </div>
  );
}

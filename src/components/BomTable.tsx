import type { BomLine } from "@/lib/api/schemas";

export function BomTable({ lines }: { lines: BomLine[] }) {
  return (
    <div className="overflow-x-auto rounded-md border border-hairline bg-surface">
      <table className="min-w-full text-left text-small">
        <thead className="border-b border-hairline bg-subtle text-caption tracking-wide text-muted uppercase">
          <tr>
            <th className="px-3 py-2 font-medium">Line</th>
            <th className="px-3 py-2 font-medium">Part</th>
            <th className="px-3 py-2 font-medium">HS</th>
            <th className="px-3 py-2 font-medium">Origin</th>
            <th className="px-3 py-2 font-medium">Cert</th>
            <th className="px-3 py-2 font-medium">Treatment</th>
            <th className="px-3 py-2 text-right font-medium">Unit $</th>
          </tr>
        </thead>
        <tbody>
          {lines.map((line) => (
            <tr key={line.lineId} className="border-b border-hairline align-top last:border-0">
              <td className="px-3 py-2 font-mono tabular text-caption text-muted">{line.lineId}</td>
              <td className="px-3 py-2">
                <div className="font-medium text-ink">{line.description}</div>
                <div className="text-caption text-muted">
                  {line.partNumber} · {line.supplierName}
                </div>
                {line.notes ? (
                  <div className="mt-1 text-caption text-status-flagged-text">{line.notes}</div>
                ) : null}
              </td>
              <td className="px-3 py-2 font-mono tabular text-caption">{line.hsCode}</td>
              <td className="px-3 py-2">{line.originClaim}</td>
              <td className="px-3 py-2">{line.hasValidCert ? "Valid" : "Missing"}</td>
              <td className="px-3 py-2 text-xs">{line.treatedAs.replaceAll("_", " ")}</td>
              <td className="px-3 py-2 text-right font-mono">
                {line.unitCost.toLocaleString(undefined, {
                  style: "currency",
                  currency: "USD",
                })}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

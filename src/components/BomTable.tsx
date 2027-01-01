import type { BomLine } from "@/lib/api/schemas";

export function BomTable({ lines }: { lines: BomLine[] }) {
  return (
    <div className="overflow-x-auto rounded-lg border border-stone-300/80 bg-white/70">
      <table className="min-w-full text-left text-sm">
        <thead className="border-b border-stone-200 bg-stone-50/80 text-xs tracking-wide text-stone-500 uppercase">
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
            <tr key={line.lineId} className="border-b border-stone-100 align-top last:border-0">
              <td className="px-3 py-2 font-mono text-xs text-stone-500">{line.lineId}</td>
              <td className="px-3 py-2">
                <div className="font-medium text-stone-900">{line.description}</div>
                <div className="text-xs text-stone-500">
                  {line.partNumber} · {line.supplierName}
                </div>
                {line.notes ? (
                  <div className="mt-1 text-xs text-amber-800">{line.notes}</div>
                ) : null}
              </td>
              <td className="px-3 py-2 font-mono text-xs">{line.hsCode}</td>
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

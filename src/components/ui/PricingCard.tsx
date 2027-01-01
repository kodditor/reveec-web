import type { ReactNode } from "react";
import { Card } from "@/components/ui/Card";

export function PricingCard({
  name,
  price,
  detail,
  action,
}: {
  name: string;
  price: string;
  detail: string;
  action?: ReactNode;
}) {
  return (
    <Card hover className="max-w-md">
      <h3 className="font-display text-h3 text-ink">{name}</h3>
      <p className="mt-2 font-mono tabular text-h2 text-ink">{price}</p>
      <p className="mt-3 text-small text-muted">{detail}</p>
      {action ? <div className="mt-5">{action}</div> : null}
    </Card>
  );
}

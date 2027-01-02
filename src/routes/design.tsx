import { createFileRoute } from "@tanstack/react-router";
import {
  BorderCrossing,
  DocumentsBom,
  DossierSeal,
  StageStack,
} from "@/components/illustrations/iso";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { CitationChip } from "@/components/ui/CitationChip";
import { Field, Input, Textarea } from "@/components/ui/Field";
import { FlagCard } from "@/components/ui/FlagCard";
import { Container, Section } from "@/components/ui/Layout";
import { PricingCard } from "@/components/ui/PricingCard";
import { StageTimeline } from "@/components/ui/StageTimeline";
import { StatusBadge } from "@/components/ui/StatusBadge";

export const Route = createFileRoute("/design")({
  component: DesignPage,
});

const swatches = [
  ["paper", "bg-paper"],
  ["surface", "bg-surface"],
  ["subtle", "bg-subtle"],
  ["ink", "bg-ink"],
  ["muted", "bg-muted"],
  ["primary", "bg-primary"],
  ["primary-tint", "bg-primary-tint"],
  ["status-pass", "bg-status-pass"],
  ["status-flagged", "bg-status-flagged"],
  ["status-blocked", "bg-status-blocked"],
  ["status-skipped", "bg-status-skipped"],
] as const;

function DesignPage() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <Container className="py-10">
        <p className="text-caption tracking-wide text-muted uppercase">Internal · unlinked</p>
        <h1 className="mt-2 font-display text-h1">Reveec design system</h1>
        <p className="mt-2 max-w-2xl text-muted">
          Tokens, type, and components. See <code>DESIGN.md</code> for usage.
        </p>
      </Container>

      <Section className="border-t border-hairline py-10">
        <Container>
          <h2 className="font-display text-h2">Isometric illustrations</h2>
          <p className="mt-2 max-w-2xl text-muted">
            Hand-authored 30° iso scenes for onboarding. See <code>DESIGN.md</code>.
          </p>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {(
              [
                ["Stage stack", StageStack],
                ["Border crossing", BorderCrossing],
                ["Documents / BOM", DocumentsBom],
                ["Dossier seal", DossierSeal],
              ] as const
            ).map(([label, Scene]) => (
              <li key={label} className="rounded-md border border-hairline bg-surface p-4">
                <div className="h-40 rounded-md bg-gradient-to-br from-subtle to-primary-tint/40 p-2">
                  <Scene />
                </div>
                <p className="mt-2 text-small text-muted">{label}</p>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section className="border-t border-hairline py-10">
        <Container>
          <h2 className="font-display text-h2">Color</h2>
          <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {swatches.map(([name, cls]) => (
              <li key={name} className="rounded-md border border-hairline bg-surface p-3">
                <div className={`h-12 rounded-sm border border-hairline ${cls}`} />
                <p className="mt-2 font-mono text-caption">{name}</p>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section className="border-t border-hairline py-10">
        <Container className="space-y-3">
          <h2 className="font-display text-h2">Type</h2>
          <p className="font-display text-display">Display headline</p>
          <p className="font-display text-h1">Heading 1</p>
          <p className="font-display text-h2">Heading 2</p>
          <p className="text-h3 font-medium">Heading 3</p>
          <p className="text-body">Body — Geist for UI and reading.</p>
          <p className="text-small text-muted">Small muted supporting text.</p>
          <p className="text-caption text-muted">Caption</p>
          <p className="font-mono tabular text-mono">HS 8537.10.91 · 62.4% · $399</p>
        </Container>
      </Section>

      <Section className="border-t border-hairline py-10">
        <Container className="space-y-6">
          <h2 className="font-display text-h2">Components</h2>
          <div className="flex flex-wrap gap-3">
            <Button>Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="link">Link</Button>
          </div>
          <div className="flex flex-wrap gap-2">
            <StatusBadge kind="stage" value="PASS" />
            <StatusBadge kind="stage" value="FLAGGED" />
            <StatusBadge kind="stage" value="BLOCKED" />
            <StatusBadge kind="stage" value="SKIPPED" />
            <StatusBadge kind="verdict" value="FAIL" />
            <StatusBadge kind="verdict" value="BROKER_VERIFICATION_REQUIRED" />
            <Badge tone="primary">Running</Badge>
          </div>
          <CitationChip
            label="19 CFR §182.12"
            detail="Nine certification data elements. Click again to collapse."
          />
          <Card hover>Card with a hairline border. Hover adds the single soft shadow.</Card>
          <FlagCard
            title="Missing HS on line 4"
            note="Line 4 has no HS code. Add the classification and we'll re-run just this step."
            citationLabel="GN 11"
            citationDetail="Example citation for the design gallery."
          />
          <StageTimeline
            compact
            stages={[
              { id: "a", name: "RuleResolver", status: "PASS", durationMs: 40 },
              { id: "b", name: "RvcEngine", status: "RUNNING" },
              { id: "c", name: "DossierAssembler", status: "SKIPPED" },
            ]}
          />
          <PricingCard
            name="Broker workspace"
            price="$399 / month"
            detail="Usage allowances apply."
          />
          <form className="max-w-md space-y-4">
            <Field id="demo-name" label="Name">
              <Input id="demo-name" />
            </Field>
            <Field id="demo-note" label="Note">
              <Textarea id="demo-note" />
            </Field>
          </form>
        </Container>
      </Section>
    </div>
  );
}

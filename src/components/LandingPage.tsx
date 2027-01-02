import { Link } from "@tanstack/react-router";
import { landingCopy } from "@/content/landing";
import { LandingIsoVignette } from "@/components/onboarding/OnboardingShell";
import { CitationChip } from "@/components/ui/CitationChip";
import { FlagCard } from "@/components/ui/FlagCard";
import { Container, Section } from "@/components/ui/Layout";
import { PricingCard } from "@/components/ui/PricingCard";
import { StageTimeline } from "@/components/ui/StageTimeline";
import { buttonClass } from "@/components/ui/Button";

/** Styled landing. Words come only from `@/content/landing`. */
export function LandingPage() {
  const c = landingCopy;

  return (
    <div className="min-h-screen bg-paper text-ink">
      <header className="border-b border-hairline bg-surface">
        <Container className="flex flex-col gap-4 py-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-display text-h3 text-ink">
            <strong className="font-medium">{c.header.brand}</strong>
          </p>
          <nav aria-label="Primary">
            <ul className="flex flex-wrap items-center gap-x-4 gap-y-2 text-small">
              <li>
                <a
                  className="text-muted no-underline hover:text-ink"
                  href={c.header.nav.howItWorks.href}
                >
                  {c.header.nav.howItWorks.label}
                </a>
              </li>
              <li>
                <a
                  className="text-muted no-underline hover:text-ink"
                  href={c.header.nav.pricing.href}
                >
                  {c.header.nav.pricing.label}
                </a>
              </li>
              <li>
                <a className="text-muted no-underline hover:text-ink" href={c.header.nav.faq.href}>
                  {c.header.nav.faq.label}
                </a>
              </li>
              <li>
                <Link
                  className={buttonClass({ variant: "ghost", size: "sm" })}
                  to={c.header.nav.signIn.to}
                >
                  {c.header.nav.signIn.label}
                </Link>
              </li>
              <li>
                <Link
                  className={buttonClass({ variant: "primary", size: "sm" })}
                  to={c.header.nav.freeDossier.to}
                >
                  {c.header.nav.freeDossier.label}
                </Link>
              </li>
            </ul>
          </nav>
        </Container>
      </header>

      <main>
        <Section aria-labelledby="hero-heading" className="pt-12 sm:pt-20">
          <Container>
            <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
              <div className="max-w-3xl">
                <h1 id="hero-heading" className="font-display text-display text-ink">
                  {c.hero.headline}
                </h1>
                <p className="mt-5 text-body text-muted">{c.hero.subhead}</p>
                <p className="mt-8 flex flex-wrap items-center gap-3">
                  <Link
                    className={buttonClass({ variant: "primary", size: "lg" })}
                    to={c.hero.primaryCta.to}
                  >
                    {c.hero.primaryCta.label}
                  </Link>
                  <Link
                    className={buttonClass({ variant: "secondary", size: "lg" })}
                    to={c.hero.secondaryCta.to}
                  >
                    {c.hero.secondaryCta.label}
                  </Link>
                </p>
              </div>
              <LandingIsoVignette className="hidden sm:block" />
            </div>
          </Container>
        </Section>

        <Section
          id={c.problem.id}
          aria-labelledby="problem-heading"
          className="border-t border-hairline"
        >
          <Container className="max-w-3xl">
            <h2 id="problem-heading" className="font-display text-h2">
              {c.problem.title}
            </h2>
            <div className="mt-5 space-y-4 text-body text-muted">
              {c.problem.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 48)}>{paragraph}</p>
              ))}
            </div>
          </Container>
        </Section>

        <Section id={c.howItWorks.id} aria-labelledby="how-heading" className="bg-subtle">
          <Container>
            <h2 id="how-heading" className="font-display text-h2">
              {c.howItWorks.title}
            </h2>
            <p className="mt-3 max-w-2xl text-muted">{c.howItWorks.intro}</p>
            <ol className="mt-8 grid gap-4 md:grid-cols-2">
              {c.howItWorks.steps.map((step, index) => (
                <li key={step.title} className="rounded-md border border-hairline bg-surface p-5">
                  <p className="font-mono tabular text-caption text-muted">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-2 text-h3 font-medium">{step.title}</h3>
                  <p className="mt-2 text-small text-muted">{step.body}</p>
                </li>
              ))}
            </ol>
          </Container>
        </Section>

        <Section id={c.dossier.id} aria-labelledby="dossier-heading">
          <Container className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
            <div>
              <h2 id="dossier-heading" className="font-display text-h2">
                {c.dossier.title}
              </h2>
              <p className="mt-3 text-muted">{c.dossier.intro}</p>
              <ul className="mt-6 space-y-3 text-small text-ink">
                {c.dossier.items.map((item) => (
                  <li key={item} className="border-l-2 border-primary/30 pl-3">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <aside
              aria-label="Illustrative dossier preview"
              className="rounded-md border border-hairline bg-surface p-5"
            >
              <p className="text-caption font-medium tracking-wide text-muted uppercase">
                Illustrative example — not a live qualification
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="font-mono tabular text-small">HS 8537.10.91</span>
                <CitationChip
                  label="GN 11 · 8537"
                  detail="Example citation only. The live dossier quotes the HTSUS General Note 11 rule that applies to the finished good."
                />
                <CitationChip
                  label="RVC TV 62.4%"
                  detail="Example Regional Value Content figure. A real run shows the transaction-value or net-cost calculation and the evidence used."
                />
              </div>
              <div className="mt-5">
                <StageTimeline
                  compact
                  stages={[
                    { id: "rule", name: "RuleResolver", status: "PASS", durationMs: 42 },
                    { id: "shift", name: "TariffShiftEngine", status: "PASS", durationMs: 88 },
                    { id: "rvc", name: "RvcEngine", status: "FLAGGED", durationMs: 61 },
                    { id: "run", name: "VerdictSynthesizer", status: "RUNNING" },
                  ]}
                />
              </div>
              <div className="mt-4">
                <FlagCard
                  title="Supplier cert for part 3"
                  note="Supplier cert for part 3 doesn't cover 2026 shipments. Upload an updated one and we'll re-run just this step."
                  citationLabel="19 CFR 182"
                  citationDetail="Example only. Live flags cite the rule or document that caused the note."
                />
              </div>
            </aside>
          </Container>
        </Section>

        <Section id={c.brokers.id} aria-labelledby="brokers-heading" className="bg-subtle">
          <Container className="max-w-3xl">
            <h2 id="brokers-heading" className="font-display text-h2">
              {c.brokers.title}
            </h2>
            <div className="mt-5 space-y-4 text-muted">
              {c.brokers.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 48)}>{paragraph}</p>
              ))}
            </div>
          </Container>
        </Section>

        <Section id={c.pricing.id} aria-labelledby="pricing-heading">
          <Container>
            <h2 id="pricing-heading" className="font-display text-h2">
              {c.pricing.title}
            </h2>
            <p className="mt-3 max-w-2xl text-muted">{c.pricing.intro}</p>
            <div className="mt-8">
              {c.pricing.plans.map((plan) => (
                <PricingCard
                  key={plan.name}
                  name={plan.name}
                  price={plan.price}
                  detail={plan.detail}
                  action={
                    <Link className={buttonClass({ variant: "primary" })} to={c.freeOffer.cta.to}>
                      {c.freeOffer.cta.label}
                    </Link>
                  }
                />
              ))}
            </div>
          </Container>
        </Section>

        <Section id={c.freeOffer.id} aria-labelledby="free-heading" className="bg-primary-tint">
          <Container className="max-w-3xl">
            <h2 id="free-heading" className="font-display text-h2">
              {c.freeOffer.title}
            </h2>
            <div className="mt-4 space-y-3 text-ink">
              {c.freeOffer.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 48)}>{paragraph}</p>
              ))}
            </div>
            <p className="mt-6">
              <Link
                className={buttonClass({ variant: "primary", size: "lg" })}
                to={c.freeOffer.cta.to}
              >
                {c.freeOffer.cta.label}
              </Link>
            </p>
          </Container>
        </Section>

        <Section id={c.faq.id} aria-labelledby="faq-heading">
          <Container className="max-w-3xl">
            <h2 id="faq-heading" className="font-display text-h2">
              {c.faq.title}
            </h2>
            <div className="mt-6 divide-y divide-hairline border-y border-hairline">
              {c.faq.items.map((item) => (
                <details key={item.question} className="group py-4">
                  <summary className="cursor-pointer list-none font-medium text-ink marker:content-none">
                    <h3 className="inline text-body font-medium">{item.question}</h3>
                  </summary>
                  <p className="mt-2 text-small text-muted">{item.answer}</p>
                </details>
              ))}
            </div>
          </Container>
        </Section>
      </main>

      <footer className="border-t border-hairline bg-surface">
        <Container className="flex flex-col gap-4 py-8 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p>
              <strong className="font-display text-h3 font-medium">{c.footer.brand}</strong>
              <span className="text-muted"> — {c.footer.tagline}</span>
            </p>
            <p className="mt-2 text-small text-muted">
              {c.footer.contactLabel}: {c.footer.contactPlaceholder}
            </p>
          </div>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-4 text-small">
              <li>
                <Link
                  className="text-muted no-underline hover:text-ink"
                  to={c.footer.links.signIn.to}
                >
                  {c.footer.links.signIn.label}
                </Link>
              </li>
              <li>
                <Link
                  className="text-muted no-underline hover:text-ink"
                  to={c.footer.links.freeDossier.to}
                >
                  {c.footer.links.freeDossier.label}
                </Link>
              </li>
              <li>
                <Link
                  className="text-muted no-underline hover:text-ink"
                  to={c.footer.links.workspace.to}
                >
                  {c.footer.links.workspace.label}
                </Link>
              </li>
            </ul>
          </nav>
        </Container>
      </footer>
    </div>
  );
}

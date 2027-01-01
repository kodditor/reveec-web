import { Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { buttonClass, Button } from "@/components/ui/Button";
import { Field, Input, Textarea } from "@/components/ui/Field";
import { Container } from "@/components/ui/Layout";
import { freeDossierFormCopy } from "@/content/landing";

/**
 * Public lead form. Submission target (future): POST /api/v1/leads
 * Fields: name, work email, brokerage, note about product/BOM.
 */
export function FreeDossierForm() {
  const c = freeDossierFormCopy;
  const [submitted, setSubmitted] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // TODO: POST FormData to /api/v1/leads when reveec-core exposes it.
    setSubmitted(true);
  }

  return (
    <div className="min-h-screen bg-paper text-ink">
      <header className="border-b border-hairline bg-surface">
        <Container className="py-4">
          <p>
            <Link to="/" className="font-display text-h3 no-underline">
              Reveec
            </Link>
          </p>
        </Container>
      </header>
      <main>
        <Container className="max-w-xl py-12">
          <h1 className="font-display text-h1">{c.title}</h1>
          <p className="mt-3 text-muted">{c.intro}</p>

          {submitted ? (
            <p role="status" className="mt-8 rounded-md border border-hairline bg-surface p-4">
              {c.successMessage}
            </p>
          ) : (
            <form onSubmit={onSubmit} className="mt-8 space-y-5">
              <Field id="lead-name" label={c.fields.name.label}>
                <Input id="lead-name" name={c.fields.name.name} required autoComplete="name" />
              </Field>
              <Field id="lead-email" label={c.fields.email.label}>
                <Input
                  id="lead-email"
                  name={c.fields.email.name}
                  type="email"
                  required
                  autoComplete="email"
                />
              </Field>
              <Field id="lead-brokerage" label={c.fields.brokerage.label}>
                <Input
                  id="lead-brokerage"
                  name={c.fields.brokerage.name}
                  required
                  autoComplete="organization"
                />
              </Field>
              <Field id="lead-note" label={c.fields.note.label}>
                <Textarea id="lead-note" name={c.fields.note.name} required rows={5} />
              </Field>
              <Button type="submit" size="lg">
                {c.submitLabel}
              </Button>
            </form>
          )}

          <p className="mt-8 flex flex-wrap gap-4 text-small">
            <Link className={buttonClass({ variant: "link" })} to="/">
              {c.backHomeLabel}
            </Link>
            <Link className={buttonClass({ variant: "link" })} to="/sign-in">
              {c.signInLabel}
            </Link>
          </p>
        </Container>
      </main>
    </div>
  );
}

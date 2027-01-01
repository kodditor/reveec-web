import { Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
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
    <>
      <header>
        <p>
          <Link to="/">Reveec</Link>
        </p>
      </header>
      <main>
        <h1>{c.title}</h1>
        <p>{c.intro}</p>

        {submitted ? (
          <p role="status">{c.successMessage}</p>
        ) : (
          <form onSubmit={onSubmit}>
            <p>
              <label>
                {c.fields.name.label}
                <br />
                <input name={c.fields.name.name} required autoComplete="name" />
              </label>
            </p>
            <p>
              <label>
                {c.fields.email.label}
                <br />
                <input name={c.fields.email.name} type="email" required autoComplete="email" />
              </label>
            </p>
            <p>
              <label>
                {c.fields.brokerage.label}
                <br />
                <input name={c.fields.brokerage.name} required autoComplete="organization" />
              </label>
            </p>
            <p>
              <label>
                {c.fields.note.label}
                <br />
                <textarea name={c.fields.note.name} required rows={5} />
              </label>
            </p>
            <p>
              <button type="submit">{c.submitLabel}</button>
            </p>
          </form>
        )}

        <p>
          <Link to="/">{c.backHomeLabel}</Link>
          {" · "}
          <Link to="/sign-in">{c.signInLabel}</Link>
        </p>
      </main>
    </>
  );
}

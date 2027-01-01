import { Link } from "@tanstack/react-router";
import { landingCopy } from "@/content/landing";

/** Unstyled semantic landing — design system applied later. Copy from `@/content/landing`. */
export function LandingPage() {
  const c = landingCopy;

  return (
    <>
      <header>
        <p>
          <strong>{c.header.brand}</strong>
        </p>
        <nav aria-label="Primary">
          <ul>
            <li>
              <a href={c.header.nav.howItWorks.href}>{c.header.nav.howItWorks.label}</a>
            </li>
            <li>
              <a href={c.header.nav.pricing.href}>{c.header.nav.pricing.label}</a>
            </li>
            <li>
              <a href={c.header.nav.faq.href}>{c.header.nav.faq.label}</a>
            </li>
            <li>
              <Link to={c.header.nav.signIn.to}>{c.header.nav.signIn.label}</Link>
            </li>
            <li>
              <Link to={c.header.nav.freeDossier.to}>{c.header.nav.freeDossier.label}</Link>
            </li>
          </ul>
        </nav>
      </header>

      <main>
        <section aria-labelledby="hero-heading">
          <h1 id="hero-heading">{c.hero.headline}</h1>
          <p>{c.hero.subhead}</p>
          <p>
            <Link to={c.hero.primaryCta.to}>{c.hero.primaryCta.label}</Link>
            {" · "}
            <Link to={c.hero.secondaryCta.to}>{c.hero.secondaryCta.label}</Link>
          </p>
        </section>

        <section id={c.problem.id} aria-labelledby="problem-heading">
          <h2 id="problem-heading">{c.problem.title}</h2>
          {c.problem.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 48)}>{paragraph}</p>
          ))}
        </section>

        <section id={c.howItWorks.id} aria-labelledby="how-heading">
          <h2 id="how-heading">{c.howItWorks.title}</h2>
          <p>{c.howItWorks.intro}</p>
          <ol>
            {c.howItWorks.steps.map((step) => (
              <li key={step.title}>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id={c.dossier.id} aria-labelledby="dossier-heading">
          <h2 id="dossier-heading">{c.dossier.title}</h2>
          <p>{c.dossier.intro}</p>
          <ul>
            {c.dossier.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section id={c.brokers.id} aria-labelledby="brokers-heading">
          <h2 id="brokers-heading">{c.brokers.title}</h2>
          {c.brokers.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 48)}>{paragraph}</p>
          ))}
        </section>

        <section id={c.pricing.id} aria-labelledby="pricing-heading">
          <h2 id="pricing-heading">{c.pricing.title}</h2>
          <p>{c.pricing.intro}</p>
          <ul>
            {c.pricing.plans.map((plan) => (
              <li key={plan.name}>
                <h3>
                  {plan.name} — {plan.price}
                </h3>
                <p>{plan.detail}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id={c.freeOffer.id} aria-labelledby="free-heading">
          <h2 id="free-heading">{c.freeOffer.title}</h2>
          {c.freeOffer.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 48)}>{paragraph}</p>
          ))}
          <p>
            <Link to={c.freeOffer.cta.to}>{c.freeOffer.cta.label}</Link>
          </p>
        </section>

        <section id={c.faq.id} aria-labelledby="faq-heading">
          <h2 id="faq-heading">{c.faq.title}</h2>
          <dl>
            {c.faq.items.map((item) => (
              <div key={item.question}>
                <dt>
                  <h3>{item.question}</h3>
                </dt>
                <dd>
                  <p>{item.answer}</p>
                </dd>
              </div>
            ))}
          </dl>
        </section>
      </main>

      <footer>
        <p>
          <strong>{c.footer.brand}</strong> — {c.footer.tagline}
        </p>
        <p>
          {c.footer.contactLabel}: {c.footer.contactPlaceholder}
        </p>
        <nav aria-label="Footer">
          <ul>
            <li>
              <Link to={c.footer.links.signIn.to}>{c.footer.links.signIn.label}</Link>
            </li>
            <li>
              <Link to={c.footer.links.freeDossier.to}>{c.footer.links.freeDossier.label}</Link>
            </li>
            <li>
              <Link to={c.footer.links.workspace.to}>{c.footer.links.workspace.label}</Link>
            </li>
          </ul>
        </nav>
      </footer>
    </>
  );
}

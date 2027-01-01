/**
 * Landing page copy — runtime source of truth for `/`.
 * Keep identical to `docs/marketing/landing-copy.md` (see that file’s header).
 */

export const landingCopy = {
  meta: {
    title: "Reveec — USMCA origin-qualification dossiers for customs brokers",
    description:
      "Audit-ready USMCA / CUSMA origin-qualification dossiers from a client’s bill of materials and supplier documents. First dossier free, delivered within 24 hours.",
  },
  header: {
    brand: "Reveec",
    nav: {
      howItWorks: { label: "How it works", href: "#how-it-works" },
      pricing: { label: "Pricing", href: "#pricing" },
      faq: { label: "FAQ", href: "#faq" },
      signIn: { label: "Sign in", to: "/sign-in" as const },
      freeDossier: { label: "Get a free dossier", to: "/free-dossier" as const },
    },
  },
  hero: {
    headline: "Audit-ready USMCA dossiers from a BOM and supplier documents",
    subhead:
      "Reveec (from RVC — Regional Value Content) produces origin-qualification dossiers for small and mid-size US customs brokers and their importer clients. Resolve the HTSUS General Note 11 rule, run tariff-shift and RVC tests as separate traceable stages, and leave with the nine certification data elements under 19 CFR §182.12.",
    primaryCta: { label: "Get a free dossier", to: "/free-dossier" as const },
    secondaryCta: { label: "Sign in", to: "/sign-in" as const },
  },
  problem: {
    id: "problem",
    title: "The problem",
    paragraphs: [
      "Qualifying a product under USMCA / CUSMA means resolving the product-specific rule in HTSUS General Note 11, running the tariff-shift test and/or the Regional Value Content test (transaction value or net cost), applying de minimis (10%), and keeping records for five years under 19 CFR §182.15 / §182.21.",
      "Today that work lives in spreadsheets, endless supplier chasing, or a trade consultant at roughly $4,500 to $8,500 per product. Getting it wrong means paying duty that should not have been paid — or a preference claim that fails a CBP verification.",
    ],
  },
  howItWorks: {
    id: "how-it-works",
    title: "How it works",
    intro: "A clear path from documents to an audit-ready dossier.",
    steps: [
      {
        title: "Upload the BOM and supplier documents",
        body: "Send the client’s bill of materials and supporting supplier PDFs for the finished good you need to qualify.",
      },
      {
        title: "Resolve the GN 11 rule",
        body: "Reveec identifies the product-specific rule of origin from HTSUS General Note 11 for the finished classification.",
      },
      {
        title: "Run each test as a separate stage",
        body: "Tariff-shift and RVC run as separate, traceable stages. You see live progress per stage — not a black box.",
      },
      {
        title: "Flag gaps early, in plain English",
        body: "Missing HS codes, unsupported supplier claims, and missing attestations surface with notes you can act on.",
      },
      {
        title: "Fix what changed; re-run only what must",
        body: "When you correct an input, Reveec re-runs the affected stages instead of starting from scratch every time.",
      },
      {
        title: "Assemble the dossier",
        body: "The pack includes the rule citation, calculations, evidence links, and the nine certification data elements from 19 CFR §182.12.",
      },
    ],
  },
  dossier: {
    id: "dossier",
    title: "What’s in the dossier",
    intro: "Built for broker review and CBP-facing recordkeeping — not a one-line pass/fail.",
    items: [
      "The governing HTSUS General Note 11 rule citation for the finished good",
      "Tariff-shift and RVC calculations, shown as separate stage results",
      "Links to the supplier and BOM evidence used in the determination",
      "Plain-English flags for gaps (HS, supplier claims, attestations)",
      "The nine certification data elements required by 19 CFR §182.12",
      "A trail that supports five-year recordkeeping under §182.15 / §182.21",
    ],
  },
  brokers: {
    id: "brokers",
    title: "For customs brokers",
    paragraphs: [
      "Offer white-glove origin work to your importer clients without hiring a full-time trade-compliance specialist. Reveec turns BOM and supplier document intake into a billable service you can stand behind.",
      "You keep the client relationship. You review the dossier and sign off. Reveec supports the licensed broker’s judgment — it does not replace the broker, and it does not give legal advice.",
    ],
  },
  pricing: {
    id: "pricing",
    title: "Pricing",
    intro:
      "Broker workspace pricing for customs firms and the importer clients they serve. Usage allowances apply.",
    plans: [
      {
        name: "Broker workspace",
        price: "$399 / month",
        detail:
          "For customs brokerage firms. Qualify client products in one workspace; importers benefit through their broker. Usage allowances apply.",
      },
      // Hidden for now — keep for a later direct-importer offer:
      // {
      //   name: "Direct importer",
      //   price: "$499 / product",
      //   detail:
      //     "For importers qualifying a specific product without a broker workspace subscription. Usage allowances apply.",
      // },
    ],
  },
  freeOffer: {
    id: "free-dossier",
    title: "First dossier free",
    paragraphs: [
      "Send one BOM. No migration project. No contract to start.",
      "We deliver the first dossier within 24 hours so you can judge the work on a real product — not a demo spreadsheet.",
    ],
    cta: { label: "Get a free dossier", to: "/free-dossier" as const },
  },
  faq: {
    id: "faq",
    title: "FAQ",
    items: [
      {
        question: "Who signs the certification?",
        answer:
          "The licensed customs broker (or other authorized party under 19 CFR §182.12) reviews and signs. Reveec assembles the dossier and the nine data elements; it does not sign Certifications of Origin and does not give legal advice.",
      },
      {
        question: "What if a product doesn’t qualify?",
        answer:
          "You still get a traceable dossier: which stages passed or failed, what evidence was missing, and what would need to change. A clear fail is better than an unverifiable claim.",
      },
      {
        question: "What documents do I need?",
        answer:
          "A bill of materials for the finished good and supporting supplier documents (typically PDFs). Missing pieces are flagged early so you know what to collect next.",
      },
      {
        question: "How is data stored, and for how long?",
        answer:
          "Qualification records are kept to support the five-year recordkeeping expectations under 19 CFR §182.15 / §182.21. Operational storage details are documented with the product as they are finalized; contact us if you need a written retention summary for a client.",
      },
      {
        question: "Does this replace my broker or consultant?",
        answer:
          "No. Reveec is built for brokers first: it supports your judgment with stage-level math, citations, and evidence links. It does not replace a licensed broker or sell legal advice. Consultants remain an option for complex advisory work; Reveec targets the repeatable qualification dossier itself.",
      },
    ],
  },
  footer: {
    brand: "Reveec",
    tagline: "A kodditor.co product",
    contactLabel: "Contact",
    contactPlaceholder: "contact@kodditor.co (placeholder)",
    links: {
      signIn: { label: "Sign in", to: "/sign-in" as const },
      freeDossier: { label: "Get a free dossier", to: "/free-dossier" as const },
      workspace: { label: "Broker workspace", to: "/app" as const },
    },
  },
} as const;

export type LandingCopy = typeof landingCopy;

export const freeDossierFormCopy = {
  title: "Request a free dossier",
  intro:
    "Tell us who you are and a short note about the product or BOM. We aim to deliver the first dossier within 24 hours. No migration. No contract to start.",
  fields: {
    name: { label: "Name", name: "name", required: true },
    email: { label: "Work email", name: "email", type: "email", required: true },
    brokerage: { label: "Brokerage", name: "brokerage", required: true },
    note: {
      label: "Short note about the product or BOM",
      name: "note",
      required: true,
    },
  },
  submitLabel: "Submit request",
  successMessage:
    "Thanks — we received your request. (Submission wiring to POST /api/v1/leads is TODO until that endpoint is live.)",
  backHomeLabel: "Back to Reveec",
  signInLabel: "Sign in",
} as const;

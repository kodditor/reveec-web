# Reveec design system

Read this before any UI work. Tokens live in `src/styles.css`. Components live in `src/components/ui`. Landing words stay in `src/content/landing.ts` and `docs/marketing/landing-copy.md` — do not restyle by rewriting copy.

Internal gallery: `/design` (unlinked).

## Principles

- Calm, generous whitespace. Brokers arrive stressed; the UI lowers the temperature.
- Polish from alignment, rhythm, and restraint. No generic SaaS gradients, glassmorphism, stock illustration, or cold fintech blue.
- Every computed number is traceable. Pair HS codes, percentages, money, and citations with a `CitationChip`.
- Plain words. Flags say what to fix, not that something is on fire.
- Light mode only for now. Tokens are CSS variables so a dark theme can override the same names later.

## Voice and microcopy

- Plain English. Short sentences. No “revolutionize”, no “AI-powered” headlines.
- A flag is a next step: _“Supplier cert for part 3 doesn't cover 2026 shipments. Upload an updated one and we'll re-run just this step.”_
- Dates in the UI use dayjs via `formatDate` (`src/lib/date.ts`) and `config.format.date` — default `D MMM, YYYY` (e.g. `1 Feb, 2026`). Prefer that over locale-string one-offs.
- Do not invent legal outcomes, customer counts, or guarantees.
- Reveec supports the licensed broker. It does not sign certifications or give legal advice.

## Tokens

Defined on `:root` as `--rv-*` and exposed to Tailwind v4 via `@theme inline`.

### Color

| Token           | Value     | Use                             |
| --------------- | --------- | ------------------------------- |
| `paper`         | `#FAFAF7` | Page background                 |
| `surface`       | `#FFFFFF` | Cards, header, inputs           |
| `subtle`        | `#F4F3EF` | Alternate bands, chips          |
| `ink`           | `#1C1F24` | Primary text (15.8:1 on paper)  |
| `muted`         | `#5B6270` | Secondary text (5.9:1 on paper) |
| `hairline`      | `#E6E4DE` | 1px borders                     |
| `primary`       | `#0F5C55` | Buttons, links, focus           |
| `primary-hover` | `#0B4A44` | Primary hover                   |
| `primary-tint`  | `#E3F0EE` | Soft primary surfaces           |
| `focus`         | `#0F5C55` | Focus ring                      |

White on primary is 7.8:1. Primary on paper is 7.5:1.

### Status (StageResult)

Each status has a brand hue plus AA text / soft background / border.

| Status  | Hue       | Text      | Background | Border    | Meaning                   |
| ------- | --------- | --------- | ---------- | --------- | ------------------------- |
| PASS    | `#1F7A4D` | `#17663F` | `#E7F3EC`  | `#B7D9C5` | Stage satisfied           |
| FLAGGED | `#B7791F` | `#7A4E0E` | `#F8F0E0`  | `#E4D0A4` | Here is what to fix       |
| BLOCKED | `#A23B2A` | `#8E3224` | `#F6E8E5`  | `#E0B8B0` | Cannot continue this path |
| SKIPPED | `#8A8F98` | `#5C616A` | `#EEEFF1`  | `#D5D7DB` | Not applicable this run   |

The starting amber `#B7791F` and skipped grey `#8A8F98` fail WCAG AA as small text, so badges use the darker text tokens. Hues stay for bars and swatches.

### Verdict mapping (`docs/shared`)

Verdicts are not StageResult statuses. Map them in the UI:

| Verdict                        | Badge tone |
| ------------------------------ | ---------- |
| `PASS`                         | pass       |
| `FAIL`                         | blocked    |
| `BROKER_VERIFICATION_REQUIRED` | flagged    |
| `RUNNING`                      | primary    |
| `NOT_STARTED`                  | skipped    |

### Type

Self-hosted via `@fontsource-variable/*` with `font-display: swap`. No font CDN.

| Role    | Family                      | Size / line-height |
| ------- | --------------------------- | ------------------ |
| Display | Newsreader                  | 2.75rem / 1.15     |
| H1      | Newsreader                  | 2.25rem / 1.2      |
| H2      | Newsreader                  | 1.75rem / 1.25     |
| H3      | Geist (medium)              | 1.25rem / 1.35     |
| Body    | Geist                       | 1rem / 1.6         |
| Small   | Geist                       | 0.875rem / 1.5     |
| Caption | Geist                       | 0.75rem / 1.4      |
| Mono    | Geist Mono, tabular figures | 0.8125rem / 1.45   |

Use Newsreader for marketing headlines and dossier titles. Use Geist for UI. Use Geist Mono for HS codes, percentages, money, citations, and durations.

### Shape, space, motion

- Radius: `sm` 4px, `md` 8px (default), `lg` 12px, `full`.
- Borders: 1px `hairline`.
- Shadow: one level, `shadow-soft`, for card hover and popovers only.
- Spacing: 4px grid. Tables: `px-4 py-3` cells.
- Motion: 150–200ms ease-out for hover, disclosure, and stage state. Honor `prefers-reduced-motion`.

## Layout

- Content width: `max-w-6xl` with `px-4 sm:px-6`.
- Breakpoints: `sm` 40rem, `md` 48rem, `lg` 64rem, `xl` 72rem.
- Marketing sections: `py-12 sm:py-16`.
- Landing and `/free-dossier` do not use `AppShell`. Workspace routes do.

## Components

| Component                                | Do                                                                 | Don't                                        |
| ---------------------------------------- | ------------------------------------------------------------------ | -------------------------------------------- |
| `Button`                                 | Primary for the one main action; secondary/ghost/link for the rest | Two primary buttons competing in one cluster |
| `Badge` / `StatusBadge`                  | Use the four stage tones and the verdict map                       | Invent new status colors                     |
| `Card`                                   | Hairline + surface; hover shadow only when the card is interactive | Nested cards, heavy drop shadows             |
| `CitationChip`                           | Next to every computed number or rule id; click reveals the source | Decorative chips with no source text         |
| `FlagCard`                               | Plain-English note + fix; amber, not alarm-red, unless BLOCKED     | “Error!!!” copy                              |
| `StageTimeline`                          | Ordered stages, status, optional live Running                      | Hide skipped stages                          |
| `PricingCard`                            | One plan, mono price, usage note                                   | Fake strikethroughs or invented allowances   |
| `Field` / `Input` / `Textarea` / `Label` | Visible label tied with `htmlFor`                                  | Placeholder-only fields                      |
| `Container` / `Section`                  | Page rhythm                                                        | One-off max-widths without a reason          |

## Accessibility

- Text contrast at least 4.5:1 for body and badge labels.
- Visible `:focus-visible` ring using `focus`.
- FAQ uses native `<details>` / `<summary>`.
- Status is text, not color alone.
- Citation chips are buttons with `aria-expanded`.
- Forms keep labels; required fields use the native `required` attribute.

## Isometric illustrations

Hand-authored SVG under `src/components/illustrations/iso/`. No stock images, no illustration libraries, no rasters.

### Projection

- True **30°** isometric: `screenX = (x - y) * cos(30°)`, `screenY = (x + y) * sin(30°) - z`.
- Helpers: `iso()`, `pts()`, `IsoBox` in that folder.
- Consistent light from **top-left**: every solid uses three face tones — **top** (light), **left** (mid), **right** (dark).

### Palette mapping

Use Reveec tokens only (`paper`, `ink`, `primary`, status hues, `subtle` / `hairline`). Hairline strokes: ink at ~18% opacity.

| Scene          | Component        | Typical step     |
| -------------- | ---------------- | ---------------- |
| Stage layers   | `StageStack`     | Your details     |
| Crate @ border | `BorderCrossing` | Landing vignette |
| BOM + citation | `DocumentsBom`   | Check your inbox |
| Dossier + seal | `DossierSeal`    | Workspace ready  |

Motion: gentle float / staged opacity 150–600ms ease-out via `.iso-float` / `.iso-stage-layer`. Honor `prefers-reduced-motion`.

### Adding a new iso scene

1. Compose with `IsoBox` + `palette` face tones (avoid one-off hex unless mapping a token).
2. Wrap in `IsoScene` with a stable `viewBox`.
3. Export from `src/components/illustrations/iso/index.ts`.
4. Add to `/design` and wire into onboarding or marketing only if it earns the space.

## Onboarding

Route `/get-started` — split layout (form + iso panel). Compact steps: Your details → Verify email → Workspace ready. Microcopy stays warm and concrete (_“We'll send a sign-in link. No passwords to remember.”_).

## Adding a component

1. Read this file.
2. Add the component under `src/components/ui` using existing tokens only.
3. Export it from `src/components/ui/index.ts`.
4. Add it to `/design`.
5. Add a focused test if it has interaction or status mapping.
6. Do not add a component library unless a headless primitive is genuinely required.

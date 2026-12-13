# Safety, privacy and compliance (Switzerland and EU)

Privacy and security requirements have architectural consequences (database
design, infrastructure, authentication, logging, AI integration). They are
constraints from day one, not launch tasks.

> Distinguish **confirmed product requirements** (`[DECIDED]`) from **legal
> assumptions that need professional validation** (`[VERIFY]`). Do not treat a
> `[VERIFY]` item as settled law.

Related product rules: `docs/product/requirements.md` §2 (data) and §4 (AI).

---

## Positioning

- Self-reflection and coaching tool, **not therapy or medical advice**; stated
  at onboarding and in the Terms.

## Applicable law `[VERIFY]`

- Swiss revised Federal Act on Data Protection (nDSG / FADP) and, for EU/EEA
  users, GDPR. Get a privacy review.
- **EU AI Act:** disclose AI-generated content / AI interaction; check
  obligations as of launch. `[VERIFY]`

## Consent

- AI consent as in `requirements.md` §4.2.
- Terms/privacy acceptance recorded with timestamps; consent changeable at any
  time.

## Data residency `[DECIDED: data in Switzerland]`

- The database for registered users is hosted in a Swiss region.
- Anonymous users' content never reaches the database.
- AI processing location depends on the provider and is disclosed to the
  user. Swiss database hosting does **not** mean all processing happens in
  Switzerland — AI provider processing needs its own assessment. `[REVIEW]`
- Supabase Zurich region availability `[VERIFY]` — open question Q2.

## Cross-border transfers and processors `[VERIFY with a privacy professional]`

- List each AI provider as a processor, with a data-processing agreement and
  appropriate transfer safeguards where data leaves Switzerland/EU.

## Encryption `[DECIDED rule: only if it doesn't block AI from using prior inputs]`

- TLS in transit; encryption at rest; RLS.
- Server-side field-level encryption of free-text answers is *possible* (the
  server decrypts only when needed to call AI). `[TBD whether to do it]`
- End-to-end (client-only) encryption is **out for v1**, because it would
  prevent server-side generation.
- On-device data benefits from OS-level encryption; optional local database
  encryption `[TBD]`.

## Personal-data scrubbing before AI

Defined in `requirements.md` §4.4. Important: scrubbing is defence in depth,
**not a guarantee** that personal data can never reach an external provider.
User-facing copy must never promise full anonymisation.

## Account and data rights

- In-app data export and deletion for registered users (also required by
  Apple).
- "Delete local data" for anonymous users.

## Distress handling

- Free text can reveal distress. Lightweight detection on submitted text
  `[TBD: keyword/classifier approach, ideally on-device or within the
  consented AI call]` → calm message with locale-specific resources.
- Switzerland, e.g.: 143 Die Dargebotene Hand, 147 Pro Juventute (youth),
  144 ambulance, 112 emergency `[VERIFY before release]`.
- Add per-country resources for other launch markets.

## Store compliance

- Apple privacy labels and Google Data Safety form, reflecting local-only
  anonymous mode and AI processing.
- AI disclosure.
- Age rating: **18+ assumed** — conflicts with the 16+ target group. Open
  question Q1. `[TBD]`
- Sign in with Apple requirement if other social logins are offered
  `[VERIFY]`.

## Analytics and observability

- Privacy-friendly, event-level only (screen views, exercise completed);
  **never response content**; consent where required.
- Crash reporting must not capture personal content.

## Content IP

- Original exercise text, values definitions and prompts; document
  inspirations in `/docs`.
- Illustrations: document source and licensing of any generated or stock
  assets.

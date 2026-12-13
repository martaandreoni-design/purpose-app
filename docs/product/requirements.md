# Cross-cutting product requirements

Rules that apply across many screens and features. Feature specs reference
these instead of repeating them. Implementation detail (schemas, field names,
retry counts) lives in `docs/architecture/proposed-architecture.md` or in the
individual exercise specs.

Status tags: see `README.md`.

---

## 1. UX rules for every exercise

Derived from the product principles (README §4).

- Every exercise supports interruption and resumption without data loss.
- Every exercise shows its estimated duration (5–15 min).
- Every user-generated artefact remains editable.
- AI-generated content is visibly distinguishable from user-written content
  ("Suggested by AI. Edit freely.").
- Every AI-assisted exercise can be completed manually when AI is declined
  (see §4.3).
- One primary action per screen.

### Cross-cutting states (every screen)

Empty · loading · error · offline · saved · in progress · completed · large
text sizes.

---

## 2. Accounts, local-only data and data-loss protection

### 2.1 Login policy `[DECIDED]`

- Step 1 can be completed without login.
- Login is optional but encouraged from the start.
- Login is required to unlock Steps 2–5.

### 2.2 Storage rules `[DECIDED]`

- **Anonymous users:** all answers and artefacts are stored only locally on
  the phone (on-device database). Nothing is saved on the server.
- **On account creation:** local data is uploaded to the account after a clear
  confirmation, then synced going forward. The local copy remains as the
  offline cache.
- **App deleted before account creation:** the data is lost. The user must be
  told this clearly and in advance.

> An app cannot detect or intercept an uninstall, so all warnings must come
> **before** the fact.

### 2.3 Data-loss warnings for anonymous users

Defined once here; screens reference this list.

| Where | What |
|---|---|
| Onboarding (Welcome 2) | One-line notice: "Without an account, your answers stay only on this phone." |
| First free-text entry | Small, dismissible info card: "Stored on this phone only. Create a free account to back it up." |
| After each completed exercise, and on the Step 1 completion screen | Gentle "keep your work safe" card with **Create account** and **Export** options. |
| You tab | Persistent status line: "Not backed up". |
| "Delete all data on this device" | Explicit confirmation stating the data cannot be recovered. |
| Store/privacy texts and FAQ | State plainly that deleting the app deletes unsynced data. |

**Tone:** informative, not alarming; never block the user.

### 2.4 What the server knows about anonymous users `[ASSUMPTION]`

- To rate-limit AI use, the backend needs an identity: a minimal anonymous
  session (no email, no answer content stored) with usage counters only.
- AI calls pass the needed (anonymised) text transiently through the backend
  and it is not stored.
- Registered users: the server stores profile, answers, artefacts and consent
  records.

### 2.5 Sign-in and account linking

- **Methods:** email, Apple, Google `[ASSUMPTION]`. Sign in with Apple must be
  offered if other third-party social logins are offered `[VERIFY current App
  Store guideline]`.
- **Conflict handling `[DECIDED: ask each time]`.** If the user signs in to an
  account that already has data while this phone holds different local
  anonymous data, show a clear choice every time: *use this phone's answers*
  or *use the account's answers*. Safeguards:
  - Nothing is deleted or overwritten until the user confirms.
  - Offer to export the version that is not chosen as a backup before
    confirming.
  - No automatic merging in the MVP (a "keep both / merge" option may come
    later).
  - No question when there is no conflict: empty account → phone data is
    uploaded; empty phone → account data is downloaded.
- **Scope note:** this rule governs the *account-linking moment*. How ongoing
  sync between devices of a registered user resolves conflicts is a separate
  question (the proposal is last-write-wins per exercise response) — see
  open question Q6.
- **Data rights:** account deletion and data export for registered users;
  "delete local data" for anonymous users.

---

## 3. Artefacts

Users build a collection of persistent artefacts throughout their journey.

| Artefact | Source | Format |
|---|---|---|
| Life Timeline | Timeline exercise | Structured list by stage (visual timeline later) |
| Top values profile | Values exercise | List (with definitions once written) |
| Red Thread (patterns) | Timeline + Values (AI or manual, user-edited) | Chips by category |
| Purpose Statement | Red Thread (AI or manual, user-editable) | 1 to 2 sentences |

### Behaviour rules `[DECIDED]`

- Artefacts are versioned.
- Users can edit AI-generated outputs; the original AI text is retained.
- The artefact records who created it (user, AI, or user-edited AI output).
- If upstream answers change, dependent artefacts are marked **stale** and
  regeneration is offered.
- Regeneration **never silently overwrites** existing work.

Concrete field names are a technical-design concern (see
`proposed-architecture.md` §5).

### Export

- Share the Purpose Statement as an image card.
- PDF "Know Thyself summary" `[TBD for MVP]`.
- Export is available to anonymous users and doubles as a local backup option.

---

## 4. AI rules

### 4.1 Role of AI `[DECIDED]`

- AI is used **only for synthesis**, not open-ended conversation.
- AI runs **server-side only**; the app never holds an AI API key.
- MVP provider: **Claude (Anthropic) only**. A provider abstraction exists in
  the design so the provider can change later; whether this goes beyond
  architectural readiness in the MVP is open question Q3.
- AI output is validated against a schema before display.
- Limits (e.g. regenerations) are enforced on the server, not only in the UI.
- Prompts live server-side and are versioned.
- Logs never contain the user's text.
- On AI failure, fall back gracefully to manual mode.
- Always show "Suggested by AI. Edit freely." on AI output.

MVP AI features:

- **Feature A — Red Thread extraction** → `exercises/red-thread.md`
- **Feature B — Purpose Statement** → `exercises/purpose-statement.md`

### 4.2 Consent and transparency `[DECIDED]`

- **Just-in-time:** request consent only when the user first triggers an AI
  feature (not buried in onboarding).
- **Plain-English disclosure** on the consent screen:
  - *What is sent:* typed timeline events, selected values and chips — never
    name or contact details.
  - *Who and where:* processed by Claude (Anthropic); processing may occur
    outside Switzerland and the EU.
  - *Control:* AI is optional, outputs are editable suggestions, data is not
    used to train models (per provider terms; `[VERIFY]` added in review).
- **State and revocation:** consent (choice, timestamp, version) is saved per
  user (locally for anonymous users), can be revoked anytime in
  You → AI settings, and is requested again automatically if the provider or
  region changes.

### 4.3 Non-AI path: "Write my own" `[DECIDED]`

- **Equal dignity:** every AI-assisted step offers a visible manual path
  alongside the AI option, with no degraded UI or "lesser" labelling.
- **Zero AI transmission:** choosing No AI / Write my own sends no text to any
  AI provider. The user creates the same artefact (marked as user-created)
  using static guided prompts and templates (e.g. "I help ___ to ___ so that
  ___").
- **Seamless switching:** users can switch between AI and manual modes at any
  time without losing artefacts or resetting progress.

### 4.4 Personal-data scrubbing before AI `[DECIDED]`

- Before any free text reaches an AI provider, direct identifiers are removed
  while emotional and contextual meaning is preserved.
  - *Replaced:* the user's name, other people's names, emails, phone numbers,
    URLs, addresses; exact dates are generalised to the year.
  - *Kept:* relationship roles ("my first boss"), emotions, activities, life
    stages.
- Scrubbing runs primarily on-device (raw personal data never reaches the
  backend for anonymous users), with a secondary server-side check that blocks
  the request if obvious patterns remain.
- Placeholders leaking into AI responses are stripped before display.
- Users can preview the scrubbed text before sending.
- **Honesty:** copy states that the app automatically hides names and contact
  details. It must never promise 100 % anonymisation, and scrubbing must not
  be treated internally as a guarantee that personal data cannot reach a
  provider.

Implementation sketch: `proposed-architecture.md` §6.

### 4.5 On-device chip suggestions `[PROPOSED — post-MVP]`

Not in the MVP. The Red Thread input/output contract should not preclude a
later local, zero-network suggester using the same schema, but nothing is
built for it now. Details: `exercises/red-thread.md`.

---

## 5. Design system and UX direction

No Figma file or design system exists yet. Plan: code-first design system in
Expo, designed by the owner with Claude's help.

- **Mood:** calm, grounded, warm, quietly ambitious. Avoid: clinical,
  gamified, corporate. `[TBD: confirm]`
- **Observed in the mockup:** deep purple primary, pale lavender surfaces and
  cards, serif display headings with clean sans-serif body, rounded cards,
  numbered step badges, tab bar.
- **Tokens as code:** colour (light first, dark later), type scale and
  pairing, spacing, radii, elevation, motion, haptics.
- **Components:** build them when real screens need them. Likely candidates
  from the mockup (not a commitment to build upfront): Screen, Text, Button,
  Card, ProgressBar, StepBadge, ExerciseRow, Chip (removable), TextField,
  SelectableRow, Quote card, Sheet, TabBar, LockedStepRow, InfoSheet,
  ConsentSheet, KeepSafeCard.
- **Assets:** illustrations created by the owner (document source and
  licensing of any generated or stock assets).
- **Accessibility:** WCAG AA contrast, dynamic type, 44 pt targets,
  screen-reader labels, reduced motion.
- **Voice:** warm, second person, encouraging, never pushy; privacy messages
  plain and calm.

---

## 6. Non-functional requirements

Whether each threshold is a hard acceptance gate or an aspirational target is
`[TBD]` (open question Q20).

| Area | Requirement |
|---|---|
| Performance | Cold start under 2.5 s on mid-range devices; 60 fps interactions. |
| Reliability | No data loss on app kill; autosave within about 500 ms of the last keystroke (debounced); offline-usable except AI actions. |
| Platforms | iOS (latest minus 2) and Android (API level `[TBD]`); phones first. |
| Language | English first; all strings externalised for later German/French/Italian `[TBD]`. |
| Code quality | TypeScript strict mode. |
| Testing | Tests for exercise logic, completion rules, AI limits, consent gating and output validation. E2E on the critical path: onboarding → Step 1 → consent → purpose statement → account creation and upload of local data. |
| Observability | Crash reporting and funnel events; no personal content. |

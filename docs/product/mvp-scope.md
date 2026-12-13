# MVP scope (v1)

## Scope rules

- **Do not expand the MVP scope.** Anything not listed under "In the MVP" is
  out unless the owner adds it.
- Future functionality may influence architectural extensibility, but must not
  introduce implementation complexity into the MVP unless there is a
  demonstrated requirement.
- "Architecturally ready for X" never means "build part of X now".

## In the MVP

| Capability | Notes / spec |
|---|---|
| Onboarding: 2 welcome screens, optional name | `screens.md` S1–S2 |
| Step 1 "Know Thyself" fully built | Life Timeline, Top 5 Values, The Red Thread (AI), Purpose Statement (AI, editable) — `exercises/` |
| Steps 2–5 visible but locked | "Coming soon" behaviour — `user-journey.md` §4 |
| Optional login, encouraged from the start | Required to unlock Steps 2–5 — `requirements.md` §2.1 |
| Anonymous mode | On-device-only storage, clear data-loss warnings — `requirements.md` §2 |
| AI consent flow | Claude only; user can decline and write manually — `requirements.md` §4 |
| Autosave and resume | In-progress state per exercise and step; resume where you left off |
| Step completion screen | Local reminder and next-step prompt — `screens.md` S9 |
| You tab | Saved artefacts (view, edit, export), account, AI settings, reminders, privacy, data export/deletion |
| Step intro | Illustration + intro text per step (no video) |
| Export | Purpose Statement image card; PDF summary `[TBD for MVP]` |
| Distress handling | Calm message with local resources; detection approach `[TBD]` — `compliance/privacy-security.md` |

## Explicitly out of the MVP

| Item | Note |
|---|---|
| Steps 2–5 content | Placeholder "Coming soon" only |
| Learn tab | Future on-demand video/courses platform; tab hidden until it exists `[DECIDED]` |
| Videos | Content model may keep an optional video slot |
| Paywall / subscriptions | A subscription for more content may come later |
| Swiss/EU-only AI mode | May become possible later via a provider abstraction |
| Additional AI providers (e.g. Mistral, Apertus) | Mentioned as future options only — see open question Q3 |
| On-device chip suggestions | `[PROPOSED — post-MVP]` |
| Cross-exercise AI insights | |
| Achievements / gamification | |
| Additional languages | Strings externalised from day one |
| Dark mode | Nice-to-have |
| Web app | |
| Social features | |
| Open-ended AI chat | Contradicts the "guided journey, not a chatbot" principle |
| "Notify me" for locked steps | Later nice-to-have |
| Automatic merge of phone and account data | Later "keep both / merge" option possible |

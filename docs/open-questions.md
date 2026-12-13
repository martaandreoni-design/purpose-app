# Open questions, assumptions and items to verify

Consolidated register of everything not yet decided. The v0.4 document
referred to an open-questions section (§21) that was not included, so this
file replaces it.

When a question is answered: record the answer here, update the tag in the
relevant document, and update `architecture/decisions/decision-register.md`.

---

## A. Critical — resolve before generating the constitution

| ID | Question | Why it matters | Where it shows up |
|---|---|---|---|
| Q1 | **Is the target audience 16+ or 18+?** The target group says 16+, the store age rating assumes 18+. | Safeguarding, consent age, privacy law, store rating, distress resources (e.g. youth lines). | README §2, `compliance/privacy-security.md` |
| Q2 | **Is Swiss hosting mandatory for *all* backend data and services** (auth, functions, logs, backups, crash reporting), or only the registered-user database? Is the Supabase Zurich region confirmed? | Drives infrastructure selection; may rule out vendors. | `compliance/privacy-security.md`, `proposed-architecture.md` §1 |
| Q3 | **Is Claude the only MVP AI provider?** Is the provider abstraction only architectural readiness (one adapter, a thin interface), or is provider switching per user an MVP requirement? (The data model includes `ai_mode = eu_only`; v0.4 §13 says the provider "can change per user setting"; §7.2 puts the Swiss/EU-only mode out of the MVP.) | Determines real AI integration scope and settings UI. | `requirements.md` §4.1, `mvp-scope.md` |
| Q4 | **What exactly are the anonymous-user persistence and recovery guarantees?** E.g. behaviour on OS backup/restore, device migration, app update, storage pressure; is export the only recovery route? | Fundamental to the local data architecture and to honest user messaging. | `requirements.md` §2 |
| Q5 | **What is the responsibility split between Zustand, TanStack Query, SQLite and MMKV** — and are all four needed? | Prevents unnecessary architectural complexity. | `proposed-architecture.md` §1 |

## B. Important — resolve early (affects design of core flows)

| ID | Question | Notes |
|---|---|---|
| Q6 | How does ongoing sync (proposed last-write-wins per exercise response) relate to the decided "ask each time" account-linking rule? Which applies when, e.g., the same account is used on two phones? | Linking moment = ask; ongoing sync = ? |
| Q7 | Do steps unlock sequentially? `[ASSUMPTION]` | `user-journey.md` §3 |
| Q8 | Can users open Step 1 exercises out of order, with only a gentle prompt for missing prerequisites? `[ASSUMPTION]` | `user-journey.md` §3 |
| Q9 | Completion rules: ≥3 timeline events, ≥3 values? `[ASSUMPTION]` | exercise specs |
| Q10 | Keep the "Key defining moment of fulfillment" field as one optional field after the stages? `[ASSUMPTION]` | `exercises/life-timeline.md` |
| Q11 | Values: allow a free-text custom value; no ranking in MVP? `[ASSUMPTION]` | `exercises/top-values.md` |
| Q12 | Regeneration round resets only when chips change, plus a server-side daily cap? What is the cap? `[ASSUMPTION]` | `exercises/purpose-statement.md` |
| Q13 | Minimal anonymous server session for AI rate limiting — acceptable? `[ASSUMPTION]` | `requirements.md` §2.4 |
| Q14 | Sign-in methods: email, Apple, Google? `[ASSUMPTION]` | `requirements.md` §2.5 |
| Q15 | Is the PDF "Know Thyself summary" export in the MVP? `[TBD]` | `requirements.md` §3 |
| Q16 | Distress detection approach (keyword list vs classifier; on-device vs within the consented AI call)? `[TBD]` | `compliance/privacy-security.md` |
| Q17 | Server-side field-level encryption of free text: yes or no? Local database encryption? `[TBD]` | `compliance/privacy-security.md` |
| Q18 | Manual-mode UI for Red Thread and Purpose (exact screens). `[TBD later]` | exercise specs |
| Q19 | Hamburger-menu contents move to the You tab? `[ASSUMPTION]` | `navigation.md` |
| Q20 | Which NFR thresholds are hard acceptance gates vs aspirational targets (cold start 2.5 s, 60 fps, 500 ms autosave)? | `requirements.md` §6 |

## C. Can wait for the relevant feature spec

| ID | Question |
|---|---|
| Q21 | App name. |
| Q22 | Exact launch country list. |
| Q23 | Final focus-area list (Step 4) and whether users can add their own. |
| Q24 | "Coming soon" copy for locked steps. |
| Q25 | Mood / visual direction confirmation. |
| Q26 | Android minimum API level. |
| Q27 | Which additional languages and when (German / French / Italian). |
| Q28 | Appendix A (placeholder list of 100 values) — **missing from the provided PDF**; needs to be supplied. |
| Q29 | Original section §13.3 is referenced (AI processing location "depends on the chosen mode and provider (13.3)") but missing — presumably described AI modes. Confirm whether any content was lost. |

## D. External facts to verify `[VERIFY]`

| ID | Item |
|---|---|
| V1 | Supabase Swiss region (Zurich) availability and which services run there. |
| V2 | Current App Store rule on Sign in with Apple when other social logins are offered. |
| V3 | nDSG/FADP and GDPR obligations — privacy review by a professional. |
| V4 | Data-processing agreement and transfer safeguards with each AI provider; provider's no-training terms. |
| V5 | EU AI Act disclosure obligations as of launch. |
| V6 | Swiss crisis resources (143, 147, 144, 112) and per-country equivalents for other launch markets. |
| V7 | The Carl Jung quote and its attribution on the completion screen. |
| V8 | Apple requirement for in-app account deletion and data export. |

# Proposed technical architecture

> **Status: starting hypothesis, not binding.** Everything here was proposed
> in v0.4 of the requirements ("Stack: proposal; confirm in spec 001").
> Claude Code should propose a stack in `tech-stack.md`, explain the
> trade-offs for each major choice, and treat an item as decided only once it
> is marked `Decided` in `decisions/decision-register.md`.
>
> Product constraints that the architecture must satisfy are in
> `docs/product/requirements.md` and `docs/compliance/privacy-security.md`.

---

## 1. Proposed stack

| Layer | Proposed choice | Notes from v0.4 | Review note `[REVIEW]` |
|---|---|---|---|
| Mobile | React Native + Expo, TypeScript (strict) | Alternative: Flutter | Strong candidate; retain as proposed stack. |
| Navigation | Expo Router | Two tabs in MVP: Path, You | Reasonable; retain. |
| State and data | TanStack Query + Zustand | — | Don't mandate both without defining responsibilities (client vs server state). Open question Q5. |
| Local storage | SQLite (expo-sqlite) + MMKV | Local-only for anonymous users; OS-level encryption; optional database encryption `[TBD]` | Needs justification: what belongs in each, and sync implications. Open question Q5. |
| Forms and validation | React Hook Form + Zod | Shared schemas for content, responses, AI output | Keep Zod as a validation standard. |
| Backend | Supabase (Auth, Postgres, Edge Functions) | Swiss region (Zurich) `[VERIFY availability]`; RLS | Strong candidate; validate hosting and requirements. Open question Q2. |
| AI gateway | Edge Function → provider adapters (Claude / Mistral / Apertus) | Per-user mode; limits enforced here | Keep a backend boundary; don't build multiple providers for the MVP. Open question Q3. |
| Notifications | expo-notifications (local reminders) | — | — |
| Export | Image card + PDF (expo-print or server) | PDF `[TBD for MVP]` | — |
| Release | EAS Build/Submit, TestFlight, Play internal testing | — | Reasonable. |
| Quality | ESLint, Prettier, Jest, RN Testing Library, Maestro, Sentry | — | Good candidates; finalise during setup. Sentry subject to privacy requirements (no personal content). |
| CI | GitHub Actions | Tests, type checks, linters on every change | — |
| Not in v1 | Subscriptions/RevenueCat, video hosting, Learn platform | Add when needed | — |

---

## 2. Content as data

Principle: **content is data, not code** `[DECIDED]`.

- Content (journey config, Erikson stages, values list) is versioned JSON,
  validated by schema in CI.
- Served from the backend and cached locally; a bundled copy ships with the
  app so Step 1 works offline from first launch.
- Proposed content sets: `journey-v1`, `erikson-8-v1`, `core-values-v1`
  (Appendix A — not yet provided).

---

## 3. Exercise engine (informative idea only)

> The v0.4 document states: *use this as informative, but don't commit to it
> as a fixed design choice.*
>
> `[REVIEW]` Recommendation: implement the four real exercises first and
> extract reusable types only where the commonality is demonstrated. Record
> the outcome in an ADR.

Idea: a small library of reusable exercise types, each built once; steps are
configuration.

| Type | Used by (MVP) | Response shape (sketch) |
|---|---|---|
| `staged_event_list` | Life Timeline | `{ stages: { stageId: [events≤3] }, definingMoment? }` |
| `pick_n_from_list` | Top 5 Values | `{ selected: [valueIds], custom: [..] }` |
| `ai_chips_review` | The Red Thread | `{ keywords: [], emotions: [], topics: [] }` |
| `ai_statement_generator` | My Purpose | `{ attempts: [{ text, createdAt }], accepted, edited? }` |
| `intro` | Step intro | none (illustration + text; optional video later) |
| future: `scale`, `card_sort`, `free_text`, `goal_setter`, `experiment_tracker` | Steps 2–5 | — |

Every AI exercise type must also support a manual mode (user-written chips /
statement).

### Example content config (illustrative only)

```json
{
  "journeyId": "journey-v1",
  "title": "A path to purposeful, whole life",
  "version": 1,
  "steps": [
    {
      "id": "know-thyself", "order": 1, "title": "Know Thyself",
      "subtitle": "Find your purpose in life",
      "status": "available",
      "intro": { "illustration": "step1.svg", "text": "…", "video": null },
      "exercises": [
        { "id": "life-timeline", "type": "staged_event_list", "estMinutes": 15,
          "config": { "stagesRef": "erikson-8-v1", "maxEventsPerStage": 3, "optionalExtra": "definingMoment" },
          "completion": { "minTotalEvents": 3 } },
        { "id": "top-values", "type": "pick_n_from_list", "estMinutes": 10,
          "config": { "listRef": "core-values-v1", "initialVisible": 50, "max": 5, "search": true },
          "completion": { "minSelected": 3 } },
        { "id": "red-thread", "type": "ai_chips_review", "estMinutes": 5,
          "dependsOn": ["life-timeline", "top-values"],
          "config": { "aiTask": "red_thread_v1", "manualFallback": true } },
        { "id": "purpose", "type": "ai_statement_generator",
          "dependsOn": ["red-thread"],
          "config": { "aiTask": "purpose_statement_v1", "maxRegenerations": 3, "editable": true,
                      "manualFallback": true, "producesArtefact": "purpose_statement" } }
      ]
    },
    { "id": "know-your-now", "order": 2, "title": "Know your now",
      "subtitle": "Audit your life & work", "status": "locked" }
  ]
}
```

---

## 4. Data model (draft hypothesis)

> `[REVIEW]` Starting hypothesis, not a final schema. Don't let it constrain
> the initial architecture unnecessarily.

Postgres; only registered users hold content.

```
profiles (id = auth.uid, display_name, locale, country,
          ai_mode [off | claude | eu_only], consent_terms_at,
          consent_ai_at, consent_ai_version, created_at)

exercise_responses (id, user_id, step_id, exercise_id, data jsonb,
          status [not_started | in_progress | completed],
          updated_at, client_updated_at)

step_progress (user_id, step_id,
          status [locked | available | in_progress | completed], completed_at)

artefacts (id, user_id, type, version, status [draft | accepted | stale],
          content jsonb, source_response_ids uuid[],
          created_by [user | ai | user_edited], ai_original text,
          prompt_version, created_at)

ai_usage (id, user_id, task, round_id, attempt_no, provider, region, model,
          prompt_version, tokens_in, tokens_out, latency_ms, created_at)
          -- no content; also used for anonymous sessions

reminders (id, user_id, step_id, remind_at)
```

- RLS on every user table (`user_id = auth.uid()`); AI-limit counters enforced
  server-side (including anonymous sessions, which have no content rows).
- The same logical schema exists locally in SQLite; anonymous users only have
  the local copy.
- Note: `ai_mode` includes `eu_only`, which is out of the MVP — see Q3.

---

## 5. Artefact fields (proposed)

Supports the behaviour rules in `requirements.md` §3:

- `version`
- `status`: `draft | accepted | stale`
- `sourceResponseIds` — which responses it was derived from (drives staleness)
- `createdBy`: `user | ai | user_edited`
- `aiOriginal` — original AI text kept when the user edits
- `promptVersion`

---

## 6. AI gateway (proposed implementation)

- Single endpoint `POST /ai/generate` with `task` =
  `red_thread_v1 | purpose_statement_v1`.
- Checks a recorded consent, enforces rate limits and regeneration limits,
  runs the server-side scrubbing check, routes to the provider adapter.
- Prompts live server-side and are versioned.
- Logs: `promptVersion`, model, provider, region, token counts, latency,
  round/attempt — **never the user's text**.
- Schema validation of output; one automatic retry; graceful fallback to
  manual mode.

### Output contracts (proposed)

| Task | Output | Constraints |
|---|---|---|
| `red_thread_v1` | `{ keywords: string[], emotions: string[], topics: string[] }` | about 4–8 per category, 1–3 words each, English |
| `purpose_statement_v1` | `{ statement: string }` | first person, 1–2 sentences, about 25 words max |

### Personal-data scrubbing module (proposed)

- Shared TypeScript module, e.g. `anonymise(text, context)`, usable on-device
  and in the gateway.
- Placeholders: user's name → `[ME]`; other people → `[PERSON_1]`, …; emails,
  phone numbers, URLs, addresses removed; exact dates → year.
- Runs on-device first; the gateway re-checks and blocks if obvious patterns
  remain; leaked placeholders are stripped from responses before display.

---

## 7. Sync (proposed)

- Registered users: local-first; **last-write-wins per exercise response**.
- This is separate from the `[DECIDED]` account-linking rule ("ask each time"
  when phone and account data conflict at sign-in). How the two interact must
  be made explicit — open question Q6.

---

## 8. Repository structure (proposed)

```
/apps/mobile     Expo app (app/, src/components, src/exercises, src/theme,
                 src/features, src/lib)
/supabase        migrations (schema + RLS), functions (ai-generate with provider
                 adapters, delete-account, export-data)
/content         journey JSON, erikson-8-v1, core-values-v1 — validated in CI
/docs            specs, ADRs, design brief, AI evaluation results
CLAUDE.md        architecture, commands, constitution, "never do" rules
```

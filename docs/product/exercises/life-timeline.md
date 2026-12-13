# Exercise S5: Your Life Timeline

- **Step:** 1 — Know Thyself · **Order:** 1 · **Duration:** about 15 min
- **Produces artefact:** Life Timeline (structured list by stage; visual
  timeline later)
- **Feeds:** The Red Thread (`red-thread.md`)

## Instruction

"Map your life timeline: major events, turning points, patterns. When did you
feel most alive?"

## Life stages `[DECIDED]`

Based on Erikson's eight stages of psychosocial development. For each stage
the user can type **up to 3 key events** `[DECIDED]`.

| # | Stage | Approx. age | Core tension (shown in info sheet) |
|---|---|---|---|
| 1 | Infancy | 0–1 | Trust vs. mistrust |
| 2 | Early childhood | 1–3 | Autonomy vs. shame/doubt |
| 3 | Play age | 3–6 | Initiative vs. guilt |
| 4 | School age | 6–12 | Industry vs. inferiority |
| 5 | Adolescence | 12–18 | Identity vs. role confusion |
| 6 | Young adulthood | 18–40 | Intimacy vs. isolation |
| 7 | Middle adulthood | 40–65 | Generativity vs. stagnation |
| 8 | Late adulthood | 65+ | Integrity vs. despair |

- Each stage has an info icon with a plain-language explanation and an
  example (original wording, written for this app).
- Users can skip a stage (not yet reached, or no memories — especially
  infancy). Ages are approximate hints.
- The mockup also shows a "Key defining moment of fulfillment" field.
  `[ASSUMPTION: keep as one optional field after the stages; confirm]`

## Actions

- **Next:** saves, completes the exercise (if the completion rule is met) and
  moves to the next exercise.
- **Save & finish later** (mockup label: "Save & Complete"): saves progress and
  returns to the step list with the exercise marked *in progress*
  `[DECIDED semantics]`. The label is renamed to avoid confusion with
  "complete".

## Acceptance criteria (draft)

- Autosave on input (debounced; see NFRs in `requirements.md` §6).
- Completion rule: at least 3 events in total. `[ASSUMPTION]`
- Maximum 3 events per stage, enforced gently.
- First free-text entry by an anonymous user triggers the storage info card
  (`requirements.md` §2.3).
- Cross-cutting states apply (`requirements.md` §1).

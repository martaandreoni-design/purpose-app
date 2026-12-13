# Exercise S8: My purpose (statement)

- **Step:** 1 — Know Thyself · **Order:** 4
- **Depends on:** The Red Thread
- **Produces artefact:** Purpose Statement (1 to 2 sentences)
- **Leads to:** Step completion (`screens.md` S9)
- **AI feature:** Feature B — Purpose Statement
- **Shared rules:** `requirements.md` §4 applies in full.

## Behaviour

- Header **"My purpose"**; highlighted card with the statement (example: "I
  streamline chaos to build things that work, for people, teams and the
  future.").
- Actions: **Regenerate** (secondary), **Edit** (secondary), **I love it**
  (primary).
- Unify the two mockup variants ("Generate new" and "Regenerate") into one
  control.
- If the user arrived via **"Write my own purpose"**, the card shows an empty,
  editable field with guided prompts instead of an AI statement, and
  Regenerate is hidden. `[TBD later: exact UI]`

## Generation rules `[DECIDED]`

- Each generation returns **1 statement**.
- The user can regenerate **up to 3 times** (initial + 3 = at most 4
  statements per round).
- The statement can be edited manually once generated.
- When the limit is reached, Regenerate is disabled with a kind message: "Make
  it yours by editing, or adjust your patterns and try again".
- Limits are enforced on the server, not just in the UI.
- **Round definition** `[ASSUMPTION]`: a round resets only if the user changes
  the Red Thread chips; a server-side daily cap still applies.

## AI Feature B: Purpose Statement

- **Input:** the user-edited chips (+ values, optionally selected timeline
  excerpts), after the same scrubbing (`requirements.md` §4.4).
- **Output:** first person, 1 to 2 sentences, concrete and warm, no clichés.
- Previous statements are passed as "avoid" context on regeneration.
- Exact schema and length limit → `proposed-architecture.md` §6.

## Acceptance criteria (draft)

- "I love it" saves the Purpose Statement artefact (versioned; on-device for
  anonymous users).
- Manual edits are stored together with the original AI text and are marked
  as user-edited AI output.
- Export: share as an image card (`requirements.md` §3).

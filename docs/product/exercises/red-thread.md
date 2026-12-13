# Exercise S7: The red thread (AI-assisted)

- **Step:** 1 — Know Thyself · **Order:** 3 · **Duration:** about 5 min
- **Depends on:** Life Timeline, Top 5 Values (gentle prompt if empty — see
  `user-journey.md` §3)
- **Produces artefact:** Red Thread (patterns) — chips by category
- **Feeds:** My purpose (`purpose-statement.md`)
- **AI feature:** Feature A — Red Thread extraction
- **Shared rules:** AI rules, consent, manual path and scrubbing are defined in
  `requirements.md` §4 and apply here in full.

## Instruction

"Based on your story and your values, here are some common patterns, emotions
and topics that define you."

## Behaviour

- Editable chips in three groups: **Keyword**, **Emotion**, **Topic**. The
  user can remove, edit and add chips.
- Primary CTA **"Generate My Purpose Statement"** (default; disabled if there
  are no chips).
- Next to it, a clearly visible secondary option **"Write my own purpose"**
  (the manual path, `requirements.md` §4.3).
- `[PROPOSED — post-MVP]` A middle option, "Suggest patterns on my phone"
  (on-device, no AI), may sit between the two later. **Not in the MVP.**

## AI Feature A: Red Thread extraction

- **Input:** Life Timeline events + selected values, after automatic
  scrubbing (`requirements.md` §4.4). The user's profile name and contact data
  are never included.
- **Output:** keywords, emotions and topics, grounded in the user's own words.
- **Content rules:** no invented events; neutral and non-clinical; English.
- Exact schema, item counts and lengths → `proposed-architecture.md` §6.

## Acceptance criteria (draft)

- Chips come from AI Feature A only after AI consent (just-in-time,
  `requirements.md` §4.2).
- Loading, error and offline states are required.
- AI disclosure line shown.
- If the user chooses "Write my own purpose" (or chose No AI), nothing is sent
  to AI; the user writes their own chips and statement with guided prompts
  (manual mode). `[TBD later: exact UI]`
- AI failure falls back gracefully to manual mode.

## Post-MVP note: on-device suggestions `[PROPOSED]`

Keep the chip input/output contract simple and stable so a local, zero-network
suggester could later use the same contract. If built, the proposal is a
lightweight deterministic pipeline (keyword scoring + curated emotion/topic
lexicons) rather than bundled on-device ML. Defer unless privacy positioning
demands it at launch. **Do not build any part of this in the MVP.**

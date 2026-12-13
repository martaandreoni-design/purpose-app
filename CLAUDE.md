# CLAUDE.md

This file tells Claude Code how to treat the material in this repository.
Read it before doing anything else. It will be extended later with commands,
conventions and "never do" rules once the stack is set up.

## Source of truth and decision authority

`README.md` and the documents under `docs/` contain the product requirements
gathered from the product owner (v0.4 of the requirements, restructured).
The original, unabridged document is kept at
`docs/source/requirements-v0.4.pdf` for reference.

These documents are the authoritative source for **product intent, MVP
boundaries and confirmed decisions**. They are not an instruction to implement
every technical suggestion they contain.

Every requirement carries a status tag. Treat the tags as follows:

1. `[DECIDED]` items are binding product decisions.
2. `[ASSUMPTION]` items were inferred and must not silently become decisions.
3. `[PROPOSED]` items are suggestions that need evaluation.
4. `[TBD]` items are still unresolved.
5. `[VERIFY]` items need external validation (legal, store rules, vendor facts).
6. `[IDEA]` items are possible future content with no commitment at all.
7. `[REVIEW]` items were added during the engineering review of v0.4; they are
   recommendations waiting for owner confirmation, not decisions.

The current status of key decisions is kept in
`docs/architecture/decisions/decision-register.md`. Open issues are kept in
`docs/open-questions.md`. When the two disagree with prose elsewhere, flag it;
do not choose silently.

## Order of precedence

When documents disagree, the higher one wins, and the conflict must be reported:

1. Explicit answers from the product owner in the current session.
2. `docs/architecture/decisions/decision-register.md` (and accepted ADRs).
3. Product principles and MVP scope (`README.md`, `docs/product/mvp-scope.md`).
4. Cross-cutting requirements (`docs/product/requirements.md`,
   `docs/compliance/privacy-security.md`).
5. Feature-level specifications (`docs/product/screens.md`,
   `docs/product/exercises/*`).
6. `docs/architecture/proposed-architecture.md` — technical starting hypotheses only.
7. `docs/source/requirements-v0.4.pdf` — historical reference.

## Rules

- Technical proposals in these documents are **starting hypotheses**, not
  binding architectural decisions. Propose, explain the trade-offs, and wait
  for confirmation before treating a technology choice as fixed.
- When requirements are ambiguous or contradictory, identify the issue and ask
  for clarification rather than inventing a resolution.
- Do not expand the MVP scope.
- Do not implement future functionality merely because the architecture
  anticipates it. Future functionality may influence extensibility, but must
  not add implementation complexity to the MVP unless there is a demonstrated
  requirement.
- Build the simplest architecture that supports the current requirements and
  their foreseeable evolution. Avoid speculative abstractions and premature
  generalisation. Extract shared abstractions (for example an exercise engine)
  only once the commonality has been demonstrated in real code.
- Never let privacy, consent or data-loss rules be weakened for convenience.
  They are product principles, not features.

## Bootstrap workflow (constitution phase)

The constitution files `vision.md`, `tech-stack.md` and `roadmap.md` do not
exist yet. They are to be generated in stages, not in one shot:

1. **Analyse.** Read everything. List product requirements, architectural
   constraints, confirmed decisions, assumptions, open questions,
   contradictions and premature implementation decisions. Do not write the
   constitution yet.
2. **Resolve.** Present the unresolved questions that materially affect the
   constitution (start with the "critical" list in `docs/open-questions.md`).
   Wait for the owner's answers.
3. **vision.md** — product constitution: vision, audience, value proposition,
   principles, core journey, MVP scope and boundaries, UX principles, privacy
   and ownership principles, definition of product success.
4. **tech-stack.md** — engineering constitution: technology choices *with
   rationale*, architecture, frontend/backend responsibilities, persistence
   and sync, AI integration principles, security and privacy architecture,
   code quality, testing strategy, conventions. Challenge unnecessary
   abstractions.
5. **roadmap.md** — delivery sequence: MVP objectives, phases, dependencies,
   technical foundations, feature order, future releases, explicit exclusions,
   milestones and completion criteria. A sequence, not a task list.
6. **Consistency review.** Check that the three files agree with each other
   and with this repository, and that no assumption has silently become a
   decision.

Copy-paste prompts for each stage are in `docs/bootstrap-prompts.md`.

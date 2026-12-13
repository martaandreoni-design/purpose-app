# Bootstrap prompts for Claude Code

Staged prompts for generating the project constitution. Run one stage per
message and review the output before moving on. Do not ask for all three
constitution files at once.

---

## Stage 1 — Analyse (no writing yet)

```
Read CLAUDE.md, README.md and everything under docs/ (you may consult
docs/source/requirements-v0.4.pdf for context).

Do NOT write any constitution files yet.

Produce an analysis with these sections:
1. Product requirements (what the product must do)
2. Architectural constraints (from requirements, privacy and compliance)
3. Confirmed decisions ([DECIDED])
4. Assumptions ([ASSUMPTION]) — must not become decisions
5. Open questions ([TBD]) and items to verify ([VERIFY])
6. Contradictions or inconsistencies between documents
7. Premature implementation decisions — technical choices stated without
   rationale or before they are needed

Reference file and section for every item.
```

## Stage 2 — Resolve critical ambiguities

```
From your analysis, list only the unresolved questions that materially affect
vision.md, tech-stack.md or roadmap.md. Start with Q1–Q5 in
docs/open-questions.md. For each, explain the impact and propose options with
trade-offs. Wait for my answers. Then update docs/open-questions.md and
docs/architecture/decisions/decision-register.md with my answers.
```

## Stage 3 — vision.md

```
Write vision.md (the product constitution). Include: product vision and
positioning, target audience, value proposition, product principles, core user
journey, MVP scope and explicit boundaries, UX principles, privacy and user
ownership principles, definition of product success.

Preserve the original vision. Clearly separate the MVP from future
functionality. Do not invent features. Do not include screen-level detail or
technology choices. Mark anything that is still an assumption.
```

## Stage 4 — tech-stack.md

```
Write tech-stack.md (the engineering constitution). Treat
docs/architecture/proposed-architecture.md as a starting hypothesis only.

For each major choice, give the rationale and the alternatives you rejected.
Cover: technology choices, application architecture, frontend/backend
responsibilities, data persistence and sync (including how account linking
and ongoing sync interact), AI integration principles, security and privacy
architecture, code quality standards, testing strategy, development
conventions.

Challenge unnecessary abstractions and speculative complexity. Every choice
must satisfy docs/product/requirements.md and
docs/compliance/privacy-security.md. Flag any choice that is not yet
confirmed in the decision register.
```

## Stage 5 — roadmap.md

```
Write roadmap.md from the agreed vision.md and tech-stack.md. Include: MVP
objectives, development phases, major capabilities and dependencies,
technical foundations, feature implementation order, future releases,
explicit exclusions, milestones and completion criteria.

It is a development sequence, not a task list. Do not invent features.
Individual tasks belong in the spec → plan → tasks workflow.
```

## Stage 6 — Consistency review

```
Review vision.md, tech-stack.md and roadmap.md against each other and against
README.md, docs/ and the decision register. Report:
- contradictions between documents
- any assumption or proposal that has silently become a decision
- any MVP scope expansion
- any requirement from docs/ that is missing from the constitution
Propose fixes; do not apply them until I confirm.
```

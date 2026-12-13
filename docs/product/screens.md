# Screen specifications (non-exercise screens)

Each screen becomes a feature spec. Acceptance criteria (AC) are drafts.
Exercise screens S5–S8 are in `exercises/`. Cross-cutting rules (data-loss
warnings, AI consent, manual path, cross-cutting states) are defined in
`requirements.md` and only referenced here.

---

## S1. Welcome 1

- Title "A path to purposeful, whole life", short welcome message and app
  purpose.
- CTA **"I'm ready"**.
- Shown on first launch only.

## S2. Welcome 2

- Intro to the journey and what Step 1 offers; illustration (no video in MVP).
- Optional name field.
- CTA **"Let's start"**.
- Secondary, non-blocking "Create account / Sign in" link.
- Storage notice for anonymous users → `requirements.md` §2.3.
- **AC:** Name stored locally (and synced once the user has an account); used
  for personalisation.

## S3. Journey overview (Path tab)

- Header; five numbered steps with title, subtitle and state (available / in
  progress / completed / locked).
- Step 1 CTA **"Let's make it happen"**, which becomes **"Continue"** when in
  progress.
- **AC:** In-progress step is visually distinct; locked steps follow
  `user-journey.md` §4.

## S4. Step: Know Thyself

- Back, progress bar, step badge, title, subtitle, illustration + intro text.
- Exercise list with title, description, duration and status:
  1. **Your Life Timeline** (about 15 min): "Visualize your personal journey and
     uncover meaning"
  2. **Your top 5 values** (about 10 min): "What do I believe in? What do I care
     about deeply?"
  3. **The red thread** (about 5 min): "We help you identify a purpose that feels
     YOU" (AI)
  4. **My purpose** (statement generation; part of the Red Thread flow in the
     mockup)

## S9. Step completion: Congratulations

- Illustration, quote (e.g. "The privilege of a lifetime is to become who you
  truly are." — Carl Jung `[VERIFY quote and attribution]`), summary, and a
  "Ready for the next step?" card for Step 2.
- **Actions:** Set a reminder (local notification); Go to Step 2 (follows
  `user-journey.md` §4).
- For anonymous users: "keep your work safe" card → `requirements.md` §2.3
  ("Create a free account so your purpose statement and answers are backed
  up.").
- **AC:** Shown once, when all Step 1 exercises are completed.

## S10. Account and data-safety prompts (anonymous users)

See `requirements.md` §2.3 for the full set of warnings and triggers.

---

## Screens still to design (needed for the MVP)

- Sign-in / create account / password reset
- AI consent and AI settings
- Account-linking and "use phone's or account's answers" screen
- You tab (artefacts, settings)
- Locked-step sheets and the "Coming soon" message
- Reminder setup
- "Keep your work safe" cards and delete-data warnings
- Privacy screens
- Info sheets
- Export / delete data
- Crisis-support message

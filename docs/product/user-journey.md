# User journey

The whole experience is one journey of five steps titled
**A path to purposeful, whole life** `[DECIDED]`.

> **Scope rule:** Steps 2–5 are product vision. They may inform architectural
> extensibility but must not add implementation complexity to the MVP. Only
> Step 1 is built.

## 1. The five steps

| # | Step | Subtitle (mockup) | Outcome for the user | MVP |
|---|---|---|---|---|
| 1 | Know Thyself | Find your purpose in life | Understand who you are: story, values, patterns, purpose statement | Built |
| 2 | Know your now | Audit your life & work | See where you stand across life areas | Locked |
| 3 | Set your mindset | Shift from stuck to creative | Break limiting patterns, raise energy, prepare for change | Locked |
| 4 | Prepare to act | Prioritise what matters | Choose focus areas, set goals and a path to execute them | Locked |
| 5 | Design in motion | Act, reflect, iterate | Tiny experiments and actions; track progress; learn; continue improving | Locked |

Step titles and subtitles come from the mockup and may be refined for the
holistic positioning.

### Step 1 exercises (MVP)

| Order | Exercise | Duration | Spec |
|---|---|---|---|
| 1 | Your Life Timeline | ~15 min | `exercises/life-timeline.md` |
| 2 | Your top 5 values | ~10 min | `exercises/top-values.md` |
| 3 | The red thread (AI-assisted) | ~5 min | `exercises/red-thread.md` |
| 4 | My purpose (statement) | part of the Red Thread flow in the mockup | `exercises/purpose-statement.md` |

### Focus areas (Step 4, future)

Chosen by the user in Step 4. Initial suggestion: Life direction,
Relationships, Wellness (body and energy), Career and work.
`[TBD: final list and whether users can add their own]`

### Possible content for later steps `[IDEA, not committed]`

- Step 2: Wheel of Life, energy audit, work audit.
- Step 3: limiting-belief reframing, energy practices.
- Step 4: priorities, goals per focus area, 90-day path.
- Step 5: experiment cards, weekly reflection, progress tracking, setback
  recovery ("back on track").

## 2. States

- **Exercise:** `not_started → in_progress → completed`.
- **Step:** `locked | available | in_progress | completed`, with a visible
  "in progress" cue in the journey view `[DECIDED]`.

State is saved automatically and the user returns to the same place. This
replaces a heavier "Pause path" mechanism from the mockup.

## 3. Ordering

- Within Step 1, exercises are recommended in order (Red Thread depends on
  Timeline + Values). Users may open them freely, but dependent exercises show
  a gentle prompt if prerequisites are empty. `[ASSUMPTION]`
- Steps unlock sequentially. `[ASSUMPTION; confirm]`

## 4. Locked steps (Steps 2–5) `[DECIDED: show a "Coming soon" message for now]`

- Shown in the journey list with a lock icon, title and subtitle.
- Tapping a locked step:
  - **Not signed in:** opens a sheet inviting the user to create a free account
    to continue the journey (an account is required to unlock steps).
  - **Signed in:** shows a "Coming soon" message (sheet or simple screen)
    saying this step is being built and will arrive in a future update. Exact
    copy `[TBD]`. No further action in the MVP (an optional "notify me" is a
    later nice-to-have).
- The "Coming soon" message is a placeholder: after the MVP, each step's pages
  are built one by one and replace it.
- The step completion screen's "Go to Step 2" follows the same logic.

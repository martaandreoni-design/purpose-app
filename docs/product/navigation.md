# Information architecture and navigation

## Screen hierarchy (MVP)

```
App
├── Onboarding (first launch)
│   ├── Welcome 1 → "I'm ready"
│   └── Welcome 2 → optional name → "Let's start" (account offered, optional)
└── Main (bottom tabs)
    ├── Path (default) → Journey overview (5 steps)
    │   ├── Step 1: Know Thyself → intro (illustration + text) + exercise list
    │   │   ├── Exercise: Life Timeline
    │   │   ├── Exercise: Top 5 Values
    │   │   ├── Exercise: The Red Thread (AI)
    │   │   └── Exercise: My Purpose (AI) → Step Completion
    │   └── Steps 2–5: locked (see user-journey.md §4)
    └── You → Artefacts, Account (sign in / create), AI settings,
              Reminders, Privacy, Export/Delete data
```

## Rules

- The MVP has **two tabs: Path and You**. The Learn tab is hidden until it
  exists `[DECIDED: outside MVP]`.
- The hamburger menu from the mockup is not needed in the MVP; its likely
  contents (settings, about, help) move into the You tab `[ASSUMPTION]`.
- **Global controls:** Back, progress bar, exit with autosave.
- For step/exercise states, ordering and locked-step behaviour see
  `user-journey.md`.

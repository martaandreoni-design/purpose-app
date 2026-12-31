---
name: figma-ui
description: Build every screen, component and UI pattern of the My Purposeful Life app from the owner's Figma library, in React Native with native iOS and Android behaviour and responsive layout. Use this skill whenever a task creates, changes, styles or reviews anything a person sees or touches in this app - screens, buttons, pills, cards, sheets, dialogs, tabs, headers, navigation, icons, illustrations, colours, fonts, spacing, the theme file, empty or error states - even if Figma or "design" is not mentioned, and for any roadmap phase that has a screen. Also use it to refresh the saved Figma data.
---

# Figma UI

The owner designed a component library in Figma. The app must look like that
library and behave like a real iOS or Android app. This skill gets you to the
right component fast, and stops you from inventing a second design system.

Two rules settle most questions:

- **Figma leads on look, layout, pictures and words.** Colours, type, spacing,
  shapes, illustrations, copy, and which component is used where. The copy in
  `specs/` and `docs/` is only a reference.
- **The platform leads on behaviour.** Back, tabs, sheets, keyboard, scrolling,
  safe areas, text size and screen readers. People already know how their phone
  works, so a pretty copy of a native control that behaves differently is a bug.

`specs/` leads on rules and scope. If Figma and the specs clash, stop and ask.
Known clashes are in section E of `docs/open-questions.md`.

## The saved library comes first

The Figma plan allows about **20 reads a month**. One careless session uses them
all, and then nobody can check a design. So the library is saved here:

| File | Read it when |
|---|---|
| `references/components.md` | Always. Every component, its node ID, its variants, its code file |
| `references/tokens.md` | You need a colour, text style, space, corner or shadow |
| `references/screens.md` | You build a screen. Lists the components on each one |
| `references/screens/*.png` | You build a screen. Look at the picture first |
| `assets/illustrations/*.svg` | A screen has a picture. The nine we need are here |
| `references/native-patterns.md` | You touch navigation, sheets, dialogs, lists, inputs or layout |
| `references/figma-sync.md` | A detail is missing here, or Figma has changed |

Search components and all 549 icons without using a Figma read:

```bash
node .claude/skills/figma-ui/scripts/find.mjs pencil edit
```

## Workflow

### 1. Name the parts

Look at the screen's picture and its row in `screens.md`. List each visible part
and the library component it comes from. If the screen is not in Figma, find the
closest screen that is, and reuse its structure.

### 2. Find each component, in this order

Stop at the first match.

1. **Already in code.** Check the "Code" column in `components.md`, then search
   `src/components/`. Reuse it. Add a variant if Figma has one.
2. **In the saved library.** Build it from the saved details.
3. **In Figma, but details are missing here.** Read that one component, using
   `figma-sync.md`. Save what you learn, so nobody reads it twice.
4. **A mix of library parts.** Many "missing" components are a card, a text
   style and a button together. Compose them.
5. **Really missing.** Only now make a new one. See below.

Do not guess a value that is not in the saved files. Read it, or ask the owner. A
guessed value looks finished, so nobody notices that it is wrong.

### 3. Build it

- Build only the variants this screen needs. The specs say no full library first.
- All colours, text styles, spaces and corners come from the `theme` file. If the
  theme does not exist yet, that is roadmap phase 2: tell the owner.
- Use the matching pattern in `native-patterns.md` for navigation, sheets,
  dialogs, lists and inputs.
- Cover the states a finger can cause: default, pressed, disabled, and selected
  or focused where they apply. Figma's "Hover" states are for the web; skip them.
- Figma frames are 393 × 852, but phones are not. Fit every element of the frame
  on the screen: let gaps and pictures shrink first. Scroll only if the Figma screen
  holds more than one screen of content, or as a fallback for large text.
- Saved copy and pictures can be out of date. Before you build a screen, read its
  node in Figma once (one read).
- Adding a package needs the owner's yes, as `specs/tech-stack.md` says.

### 4. Check it

```bash
node .claude/skills/figma-ui/scripts/check-ui.mjs <files you changed>
npm run check
```

The first command finds raw colours, raw sizes and layouts that break on small
phones. Then run the app and compare it with the Figma picture:

- [ ] iOS and Android, both side by side with the Figma picture
- [ ] 360 wide (small Android) and 440 wide (large iPhone); nothing cut off
- [ ] Largest system text size; buttons still reachable by scrolling
- [ ] Back works: iOS edge swipe, Android back button and gesture
- [ ] Keyboard open: the field and its button are visible
- [ ] Every control is at least 44 × 44 (48 × 48 on Android) and has a label

Say plainly which of these you did not run.

### 5. Report and record

Update the "Code" column in `components.md`. Then tell the owner, briefly:

- **Reused / built from Figma / new** components
- **Differences from Figma**, and why
- **Problems in the design** itself, such as weak contrast

## When a component is really missing

1. Say which searches you did and what came closest.
2. Design it from existing parts: same tokens, corners, heights and text styles as
   its nearest relative. A new colour or size means a new decision, so ask.
3. If it is a standard control, such as a date picker or a switch, use the native
   one with our tint colour. Do not draw your own.
4. Mark its row in `components.md` with "New, not in Figma", so the owner can add
   it to the library or replace it.

## Help from other skills

Use these when they are installed. This skill wins on tokens and components.

| Skill | Use it for | Watch out |
|---|---|---|
| `figma:figma-design-to-code` | Required before `get_design_context` | It returns web code. Translate it to React Native |
| `figma:figma-use` | Required before `use_figma` | Read only, unless the owner asks for edits |
| `icons8:ux-check` | Empty, loading, error and overflow states | Its rules are for the web. Skip Tab keys and URLs |
| `icons8:ui-polish` | Alignment, nested corners, contrast | Skip hover and CSS advice |
| `icons8:ux-writing` | Labels, errors and empty states | Our voice is in `specs/mission.md` |

Do not take icons or illustrations from Icons8 or elsewhere. The library has its
own, and a second style would show at once.

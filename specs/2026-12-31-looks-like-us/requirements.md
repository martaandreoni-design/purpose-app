# Phase 2: It looks like us. Requirements

This file says **what** we build and **why**. `plan.md` says how to build it.
`validation.md` says how to check it.

**Tags.** No tag means decided. `[PROPOSED]` means the owner must still confirm
it.

## 1. The goal

From the roadmap:

> Colours, fonts and spacing come from Figma. One sample screen shows a title,
> text and a button.

After this phase, every new screen can use the same look. Nobody has to copy
values from Figma again.

## 2. Context

- **Today.** The app opens and shows its name in plain black text on white.
- **Our look.** The owner designed it in Figma. It is calm, warm and grounded. The
  values are saved in `.claude/skills/figma-ui/references/tokens.md`, so we do not
  need to open Figma.
- **Next.** Phase 3 saves the first data on the phone. Phase 4 builds the real
  Welcome screens, and they replace our sample screen.

**One word to know:** the **theme** is one file that holds all our colours, text
styles, spaces and corners. Screens take their values from it.

## 3. What we build

1. **The theme file**, with the values from `tokens.md`:
   - all colours
   - all 16 text styles
   - all spaces and corners
2. **Two fonts**, built into the app: **Fraunces** for titles and **Manrope** for
   everything else.
3. **One button.** It is the big violet button from Figma ("Button / Core",
   Primary, Big).
4. **One sample screen.** It replaces the plain screen from Phase 1.
5. **One picture.** The rainbow from the first Welcome screen.

### The sample screen

It is the first Welcome screen in Figma ("Welcome screen 0", node 95:694), with
its picture and its words. The owner asked for this on 2026-12-31. Before, the
screen had other words and no picture.

| Part | Content | Look (names from `tokens.md`) |
|---|---|---|
| Background | – | Colour `yellow`, Light |
| Picture | Illustration / Rainbow | Up to 346 wide, centred. Smaller on small phones |
| Title | Design a meaningful life | Style Display, colour `violet`, left aligned |
| Text | Welcome to this deeply transforming journey designed to change your life and career into one full of purpose! (new line) This app offers you the most effective coaching methods right in your pocket. | Style Body, colour `muted`, left aligned |
| Button | What to expect? | Fill `violet`, text Strong in `canvas`, centred |

Phase 4 adds the other three Welcome screens.

### Rules for the screen

- The title is marked as a heading for screen readers.
- The picture is only decoration. Screen readers skip it.
- All text grows when the person chooses larger text on their phone.
- Everything fits on one screen, also on a small phone. The picture and the gaps
  shrink. It scrolls only when the text cannot fit, for example with large text.
- Nothing hides behind the camera, the clock or the edges of the screen.

### Rules for the button

- It is at least 48 high. It grows with larger text.
- Screen readers say its name and that it is a button.
- It shows that it is being pressed. Figma does not draw this, so we suggest:
  slightly see-through on iPhone (opacity 0.85), and the usual Android ripple in
  light violet on Android. The owner confirmed this on 2026-12-31.
- **A tap does nothing else.** There is no next screen yet.

## 4. What we do not build

| Not in this phase | When |
|---|---|
| Other pictures, and icons | The first phase that shows one |
| The other 3 Welcome screens, and showing them only on first launch | Phase 4 |
| Other buttons: secondary, small, disabled, green | When a screen needs them |
| Shadows | When a screen needs them |
| Other components, such as cards and pills | When a screen needs them |
| Dark mode | After the first MVP |
| A special layout for tablets | Not planned yet |
| Our own app icon and start image | Not planned yet |

Do not add these now, even if they look easy.

## 5. Decisions

The owner confirmed these on 2026-12-31:

| Decision | Reason |
|---|---|
| The sample screen shows **a title, a text and one button**. | It proves the look with little work. |
| We add **three free packages**: `expo-font`, `@expo-google-fonts/fraunces` and `@expo-google-fonts/manrope`. | We do not have to manage font files by hand. |
| The fonts are **built into the app**. | They work offline and show at once. |
| The sample screen uses **the picture and words of Figma's first Welcome screen**. | It shows the real design. |
| We check on **the iPhone simulator, the Android emulator and a real Android phone**. | The same as Phase 1. |

These come from `specs/tech-stack.md`:

- There is **one** theme file. Screens and components never contain raw colours.
- We build a component only when a screen needs it.
- Touch areas are at least 44 × 44 points. Contrast follows WCAG AA, the usual
  standard for text that is easy to read.

These are small technical choices. The owner can still change them:

- The picture is saved as PNG in three sizes, made from the Figma SVG. So we
  need no package to draw SVG.
- The theme is `src/theme.ts`. The button is `src/components/Button.tsx`.
- We include only the four font weights that our text styles use: Fraunces 400 and
  600, and Manrope 400 and 700. Two details in Figma need Manrope 300 and 800. We
  add those when we build their screens.

## 6. What we need from people

- **The owner** looks at the sample screen next to the Figma picture. They confirm
  the look of the pressed button.
- **The person who builds** has the Mac set up from Phase 1. They do not need
  access to Figma.

## 7. Privacy and security

This phase collects nothing, saves nothing and sends nothing. The fonts are inside
the app, so the phone never downloads them from Google.

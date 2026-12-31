# Tokens

In code, these values are in `src/theme.ts` (without shadows). Keep the two the same.

Read from the Figma variables on 2026-12-31. Light mode only; dark mode is out of
the MVP.

## Colours

| Name | Value | Use |
|---|---|---|
| ink | `#24212e` | Main text |
| muted | `#625d70` | Secondary text |
| violet | `#533b78` | Main brand colour: buttons, links, selected |
| lavender | `#f0eaf3` | Quiet surfaces, selected tab |
| canvas | `#f8f6fe` | App background, fill of secondary buttons |
| white | `#ffffff` | Cards, sheets, inputs |
| border | `#dcdbdd` | Decorative outlines only (see Contrast) |
| disabled | `#e5e2e9` | Disabled fills |
| black | `#000000` | Titles on exercise screens |

| Accent | Light (background) | Soft | Mid | Deep |
|---|---|---|---|---|
| mint | `#e4f2eb` | `#b1d4c5` | `#7eb39e` | `#376c59` |
| peach | `#fae9e4` | `#ebb8aa` | `#d99183` | `#a94e40` |
| yellow | `#f9f4ed` | `#ebd08c` | `#d5ac50` | `#8a651c` |
| violet | lavender | `#bfaed3` | – | violet |

**Colour families.** Each part of the journey has its own colour. Know Thyself is
mint: a mintLight background, with mintDeep buttons, pills and labels. Welcome and
Home use violet. So a button takes its colour from the screen's family; it is the
same component, not a second one.

Some swatch labels on the Foundations page show older values (for example border
`#8C7C99`). The variables above are newer and win.

## Contrast (calculated, WCAG AA)

Text needs 4.5 to 1. Large text and the outline of a control need 3 to 1.

| Pair | Ratio | Result |
|---|---|---|
| ink or violet on any light background | 7.8 or more | Good |
| muted on any light background | 5.3 or more | Good |
| mintDeep on mintLight | 5.27 | Good |
| white on violet / on mintDeep | 9.27 / 6.08 | Good |
| peachDeep on peachLight | 4.63 | Good |
| yellowDeep on lavender | 4.49 | Just fails for small text |
| canvas on violet / on mintDeep (button text) | 8.66 / 5.68 | Good |
| peachDeep on white (error text) | 5.45 | Good |
| yellowDeep on white (warning text) | 5.30 | Good |
| white on mintMid (timeline card) | 2.38 | **Fails.** Known problem F2. Ink on it is 6.63 |
| border on white | 1.38 | **Too weak** as the only edge of an input or control |

The border colour is fine around a card. For an input or an empty checkbox, use
muted or tell the owner. Never fix a colour silently.

## Type

Fraunces for titles, Manrope for everything else. Figma has **no saved text
styles**, so the names are ours. The values were read from the components and the
screens on 2026-12-31.

| Style | Font | Size / line | Used for |
|---|---|---|---|
| Display | Fraunces Regular | 40 / 49 | Welcome titles, violet |
| Title | Fraunces SemiBold | 32 / 39 | Screen titles, black. Success: Regular, violet |
| Card title | Fraunces Regular | 25 / 31 | Card / Configurable |
| Sheet title | Fraunces Regular | 24 / 30 | Sheet, modal, dialogue |
| Quote | Fraunces SemiBold | 24 / 30 | The purpose statement |
| Quote small | Fraunces Regular | 20 / 25 | Inspiring people |
| Heading | Manrope Bold | 20 / 27 | Life stage name, big Path selector |
| Strong | Manrope Bold | 16 / 22 | Big button, pill L, Path selector, step number |
| Body | Manrope Regular | 16 / 22 | Introductions, options, text field. Text area: line 24 |
| Action | Manrope Bold | 15 / 20 | Text button, selected pill M |
| Support | Manrope Regular | 15 / 20 | Second line in a big card |
| Message | Manrope Regular | 15 / 22 | Text in a sheet, modal or dialogue |
| Small strong | Manrope Bold | 14 / 19 | Small button, pills M and S, field label |
| Small | Manrope Regular | 14 / 19 | Second line in a small card. Ages: Light |
| Help | Manrope Regular | 13 / 18 | Help and error text. Error on a text area: Bold |
| Label | Manrope Bold | 12 / 16 | "STEP 1", "5 MIN", section labels |

**Differences inside Figma.** The bottom navigation uses the font Inter, 10 / 12. That
clashes with "Manrope for everything else", and our native tab bar uses the system
font in any case. Pill M is 15 when selected and 14 when not, so its width would
jump; use 14 for both.

## Space, corners, shadows

- **Space:** 4, 8, 12, 16, 24, 32, 48
- **Corners:** 8, 12, 16, 24, and 999 for pills and buttons. Checkbox: 6
- **Screen edges:** Figma draws 25 to 28 from the side. Use **24**, the nearest
  step. Welcome text sits at 51; use 48.
- **Shadows:** three for the bottom navigation, one for the sheet, one for the
  modal. Cards have no shadow.

| Shadow | Layers (y, blur, spread, colour) |
|---|---|
| Floating | 0 8 25 -2 `rgba(38,41,46,.105)` + 0 1 5 -1 `rgba(38,41,46,.035)` |
| Diffuse | 0 13 32 -4 `rgba(79,60,37,.085)` |
| Close | 0 2 8 0 `rgba(66,58,45,.11)` + 0 1 2 0 `rgba(66,58,45,.035)` |
| Sheet | 0 -4 22 0 `rgba(36,33,46,.1)` |
| Modal | 0 8 26 0 `rgba(36,33,46,.15)` |

The backdrop behind a sheet or modal is ink at 46%.

# Components

Every component in the Figma library, read from Figma on 2026-12-31. Sizes are
width × height in points. Colours and text styles are names from `tokens.md`.
Padding is written vertical / horizontal.

- **Code** is the file in our app. Fill it in when you build the component.
- A node ID with a set (such as Button 20:40) holds all its variants.
- "Family colour" means violet, or mintDeep on Know Thyself screens.
- Widths come from Figma's frames. In code, fill the space instead.

## Actions

| Component | Node | Variants and size | Code |
|---|---|---|---|
| Button / Core | 20:40 | Style Primary, Secondary. Size Small 32 high, Big 48 high. Width Hug, Fill | `src/components/Button.tsx` (Primary Big only) |
| Text button | 23:133 | Icon left, right, none. 28 high | – |
| Icon button | 99:2662 | 45 × 45 round | – |

- **Button Big:** padding 12/24, gap 8, corner 999, text Strong.
  **Small:** padding 4/12, gap 8, text Small strong.
- **Primary:** fill in the family colour, text canvas. **Secondary:** fill canvas,
  1 wide outline and text in the family colour.
- Figma has no pressed or disabled button. Pressed, confirmed by the owner on 2026-12-31:
  opacity 0.85 on iPhone, a `violetSoft` ripple on Android. Disabled is our proposal until
  the owner draws it: fill `disabled` with muted text, as the text field does.
- **Text button:** padding 4, gap 4, text Action in violet, icon 18 in violet.
- **Icon button:** white circle, black icon 24. Inside a card it has a 1 wide border.
- **Actions bar** is a pattern, not a component: Secondary and Primary Big side by
  side, equal width, 8 apart ("Save" and "Next", "Cancel" and "Add").

Button nodes: Primary Big Hug 20:32, Primary Big Fill 20:36, Secondary Big Hug
20:34, Secondary Big Fill 20:38, Primary Small Hug 20:24, Secondary Small Hug
20:26, Primary Small Fill 20:28, Secondary Small Fill 20:30.

## Selection

| Component | Node | Variants and size | Code |
|---|---|---|---|
| Choice pill | 14:45 | Selected, Deselected. Icon left, right, none. L 48, M 36, S 28 high | – |
| Filled pill | 109:4319 | Selected part of the segmented control. 36 high | – |
| Segmented control | 109:4402 | Left, Right. 267 × 47. Not used on a screen | – |
| Checkbox | 61:115 | Unchecked, Checked, Indeterminate. Default, Pressed, Disabled. Row 48 high | – |
| Radio option | 63:246 | Outlined, Plain. Selected, Unselected. Row 52 high. Not on an MVP screen | – |
| Slider | 3:150 | Page 62:757, not read. Not on an MVP screen | – |

| Pill size | Padding | Gap | Icon | Text | Used for |
|---|---|---|---|---|---|
| L | 12/16 | 8 | 20 | Strong | Timeline events |
| M | 8/12 | 8 | 16 | Small strong (Action when selected) | Keywords |
| S | 4/8 | 4 | 16 | Small strong | "Reflection tip", "Generate / Write yourself" |

- **Selected:** fill lavender, 1 wide violet outline, violet text.
  **Deselected:** fill canvas, 1 wide border, ink text, violet icon.
- **Keywords** use a white fill instead of canvas.
- **"Reflection tip":** fill mintLight, outline and text mintDeep, icon
  `comment-smile`.
- **"Generate / Write yourself":** two S pills, 8 apart, centred. The active one is
  filled mintDeep with white text. The other is white with a mintDeep outline and
  text.
- **Checkbox:** box 24, corner 6, text Body in ink. Unchecked: white, 2 wide muted
  outline. Checked: violet with a white tick. Pressed: ink instead of violet; empty
  box is lavender with an ink outline. Disabled: fill `disabled`, muted tick and text.
- **Radio option:** corner 16, padding 12/16, gap 8, white, 1 wide border. Mark is
  20: violet with a white dot of 8, or white with a 2 wide muted outline.

## Text input

| Component | Node | Variants and size | Code |
|---|---|---|---|
| Text field | 69:452 | One line, 52 high. Label and help text on or off | – |
| Text area | 71:554 | Standard 100 high, Expanded 160 high (the box only) | – |

- **Text field:** corner 12, padding 0/16, text Body. Label above in Small strong,
  11 apart. Help text below in Help, 11 apart.
- **Text area:** corner 12, padding 14/16, text Body with line height 24. Label
  above in Small strong, 8 apart. Skip the "Resizable" one; it is for the web.

| State | Outline | Fill | Text |
|---|---|---|---|
| Empty | 1 border | white | muted |
| Filled | 1 border | white | ink |
| Pressed | 1 violet | lavender | as before |
| Focus | 2 violet, plus a 3 wide lavender ring on the text field | white | as before |
| Error | 1 peachDeep (2 on the text area) | white | ink, help text peachDeep |
| Warning | 1 yellowDeep | white | ink, help text yellowDeep |
| Success | 1 mintDeep | white | ink, help text mintDeep |
| Read-only | 1 border | canvas | ink |
| Disabled | 1 disabled | disabled | muted, label muted |

Warning, success, read-only and disabled were read on the text field only. An error
needs words as well as a colour.

## Cards and lists

| Component | Node | Variants and size | Code |
|---|---|---|---|
| Path selector | 72:70 | Six layouts, see below | – |
| Card / Configurable | 80:145 | Picture above or below the title, 16:9 or square, with or without arrows | – |
| Inspiring people carousel | 124:172 | 3 people. Card with photo and arrows, dots below | – |
| Image | 109:4228 | Rectangular 16:9, Square. Corner 12 | – |
| Card / Exercise | 3:123 | Foundations page only. On no screen; use Path selector | – |
| Card / Saved artefact | 3:130 | Foundations page only. Label, serif title, "Edit" link | – |
| Step row / Current | 3:142 | Older. Use Path selector | – |
| Badge / In progress | 3:158 | Foundations page only. Small lavender pill | – |

**Path selector.** All: white, 1 wide border, corner 16, padding 16, gap 16, text
column gap 4, arrow in muted.

| Layout | Node | Height | Text | Extra |
|---|---|---|---|---|
| Icon right + arrow (Home) | 72:49 | 78 | Strong, then Small muted | Badge 36 round, icon 24 violet, 8 to the 18 arrow |
| Big illustration (Know Thyself) | 112:5245 | 105, or 125 with two lines | Heading, then Support muted, then Label violet ("5 MIN") | Picture 68, corner 12, on mintLight |
| Big image and time | 99:2873 | 105 | As above | Photo 68, corner 8 |
| Numbered | 72:12 | 78 | Strong, then Small muted | Step marker 36 |
| Icon left | 72:23 | 78 | Same | Lavender badge 36 |
| Image left | 72:39 | 78 | Same | Photo 36, corner 8 |

**Card / Configurable:** white, 1 wide border, corner 24, padding 24, gap 16
between content and link, 8 inside. Label violet, 12, then Card title, then Support
muted. Square picture 144, corner 12.

**Inspiring people carousel:** the same card with a square photo and two Icon
buttons (8 apart) at the right of the photo. Label mintDeep: the name in capitals,
then the role. Then Quote small in ink. Dots 12 below the card.

**Plain white card** (values list, purpose statement, write yourself): white,
corner 12, no border. **Timeline card:** mintMid, corner 12.

## Progress and position

| Component | Node | Variants and size | Code |
|---|---|---|---|
| Step marker | 21:31 | Number 1–6 Selected, Unselected. Icon Selected 21:24. Outline progress 67:12. 36 round | – |
| Stepper | 21:58 | Horizontal, Vertical. 1–6 steps | – |
| Progress bar | 58:91 | Step 1–5. 44 high with label | – |
| Swipe card dots | 109:4271 | Position 1, 2, 3. 8 high | – |
| Loading wheel | 68:2 | 36 × 36. Use the native spinner, tinted | – |
| Scrolling bar | 99:3750 | 8 wide. Use the native scroll indicator | – |

- **Step marker:** text Strong. Selected: violet with white text. Unselected: white,
  1 wide border, ink text. Done: violet with a canvas tick, 24.
- **Outline progress:** white, a 3 wide `disabled` ring, violet arc over it.
- **Stepper:** markers joined by a line, 1 wide, in border. On Home it sits left of
  the cards, 12 apart. Centre each marker on its card; do not use fixed line lengths.
- **Progress bar:** label Small strong in ink, count Small in muted, on one row. Track
  17 below: 8 high, round, border colour, with violet on top.
- **Dots:** 4 apart. Current 24 × 8, others 10 × 8, round. Violet and border; on Know
  Thyself mintDeep and mintSoft.

## Navigation and overlays

| Component | Node | Variants and size | Code |
|---|---|---|---|
| Bottom navigation | 101:676 | 2–5 tabs, three shadows. 60 high. Home uses 3 tabs, 224 wide, Floating | – |
| Bottom sheet | 82:308 | Modal, Standard, Text only | – |
| Modal | 82:218 | Compact, Walkthrough, Text and illustration | – |
| Dialogue | 82:183 | One or two actions. No dark backdrop | – |
| Back | 23:134 | The Text button with its icon left, and the previous title | – |

- **Bottom navigation:** white pill, padding 4. Each tab 52 high, icon 24, label 4
  below, both black. Selected tab lavender. Icons: Path `Home 13`, Learn
  `Video_Player`, You `Seeding`.
- **Shared by sheet, modal and dialogue:** white, 1 wide border, corner 24. Title in
  Sheet title, ink. Message in Message, muted. Close is a 48 × 48 area with a 24
  `Cross` in ink. Backdrop is ink at 46%.
- **Bottom sheet:** top corners only. Padding 12 top, 24 sides, 32 bottom; gap 16.
  Grabber 36 × 4, muted, centred.
- **Modal and Dialogue, compact:** padding 20 top, 24 elsewhere; gap 24; 16 from the
  screen edges.
- **Modal, Text and illustration ("Reflection tip"):** padding 24, gap 16. Picture 78
  on lavender, corner 16. Close at the top right. The text scrolls.

For how these behave on each phone, read `native-patterns.md`.

## Pictures

The nine pictures on our screens are saved as SVG in `assets/illustrations/`. They
are square (240) and see-through. Copy them into the app when a screen needs one.

| Picture | Node | File | Used on | Code |
|---|---|---|---|---|
| Illustration / Rainbow | 94:28 | rainbow.svg | Welcome 0 | `assets/illustrations/rainbow*.png`, used in `app/index.tsx` |
| Illustration / Coral | 94:238 | coral.svg | Welcome 1, success | – |
| Illustration / Sea sun | 94:200 | sea-sun.svg | Welcome 2 | – |
| Illustration / Eye | 90:66 | eye.svg | Welcome 3 | – |
| Illustration / Moon | 90:16 | moon.svg | Purpose statement card, at 120 | – |
| Symbol / Steps | 76:130 | steps.svg | Know Thyself: timeline | – |
| Symbol / Bowl | 76:163 | bowl.svg | Know Thyself: values | – |
| Symbol / Leaf | 76:202 | leaf.svg | Know Thyself: red thread | – |
| Symbol / Arch | 76:85 | arch.svg | Know Thyself: My purpose | – |
| Icons | 12:4 | – | 549 icons, 8 variants each. Search `icons.tsv` with `find.mjs` | – |

The four symbols had a white square behind them in Figma. We left it out, because the
screens put them on mintLight.

Also in Figma (page 28:207), not saved: Illustration Sunrise 94:86, Leaf 94:128, Daisy
94:179, Sprig 90:52, Mountain sun 90:96, Pebbles 87:8, Arches 87:31, Dotted bowl
87:43, Vase 87:59; Symbol Halo 76:82 (its version 76:55 is in the "Reflection tip"
modal). Page 147:1145 holds inspiration only; never ship from it.

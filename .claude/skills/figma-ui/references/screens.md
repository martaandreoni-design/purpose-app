# Screens

Figma page 95:693. Frames are 393 × 852. Pictures are in `screens/`, at 71% size.
The names in Figma have typos (list: F10 in `docs/open-questions.md`). Do not copy
them into the app.

| Screen | Node | Picture | Background | Built from |
|---|---|---|---|---|
| Welcome 0 | 95:694 | welcome-0 | `#f5f2ec`, not a variable. Use yellowLight | Rainbow, Display, Body, Primary Big Hug |
| Welcome 1 | 95:732 | welcome-1 | mintLight | Coral, Label, Display, Body, Secondary Big Hug |
| Welcome 2 | 95:766 | welcome-2 | peachLight | Sea sun, Label, Display, Body, Secondary Big Hug |
| Welcome 3 | 95:793 | welcome-3 | canvas | Eye, Label, Display, Body, Primary Big Hug |
| Home | 95:824 | home | yellowLight | Title, Body, vertical Stepper, 5 Path selectors, Bottom navigation |
| Know Thyself | 99:2488 | know-thyself | mintLight | Back, Title, Body, 4 big Path selectors |
| Your life timeline | 99:2957 | timeline | mintLight | Back, Title, Body, tip pill S, swipe cards (mintMid) with pills L, Actions bar |
| Timeline, add event | 99:3492 | add-event-sheet | mintLight | Bottom sheet, Text area, Actions bar |
| Timeline, event added | 112:5046 | – | mintLight | As timeline. A filled pill shows a pencil instead of a plus |
| Reflection tip | 112:4977 | tip-modal | mintLight | Modal |
| Your values | 99:3610 | values | mintLight | Back, Title, Body, tip pill S, white card with Checkboxes, Actions bar |
| The red thread | 99:3755 | red-thread | mintLight | Back, Title, Body, tip pill S, pills M (cross to remove, plus to add), Actions bar |
| My purpose, generate | 99:3915 | my-purpose-generate | mintLight | Card / Configurable, dots, two pills S, card with Moon and statement, Text button, Actions bar |
| My purpose, write | 111:4442 | my-purpose-write | mintLight | The same top, then a card with two Text areas, Text button, Actions bar |
| Success | 99:4038 | success | mintLight | Coral, Label, Title, Body, Actions bar |

The two My purpose pictures show only the lower half. The upper half, with the
"Inspiring people" card, shows a real person, so it is not saved in this public
repository.

## The exercise screen pattern

All four exercises share one layout, from top to bottom:

1. Back, with the title of the previous screen
2. Title, then an introduction of up to three lines, 8 apart
3. "Reflection tip" pill, on the right
4. The content of the exercise
5. Actions bar: "Save" (secondary) and "Next" (primary)

Keep the order and spacing the same on each. Write the second exercise before you
extract shared code, as `CLAUDE.md` asks.

## Measured layout

Positions are from the top of a 393 × 852 frame. Use them for the order and the gaps,
not as fixed positions. Side edges vary from 25 to 28 in Figma; we use 24.

| Screen | Layout |
|---|---|
| Welcome | Picture 325 (346 on Welcome 0) from 61. Label, 8, Display, 16, Body in muted. Text is 295 to 307 wide, left aligned. Button centred, at 711 |
| Home | Title, 8, Body. 16 below: stepper, 12, then the cards, 18 apart. Icon badges: mintLight for paths 1 and 2, peachLight for 3 and 4, lavender for 5 |
| Know Thyself | Back at 58. Title at 101, 8, Body. Then a line of 12 / Regular in mintDeep, and the cards, all 12 apart |
| Exercise, top | Back at 58. Title at 101, 8, Body in muted, 12, "Reflection tip" on the right |
| Timeline | 16 below the pill: card 314 wide. Inside: Heading and age in white, 2 apart, at 26 from the card's edge; pills at 17 from the edge, 14 apart |
| Values | White card, corner 12. Checkbox rows of 48 with no gap, 23 from the card's edge |
| Red thread | Pills M, about 8 apart in a row, 14 between rows. Let them wrap |
| My purpose | Centred Label in mintDeep, 10, carousel. Then centred Label, 24, the two pills, 12, white card |
| Purpose card | Moon 120 at the top left, Quote in black, Text button at the bottom right |
| Write yourself | White card, padding 24 top and 20 sides, two Text areas 12 apart, Text button on the right |
| Success | Coral 325. Label ("STEP 1" in Regular, "COMPLETED" in ExtraBold), 8, Title Regular in violet, 16, first line Bold 16, then Body |

The Actions bar is at 766 on short screens. It ends 38 above the bottom edge.

Figma shows two ages for Infancy: 0–3 on some frames and 0–5 on others. Take the ages
from the specs, not from the pictures.

Icons on the screens: event filled `Pencil`, remove keyword `Cross`, close `Cross`,
tip `comment-smile`, regenerate `Arrow`, generate `Ice_cream` (looks like a mistake;
ask the owner), Home cards `User_6`, `Clock`, `Lightbulb_on`, `Star Shooting`, `Repeat`.

## Where taps go (Figma prototype)

Home → Know Thyself → timeline → values → red thread → My purpose → success. "Tip"
opens the modal. A pill opens the sheet. On success, "Pause" returns to Home.

## Not drawn in Figma yet

The You tab, AI permission, text preview, "Coming soon", empty, loading, offline
and error states, reminders, delete data, the care message. For these, compose
library parts and mark the result as "New, not in Figma".

# Phase 2: It looks like us. Plan

This file says **how** to build the phase. Read `requirements.md` first.

- Do the task groups in order.
- Each group ends with **Done when**. Do not go on before that is true.
- Run all commands from the top folder of the repository.
- Work on the branch `phase-02-looks-like-us`. It already exists.
- Commit only when the owner is happy. Push to `fork`, never to `origin`.

**Is your Mac new to this project?** First do task group 1 in
[the plan of Phase 1](../2026-12-31-app-starts/plan.md#1-prepare-the-mac).

---

## 1. Add the fonts

1. Run `npm ci` to install the packages that we already use.
2. Add the three new packages:

   ```sh
   npx expo install expo-font @expo-google-fonts/fraunces @expo-google-fonts/manrope
   ```

3. Open `app.json` and find the `"plugins"` list. If the command added a plain
   `"expo-font"` line, remove it. Then add this block to the list:

   ```json
   [
     "expo-font",
     {
       "android": {
         "fonts": [
           {
             "fontFamily": "Fraunces",
             "fontDefinitions": [
               { "path": "./node_modules/@expo-google-fonts/fraunces/400Regular/Fraunces_400Regular.ttf", "weight": 400 },
               { "path": "./node_modules/@expo-google-fonts/fraunces/600SemiBold/Fraunces_600SemiBold.ttf", "weight": 600 }
             ]
           },
           {
             "fontFamily": "Manrope",
             "fontDefinitions": [
               { "path": "./node_modules/@expo-google-fonts/manrope/400Regular/Manrope_400Regular.ttf", "weight": 400 },
               { "path": "./node_modules/@expo-google-fonts/manrope/700Bold/Manrope_700Bold.ttf", "weight": 700 }
             ]
           }
         ]
       },
       "ios": {
         "fonts": [
           "./node_modules/@expo-google-fonts/fraunces/400Regular/Fraunces_400Regular.ttf",
           "./node_modules/@expo-google-fonts/fraunces/600SemiBold/Fraunces_600SemiBold.ttf",
           "./node_modules/@expo-google-fonts/manrope/400Regular/Manrope_400Regular.ttf",
           "./node_modules/@expo-google-fonts/manrope/700Bold/Manrope_700Bold.ttf"
         ]
       }
     }
   ]
   ```

   Both phones then know the fonts by the same names: `Fraunces` and `Manrope`.
   The code picks a font with its name and its weight.

4. Create the `ios/` and `android/` folders again:

   ```sh
   npx expo prebuild --clean
   ```

   This deletes both folders and makes new ones from `app.json`. That is safe,
   because we never edit them by hand. If you skip this step, the old folders stay
   and the fonts are missing.

**Done when:** `npx expo-doctor` finds no problems, and both `npm run ios` and
`npm run android` still open the app. The text looks the same as before.

## 2. Create the theme

1. Create `src/theme.ts`.
2. Copy the values from `.claude/skills/figma-ui/references/tokens.md`. Do not
   guess or round any value. Export four groups:

   | Export | What it holds | Names |
   |---|---|---|
   | `colors` | Every row of both colour tables | `ink`, `muted`, `violet`, ... Accents join the two names: `mintLight`, `mintSoft`, `mintMid`, `mintDeep`. Violet adds only `violetSoft`, because its Light is `lavender` and its Deep is `violet`. |
   | `text` | All 16 text styles | `display`, `title`, `cardTitle`, `sheetTitle`, `quote`, `quoteSmall`, `heading`, `strong`, `body`, `action`, `support`, `message`, `smallStrong`, `small`, `help`, `label` |
   | `space` | 4, 8, 12, 16, 24, 32, 48 | `s4`, `s8`, ... `s48` |
   | `radius` | 6, 8, 12, 16, 24, 999 | `r6`, `r8`, ... `r24`, `round` |

3. Give each text style four values: `fontFamily`, `fontWeight`, `fontSize` and
   `lineHeight`. For example, Display is `Fraunces`, `'400'`, 40 and 49. Regular is
   `'400'`, SemiBold is `'600'` and Bold is `'700'`.
4. Leave out colour from the text styles. The screen chooses the colour.
5. Leave out shadows, Manrope Light and Manrope ExtraBold. No screen needs them yet.

**Done when:** `npm run typecheck` passes, and a second look at `tokens.md` finds
no difference.

## 3. Build the button

1. Create `src/components/Button.tsx`. It takes two things: `label` (the text) and
   `onPress` (what happens on a tap).
2. Use `Pressable` from React Native. Take every value from the theme:

   | Part | Value |
   |---|---|
   | Minimum height | 48. Use `minHeight`, not `height`, so that it can grow. |
   | Space inside | 12 top and bottom, 24 left and right |
   | Corner | `radius.round` |
   | Fill | `colors.violet` |
   | Text | `text.strong` in `colors.canvas`, centred |
   | Width | As wide as its text |

3. Set `accessibilityRole="button"`.
4. Show the press. On iPhone, set the opacity to 0.85. On Android, use
   `android_ripple` with `colors.violetSoft`. Make sure that the ripple stays inside
   the round corners.
5. Do not add options for other colours or sizes. Later phases add them.

**Done when:** `npm run typecheck` and `npm run lint` pass.

## 4. Build the sample screen

1. Change `app/index.tsx`. Use the content and look from section 3 of
   `requirements.md`. Save the picture as `assets/illustrations/rainbow.svg`, and
   as PNG at 346, 692 and 1038 (`rainbow.png`, `@2x`, `@3x`).
2. Put the content in a `ScrollView` inside the `SafeAreaView`. Set `flexGrow: 1` on
   its content. It only scrolls when the text cannot fit.
3. Lay it out so that everything fits on one screen:
   - the picture gets most of the free height, up to 346
   - 16 between the picture, the title and the text
   - 48 free left and right of the words, 32 on phones narrower than 380
   - the button below, with 16 to 64 above it and 16 to 48 below it
4. Keep `accessibilityRole="header"` on the title.
5. Give the button an `onPress` that does nothing. Add a short comment that Phase 4
   replaces this screen.

**Done when:** the screen shows on the iPhone simulator and on the Android emulator,
and it looks like `welcome-0.png`.

## 5. Add the tests

1. Update `__tests__/index.test.tsx`. It checks that the screen has:
   - the picture
   - a heading "Design a meaningful life"
   - the text
   - a button called "What to expect?".
2. Create `__tests__/Button.test.tsx`. It checks that a tap calls `onPress` once.
3. Create `__tests__/theme.test.ts`. For each text style in the theme, it checks that
   `app.json` lists that font and weight for Android, and the same file for iOS. It
   also checks that each file exists. Without this test, a missing font is easy to
   miss: the phone quietly shows another one.

**Done when:** `npm run check` passes. Also run the design check:

```sh
node .claude/skills/figma-ui/scripts/check-ui.mjs
```

It must end with "0 to fix".

## 6. Update the documents

1. `docs/architecture/decisions/decision-register.md`: add **D062**. "Fraunces and
   Manrope are built into the app, with `expo-font` and the two
   `@expo-google-fonts` packages." Status: Decided. Source: Owner, 2026-12-31.
2. `specs/tech-stack.md`, section 3: add a row for fonts to the table.
3. `.claude/skills/figma-ui/references/components.md`: in the "Code" column of
   "Button / Core", write `src/components/Button.tsx` (Primary Big only). When the
   owner has confirmed the pressed look, replace the words "Our proposal".
4. `.claude/skills/figma-ui/references/tokens.md`: at the top, say that the theme is
   now in `src/theme.ts`.
5. `README.md`, section "Run the app": say that you must run
   `npx expo prebuild --clean` after a change in `app.json`, before you build again.

**Done when:** the documents agree with section 5 of `requirements.md`.

## 7. Check and finish

1. Do every check in `validation.md`.
2. Show the app to the owner.
3. When the owner is happy, commit and push to `fork`.
4. Tick off Phase 2 in `specs/roadmap.md`, and commit.
5. Merge any new changes from `origin/main` into the branch. Run `npm run check`
   again.
6. Open the pull request only when the owner says so.

**Done when:** everything in "Ready to merge" in `validation.md` is ticked.

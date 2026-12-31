# Phase 2: It looks like us. Validation

This file says how we know that the phase works and can be merged. You do not
need to know the project to follow it.

**Before you start:**

1. Prepare your Mac with task group 1 in
   [the plan of Phase 1](../2026-12-31-app-starts/plan.md#1-prepare-the-mac).
2. Get the branch `phase-02-looks-like-us`.
3. In the top folder, run `npm ci`, and then `npx expo prebuild --clean`. The second
   command puts the fonts into the app.
4. Open the picture `.claude/skills/figma-ui/references/screens/welcome-0.png`. You
   will compare the app with it.

If a check fails, do not merge. Fix the problem, then repeat that check.

## 1. Automatic checks

| Do this | You should see |
|---|---|
| Run `npm run check` | Types, lint and tests all pass |
| Run `node .claude/skills/figma-ui/scripts/check-ui.mjs` | It ends with "0 to fix" |
| Run `npx expo-doctor` | No problems found |
| Open the latest run in the **Actions** tab on GitHub | A green check mark |

**Prove that the font test works.** In `app.json`, remove the Android line with
`Fraunces_400Regular.ttf`. Run `npm test`. It must fail. Then undo the change.

## 2. iPhone simulator

Run `npm run ios`. Compare the app with the picture. The picture
and the words are the same.

- [ ] The background is a warm off-white, not pure white.
- [ ] The rainbow picture is above the title. Its large shape is light violet.
- [ ] The title "Design a meaningful life" is violet. Its letters have small feet
  (serifs), as in the picture.
- [ ] The text is grey. Its letters have no feet.
- [ ] The button "What to expect?" is violet with round ends and light, bold text.
- [ ] The button looks a little lighter while you press it. Nothing else happens.
- [ ] After you close the app fully and open it again, the right fonts show at once.

## 3. Android emulator

Start the virtual phone in Android Studio, under **Device Manager**. Then run
`npm run android`.

- [ ] All points from section 2 are also true here. The press shows as a ripple that
  stays inside the button.

**Small screen.** Make the emulator as narrow as a small phone:

```sh
adb -e shell wm size 1080x1920
adb -e shell wm density 480
```

- [ ] Everything shows at once, without scrolling. Nothing is cut off.

Then set it back:

```sh
adb -e shell wm size reset
adb -e shell wm density reset
```

## 4. Real Android phone

1. Connect the phone with a USB cable, with **USB debugging** turned on. Section 4 of
   [the validation of Phase 1](../2026-12-31-app-starts/validation.md#4-real-android-phone)
   explains how.
2. Run this command, and choose the phone:

   ```sh
   npx expo run:android --device --variant release
   ```

3. Unplug the cable. Turn on flight mode. Close the app fully, and open it again.

- [ ] The colours and both fonts are right without the Mac and without internet.
- [ ] The owner likes how the colours look on a real screen.

## 5. Easy to use for everyone

Do this on the real Android phone, and on the iPhone simulator where you can.

- [ ] With the largest text size in the phone settings, you can read all the text and
  scroll to the button. A long word may break onto a second line. No letter may be
  cut off.
- [ ] TalkBack (the Android screen reader) reads the title as a heading, then the
  text, then "What to expect?" as a button. It skips the picture.
- [ ] When the phone is in dark mode, the screen looks the same as before.

## 6. Privacy and scope

Look through the changed files in the pull request.

- [ ] Only three packages were added: `expo-font`, `@expo-google-fonts/fraunces` and
  `@expo-google-fonts/manrope`.
- [ ] There are no passwords, keys or online services. The app saves no data.
- [ ] `ios/` and `android/` are not in Git.
- [ ] The values in `src/theme.ts` match `tokens.md`.
- [ ] Nothing from "What we do not build" in `requirements.md` was added.

## 7. Ready to merge

- [ ] All checks in sections 1 to 6 pass.
- [ ] The owner has seen the app on the iPhone simulator, the Android emulator and the
  real Android phone.
- [ ] The owner has confirmed the look of the pressed button.
- [ ] The documents in task group 6 of `plan.md` are updated.
- [ ] Phase 2 is ticked off in `specs/roadmap.md`.
- [ ] The branch has the latest changes from `origin/main`, and `npm run check` still
  passes.
- [ ] The checks on the pull request are green.
- [ ] The owner said yes to the merge.

**Not checked in this phase:** a real iPhone. We use the simulator.

# Phase 3: The phone remembers. Validation

This file says how we know that the phase works and can be merged. You do not
need to know the project to follow it.

**Before you start:**

1. Prepare your Mac with task group 1 in
   [the plan of Phase 1](../2026-12-31-app-starts/plan.md#1-prepare-the-mac).
2. Get the branch `phase-03-phone-remembers`.
3. In the top folder, run `npm ci`, and then `npx expo prebuild --clean`.

**The test line** is the small text below the button: "Saved on this phone: yes" or
"no". Most checks use it.

If a check fails, do not merge. Fix the problem, then repeat that check.

## 1. Automatic checks

| Do this | You should see |
|---|---|
| Run `npm run check` | Types, lint and tests all pass |
| Run `node .claude/skills/figma-ui/scripts/check-ui.mjs` | It ends with "0 to fix" |
| Run `npx expo-doctor` | No problems found |
| Open the latest run in the **Actions** tab on GitHub | A green check mark |

**Prove that the backup test works.** In `app.json`, change `"allowBackup"` to `true`.
Run `npm test`. It must fail. Then undo the change.

## 2. iPhone simulator

Delete the app from the simulator first. Then run `npm run ios`.

- [ ] The test line says "no".
- [ ] Tap "What to expect?". The line changes to "yes".
- [ ] Close the app fully and open it again. The line says "yes". It never shows "no"
  first.
- [ ] Run `npm run ios` again, without deleting the app. This is like an app update.
  The line still says "yes".
- [ ] Apart from the test line, the screen looks as before.

## 3. Android emulator

Delete the app from the emulator first. Then run `npm run android`.

- [ ] All points from section 2 are also true here. Use `npm run android` for the
  update check.

**Small screen.** Make the emulator as narrow as a small phone:

```sh
adb -e shell wm size 1080x1920
adb -e shell wm density 480
```

- [ ] Everything shows at once, without scrolling, also the test line.

Then set it back:

```sh
adb -e shell wm size reset
adb -e shell wm density reset
```

## 4. Real Android phone: no backup

**Skipped in Phase 3** (D065). Do it before Phase 9.

**The idea.** We save "yes", make a backup, delete the app and install it again. Android
then puts back what it finds in the backup. If the line says "no", our data was not in
the backup.

**You need** a phone with Android 12 or newer, signed in to a Google account and
online. Turn on **USB debugging**. Section 4 of
[the validation of Phase 1](../2026-12-31-app-starts/validation.md#4-real-android-phone)
explains how. Connect only this phone, and close the emulator.

### 4.1 Test phone-to-phone transfer

1. Build and install the app. Choose the phone:

   ```sh
   npx expo run:android --device --variant release
   ```

2. Tap "What to expect?". The line says "yes".
3. Turn on Android's transfer test:

   ```sh
   adb shell bmgr enable true
   adb shell settings put secure backup_enable_d2d_test_mode 1
   adb shell bmgr transport com.google.android.gms/.backup.migrate.service.D2dTransport
   adb shell bmgr init com.google.android.gms/.backup.migrate.service.D2dTransport
   ```

4. Make the copy, delete the app and install it again:

   ```sh
   adb shell bmgr backupnow com.mypurposefullife.app
   adb uninstall com.mypurposefullife.app
   adb install android/app/build/outputs/apk/release/app-release.apk
   ```

5. Open the app.

- [ ] The line says "no".

### 4.2 Test normal backup

1. Tap "What to expect?" again. The line says "yes".
2. Switch to Android's local backup test:

   ```sh
   adb shell bmgr transport com.android.localtransport/.LocalTransport
   adb shell settings put secure backup_local_transport_parameters 'is_encrypted=true'
   ```

3. Repeat steps 4 and 5 from 4.1.

- [ ] The line says "no".

### 4.3 Prove that the test works

A test that always says "no" proves nothing. So we check once without protection.

1. In `app.json`, remove the line `"./plugins/withNoBackup"` and set `"allowBackup"` to
   `true`.
2. Run `npx expo prebuild --clean`. Then repeat 4.1.

- [ ] Now the line says "yes" after the new install. The test can find a backup.

If it says "no", the test itself does not work on this phone. The checks in 4.1 and
4.2 then prove nothing. Try another phone.

### 4.4 Clean up

1. Undo the change in `app.json`. Run `npx expo prebuild --clean` again.
2. Set the phone back to normal. **Do not skip this**, or the phone's own backups may
   stop working:

   ```sh
   adb shell settings put secure backup_enable_d2d_test_mode 0
   adb shell bmgr transport com.google.android.gms/.backup.BackupTransportService
   ```

3. If backup was off on this phone before the test, turn it off again in the phone
   settings.

- [ ] `adb shell bmgr list transports` shows a `*` next to `BackupTransportService`.

## 5. Real iPhone: no backup

**Skipped in Phase 3** (D065). Do it before Phase 9.

**The idea.** We make a backup of the iPhone on the Mac. Then we look at the list of
files in that backup. Our database must not be in it.

**This backup holds private data of the phone's owner.** Ask them first. Do not open
or copy anything else in it. Delete it at the end.

### 5.1 Install the app

1. Connect the iPhone to the Mac. Tap **Trust** on the phone.
2. Turn on **Settings > Privacy & Security > Developer Mode** on the phone. It appears
   after you connect the phone to Xcode.
3. Run `npx expo prebuild --clean`. Then open the project:

   ```sh
   open ios/MyPurposefulLife.xcworkspace
   ```

4. In Xcode, choose the project, then the app target, then **Signing & Capabilities**:
   - Sign in with an Apple ID, and choose it as the **Team**.
   - Change the **Bundle Identifier** to `com.mypurposefullife.app.phase3`. This is
     only for the test. It keeps our real app ID free for the store.
5. Choose **Product > Scheme > Edit Scheme > Run**, and set **Build Configuration** to
   **Release**.
6. Choose the iPhone at the top, and press the Run button.
7. If the phone does not trust the app, open **Settings > General > VPN & Device
   Management**, and trust your Apple ID.

- [ ] The app works without the cable and in flight mode. The line changes to "yes", and
  still says "yes" after a full restart.

### 5.2 Make a backup and look inside

1. Leave the line on "yes". Connect the phone again.
2. In **Finder**, choose the iPhone in the side bar. Choose **Back up all of the data on
   your iPhone to this Mac**. The box **Encrypt local backup** must be off. If it is
   already on, stop and ask the phone's owner.
3. Press **Back Up Now**, and wait until it is done.
4. In **System Settings > Privacy & Security > Full Disk Access**, allow your terminal
   app. Open a new terminal window.
5. Find the newest backup folder:

   ```sh
   ls -lt ~/Library/Application\ Support/MobileSync/Backup
   ```

6. List the files of our app. Replace `FOLDER` with the name from step 5:

   ```sh
   sqlite3 ~/Library/Application\ Support/MobileSync/Backup/FOLDER/Manifest.db \
     "SELECT relativePath FROM Files WHERE domain = 'AppDomain-com.mypurposefullife.app.phase3';"
   ```

- [ ] No line contains `purpose.db`.

### 5.3 Prove that the test works

1. In `src/data/database.ts`, turn off the call to `keepOutOfBackup` for a moment.
2. **Delete the app from the iPhone.** This also removes the old mark.
3. Install the app again from Xcode, and tap "What to expect?".
4. Repeat 5.2.

- [ ] Now the list contains `Documents/SQLite/purpose.db`. The test can find the file.

### 5.4 Clean up

1. Undo the change in `src/data/database.ts`.
2. Delete the test app from the iPhone.
3. In Finder, choose the iPhone, then **Manage Backups**. Delete the backup that you
   made. Do not delete older ones.
4. Turn off **Full Disk Access** for the terminal and **Developer Mode** on the phone,
   if they were off before.
5. Run `npx expo prebuild --clean`. This removes the test app ID.

- [ ] `git status` shows no change left over from the tests.

## 6. Easy to use for everyone

- [ ] With the largest text size, you can read the test line, and scroll to it if
  needed.
- [ ] TalkBack (the Android screen reader) reads the test line after the button.

## 7. Privacy and scope

Look through the changed files in the pull request.

- [ ] Only one package was added: `expo-sqlite`.
- [ ] The database has one table, `settings`. The app saves only `welcome_seen`.
- [ ] No saved value is written to a log or an error message.
- [ ] Screens use only `src/data/settings.ts`. They contain no SQL.
- [ ] `ios/` and `android/` are not in Git. `modules/no-backup/ios/` is in Git.
- [ ] There are no Apple IDs, team names or phone names in Git.
- [ ] Nothing from "What we do not build" in `requirements.md` was added.

## 8. Ready to merge

- [ ] All checks in sections 1 to 7 pass, except 4 and 5 (D065).
- [ ] The results are written at the end of this file.
- [ ] The owner has seen the test line change and stay after a restart, on the iPhone
  simulator and on the Android emulator.
- [ ] The owner knows the two open items in section 6 of `requirements.md`.
- [ ] The documents in task group 8 of `plan.md` are updated.
- [ ] Phase 3 is ticked off in `specs/roadmap.md`.
- [ ] The branch has the latest changes from `origin/main`, and `npm run check` still
  passes.
- [ ] The checks on the pull request are green.
- [ ] The owner said yes to the merge.

**Not checked in this phase:** a real transfer between two iPhones, and a real iCloud
backup. We test with a backup on the Mac.

## Results

**2026-12-31.** The owner skipped the real-phone tests (sections 4 and 5) for this
phase. **So we have no proof yet on a real phone.**

**iPhone simulator** (iPhone 17e, iOS 26.4):

- The line went from "no" to "yes" after a tap, and stayed "yes" after a full restart.
- The database stayed after installing the app again over the top.
- The database folder carries the "do not back up" mark. No backup was made, so this
  does not prove that the file stays out of one.

**Android emulator** (Android 17), release build:

- "yes" stayed after a restart and after installing over the top.
- Everything fits a small screen. With very large text the line can still be read.

| Backup test | With protection | Without protection |
|---|---|---|
| Normal backup (local test transport), delete, install | "no" | "yes" |
| Phone-to-phone: is data copied? | No, nothing to copy | Yes, about 18 KB |
| Phone-to-phone: line after install | "no" | "no" |

- Normal backup is proven on the emulator.
- Phone-to-phone is only partly proven: the restore fails on the emulator, also without
  protection (error -1000).
- In the first run, two steps showed "yes" where we expected "no": a fresh install, and
  the phone-to-phone reinstall. The uninstall messages were hidden, so the cause is not
  known. Later runs did not repeat it.
- Not tested: Android-to-iPhone transfer (Q32).

**Not checked:** TalkBack.

# Phase 3: The phone remembers. Plan

This file says **how** to build the phase. Read `requirements.md` first.

- Do the task groups in order.
- Each group ends with **Done when**. Do not go on before that is true.
- Run all commands from the top folder of the repository.
- Work on the branch `phase-03-phone-remembers`. It already exists.
- Commit only when the owner is happy. Push to `fork`, never to `origin`.

**Is your Mac new to this project?** First do task group 1 in
[the plan of Phase 1](../2026-12-31-app-starts/plan.md#1-prepare-the-mac).

**The new files at a glance:**

| File | Job |
|---|---|
| `src/data/migrations.ts` | The list of database changes |
| `src/data/database.ts` | Protects, opens and updates the database |
| `src/data/settings.ts` | Reads and saves settings. Screens use only this file |
| `src/data/noBackup.ts` | Calls the iPhone add-on. Does nothing on Android |
| `modules/no-backup/` | The iPhone add-on, in Swift |
| `plugins/withNoBackup.js` | Adds the Android backup rules to the app |
| `__mocks__/expo-sqlite.js` | A stand-in database for the tests |

---

## 1. Add the database package

1. Run `npm ci` to install the packages that we already use.
2. Add the new package:

   ```sh
   npx expo install expo-sqlite
   ```

   If the command adds `"expo-sqlite"` to the plugins in `app.json`, keep it.

**Done when:** `npx expo-doctor` finds no problems.

## 2. Keep the data out of iPhone backups

`expo-sqlite` saves its file in the folder `Documents/SQLite`. It does not keep that
folder out of backups. Our add-on does this.

1. Create the add-on:

   ```sh
   npx create-expo-module@latest no-backup --local --name NoBackup --platform apple --features AsyncFunction
   ```

   Expo finds everything in `modules/` by itself. You do not change `app.json`.
2. In `modules/no-backup/`, delete `LICENSE`, `CHANGELOG.md`, `src/NoBackup.types.ts`
   and `src/NoBackupModule.web.ts`. We do not need them.
3. In `ios/NoBackupModule.swift`, replace the sample function with this one:

   ```swift
   AsyncFunction("excludeFolderAsync") { (path: String) -> Bool in
     var url = URL(fileURLWithPath: path, isDirectory: true)
     try FileManager.default.createDirectory(at: url, withIntermediateDirectories: true)
     var values = URLResourceValues()
     values.isExcludedFromBackup = true
     try url.setResourceValues(values)

     // Read the mark again from the disk, to be sure that it is there.
     let saved = URL(fileURLWithPath: path, isDirectory: true)
     return try saved.resourceValues(forKeys: [.isExcludedFromBackupKey]).isExcludedFromBackup == true
   }
   ```

4. In `src/NoBackupModule.ts`, describe the same function:
   `excludeFolderAsync(path: string): Promise<boolean>`.
5. Create `src/data/noBackup.ts` with one function, `keepOutOfBackup(path)`:
   - On iPhone, it calls the add-on. If the answer is not `true`, it throws an error.
   - On Android, it does nothing. Task group 3 covers Android.
   - Load the add-on only on iPhone, inside the function. It does not exist on
     Android, and loading it there would crash the app.

**Done when:** `npx expo prebuild --clean` and `npm run ios` work, and the app opens
as before.

## 3. Keep the data out of Android backups

The `android/` folder is not in Git, so we never edit it by hand. A small **config
plugin** makes the changes each time Expo creates the folder.

1. Create `plugins/withNoBackup.js`. It does two things:
   - It writes the rules below to `app/src/main/res/xml/data_extraction_rules.xml` in
     the Android folder. Use `withDangerousMod` from `expo/config-plugins`. Create
     the folder `xml` if it is missing.
   - It adds
     `android:dataExtractionRules="@xml/data_extraction_rules"` to the
     `<application>` tag. Use `withAndroidManifest`.
2. Write these rules. They have one block for Google backup and one for
   phone-to-phone transfer:

   ```xml
   <?xml version="1.0" encoding="utf-8"?>
   <data-extraction-rules>
     <cloud-backup>
       <!-- the nine lines -->
     </cloud-backup>
     <device-transfer>
       <!-- the same nine lines -->
     </device-transfer>
   </data-extraction-rules>
   ```

   In **each** block, write one line for each of these nine domains: `root`, `file`,
   `database`, `sharedpref`, `external`, `device_root`, `device_file`,
   `device_database` and `device_sharedpref`. A line looks like this:

   ```xml
   <exclude domain="file" path="." />
   ```

   **Watch out:** our database is in the domain `file`, not `database`. `expo-sqlite`
   uses its own folder.
3. The newest Android versions (16 QPR2 and later) can also move app data from
   Android to iPhone. Add a third block, `<cross-platform-transfer platform="ios">`,
   with the same nine lines. Check the exact format in
   [the Android guide](https://developer.android.com/identity/data/autobackup).
4. In `app.json`:
   - add `"allowBackup": false` inside `"android"`. This covers Android 11 and older,
     and Google backup on all versions.
   - add `"./plugins/withNoBackup"` to `"plugins"`.

**Done when:** you ran `npx expo prebuild --clean`, and
`android/app/src/main/AndroidManifest.xml` contains `android:allowBackup="false"` and
`android:dataExtractionRules`. `npm run android` still opens the app.

## 4. Build the database

1. Create `src/data/migrations.ts`. It exports a list. Each item is the SQL text of
   one migration. The first one is:

   ```sql
   CREATE TABLE settings (
     name TEXT PRIMARY KEY NOT NULL,
     value TEXT NOT NULL,
     changed_at TEXT NOT NULL
   );
   ```

   Add a comment at the top: "Never change or remove a migration after it is merged.
   Add a new one at the end."
2. Create `src/data/database.ts` with one function, `getDatabase()`. It does these
   steps in this order:
   1. Call `keepOutOfBackup` with `defaultDatabaseDirectory` from `expo-sqlite`.
   2. Open `purpose.db`.
   3. Read `PRAGMA user_version`. This number says how many migrations are done.
   4. Run each missing migration in its own `withExclusiveTransactionAsync`. Set the new
      `user_version` in the **same** transaction. So both happen, or neither.
   5. If the number is higher than our list, throw an error and change nothing. The
      data comes from a newer version of the app.
3. Open the database only once. If two parts of the app ask at the same time, they
   share the same one. If opening fails, the next call tries again.
4. Create `src/data/settings.ts` with two functions:
   - `getWelcomeSeen()` gives `true` or `false`. It gives `false` if nothing is saved.
   - `saveWelcomeSeen()` saves `yes` under the name `welcome_seen`, with the current
     time in ISO format. A second call replaces the first. It does not fail.
5. Always give values to SQL with `?`. Never build SQL from text and values.

**Done when:** `npm run typecheck` and `npm run lint` pass.

## 5. Show it on the screen

1. In `app/index.tsx`, read the setting when the screen opens. Show the test line only
   after the answer is there.
2. When the person taps "What to expect?", save the setting. Change the line to "yes"
   only after the save has worked.
3. If reading or saving fails, show "Saved on this phone: error". Do not log the
   details.
4. Follow "Rules for the test line" in `requirements.md`. Add a comment that Phase 4
   removes the line.

**Done when:** on the iPhone simulator and the Android emulator, the line changes from
"no" to "yes", and still says "yes" after a full restart of the app.

## 6. Add the tests

The real `expo-sqlite` does not run in Jest. We use a stand-in with a real SQLite
database, so the tests run our real SQL.

1. Create `__mocks__/expo-sqlite.js`. Jest then uses it by itself.
   - Build it on `node:sqlite`, which is part of Node 24. No package is needed.
   - Add only the functions that our code calls.
   - Save to a file in a temporary folder, so that a test can close and open it again.
   - Node prints a warning that SQLite is experimental. That is fine.
2. Write these tests:

   | Test | It proves that |
   |---|---|
   | Nothing saved yet | `getWelcomeSeen()` gives `false` |
   | Save, close, open again | It gives `true` |
   | Save twice | It works, and there is one row |
   | Start with an empty database | All migrations run, and the version is right |
   | Open an up-to-date database again | No migration runs, and the data is still there |
   | A migration that fails halfway | The old data and the old version stay |
   | A database from a newer app | We get an error, and nothing changes |
   | iPhone: the mark fails | The database does not open |
   | iPhone: normal start | The mark is set **before** the database opens |
   | Android plugin | The rules have all blocks, with all nine domains in each. The manifest points to the rules. |
   | `app.json` | `allowBackup` is `false`, and our plugin is in the list |
   | Screen | The line goes from "no" to "yes" after a tap. It says "error" if saving fails |

3. Keep the tests from Phase 2. They must still pass.

**Done when:** `npm run check` passes. Also run the design check. It must end with
"0 to fix":

```sh
node .claude/skills/figma-ui/scripts/check-ui.mjs
```

## 7. Prove it on real phones

1. Do sections 4 and 5 of `validation.md`.
2. Write the results in a new section at the end of `validation.md`, "Results". For
   each phone, write the model, the system version, the date, and what you saw. Do
   not write names, serial numbers or anything else from the phone.

**Done when:** both phones pass. If one fails, **stop and tell the owner**. Do not
merge, and do not save personal data in later phases.

## 8. Update the documents

1. `docs/architecture/decisions/decision-register.md`: add two rows with status
   Decided and source "Owner, 2026-12-31".
   - **D063:** "Our own small add-on keeps the database out of iPhone backups. A
     config plugin does the same on Android."
   - **D064:** "No extra encryption of the phone database in Phase 3. Decide again
     before Phase 9."
2. `docs/open-questions.md`: add the two `[OPEN]` items from section 6 of
   `requirements.md`.
3. `specs/tech-stack.md`, "Keep it out of backups": describe what we built. Remove
   `[PROPOSED]`. Say that Apple gives no guarantee.
4. `specs/roadmap.md`:
   - Phase 4: add "Remove the test line from Phase 3."
   - Phase 9: add "*Needs: a decision on extra encryption.*"
   - Phase 13: add "*Needs: what we can say about iPhone-to-iPhone transfer.*"
5. `README.md`, section "Run the app": say that you must run
   `npx expo prebuild --clean` after a change in `modules/` or `plugins/` too.

**Done when:** the documents agree with `requirements.md`.

## 9. Check and finish

1. Do every check in `validation.md`.
2. Show the app and the results to the owner.
3. When the owner is happy, commit and push to `fork`.
4. Tick off Phase 3 in `specs/roadmap.md`, and commit.
5. Merge any new changes from `origin/main` into the branch. Run `npm run check`
   again.
6. Open the pull request only when the owner says so.

**Done when:** everything in "Ready to merge" in `validation.md` is ticked.

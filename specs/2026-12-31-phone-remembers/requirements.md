# Phase 3: The phone remembers. Requirements

This file says **what** we build and **why**. `plan.md` says how to build it.
`validation.md` says how to check it.

**Tags.** No tag means decided. `[OPEN]` means nobody has decided yet.

## 1. The goal

From the roadmap:

> The database saves one setting and survives a restart. We prove on real phones
> that it stays out of backups.

After this phase, later phases have a safe place to save what people write.

## 2. Context

- **Today.** The app shows the first Welcome screen. It saves nothing.
- **Why backups matter.** People will write personal things. We promise that their
  answers stay only on their phone. See section 6 of `specs/mission.md`. But
  iPhone and Android copy app data into backups by default. We must stop that
  before we save anything personal.
- **Next.** Phase 4 uses the saved setting to show the Welcome screens only once.
  Phase 9 saves the first personal answers.

**Words to know:**

| Word | Meaning |
|---|---|
| **Database** | One file on the phone that holds the saved data. We use SQLite. |
| **Setting** | A small fact that the app remembers, such as "welcome seen". |
| **Backup** | A copy of the phone's data, in iCloud, in Google or on a computer. |
| **Phone-to-phone transfer** | Copying data straight from an old phone to a new one. |
| **Migration** | A step that updates an old database to a new shape, without losing data. |

## 3. What we build

1. **One database** on the phone, called `purpose.db`.
2. **One setting:** "welcome seen". It is "no" at first.
3. **Data functions.** Screens use them to read and save. A screen never talks to
   the database directly.
4. **Migrations.** The first one creates the table for settings. Later phases add
   more.
5. **Backup protection** for iPhone and Android.
6. **One temporary test line** on the screen, so that people can see the result.

### What the person sees

The screen stays the same. Only two things are new:

| Moment | What happens |
|---|---|
| The app opens for the first time | The test line says "Saved on this phone: no" |
| The person taps "What to expect?" | The app saves the setting. Then the line says "Saved on this phone: yes" |
| The person closes the app fully and opens it again | The line still says "Saved on this phone: yes" |
| The app cannot read or save | The line says "Saved on this phone: error". The app does not crash |

### Rules for the test line

- It sits below the button, in style Small and colour `muted`.
- It shows only after the app has read the setting. It never shows a wrong "no"
  first.
- It says "yes" only after the save has worked.
- Everything on the screen still fits without scrolling, also on a small phone.
- It is **not in Figma**. Phase 4 removes it.

### Rules for the database

- Every setting has a unique name and a "last changed" time.
- An app update must never lose saved data.
- A migration works fully or not at all. If it fails, the old data stays as it was.
- No saved value appears in a log or an error message.

### Rules for backups

- The protection covers **the whole database**, not only this setting.
- **iPhone:** we mark the database folder as "do not back up". We do this **before**
  the database opens, every time it opens. If the mark fails, the app does
  not open the database and saves nothing.
- **Android:** we block Google backup **and** phone-to-phone transfer. One switch is
  not enough: on some phones with Android 12 or newer, turning off backup does not
  stop the transfer.

## 4. What we do not build

| Not in this phase | When |
|---|---|
| Showing the Welcome screens only once | Phase 4 |
| Saving stories, values or any personal text | Phase 9 and later |
| Tables for later exercises | The phase that needs them |
| Automatic saving while typing | Phase 12 |
| The note "answers live only on this phone" | Phase 13 |
| "Delete all my data" | Phase 33 |
| Extra encryption of the database | See section 6 |
| Export, accounts or sync | After the first MVP |

Do not add these now, even if they look easy.

## 5. Decisions

The owner confirmed these on 2026-12-31:

| Decision | Reason |
|---|---|
| The setting is **"welcome seen"**. A tap on "What to expect?" saves it. | Phase 4 needs it. |
| A **temporary test line** shows the result. | The owner can see that saving works. |
| We **mark the iPhone folder and prove it** with a real backup. We do not encrypt now. | It is the simplest way. No personal text is saved yet. |
| **Our own small add-on** sets the iPhone mark. | Expo has no setting for it. No outside code touches private data. |
| We test on **a real iPhone** and a real Android phone. | Settings alone are no proof. The owner has an iPhone or can borrow one. |

These come from `specs/tech-stack.md`:

- SQLite is the only storage on the phone.
- Every database change has a tested migration.

These are small technical choices. The owner can still change them:

- We add **one package**: `expo-sqlite`. It is Expo's own SQLite package.
- We do not add Zod yet. One yes/no setting does not need it.
- On Android we keep **all** app data out of backups, not only the database.

## 6. Risks and open items

| Item | Status | Needed by |
|---|---|---|
| **Apple gives no guarantee.** Apple says that the mark is guidance, not a promise that a file never appears in a backup. That is why we test with a real backup. | Known risk | – |
| **iPhone to iPhone.** We found no clear answer from Apple on whether a direct transfer copies marked files. Until we know, we must not claim that it never does. | `[OPEN]` | Phase 13, which writes the storage note |
| **Extra encryption.** With a key that never leaves the phone, a copied database could not be read. This would cover both points above. | `[OPEN]`. The owner decides. | Before Phase 9 |

## 7. What we need from people

- **The owner** brings:
  - an iPhone with iOS 18 or newer, and a cable. If it is borrowed, its owner must agree
    to a backup on the Mac.
  - an Android phone with **Android 12 or newer**, signed in to a Google account,
    and a cable.
  - an Apple ID. A free one is enough.
- **The person who builds** has the Mac set up from Phase 1.

## 8. Privacy and security

- The app saves one yes/no setting and the time it changed. It is not personal text.
- Nothing leaves the phone.
- A backup of a real iPhone holds private data of its owner. `validation.md` says
  how to handle and delete it.

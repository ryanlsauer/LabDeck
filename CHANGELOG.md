# LabDeck changelog

## 55.0

### New

- **Accounts and cloud sync (optional).** Sign in with email and password, or Google on a computer, and your decks, progress and pictures sync through your own private Firestore folder. Data is split into parts so it never hits Firestore’s size limit, and only changes upload, so an idle sync costs no writes. If the cloud copy is damaged or mid-update, LabDeck leaves it alone and retries. GitHub sync still works alongside it.
- **The coach (optional).** Gemini through Firebase AI Logic, so no API key is ever in the code or on GitHub. It defaults to the Flash-Lite model, which has the most free room, with a daily allowance per person (set in `labdeck-config.js`). Answers to repeated questions come from a small saved copy instead of a new request.
- **✨ on every study screen**, in reviews, lessons, tests and games: explain it simply, a memory hook, why it matters at the bench, or quiz me, plus follow-up questions.
- **Ask the coach**, **Notes to cards** (text or photo) and **Coach quiz** (board-style questions written only from your own cards, checked for quality before you see them).
- **Blurt it:** free-recall practice that works offline. It scores what you recalled per card (and per field for profile cards such as tubes), then builds a session from what you missed. With the coach, it also catches statements that are wrong.
- **Settings:** an Account card and a Coach card. You can also use your own Gemini key on one device; it’s stored only in that browser.
- **SETUP.md:** click-by-click setup for Firebase, sign-in, the database rules, the coach and App Check, plus every free limit and how LabDeck stays inside it.

### Fixed

- **“Perfect: 100% on the first try” only when it’s true.** Misses during the lesson used to be ignored, and retakes still said “first try.” Now a miss anywhere in the lesson (not the warm-up questions before it starts) changes the headline to “100% on the checkpoint” with a note. A retake says “100% on your retake.”
- **The Last 7 days chart fills its card on a computer**, instead of leaving empty space beneath it.

### Tested

- Every screen, all 24 games, every study mode and all 149 lessons, with no errors.
- Layouts at 320 and 390 pixels wide, including the new screens.
- Streaks across a daylight saving change.
- A real lesson taken three ways: a miss mid-lesson, a clean first run and a retake.
- Every coach feature end to end, against a stand-in for Gemini, including the free-limit and error messages.
- Cloud sync between two separate devices against a stand-in for Firestore: merging both ways, a 1.2 MB picture, zero writes when idle, and a damaged cloud copy left untouched.

The real Firebase and Gemini connections are the one thing I couldn’t test from here; they’re first on the list when you set them up.

## 54.0

### Fixed

- **Typed answers no longer accept the opposite meaning.** Typo forgiveness used to mark hypokalemia correct for hyperkalemia, microcytic for macrocytic, Anti-D for Anti-E, respiratory acidosis for alkalosis, and 3.5–5.0 for 3.5–5.1. Now a near-miss is accepted only when it keeps the same meaning: same numbers, same short codes (Anti-D, IgM, Factor VIII), and the same side of every clinical opposite (hypo/hyper, micro/macro, acidosis/alkalosis, nitrate/nitrite, lactose/lactase and more). Honest typos like “hemoglobn” and “Escherichia colli” still count. This applies everywhere you type: deck tests, type-to-learn, lesson blanks and bootcamp blanks.
- **Sync can no longer overwrite your cloud copy.** If the synced copy existed but couldn’t be downloaded or read, LabDeck used to upload this device’s data over it and report “Synced.” Now it stops, shows “Sync failed, will retry,” and leaves the cloud copy untouched.
- **Streaks and “yesterday” are right around daylight saving time.** Late at night after the clocks changed, the streak could drop by one and yesterday’s numbers could come from the wrong day. Days are now counted by calendar date.
- **Crossmatch puzzle unlocks from the right lessons.** It pointed to two lessons that no longer exist. It now unlocks after “Safe transfusion from zero,” “Compatibility testing and transfusion,” or “Transfusion reactions.”
- **ABO and Rh typing unlocks from “Blood types from zero”** in Head start.
- **Picture ID** shows a clear message instead of failing when a deck has fewer than two picture cards.

### Faster

- Home draws about 40% faster and Progress about 43% faster on a mid-range phone. Each screen now works out a deck’s cards once per draw instead of many times.

### Offline (sw.js)

- One missing file no longer stops the rest of the app from being saved for offline use.
- A missing picture is no longer answered with the app page.
- On a very slow connection, the saved copy opens after 4 seconds instead of waiting indefinitely.
- Each copy of LabDeck keeps its own offline cache, so a test copy on the same site can’t clear the real one.
- Fonts are saved for offline use.

### Cleaned up

- Removed 10 unused functions (about 19 KB), including an older home screen that a later version had fully replaced.
- Removed two font settings that were always overridden. The app uses the system font on Apple devices and Inter elsewhere, exactly as before.
- README: correct version, 24 games (was 16), 173 badges (was 151), “Starter packs” to match the app, a note on keeping your data safe, and how to try a new version on a test branch.

### How this release was tested

All tests ran in a headless browser, as a student would use the app, before and after the changes:

- Every button on Home, Program, Progress, Settings and a deck page.
- All 24 games with 150 random taps and answers each.
- Every study mode on six decks.
- All 96 lessons and 53 bootcamp lessons.
- Two weeks of simulated study across a daylight saving change, with one missed day.
- Layouts at 320 and 390 pixels wide.
- 57 meaning-flip answer checks and 15 honest-typo checks.
- Sync with a failed download and an unreadable file.
- Offline launch.

No errors in any of them.

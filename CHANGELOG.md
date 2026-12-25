# LabDeck changelog

## 75.0

- Reworked Home around one recommendation and three study tabs. Moved optional setup to Program and grouped awards in Progress. The new blood-cell illustration, quieter colors and clearer typography adapt to small screens and dark mode.
- Linked previously disconnected lessons, added a route to objective practice for units without lessons, and added diagrams for metric scale, volume and statistical spread.
- Filled 41 gaps in question feedback. First attempts, assisted recall, corrections and retries now have clearer labels. Missed concepts are collected at the checkpoint.
- Repaired the empty review screen, made first ratings and undo easier to follow, and fixed exam-specific progress. Folded longer task and exam lists.
- Split the original page into a small entry point, versioned scripts and styles, and 15 local images. Kept the existing browser database, lesson and step identifiers, backup format and sync configuration.
- Fixed the version marker in exported lessons. Added a dependency-free project check and a command to refresh the built-in lesson copy.

The following older notes are preserved from the supplied project and skip some intervening versions.

## 60.0: lesson polish

### Graphics, calmer and classier
Every graphic now uses the same quiet line-art style: fine ink lines with a gentle hand-drawn wobble, your violet, a single warm clay accent for anything red, and clean labels in the app’s own font. Colors that carry meaning, like tube caps in the order of draw, keep their real colors.

### Nothing jumps
A step’s graphic stays in place, faint and blurred, on that step’s recall and question screens, so your place on the screen doesn’t shift when you move on.

### Pick up at the checkpoint
If you finish every step of a lesson but stop before the checkpoint, reopening it offers **Skip to the checkpoint**. Slips you made earlier still count toward the “first try” headline.

### Memory hooks
- The memory hooks inside lessons now appear in your **Memory hooks** bank, unlocked by the lesson that teaches them. That adds 24 hooks, such as CADET and SnNout; ones already in the library aren’t duplicated.
- A new lightbulb icon in the lesson toolbar adds a memory hook. Highlight text first to fill it in.

### Also
- The Sources box on the results screen is now the same width as the other boxes.
- Every add-on is now isolated, so if one ever fails to load, LabDeck still starts normally.

## 59.0: modules, part 3

### Hematology, rewritten
The 12 core lessons of MT 400 Clinical Hematology, from “Meet the blood cells” to “Leukemia basics,” are rewritten in modules.md:
- Fuller explanations that include *why* each idea matters at the bench.
- Blanks on the key terms only.
- More case-style questions, each with an explanation.
- Two or three diagrams in every lesson.
Lesson ids are unchanged, so progress carries over.

### 12 new diagrams
The five white cells; where to read a smear; a CBC report; a spun tube; plasma vs. serum; red cell shapes; hemoglobin’s four chains; anemia by MCV; iron studies; the four leukemias; neutrophil maturation and the left shift; and hemoglobin electrophoresis. There are now 23 diagrams in all.

### Every screen of a lesson matches
- The warm-up, checkpoint intro, checkpoint questions and results now share the lesson design.
- The checkpoint intro shows **Picture it again**, the lesson’s diagrams, right before you’re tested.
- Blanks size themselves to the word and grow as you type, so letters are never cut off.
- In lessons from modules.md, the author’s blanks are final; LabDeck no longer adds extra ones.

### Lessons always load
LabDeck now carries a built-in copy of modules.md. If the live file can’t be read (for example, when the `.nojekyll` file is missing or misnamed), lessons still use the latest content, and Settings explains what to fix.

### Tested
- All 149 lessons pass.
- The rewritten lessons load from the file with zero problems.
- Recall blanks match the author’s choices and fit their boxes.

## 58.0: modules, part 2

### Edit your lessons yourself
- Every lesson now lives in **modules.md** in your repository. Edit it on GitHub, commit, and every device updates the next time LabDeck opens. Progress is kept, because lessons are matched by id. See **MODULES-GUIDE.md**.
- You can change titles, steps, blanks, questions, answers, explanations, key points, memory hooks and diagrams, and add, remove or reorder steps.
- LabDeck checks the file on start-up. A lesson with a mistake keeps its built-in version, and **Settings → Your program → Lesson content** lists each problem with its line number and how to fix it. The same card can download the current lessons as modules.md.
- If the file is missing or you’re offline, lessons use the last copy the device saw, or the built-in content.
- Needs an empty **.nojekyll** file in the repository so GitHub Pages serves modules.md as-is.

### Fixed
- Checkpoint questions with calculated numbers could show a wrong option identical to the right answer (for example “0.9 g” twice), so tapping the duplicate was marked wrong. Duplicates are now removed. Checked across 4,338 generated questions.

### Tested
- modules.md reproduces all 96 lessons and 847 steps exactly: every question, explanation, key point, memory hook and diagram.
- Edits, planted mistakes, diagram changes and a missing file all behave as described.
- All lessons, study modes and games pass.

## 57.0: modules, part 1

### A calmer, clearer lesson screen
- A centered reading column with larger, easier text, and buttons that stay within thumb reach on a phone.
- Each step is labeled **Read**, **Recall it** or **Apply it** instead of a repeated instruction sentence.
- Blanks look like a line to write on; a right answer gets a clear green “That’s right.”
- The lesson title appears once, without the “Bootcamp:” prefix.
- The “in a row” streak pill no longer covers the lesson title.

### Hand-drawn diagrams, right where each idea is taught
Eleven diagrams, drawn in a sketched style that matches LabDeck’s colors in light and dark mode. On iPhone and Mac they use the handwriting fonts built into your device. They cover:
- order of draw, and the three testing phases
- hemostasis in three steps, and the coagulation cascade with what the PT and aPTT cover
- the blood cell family tree, and ABO antigens vs. antibodies
- a Levey-Jennings chart showing 1-3s and 2-2s, and the Gram stain step by step
- a 1:5 dilution, red cell size by MCV, and the three parts of a urinalysis

### Blanks test ideas, not filler words
Steps no longer ask you to recall words like “before,” “called,” “line” or “bleeding” when they have a real term to recall instead. The extra blank LabDeck adds on recall steps now skips filler words too. Every key point and memory hook stays attached to its step.

### Tested
- All 149 lessons, every study mode and all 24 games.
- Phone layouts, and the “first try” headline for slips, clean runs and retakes.

**Known issue:** one rare error appeared once in random-tap testing while the ID flowcharts game was open. It didn’t reproduce in repeated tests on this or the previous version.

## 56.1

### Fixed
- **Pop-ups are back to their normal size.** In 56.0, the rule that stops pop-ups from scrolling sideways also replaced their maximum width (640 px). On a computer they stretched across the whole screen, and on a phone the bottom sheets lost their edge-to-edge fit. The sideways-scroll protection stays; the width override is gone.
- On touch screens, a tapped tile could lose its shadow. Fixed.

### Checked
A visual comparison against 55.1, pixel by pixel, in light and dark mode, on a phone and a computer:
- Every main screen, 22 pop-ups, every study mode and all 24 games.
- Everything is identical except the two pop-ups whose wording changed on purpose (Storage protection and Sign in).

## 56.0

### Sync
- **Firebase is now the only sync.** GitHub sync is retired without losing anything. Each device merges its GitHub copy one last time, then deletes its GitHub token. Until that happens, a small card in Settings offers “Merge now” or “Forget without merging”.
- **Delete account** removes your sign-in and your cloud copy. Data on your devices stays.
- The storage-protection popup now correctly says when you’re covered by sync. It used to always say “Turn on sync”.

### Feels more like an app
- **Smoother scrolling.** The graph-paper background was repainted on every scroll frame. It now sits on its own layer and looks identical.
- **Cleaner hover.** Hover effects respond faster with a mouse, and tiles no longer stay “lifted” after a tap on iPhone.
- **Pop-ups never scroll sideways.** This includes the exam pop-ups; iPhone date fields were the cause.
- **LabDeck’s own pop-ups replace the browser’s.** Deleting a hook or image card, leaving an exam, editing a memory palace and copying a share link no longer use the browser’s system dialogs.

### Security and privacy
- A Content Security Policy limits where the page can load scripts from and connect to.
- The two `eval()` calls are gone.
- Google Fonts is removed, so visitors’ IP addresses no longer go to Google just to load a font. Apple devices already used the system font.
- Tighter Firestore rules: unknown collections refused, ID length capped, optional invite-only list.
- New files: PRIVACY.md, SECURITY.md, AUDIT.md, LICENSE, THIRD_PARTY_NOTICES.md and .gitignore.
- A privacy note and a Privacy button in the sign-in popup.

### New
- **iPhone widget** (`LabDeck-Widget.js` for the free Scriptable app): this month’s study calendar, with your streak and today’s reviews in the larger sizes. See WIDGET.md.

### Tested
- Every screen, all 24 games, every study mode and all 149 lessons, under the new security policy, with no errors.
- Script payloads planted in every editable field: none ran.
- No change in how the page looks (compared pixel by pixel).
- GitHub retirement when the merge succeeds, when it fails, and when you choose to forget it.
- Two-device cloud sync, popups at 320 and 390 pixels wide, and streaks across daylight saving time.
- The widget, against stand-ins for Scriptable and Firebase.

## 55.1 (test branch only)

### New

- **Accounts and cloud sync (optional).** Sign in with email and password, or Google on a computer, and your decks, progress and pictures sync through your own private Firestore folder. Data is split into parts so it never reaches Firestore’s size limit. Only changes upload, so an idle sync costs no writes. If the cloud copy is damaged or mid-update, LabDeck leaves it alone and tries again later. Setup is in SETUP.md and needs no reCAPTCHA.
- **Settings:** an Account card at the top of “Sync and data”, in the same style as the other cards. Sign-in opens in a popup. The GitHub sync card is shorter: its token steps sit behind “How to get a token”. When accounts are set up, it’s labeled “GitHub sync”.

### Fixed

- **“Perfect: 100% on the first try” only when it’s true.** Misses during a lesson used to be ignored, and retakes still said “first try.” Now a miss anywhere in the lesson changes the headline to “100% on the checkpoint” with a note, and a retake says “100% on your retake.” Warm-up questions before a lesson starts don’t count, since they test what you haven’t learned yet.
- **The Last 7 days chart fills its card on a computer**, instead of leaving empty space below.

### Tested

- Every screen, all 24 games, every study mode and all 149 lessons, with no errors.
- Layouts at 320 and 390 pixels wide.
- Streaks across a daylight saving change.
- A real lesson taken three ways: a miss mid-lesson, a clean first run and a retake.
- Two devices syncing against a stand-in for Firestore: merging both ways, a 1.2 MB picture, zero writes when idle, and a damaged cloud copy left untouched.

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

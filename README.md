# LabDeck

A free study app for Medical Laboratory Science students, built around the Sentara RMH School of Medical Laboratory Science program. It runs in any modern browser on a phone or a computer, works offline, and keeps your progress on your own device. There are no ads or fees, and accounts are optional (see [SETUP.md](SETUP.md)).

Version 75.0. See [CHANGELOG.md](CHANGELOG.md) for what changed.

---

## Start studying

Home recommends a single next action. A new learner can start the first lesson immediately. Returning learners can pick up a saved step, retry a checkpoint, review cards or prepare for an upcoming exam.

- **Modules** groups guided lessons by subject. Open **Atlas** to browse by topic.
- **Decks** lets you import or create cards and choose from 35 starter decks.
- **Lab tools** groups practice, games and planning tools by purpose.
- **Today’s tasks** shows the first two pending tasks. Expand the list for the rest. Daily goals track reviews, new cards and tasks.
- **Program → Study setup** sets your stage and timing. Course units without a dedicated lesson lead to practice with the unit’s own objectives.
- **Progress** holds the longer study history and optional awards.

Use **Ctrl K** or **⌘ K** to search. The arrow keys move between study tabs. **Review** offers a useful next step if you have no cards or have already finished today’s reviews.

---

## Decks and cards

- **Card types:** term and definition, fill in the blank, image cards, and profile (a name plus fields, such as an organism’s Gram stain, catalase and coagulase). Any card can be a profile; deck-wide profile fields are an optional default.
- **Image cards** (image occlusion): add a picture, drag boxes over the parts to hide, and label each one. Every box becomes its own card. Study with all boxes hidden, or one at a time. Image cards work in every mode: flashcards, Learn, multiple choice, type it and match.
- **Why and notes** fields explain the reasoning behind a card and show on the card list.
- **Labels** group decks by subject, each with a tube-cap color.
- **Hide a deck** you don’t need right now (like a finished prerequisite). It leaves home and daily review but stays available to study or bring back.
- **Import** from text or spreadsheets, **Snap** a photo of notes, and add slide photos.
- **Starter decks** 35 ready-made decks covering phlebotomy, microbiology, hematology, chemistry, urinalysis, blood bank and QC.

### Study modes

- **Learn** teaches every card from scratch: read, recognize, then recall. Profiles also ask in reverse (“which organism fits these results?”).
- **Study** is classic flip-and-grade with Again, Hard, Good and Easy.
- **Test** modes: multiple choice, type the answer, select all, and unknown identification.
- **Match**, a timed matching game.

### Spaced repetition

Choose **Again** to revisit a missed card, or **Hard** for another pass during the session. **Good** and **Easy** move forward. The next interval depends on previous reviews, the rating, the selected scheduling options and upcoming exams. The session recap uses first ratings. Use **Undo** to correct a rating.

The mastery count includes active facts with at least three successful reviews since the last lapse and an interval of at least 21 days.

Typed answers forgive small slips: dashes, minus signs, × and µ all match their plain forms, so 8-10 matches 8–10, and a missing or extra letter is fine. A slip that changes the meaning is never accepted: hypo for hyper, micro for macro, acidosis for alkalosis, nitrate for nitrite, a different number, or a different letter (Anti-D is not Anti-E, IgM is not IgG).

---

## Modules

The 96 guided lessons contain 848 steps. Read a short explanation, recall the important terms and check your understanding. Open earlier steps for a refresher. The recap separates independent recall from answers that needed help.

- **Checkpoints** score first answers. Correct missed items for practice, review the explanations, and retry the checkpoint. A perfect attempt passes the lesson.
- **After passing**, explain the idea in your own words, compare with the model answer when available, or continue to the next lesson.
- **Starter cards** linked to a lesson become available in daily reviews after the corresponding checkpoint. Personal decks remain available independently.

For content changes, see [MODULES-GUIDE.md](MODULES-GUIDE.md).

---

## Lab tools

Use the Learn, Test, Plan and Play groups to find a tool. Games available for immediate practice appear first in **All games**.

- **Glossary:** every abbreviation spelled out, plus your own words, phrases and formulas. Dotted-underlined terms anywhere in the app show their meaning when tapped. On a computer, the book button adds a term while you study.
- **Memory hooks:** first-letter sentences, acronyms like PASS, memory palaces, or any saying or rule (like SnNout and SpPin). Each hook becomes a card in one of your decks.
- **Mistake journal:** real mistakes from cards, lessons and games, with a daily review. Game mistakes come back with a picture of the question, rebuilt if needed.
- **Study timer:** focus sessions with breaks, which you can pause or cancel.

---

## Games

There are 24 games. Locked games link to their prerequisite lessons.

- **Lab basics:** Tube trainer (with order-of-draw sprint levels), Critical call (with timed levels), Westgard judge, Specimen sort, Dilution bench, Bench procedures.
- **Hematology and coag:** Smear practice, Cell counter, Hemocytometer, Anemia workup, Coag detective.
- **Microbiology:** Gram stain, ID flowcharts, Bench unknown.
- **Blood bank:** ABO and Rh typing, Antibody panel, Crossmatch puzzle.
- **Chemistry, urinalysis and fluids:** Acid-base, Electrophoresis reader, Urine sediment, UA detective, Body fluid detective.
- **Any subject:** Memory match, Term builder.

---

## Progress

Check recent accuracy, study activity, due cards and course readiness. Open the awards section when you want to see badges and milestones.

---

## Saving and sync

- Everything saves in your browser automatically.
- **Keep it safe:** Safari can clear a website’s saved data after about a week without a visit. Add LabDeck to your Home Screen, turn on sync, or download a backup now and then. LabDeck reminds you if you haven’t.
- **Account** (optional): sign in with email, or Google on a computer, to sync your phone and computer through your own private cloud folder. Only changes upload, and signing out keeps everything on the device. Classmates can create their own accounts; each person only ever sees their own data. Set up once with [SETUP.md](SETUP.md). GitHub sync is retired: each device merges its GitHub copy one last time, then turns it off.
- **iPhone widget:** a month calendar of the days you met your goal, using the free Scriptable app. See [WIDGET.md](WIDGET.md). Each setting syncs separately, so the newest change to each one wins. If the synced copy can’t be downloaded or read, LabDeck stops and tries again later. It never uploads over a copy it couldn’t merge.
- **Backup** downloads a full copy as a file, and you can export spreadsheets of your study log, lesson scores and deck stats.

---

## Install and update

LabDeck is a static web app. No package install or build is required. For local development, run the following command inside the extracted LabDeck directory and visit [localhost](http://localhost:8000/).

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Use a separate browser profile with sample data for testing. Browser storage is shared across paths on the same origin. For offline use, serve over HTTPS or localhost and allow the initial download to finish.

### Project layout

| Location | Purpose |
|---|---|
| `index.html` | App entry point |
| `v75/home.js`, `v75/design.css` | Navigation, Today, search, visual theme and responsive layouts |
| `v75/app.js`, `v75/base.css` | Study logic, saved data, component styles and other screens |
| `modules.md`, `v75/lessons.js` | Editable lessons and the built-in fallback |
| `v75/curriculum.js`, `v75/plates/` | Course map and local microscopy images |
| `sw.js`, `manifest.webmanifest`, icons | Offline loading and home-screen installation |
| `labdeck-config.js`, `firestore.rules` | Optional sync configuration and rules for the database |
| `tools/check.mjs` | Local checks with Node.js, with no dependencies |

### Release checklist

1. Back up study data in Settings. Review the existing sync configuration and the curriculum and copyright notes in [AUDIT.md](AUDIT.md) before any public release.
2. Run `node tools/check.mjs`. After editing lessons, first run `node tools/check.mjs --sync` and include the updated offline copy. When changing cached scripts, styles or images, update the cache version in `sw.js` and add any required assets to its list.
3. Publish the **contents** of the LabDeck folder together, with `index.html`, `.nojekyll`, `modules.md`, the worker, settings, icons, manifest and the entire `v75/` directory at the same level. Keep the original site address to retain access to browser data.
4. After deployment, close all open LabDeck tabs and reopen the site. Check Settings for version 75.0 and the lesson source, then verify that the site opens offline. Use **Add to Home Screen** on mobile.

### Reference

- [Testing and release checks](QA.md)
- [Lesson editing](MODULES-GUIDE.md)
- [Account setup](SETUP.md) and [optional iPhone widget](WIDGET.md)
- [Privacy](PRIVACY.md) and [security](SECURITY.md)
- [Third-party notices](THIRD_PARTY_NOTICES.md) and [code license](LICENSE)
- [Changelog](CHANGELOG.md)

---

## Notes

LabDeck is an independent study tool. It isn’t affiliated with, sponsored by or endorsed by Sentara Healthcare, the Sentara RMH School of Medical Laboratory Science, ASCP or the ASCP Board of Certification. It’s for study only, not medical advice, and must not be used for patient care.


Starter content follows standard MLS textbook values. Reference ranges and critical values vary by laboratory, so always follow your own lab’s procedures and your instructors. Drawn smears, sediment and charts are simplified teaching images.

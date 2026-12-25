# LabDeck 75.0 release checks

## Repeatable project check

Run `node tools/check.mjs` in the LabDeck folder. This reads the published assets and uses the app’s own lesson parser, diagram functions and review logic. It checks the offline file list, JavaScript syntax, course references, stable step identifiers, explanations, recall blanks, locked practice cards, empty queues and first ratings. The check is read-only unless you specify `--sync` to refresh the built-in lessons.

## Local verification

The following checks used temporary WebKit browser profiles and synthetic study records. Firebase was disabled for testing.

| Area | Result |
|---|---|
| Home | Checked Modules, Decks and Lab tools at 320, 390, 760, 850 and 1180 CSS pixels. The document fit each width. Inspected light and dark views. |
| Lessons | Prepared 96 lessons and rendered the reading and recall content of 848 steps. Matched 1,136 recall fields to their authored answers. All 608 authored questions have explanations. |
| Learner flow | Paused a ten-step lesson, resumed at step three, missed a checkpoint item, corrected it and scored 88%. A new attempt at 100% passed the lesson. |
| Coverage | Checked 35 starter decks, game entry points and prerequisite links for 24 games. Checked course references, including objective practice in units without a dedicated lesson. |
| Review | Opened an empty collection, rated a card, undid and repeated the rating, completed review and opened extra practice. With five sample exams, a rating counted only toward the selected exam. Undo restored the prior state. |
| Data | Opened the v74 sample profile in v75. The card, due timestamp, exam, daily goal and lesson position were retained. Merged a sample backup and validated exported lessons against the parser. |
| Recovery | Simulated an incomplete lesson update and verified fallback to the previously validated 96 lessons. Rechecked a complete update. |
| Offline | Verified service worker activation and all 28 cached files. Stopped the local server, reopened the site and checked the saved deck, review date, lesson position and a microscopy image. |
| Local preview | Opened the self-contained HTML file directly, started a lesson and reached the first recall question. Preview storage is separate and cloud sync is disabled. |

## Remaining release checks

Use a staging account for sign-in and cross-device sync checks. Confirm installation and offline behavior on the intended iOS and Android devices. The local checks cover game entry points, not every game level. They do not establish clinical accuracy. Have an instructor review lesson content, especially the new feedback. Confirm permissions for curriculum material and complete the copyright holder in LICENSE before public distribution.

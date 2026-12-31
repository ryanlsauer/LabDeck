# LabDeck | Design and development guide

**Current handoff · v75.6 · December 31, 2026**

LabDeck helps Medical Laboratory Science students learn a concept, recall it, apply it, and remember it on the bench. It is organized around the Sentara RMH program. A learner opening the app between classes should see a useful next step and be able to start in one action.

## Start here in a new chat

Give the next collaborator this guide and the latest full source tree. A small release ZIP contains only the changed files. It cannot reconstruct the project on its own.

> Read LABDECK-GUIDE.md first. Check the actual source version. Preserve my data, learning flow, and visual identity. Make the requested changes, test them on phone and desktop layouts, and give me a changed-files-only ZIP for GitHub, a plain-language summary, and the updated guide. Tell me what you verified and what still needs a real device or account.

If the request is for a plan or review only, stop before changing files. For an implementation request, make sensible design decisions and explain any consequential ones. Treat newer owner preferences as the authority when older notes disagree. At the end of each release, revise the relevant sections, bump the handoff version and append a short entry to the log. Keep a current copy alongside the project. A future chat needs access to the guide and the code.

## Owner preferences

### Design direction

- Make studying feel immediate. Spend the space on the question, diagram, feedback or next action. Remove repeated titles, redundant status lines and menus that only reveal common actions.
- Keep the LabDeck character. Use clean typography, dark navy text, white or softly tinted surfaces, violet primary actions, restrained shadows, rounded corners and recognizable laboratory illustrations. Reserve green checks for success. Use each tool’s own accent for hover and focus.
- Games are allowed to be playful. Use colored cards, correctly sized emoji, and a visible dot pattern in light and dark modes. Keep reading, settings and exams quieter. Maintain enough contrast for icons and supporting text in both themes.
- Keep spacing deliberate. A heading belongs above the group it describes. Give common choices room to breathe. Avoid nested cards, clipped text, oversized empty areas, and one-off treatments for similar controls.
- Make each improvement earn its place. Prefer a better route to an existing tool, a clearer explanation, or a reliability fix. A new game is worthwhile when it practices a distinct skill.
- Keep sounds optional and sparse. Use cues for meaningful starts, advancing, revealing or rating a card, and milestones. Avoid sounds on ordinary toggles, typing, hovering, expanding a list, or every tap. One interaction should produce one cue.

### Home and navigation

- Lead with the next actionable unfinished item from **Today’s plan**. The banner, its button and the task list must agree. Drop the standalone Today heading. Rotate local lab artwork when the task or study phase changes, or on a new visit. Keep the artwork steady through background updates. Follow the v75.5 scientific close-ups. Prefer irregular cell outlines, warm stain colors and fine texture. Avoid cartoon characters, mascots and generic corporate illustrations. Keep one task-specific action in the hero.
- Show **Daily goals** above **Today’s plan**. On a phone, both come before Modules, Decks and Lab tools. Show every task with a small completed count. Omit the progress bar. When a goal ring fills, show a permanent check for the day and a brief confetti burst once. Respect reduced motion. Pending items have plain icons. Completed items get green checks, a completion label, and move to the bottom. Keep them visible for the day.
- Use one **Study setup** in Program and Settings. Changes should gently affect Home. Keep due reviews and time-sensitive commitments prominent. Switching phases preserves decks, exam dates, history and scores.
- Keep the same main destinations on desktop and mobile. Search should supplement visible navigation. Include Lab shift and other useful practice destinations in Lab tools. Search results must honor lesson and game prerequisites.
- The tour should show actual tasks in the current interface and be easy to leave. Keep policy, security, notices and license text inside the app. No links from the app to the repository.

### Lessons and assessments

- Integrate visuals and the course path into Modules. Standalone Atlas and Course map destinations were retired. Preserve the connection between courses, lessons and review material without adding a “Linked decks and games” button.
- Keep completed steps above the active one like a conversation. No history accordion. Bring the current action into view on advance, allow scrolling back, and avoid snapping away from someone reading an earlier step.
- Keep diagrams, Focus, Key point, Memory hook and Tip visible through reading, recall and application. Place aids in distinct tiles alongside the step and carry them into the history. An interactive drawing should keep its state during a step.
- Let bold phrases stay inside a natural sentence. Never infer a chart from a bold sentence opening. Keep real comparisons structured. Put sources at the bottom of the module end card only.
- Fit blanks to the rendered answer, typed text and hints with padding. Recalculate on typing, word-bank selection and reveal. Keep corrections readable on narrow phones. Respect normal typing, selection and composition.
- A few warm-ups are welcome. The current rule takes a fixed set of at most two due prompts from previous material once per day before a fresh lesson. It must be possible to skip or finish. A miss, reopen or retry must never refill it.
- **Skip to checkpoint** belongs inside a retake after the student has walked through the whole module. Hide it on the first run, including partial resumes. Enforce the rule in the entry points and the UI. A placement result, a read flag, or a quiz score alone cannot grant it. End the walkthrough with short groups of key ideas and an explain-it-back prompt. Keep those steps in the scroll history. Go straight to the checkpoint when ready. Omit the extra blank challenge. Reserve the end screen for results, corrections if needed, next actions and sources.
- Avoid confidence checkboxes on module tests. Score first attempts. Missed questions can return to teach the answer without inflating that score. Keep the perfect checkpoint requirement for lesson rewards separate from walkthrough completion.

- Offer Restart lesson during an unfinished walkthrough, with confirmation. Keep prior scores and unlocks. Home follows the first unfinished lesson in course order. After a pass, advance from that lesson and wrap around for any gaps. Check the explicit program sequence in Head start. Expanding a glossary term should never repeat its full name in the same step.

### Decks, tools and progress

- Move a card from its row to an existing or new deck. Preserve its identity, all fact schedules, learned fields and memory hooks. A source pack refresh must respect the move.
- Use `scheduled81` for daily review counts and launch. A profile card can represent multiple facts. Count the pending facts once each and label optional practice separately. Prioritize upcoming exams within the daily queue. A completed session should stay complete when reopened. The optional final check starts off.
- **I guessed** is a deliberate recall exercise after revealing an answer. Show the relevant clue or reasoning prompt, cover the answer, let the student recall and check, then commit as Again. The first rating sets the schedule. Same-session retries provide practice.

- Starter decks must never multiply. Treat duplicates as a data integrity issue. Respect intentional copies, edits, custom cards, hidden decks and scheduling history. Fix the source of duplication and verify it stays fixed after reload and sync.
- Use equal-width deck tiles, three per row on wide screens and fewer when space demands. A last row of one or two should keep the same tile widths. On a deck, lead with Review, Learn and Flashcards when available. Show eligible practice modes directly below. Make locked and empty states explain how to proceed.
- Lab tools should use the available page width. Group by what the learner wants to do. Keep Explain it, cases, exams, references and practice easy to scan. Avoid a second daily planning system. Empty screens should offer a useful action.
- Settings categories, spacing controls and extra practice stay expanded. Use full-width headers above the controls. Keep search working after reorganizing a setting.
- On Progress show level, badges and collections early. Keep **By deck** last and consistent with other stats. Leave the specimen cabinet out.
- Support keyboard, touch and pointer input. Space and Enter should work immediately in the active session. Avoid duplicate actions after focus changes. Keep keyboard focus visible. Respect reduced motion. Use accessible labels as well as color and symbols.

## Current implementation decisions

These details describe the v75.6 code. They can evolve while preserving the behavior above.

| Study setup | Home shortcut | Emphasis |
| --- | --- | --- |
| Head start | Lesson order | Guided lessons, program start date and pacing |
| In the program | My program | Courses, lectures and objectives |
| On rotations | Bench reference | Rotation practice and difficult topics |
| Board prep | Exam practice | Exam preparation and weak areas |

- `studyPhase79()` reads the saved phase and falls back to legacy settings. `setPhase79()` keeps the older flags aligned. Use the shared setup dialog. Avoid adding independent toggles for the same state.
- `walked79()` checks the completed step sequence saved as `walk79`. Older saves can qualify through a genuine completion timestamp or sufficient step history. Historical placement used `stepsDone = 1`. That value is insufficient. Older scores and unlocks survive, although a learner with incomplete history may need one full walkthrough to regain the shortcut. Keep the proof when merging records.
- Games can share navigation, scoring and feedback while differing in play. Good examples are comparing traces, arranging steps, matching cards, reconstructing terms, and checking fictional labels. Preserve separate high scores, day completion and level unlocks. Timeouts must count actual work. Close timers, keyboard listeners and audio when a session ends.
- All examples and simulation records should be fictional. Keep educational content distinct from patient care. Never place patient identifiers, private keys or learner backups in source, screenshots or release archives. Have substantive clinical content changes reviewed against authoritative sources.

## Source map

The site is a static, offline-capable web app. Serve the project root over HTTP for testing. No build process is needed for normal JavaScript or CSS edits. Some original documents still describe v75.0. Check the running version and current behavior before relying on historical descriptions.

| File | Responsibility |
| --- | --- |
| `index.html` | Thin entry point with relative paths. Loads configuration, base and design styles, curriculum, lesson mirror, Home and the main app. Often unchanged in a release. |
| `v75/home.js` | `Workspace64`, Home sections, daily plan rendering, hero illustrations, search and navigation. |
| `v75/app.js` | State, routing, settings, decks, lesson player, review queue, games, tools, optional sync and migrations. Look for the last active definition and the render lifecycle. |
| `v75/base.css` and `v75/design.css` | Base rules and later design refinements. Inspect computed styles in both themes. Scope overrides so a shared class in another game stays intact. |
| `modules.md` and `v75/lessons.js` | Lesson authoring source and its offline mirror. Preserve the file marker, lesson IDs and step IDs. Read `MODULES-GUIDE.md` before edits. |
| `v75/curriculum.js` and `v75/plates/` | Course and objective data, plus local teaching images. |
| `sw.js` | Versioned offline shell scoped to this site. Keep the relative paths and bump the cache name when changing cached assets. |
| `tools/check.mjs` | Checks lesson parsing, review behavior, merges, game scores and cache behavior. See also `tools/browser.mjs` for browser integration tests. |
| `labdeck-config.js` and `firestore.rules` | Optional sync configuration and access rules. Keep deployment-specific settings intact during UI updates. |

### Engineering habits

- Start with a baseline snapshot. Trace the real button through its current handler. Parts of `app.js` have older declarations, later assignments and observers. Changing only the first match can have no effect. Prefer fixing the active implementation and removing obsolete behavior.
- Follow `render()` and `renderDeck()` for pages. In study flows inspect `openStudy()`, `ST`, `closeStudy()` and `disposeStudy()`. Do not let delayed work from an earlier session change a later screen. Keep the normal Back path and restore focus.
- For lessons, trace `startLesson()` → `beginLesson()` → `renderLessonSession()` → `playLessonSteps()` or the checkpoint. Test all entry paths. Course and unit assessments have their own purposes.
- For games, check `GAMES`, `GAME_META`, `GAME_REQ`, `GAME_OPEN`, `TOOL_FN`, the hub, search and the daily plan together. A visible game and an unlocked game are different states. Use stable IDs for stats.
- Local progress uses IndexedDB and a localStorage fallback. Cloud access is optional. Protect progress when offline or switching devices. Keep storage keys, deck and fact IDs, image references, scheduled dates, user edits and tombstones intact.
- Starter identity uses the pack ID and stable starter IDs. See `packIdentity77()`, `tagLegacyPacks()` and `mergeStarter70()`. Keep aliases for grades from older clients, card mappings, exam references and memory hooks. Respect `independent72`. A matching name alone is insufficient evidence to merge.
- Avoid adding external services, libraries, trackers or network requirements for routine design work. Use local illustrations. Keep the app usable without signing in.

## Release checklist

Use disposable test data. Keep live accounts and personal review histories out of automated checks.

1. **Verify the baseline.** Record the version, take a snapshot and preserve unrelated edits. Serve locally with `python3 -m http.server 8000` from the site root. Check both fresh and returning profiles.
2. **Check lesson integrity.** If `modules.md` changed, run `node tools/check.mjs --sync` to rebuild the offline mirror. Always run `node tools/check.mjs`, `node --check v75/app.js`, `node --check v75/home.js` and `node --check sw.js`. These checks do not measure visual quality or prove live sync.
3. **Follow a real study session.** Open a first lesson from Home, leave mid-step, reopen, finish, take a checkpoint, retry and return from search. Verify no early skip, no repeating warm-ups, a growing long blank, persistent diagrams and aids, and a working shortcut on retake. Check the older placement-only and score-only records.
4. **Test daily progress.** Change study setup from both entry points, reload, complete a task and inspect the hero, check mark, order and goals. Check an empty plan, all complete, a scheduled exam and the next day. Use local calendar dates.
5. **Exercise decks.** Install a starter twice, unlock it from a lesson, reload and restore a backup. Simulate two devices adding the same pack. Check for one starter, preserved edits and history, plus any intentional independent copy. Test a locked, empty, custom, profile and image deck. Reveal, rate, undo and resume.
6. **Exercise games and tools.** Test an unlocked game, a locked search result and the lesson link. Complete a level, fail, retry, time out, and leave a timed round for another page. Confirm that only the correct game updates. Open Lab shift, timer, cases, explanations, exams, references, Profile studio and mobile settings.
7. **Inspect layouts and input.** Try 320, 375, 768 and 1280 pixel widths, both themes, long titles, large text and reduced motion. Look for cut-off labels, overflow, blank icons, sticky bars over actions, and content hidden by a keyboard. Test Tab, Space, Enter, number keys, Escape, touch, muted audio and audio resumption after a background tab.
8. **Check deployment.** Update `APP_VERSION` and the scoped shell cache together. Verify that a previously open version updates after all tabs close and that the warmed app opens offline. Test live cross-device sync only with an authorized test account. Describe what was simulated or left unverified.
9. **Package only the delta.** Compare file contents against the last shipped version. Preserve paths, verify the ZIP, and apply it to a clean baseline to confirm the resulting tree. Include required new assets. State deletions separately if any. Never ship test profiles, build scratch files, backups or a second LabDeck folder.
10. **Close the loop.** Update this guide, summarize changes and give clear upload instructions. Supply the Markdown separately from a website-only patch unless the owner asks to include it.

### GitHub Pages handoff

Extract the update ZIP. Upload its contents into the existing publishing directory containing `index.html`. Merge the `v75` folder with the existing one. Preserve unchanged files, `.nojekyll` and configuration. Keep `sw.js` beside `index.html`. Check GitHub’s file list before committing. After publishing, close all LabDeck tabs and any installed app window, then reopen online. Check the version in Settings. Avoid clearing site data to force an update because local study records may live there.

## v75.5 navigation and game conventions

- Preserve a learner’s place in the current tab. `places80` tracks the page position, source control, deck filter and supported study filters. `NAV` handles nested returns. The browser gets one temporary history entry for an overlay. Check the app’s Back button, browser Back and Escape. Keep question answers and private text out of route memory. Reloading starts a new navigation context. Saved lesson progress has its own lifetime.
- For routine work, use the existing game menu and scorer. Put the game’s distinctive action first. A tube rack, a microscopic field and a short puzzle should each feel different. Keep the dot texture, emoji, goal line, tinted level tiles and familiar action placement. Prefer clear instructions and immediate, meaningful feedback over decorative animation.
- `gameMenu80` handles the integrated bonus levels and optional Sprint control. Sprint is off by default. Its current limit is 20 seconds per question for 11 games. Keep existing timed challenges independent. Make sure timed decisions remain playable on small screens. A timer must stop when a learner leaves.
- `mcRounds` supports an unscored second pass over missed questions after a standard round. Keep the original result and level unlock intact. Misses in practice should never feed another loop. Untimed questions can enlarge qualifying figures and tables. Keep any new interactive element keyboard accessible.
- Pick for me chooses from the current subject’s unlocked games and prefers games unfinished today. Preserve the user’s filter on return. Score feedback is visual. Continue respecting the sound setting and reduced motion.
- Keep the visible page in control of its own events. Prefer explicit lifecycle hooks. Avoid adding document-wide observers that run after every click, score tick or typed character. Limit changes to the module you are maintaining and exercise its existing paths before removing old code.

### Repeatable checks

Run `node tools/check.mjs` with a current Node release supporting the Fetch API. It includes isolated fixtures for merging duplicate starter decks and remapping reviews, walkthrough eligibility, scoring, daily completion and service-worker cache updates. The worker checks simulate Cache Storage and the network.

The optional command `node tools/browser.mjs` requires Playwright and its Chromium browser in the development environment. It starts a temporary local server, disables Firebase, and uses a disposable browser context. It checks an offline reload, lesson gating, nested navigation, game entry on a 320-pixel viewport, a complete Label check round and a Memory match timeout. Test dependencies are separate from the published app.

## Next field checks

- Try the installed app on physical phones with larger fonts, screen readers, the software keyboard and audio enabled.
- Exercise offline upgrades from the previous release, interrupted connections and cross-device merges on an authorized test account.
- Play through advanced levels with students. Watch where reading time, visual clues and feedback make a timed question easier or harder than intended. Refine those interactions before expanding the game catalog.


## v75.6 game checks

Local WebKit at 375 pixels with disposable unlocked study data. Every listed level accepted input without horizontal overflow. Separate runs reached a result or field feedback for each level, including failures. The tests used accelerated callbacks for some games and simulated elapsed time for Gram stain speed sort. They do not establish that every level is winnable, validate clinical content, or cover every randomized prompt. Check real touch gestures, difficulty, full success paths and timing on devices. Some modes intentionally retain choices, particularly timed rounds.

| Game | Levels | Tested modes | Interaction to preserve |
| --- | ---: | --- | --- |
| Tube trainer | 5 | Full order of draw, Partial draws, Tests to tubes, Troubleshooting, Speed round | Place or remove tubes and clear the rack |
| Critical values | 4 | Know the limits, Bench calls, From memory, Beat the clock | Swipe either way or tap to decide |
| Westgard judge | 4 | Accept or reject, Random or systematic, Prove it, What do you do next? | Move the trace guide and mark points |
| Smear practice | 7 | Find normal cells, Name normal cells, Red cell shapes, Inclusions and parasites, Abnormal and immature white cells, Maturation series, Mini differential | Find cells and classify a field |
| Anemia | 3 | Size it, Read the iron studies, Solve the case | Eliminate candidate causes |
| Coagulation | 3 | Which pathway?, Mixing studies, Solve the case | Reveal test results individually |
| Gram stain | 4 | Read the stain, Clinical correlation, Specimen quality, Speed sort | Scan the stain at different positions |
| ID flowcharts | 4 | Gram stain first, Walk the chart, Fill the table, Name the unknown | Prune options and fill reaction tables |
| Bench unknown | 1 | Unknown organism | Keep rejected candidates out after another test |
| ABO and Rh | 3 | Type it, Who can receive what, Solve the discrepancy | Assemble the blood group and Rh result |
| Antibody panel | 3 | Identify it, Do the rule-outs, Two antibodies | Strike columns and identify candidates |
| Acid–base | 4 | Acid or base?, Primary disorder, Compensation, Anion gap | Reveal the gas measurements |
| Urine sediment | 3 | Identify it, Interpret it, Clinical link | Inspect separate areas of a field |
| Urinalysis | 3 | Read the dipstick, Do they agree?, Whole picture | Cross off mismatches |
| Body fluids | 3 | CSF, Joint fluid, Pleural fluid | Choose the next result to reveal |
| Crossmatch | 3 | Pick a safe unit, Read the crossmatch, Name the reaction | Cycle units and compare the full set |
| Differential | 3 | Neutrophil or lymphocyte, The full differential, Timed 30-cell diff | Watch the corrected tally |
| Hemocytometer | 3 | Count the square, The border rule, Do the math | Mark cells and recount |
| Specimen sort | 3 | Tests to benches, Special handling, Accept or reject | Route a specimen by drag, tap or number |
| Dilution bench | 3 | Make the dilution, Build a serial dilution, Pick the pipette | Adjust volumes or top up to the target |
| Procedure order | 3 | Short sequences, Stains, stages and cascades, Full procedures | Reorder and reset the sequence |
| Protein electrophoresis | 2 | The big three, Every pattern | Move a guide across peaks and compare traces |
| Memory match | 3 | Abbreviations, Organisms and key reactions, Blood bank antibodies, timed | Flip pairs and navigate by arrow keys |
| Term builder | 3 | Short terms, Medium terms, The long ones | Build terms and reshuffle tiles |
| Label check | 2 | Single change, Double check | Select differences and check changed characters |

## Release log

- **v75.6 · December 31, 2026** · Added card moves, restart, a staged recap, I guessed, checked goal rings and four new microscope fields. Aligned daily review counts, lesson order and glossary handling. Updated review cards, modal edges and gameplay.
- **Verification for v75.6** · Node checks covered 96 lessons and 848 steps. WebKit checks covered cross-deck retries, a card move, guessing, restart, recap to checkpoint, sequence selection and repeated automatic definitions. The game checks above cover 25 games and 82 levels. Live account sync and physical devices remain unverified.


- **v75.5 · December 30, 2026** · Added page and game navigation memory, a shared game menu, optional Sprint, missed-question practice, game selection by subject, figure enlargement, new keyboard controls and visual feedback. Consolidated level selectors and retired several whole-document observers and outdated menu styles. No reset or migration is needed. The update includes the three changed files in `v75`, `sw.js`, and two development checks in `tools`.
- **Verification for v75.5** · The Node checks and a local WebKit run of the browser test scenarios passed, including opening the first round of all 25 games at phone width, returning to a filtered games list, completing Label check and timing out in Memory match. Settings and deck scroll restoration were verified separately. Cache behavior was tested with fixtures. The Chromium executable was unavailable here, so the Playwright launcher and live offline reload still need a run in Chromium. No production deployment, live account, physical audio or full playthrough of every game level was tested.

- **v75.4** · Combined study setup and phase-aware Home, four additional banner illustrations, visible tasks and deck actions, persistent lesson aids, walkthrough-based checkpoint access, quieter interaction cues, game search, scoring and phone layout fixes, and the new Label check game. The patch changes `sw.js`, `v75/app.js`, `v75/home.js` and `v75/design.css`.
- **Verification for v75.4** · Local WebKit checks covered the 25 game openings, selected full rounds and timeouts, a ten-step lesson with a partial resume and checkpoint entry, all study phases, a profile deck and a selection of study tools on narrow layouts. This release was not published or tested with live Firebase, physical phone audio, or every level of every game.

For the next entry, record the release version, the behavior that changed, any data compatibility decision, checks run, and known limitations. Remove resolved issues from the recommendations.

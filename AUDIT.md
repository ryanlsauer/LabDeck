# LabDeck audit before publishing (version 56.0)

Line numbers refer to the files in this release. Status: **Fixed** means the change is in this release. **Action** means it needs a decision or a step from you. **OK** means checked and fine.

## Secrets and credentials

| # | File : line | Finding | Status |
|---|---|---|---|
| S1 | all files | Scanned for API keys, tokens, passwords, private keys, database URLs and email addresses. None in the code. | OK |
| S2 | `labdeck-config.js` (your copy), `firebase` block | The Firebase `apiKey` and project ID are public by design: they identify the project and grant nothing on their own. Data is protected by `firestore.rules`. | OK. Optional hardening in SECURITY.md (restrict the key) |
| S3 | `index.html` : 3708, 3714 | The retired GitHub sync stored a GitHub token in each browser’s localStorage (never in the repo). Each device now merges one last time and then deletes the token (16936). | Fixed. **Action:** revoke the token on GitHub once every device has merged |
| S4 | `.env` / `.env.example` | Not applicable. LabDeck has no server or build step, so anything it uses is downloaded to every visitor. A `.env` file would protect nothing, and the app has no secrets to protect. `.gitignore` still blocks `.env*`, keys and backups in case one is ever created. | OK (explained, not created) |
| S5 | `.gitignore` | Missing. Added: blocks backups and exports of your study data, `.env*`, key files and editor clutter. | Fixed |

## Copyright, trademarks and third-party assets

| # | File : line | Finding | Status |
|---|---|---|---|
| C1 | `index.html` : 7061 (`PROGRAM`) | **About 1,110 course objectives copied from the Sentara RMH School of MLS curriculum guide** (the code comment at 7060 says so), including internal details such as named hospital computer systems. A public repository republishes the school’s document for anyone to copy. This is the main legal risk. | **Action:** choose an option in the summary below |
| C2 | `index.html` : 5245, 7060, 7061, 7413, 7810; `README.md` | The names Sentara, Sentara RMH, ASCP and BOC describe what the app is for (nominative use), but could suggest affiliation. | Fixed: non-affiliation disclaimer added to README and LICENSE |
| C3 | `index.html` icons | Inline SVG icons. Most are original, but the Settings gear is adapted from Feather Icons (MIT), which requires keeping its notice. | Fixed: Feather’s license is in THIRD_PARTY_NOTICES.md |
| C4 | `index.html` original lines 16–18 | Google Fonts (Inter). It’s openly licensed (SIL OFL), but it sent every visitor’s IP address to Google; see P2. | Fixed: removed. Apple devices already used the system font, so you’ll see no change |
| C5 | Starter decks, lessons, games | Medical facts aren’t copyrightable, but wording copied from textbooks or slides would be. I didn’t find attribution markers suggesting copied passages. I can’t verify the origin of every sentence. | Flag: if any lesson text was pasted from a textbook or a lecture handout, rewrite it in your own words |
| C6 | — | No images, audio files or bundled third-party libraries in the repo. Sounds are generated in the browser; emoji come from each device. | OK |

## Open-source licenses

| # | File : line | Finding | Status |
|---|---|---|---|
| L1 | `index.html` : 14 (loads `labdeck-config.js`); Firebase SDK from `www.gstatic.com` | Firebase JavaScript SDK, Apache 2.0, loaded at runtime and not stored in the repo. No GPL or AGPL code anywhere. | OK; listed in THIRD_PARTY_NOTICES.md |
| L2 | `LICENSE` | Missing. Added MIT for the code, with a note that it doesn’t cover third-party content (C1), a non-affiliation statement and a not-medical-advice statement. | Fixed. **Action:** replace `[YOUR NAME]` |

## Privacy and data collection

| # | File : line | Finding | Status |
|---|---|---|---|
| P1 | — | No analytics, tracking pixels, ads or cookies. | OK |
| P2 | `index.html` original lines 16–18 | Google Fonts sent each visitor’s IP address to Google on every visit, without notice. | Fixed: removed |
| P3 | Firebase sign-in and sync (feature code near 16900) | Stores email and study data with Google when someone chooses to sign in. | Fixed: PRIVACY.md added, a privacy note and a Privacy button in the sign-in popup (16923), and **Delete account** (16902) that removes the sign-in and the cloud copy |
| P4 | `index.html` : 12201 | The storage-protection popup checked for GitHub sync using the wrong storage key, so it always said “Turn on sync” even when sync was on. | Fixed: now checks your account |
| P5 | `LabDeck-Widget.js` | Keeps a sign-in token in the iOS Keychain and a cached copy of your history; never the password. | OK; described in PRIVACY.md and WIDGET.md |

## Security

| # | File : line | Finding | Status |
|---|---|---|---|
| X1 | whole app | **Cross-site scripting.** I planted script payloads in every user-editable field (deck name, label, card front, back, note and why, cloze, profile name, fields and values, exam name, hook title and items, glossary term and meaning), then opened every screen, every study mode and the glossary, hooks, exams and mistake-journal tools. **None ran.** | OK |
| X2 | `index.html` : 9623, 10265 | Two `eval()` calls wrapped game functions. They only used fixed names, so they weren’t exploitable, but they forced a weaker security policy. | Fixed: replaced with plain code |
| X3 | `index.html` : 5 | No Content Security Policy. | Fixed: added. Scripts may only come from LabDeck itself and Google’s Firebase servers; connections only to Firebase (and GitHub until every device has merged). Plugins, forms and base-URL changes are blocked |
| X4 | `firestore.rules` | Each person reaches only their own folder; signed-out visitors reach nothing; unknown collections are refused; field count and document-ID length are capped. | Fixed. Optional invite-only list added |
| X5 | — | SQL or command injection, admin endpoints, CORS: not applicable. There’s no server, no SQL and no admin page; GitHub Pages and Firebase handle CORS. | OK |
| X6 | `sw.js` : 27 | The service worker passes GitHub requests through untouched (needed only for the final merge). It caches only LabDeck’s own files and never your data. | OK; can be removed in a later version |
| X7 | — | Clickjacking (framing the site inside another page): can’t be fully blocked on GitHub Pages, which doesn’t allow custom headers. Low risk: the app has no one-click destructive actions, and deleting things asks first. | Accepted |
| X8 | Firebase quotas | Anyone can create an account (that’s how classmates join), so a stranger could use up the shared daily free allowance. On the Spark plan that pauses sync until tomorrow and costs nothing. | OK; invite-only option if it ever happens |

## Summary of what needs you

1. **C1, the curriculum objectives.** The options, from simplest:
   - Ask the program director whether publishing the objectives in a free student tool is OK. Written permission settles it.
   - Rewrite the objectives in your own words. I can do this in a future pass, keeping the same structure.
   - Move them out of the public repo, so they live only in each signed-in person’s account data. That's possible, but more work.

   GitHub Pages on a free account requires a public repository, so “make the repo private” isn’t free.
2. **L2:** put your name in LICENSE.
3. **S3:** after both devices have merged (the GitHub sync card disappears from Settings), revoke the GitHub token.
4. Optional hardening in SECURITY.md: restrict the API key, and invite-only rules.

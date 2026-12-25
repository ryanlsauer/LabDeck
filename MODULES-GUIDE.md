# Editing LabDeck’s lessons

Edit **modules.md** and keep the first line `<!-- LabDeck-75 -->` intact. Each lesson and step has a permanent ID so saved progress can follow wording changes.

## Updating lessons

1. Edit the text, questions or diagrams in `modules.md`. Keep every existing lesson and step ID in its original lesson.
2. In the project directory run `node tools/check.mjs --sync`. This checks the file before updating `v75/lessons.js`, the built-in copy. Then run `node tools/check.mjs` to verify the project.
3. Open the local site, check the changed lessons and confirm that **Settings → Your program → Lesson content** says **From modules.md**. See the [release checklist](README.md#release-checklist) for the cache version and deployment steps.

Keep `.nojekyll` next to `index.html` on GitHub Pages to serve the Markdown as text.

## The format

```
# How bleeding stops, from zero
id: b-coag
unit: mt400c
minutes: 8

## Step
// step-id: example-001
When a blood vessel is cut, the body stops bleeding in steps.
This process is called {{hemostasis}}.

? The first plug at a cut is made of:
* Platelets
- Red cells
- Fibrin
- Plasma
why: Platelets form the first, soft plug.
key: Hemostasis happens in three steps: plug, mesh, cleanup.
hook: Plug, mesh, mop.
diagram: hemostasis
```

| Line | What it does |
|---|---|
| `# Title` | Starts a lesson. Everything until the next `#` belongs to it. |
| `id:` | The lesson’s permanent name. **Never change it**; it’s what keeps progress, and it must match a lesson LabDeck already has. |
| `unit:` | Which course unit the lesson belongs to. Leave it as it is. |
| `minutes:` | About how long the lesson takes. |
| `explain:` and `answer:` | Optional. A prompt for the “Explain it” teach-back and a model answer. |
| `## Step` | Starts a step. A lesson is a series of steps. |
| `// step-id: example-001` | Give a new step a unique ID with lowercase letters, digits or dashes. Keep that ID stable. |
| *text* | What the student reads. It can span several lines; they’re joined into one paragraph. |
| `{{word}}` | A blank. On the recall screen, the student types it from memory. Use one or two per step, on the words that matter most. |
| `? question` | An optional question for the step. |
| `* answer` | The right answer. Exactly one. The order of answers doesn’t matter; LabDeck shuffles them. |
| `- answer` | A wrong answer. Use three. |
| `why:` | Required for every question in this project. Explain the reason behind the answer. |
| `key:` | A key point, shown as a highlighted takeaway. |
| `hook:` | A memory hook (mnemonic or image). |
| `diagram:` | Shows a diagram above the step. Lab basics: `metricScale`, `metricVolume`, `spread`, `draw`, `phases`, `dilution`, `lj`, `ua`, `gram`, `abo`. Hematology: `wbc5`, `smear`, `cbc`, `hctspin`, `serum`, `lineage`, `mcv`, `rbcshapes`, `hgbmol`, `hbelectro`, `anemiatree`, `iron`, `leftshift`, `leuk4`. Hemostasis: `hemostasis`, `cascade`. Other topics: `absorbance`, `binding`, `cellforms`, `halfseries`, `igclasses`, `lightpath`, `phscale`, `repeatability`, `scatter`. |

Lines starting with `<!--` are notes for you and are ignored, like the unit dividers in the file.

## Writing good steps

- **One idea per step,** in two or three sentences. A student should be able to say it back.
- **Blank the idea, not the filler.** “The aPTT tests the {{intrinsic}} pathway” teaches; “The aPTT tests the intrinsic {{pathway}}” doesn’t.
- **Questions should make the student use the idea,** not just recognize it: a short case beats a definition.
- **Wrong answers should be tempting:** real look-alikes from the same topic, never jokes.
- Leave out `key:`, `hook:` or `diagram:` when there’s nothing worth saying.
- In lessons from this file, your blanks are exactly what students see; LabDeck doesn’t add extra ones.

## Graphics

Graphics are drawn by LabDeck’s code, and the file decides **where** they go. A `diagram:` line on a step shows that graphic above the step’s text; it stays faintly in place on the step’s recall and question screens so nothing jumps, and it reappears in “Picture it again” before the checkpoint.

- **Move a graphic:** cut its `diagram:` line and paste it under another step, in the same lesson or a different one.
- **Remove one:** delete the line.
- **Reuse one:** add the same `diagram:` line to another step.
- **New graphics** (a new drawing) need a code change. Ask for them by name, describe what it should show, and they’ll become available as a new `diagram:` value.

Use them sparingly: one where a picture explains faster than a sentence, not one per step.

## What you can change

Everything inside an existing lesson: its title, minutes and “Explain it” prompt, and its steps. You can add or reorder steps, rewrite text, move blanks, and change questions, answers, explanations, key points, memory hooks and diagrams.

Not yet from this file: adding brand-new lessons, deleting lessons, moving a lesson to another course, combining lessons, or reordering lessons and courses. Those live in your course map (the program structure in the code), so they need a code change for now. If you add a lesson with a new `id:`, validation fails and the app keeps its previous lesson set.

Renaming works: change the `#` title line and the new name shows everywhere the lesson appears.

## If something’s wrong

LabDeck checks the whole file when it opens. If any lesson fails validation, LabDeck loads the last compatible, validated set or the built-in copy. **Settings → Your program → Lesson content** lists problems and their line numbers.

- “Mark the right answer with *”: a question needs exactly one `*` line.
- “A blank is missing its {{ or }}”: check the braces in that step.
- “There’s no diagram called …”: use one of the names in the table above.

To start over, choose **Download modules.md** in that same Settings card. It saves the lessons exactly as LabDeck currently shows them.

## Good to know

- Deleting an existing lesson or step invalidates the update.
- The order of lessons in the file doesn’t change their order in the app.
- Offline devices use a cached, validated or built-in copy.

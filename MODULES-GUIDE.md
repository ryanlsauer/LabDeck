# Editing LabDeck’s lessons

Every lesson in LabDeck lives in one file, **`modules.md`**, in your GitHub repository. Change it, commit, and every device picks up the change the next time LabDeck opens. Nobody loses progress: progress is tied to each lesson’s `id`, not to its wording.

## Editing on GitHub

1. Open your repository on GitHub and switch to your `test` branch.
2. Click **modules.md**, then the pencil icon. Use **Ctrl+F** (**⌘F** on a Mac) to find the lesson you want.
3. Make your change, then choose **Commit changes**.
4. Wait for the green check under **Actions**, then open LabDeck. Check **Settings → Your program → Lesson content**. It says “From modules.md” when everything loaded, or lists any problem with its line number.

The repository also needs an empty file named **`.nojekyll`** next to `index.html`. Without it, GitHub Pages turns `modules.md` into a web page instead of serving the file, and LabDeck falls back to its built-in lessons. To create it: **Add file → Create new file**, name it `.nojekyll`, and commit.

## The format

```
# How bleeding stops, from zero
id: b-coag
unit: mt400c
minutes: 8

## Step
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
| *text* | What the student reads. It can span several lines; they’re joined into one paragraph. |
| `{{word}}` | A blank. On the recall screen, the student types it from memory. Use one or two per step, on the words that matter most. |
| `? question` | An optional question for the step. |
| `* answer` | The right answer. Exactly one. The order of answers doesn’t matter; LabDeck shuffles them. |
| `- answer` | A wrong answer. Use three. |
| `why:` | Explains the right answer after the student picks. |
| `key:` | A key point, shown as a highlighted takeaway. |
| `hook:` | A memory hook (mnemonic or image). |
| `diagram:` | Shows a diagram above the step. Lab basics: `draw`, `phases`, `dilution`, `lj`, `ua`, `gram`, `abo`. Hematology: `wbc5`, `smear`, `cbc`, `hctspin`, `serum`, `lineage`, `mcv`, `rbcshapes`, `hgbmol`, `hbelectro`, `anemiatree`, `iron`, `leftshift`, `leuk4`. Hemostasis: `hemostasis`, `cascade`. |

Lines starting with `<!--` are notes for you and are ignored, like the unit dividers in the file.

## Writing good steps

- **One idea per step,** in two or three sentences. A student should be able to say it back.
- **Blank the idea, not the filler.** “The aPTT tests the {{intrinsic}} pathway” teaches; “The aPTT tests the intrinsic {{pathway}}” doesn’t.
- **Questions should make the student use the idea,** not just recognize it: a short case beats a definition.
- **Wrong answers should be tempting:** real look-alikes from the same topic, never jokes.
- Leave out `why:`, `key:`, `hook:` or `diagram:` when there’s nothing worth saying.
- In lessons from this file, your blanks are exactly what students see; LabDeck doesn’t add extra ones.

## Graphics

Graphics are drawn by LabDeck’s code, and the file decides **where** they go. A `diagram:` line on a step shows that graphic above the step’s text; it stays faintly in place on the step’s recall and question screens so nothing jumps, and it reappears in “Picture it again” before the checkpoint.

- **Move a graphic:** cut its `diagram:` line and paste it under another step, in the same lesson or a different one.
- **Remove one:** delete the line.
- **Reuse one:** add the same `diagram:` line to another step.
- **New graphics** (a new drawing) need a code change. Ask for them by name, describe what it should show, and they’ll become available as a new `diagram:` value.

Use them sparingly: one where a picture explains faster than a sentence, not one per step.

## What you can change

Everything inside an existing lesson: its title, minutes and “Explain it” prompt, and its steps. You can add, remove or reorder steps, rewrite text, move blanks, and change questions, answers, explanations, key points, memory hooks and diagrams.

Not yet from this file: adding brand-new lessons, deleting lessons, moving a lesson to another course, combining lessons, or reordering lessons and courses. Those live in your course map (the program structure in the code), so they need a code change for now. If you add a lesson with a new `id:`, Settings reports it and LabDeck ignores it.

Renaming works: change the `#` title line and the new name shows everywhere the lesson appears.

## If something’s wrong

LabDeck checks the whole file when it opens. A lesson with a problem keeps its built-in version, and **Settings → Your program → Lesson content** shows the line number and what to fix. Common ones:

- “Mark the right answer with *”: a question needs exactly one `*` line.
- “A blank is missing its {{ or }}”: check the braces in that step.
- “There’s no diagram called …”: use one of the names in the table above.

To start over, choose **Download modules.md** in that same Settings card. It saves the lessons exactly as LabDeck currently shows them.

## Good to know

- Removing a lesson from the file doesn’t delete it from LabDeck; it falls back to its built-in version.
- The order of lessons in the file doesn’t change their order in the app.
- Copies of LabDeck that are offline use the last version of the file they saw.

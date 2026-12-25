# Third-party notices

LabDeck uses system fonts and browser-generated sound. The supplied microscopy images are included locally for offline study.

## Microscopy images

The files in `v75/plates/` preserve the bytes and attribution information supplied with the original LabDeck images. Their individual licenses are listed below.

| Local file | Original page | Credit | License |
|---|---|---|---|
| `neu.png` | [Blood-neutrophil3.jpg](https://commons.wikimedia.org/wiki/File:Blood-neutrophil3.jpg) | Echinaceapallida | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| `ly0.jpg` | [Blood-lymphocytes2.jpg](https://commons.wikimedia.org/wiki/File:Blood-lymphocytes2.jpg) | Echinaceapallida | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| `ly3.jpg` | [Blood-rbcs.jpg](https://commons.wikimedia.org/wiki/File:Blood-rbcs.jpg) | Echinaceapallida | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| `pla1.png` | [Micrograph of a red blood cells with an overlying platelet on a peripheral blood smear.jpg](https://commons.wikimedia.org/wiki/File:Micrograph_of_a_red_blood_cells_with_an_overlying_platelet_on_a_peripheral_blood_smear.jpg) | Mikael Häggström, MD | [CC0](https://creativecommons.org/publicdomain/zero/1.0/) |
| `mon0.png` | [Hem1Monocyte.jpg](https://commons.wikimedia.org/wiki/File:Hem1Monocyte.jpg) | El*Falaf | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| `bas2.png` | [Blood-basophil2.jpg](https://commons.wikimedia.org/wiki/File:Blood-basophil2.jpg) | Echinaceapallida | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| `bas3.png` | [PBBasophil.jpg](https://commons.wikimedia.org/wiki/File:PBBasophil.jpg) | CS99, German Wikipedia | Public domain |
| `eosb0.png` | [Blood-eosonophil2.jpg](https://commons.wikimedia.org/wiki/File:Blood-eosonophil2.jpg) | Echinaceapallida | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| `eos1.png` | [PBEosinophil.jpg](https://commons.wikimedia.org/wiki/File:PBEosinophil.jpg) | CS99, German Wikipedia | Public domain |
| `kid2.jpg` | [Histology-kidney.jpg](https://commons.wikimedia.org/wiki/File:Histology-kidney.jpg) | Uwe Gille | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| `pan0.jpg` | [Langerhanssche Insel.jpg](https://commons.wikimedia.org/wiki/File:Langerhanssche_Insel.jpg) | Polarlys | [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) |
| `thy2.jpg` | [Follicular Arrangement of the Human Thyroid Gland (47435785522).jpg](https://commons.wikimedia.org/wiki/File:Follicular_Arrangement_of_the_Human_Thyroid_Gland_(47435785522).jpg) | Berkshire Community College Bioscience Image Library | [CC0](https://creativecommons.org/publicdomain/zero/1.0/) |
| `lun1.jpg` | [Normal lung Alveoli (3678762542).jpg](https://commons.wikimedia.org/wiki/File:Normal_lung_Alveoli_(3678762542).jpg) | Yale Rosen | [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/) |
| `liv3.png` | [Liver-H&E.jpg](https://commons.wikimedia.org/wiki/File:Liver-H%26E.jpg) | Paulo Abrahamsohn | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |
| `spl0.jpg` | [Histology of Spleen.jpg](https://commons.wikimedia.org/wiki/File:Histology_of_Spleen.jpg) | Bhavya akula | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) |

## Icons

LabDeck's icons are inline SVG. Most were drawn for LabDeck, but at least one (the Settings gear) is adapted from **Feather Icons**, and others may follow Feather's style, so Feather's license is included here:

> The MIT License (MIT)
>
> Copyright (c) 2013-2023 Cole Bemis
>
> Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:
>
> The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.
>
> THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

## Loaded at runtime (not stored in this repository)

| Component | Used for | License | Loaded from |
|---|---|---|---|
| Firebase JavaScript SDK (app, auth, firestore) | Sign-in and cloud sync, only when `labdeck-config.js` contains Firebase settings | Apache License 2.0 | `www.gstatic.com/firebasejs/` |

The Firebase SDK is © Google LLC, licensed under the Apache License, Version 2.0 (https://www.apache.org/licenses/LICENSE-2.0). LabDeck loads it unmodified from Google's servers and doesn't redistribute it.

## Fonts

LabDeck uses each device's built-in system font (San Francisco on Apple devices, Segoe UI on Windows, Roboto on Android). No web fonts are downloaded.

## Scriptable widget

`LabDeck-Widget.js` runs in the Scriptable app (© Simon B. Støvring) using Scriptable's built-in APIs. It includes no third-party code.

## Trademarks

Sentara, ASCP, BOC, CAP, CLIA, DNV and the names of laboratory instruments, tests or products appear only to describe the subject matter (nominative use). They belong to their owners, and LabDeck isn't affiliated with or endorsed by any of them.

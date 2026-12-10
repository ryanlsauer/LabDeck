# Third-party notices

LabDeck's repository contains no third-party libraries, fonts, images or audio files. Sounds are generated in the browser, and emoji are drawn by each device's own system font.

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

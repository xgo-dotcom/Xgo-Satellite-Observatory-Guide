# Xgo Satellite Observatory Guide — v1000.0

**A$20/month · By Joel Garland / Xgo · Preview before going live**

An educational satellite guide in one offline HTML file: a **simulated** sky
map, a satellite catalogue, orbit and frequency-band explainers, an ISS
viewing checklist, a pass planner for official times you enter yourself, a
sighting log with export, and a quiz.

> **Preview status:** local preview only. Nothing has been published to
> GitHub, Gumroad or anywhere else. Preview before going live.

## Honest limits (read first)

- The sky map is **simulated**: invented satellite positions, sped-up motion
  and squashed distances. It is **not live tracking**, shows **no real
  satellite positions**, and must not be used to locate a real satellite.
- **No SDR, no radio reception, no hardware control.** This app receives
  nothing and talks to no device.
- **No network calls and no external links.** Official sources (for example
  NASA Spot the Station) are named in text only.
- Catalogue altitudes and periods are rounded, general educational figures —
  individual satellites vary and change over time.
- Frequency content is general education about public bands. Only ever
  receive public, unencrypted broadcasts intended for the public, and follow
  your local radio laws. Never intercept private communications.
- Real pass times come from official sources and are **entered by you**; the
  countdown is only as good as the time you typed.
- Your checklist, planned passes, sighting log and best quiz score are saved
  in your browser's `localStorage` on your device only. Clearing browser
  data deletes them — export your log to keep a copy.
- Header artwork is an AI-generated illustration (`icon.webp`, 256×256),
  also embedded in the page as the favicon and watermark.

## Step by step

1. Open `index.html` in any modern browser (phone or computer). No install,
   no account, works offline.
2. **Sky** — drag to pan the simulated map; pinch, scroll, double-tap or use
   ＋ / － to zoom; ⟲ resets the view. Pick a simulated satellite and tap
   **Track selected** to follow it. Pause or change speed any time.
3. **Satellites** — tap a catalogue card (ISS, weather, GPS, Starlink-style
   broadband, geostationary, Earth-observation) for detail, then tap
   **Show it on the simulated map**.
4. **Orbits** — learn LEO, polar/Sun-synchronous, MEO and GEO from the
   labelled diagram and table, plus what the VHF/UHF/L/S/X/Ku/Ka bands are
   generally used for.
5. **Planner** — get a real ISS pass time from an official source such as
   NASA Spot the Station, type it in (time, direction, highest point,
   duration, source), then work through the ISS viewing checklist.
6. **Log** — after watching, record what you actually saw. Edit, delete and
   search entries; export the log as JSON or CSV (file download plus
   copyable text).
7. **Quiz** — eight questions from the guide, with instant answers and a
   remembered best score.
8. **Guide** — the 4-step picture guide and the full honest limits.

## Features

- Animated simulated orbit canvas: zoom +/−, drag pan, pinch zoom, mouse
  wheel, double-tap zoom, reset, pause/play, speed control, and tracking of
  the selected simulated satellite with a labelled readout.
- Satellite catalogue cards with detail panels (ISS, weather, GPS,
  Starlink-style, GEO, Earth-observation).
- Labelled orbit-types SVG diagram and comparison table; general
  frequency-band table (public/educational only).
- ISS viewing checklist (saved), pass planner with countdown from your
  entered official time, elevation guidance, and one-tap "I saw it" into
  the log.
- Sighting log CRUD with search, JSON/CSV export and copy-to-clipboard.
- 8-question quiz with explanations and best-score memory.
- Left scrolling spacey 3D nebula icon rail, dark terminal styling,
  phone-first layout, 15.5px type (15px on phones), big transparent 3D
  watermark behind the title, reduced-motion support, ARIA labels, en-AU.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The whole app (single file, offline) |
| `icon.webp` | 256×256 AI-generated illustration icon |
| `test.js` | Node structural + pure-logic tests |
| `README.md` | This file |
| `LICENSE` | All Rights Reserved |
| `CODEOWNERS`, `CONTRIBUTING.md`, `BRANCH-PROTECTION.md`, `CODE_OF_CONDUCT.md` | Project rules (ask first, PR only, moelzy merges) |

Also included in this package: `.editorconfig` · `.gitattributes` · `.github` · `.gitignore` · `404.html` · `CHANGELOG.md` · `PRIVACY.md` · `SECURITY.md` · `SUPPORT.md` — support, privacy, security, licence and GitHub permission files where shown. Ask first / pull request only / only moelzy merges; never send passwords, card details or codes.

## Tests

```sh
node test.js
```

Structural checks on `index.html`/`README.md` plus pure-logic tests for the
orbit maths, log cleaning/validation, pass countdowns, CSV export, quiz
scoring and checklist progress (logic lives between `/*LOGIC-START*/` and
`/*LOGIC-END*/` in `index.html`).

## Licence

All Rights Reserved — see `LICENSE`. Copyright (c) Joel Garland / Xgo.
Original code; inspired by general interest in satellite observing, copied
from nobody.

## 👑 Subscribe — A$20/month (Stripe or PayPal, subscription only)

- **Subscribe with Stripe — A$20/month:** live now — [subscribe safely on Stripe](https://buy.stripe.com/7sY14nbvdgUp8IebJM33W00) (pay only on Stripe checkout).
- **Subscribe with PayPal — A$20/month:** checkout being set up by the owner (not live yet, no payment taken here).
- Subscription only — no one-off purchase. Software package + app included; cancel any time with Stripe (or PayPal once live).
- Pay only on Stripe or PayPal checkout — never by bank transfer, gift card or code. No card details are entered in this app.
- PayPal subscription checkout is still being set up by the owner; the Stripe link above is the live checkout. Owner bank/tax setup stays inside Stripe/PayPal only — never in chat or this repo.

## Add to your phone Home Screen

Open this package's `index.html` in your phone browser, then use **Add to Home Screen** (iPhone Safari: Share button; Android Chrome: browser menu) to keep an Xgo shortcut with the rest of your apps. This is a browser shortcut, not an App Store or Google Play install: it opens the same page, needs the file or hosted page to stay where it is, and does not change the honest demo/starter limits above. It never asks for your password, card details or one-time codes.


## Support

See `SUPPORT.md` for how to get help, the honest demo/starter limits, and the permission-only contribution rules (ask first, pull request only, only moelzy merges).

See `PRIVACY.md` for what stays on your device, the external checkout/link rules, and the honest demo/starter limits (ask first, pull request only, only moelzy merges).


## Package picture

Xgo Satellite Observatory Guide uses the Xgo realistic professional v4 picture (deep navy/gold, adult presentation, no cartoon/kid look), embedded as the hero/guide picture in `index.html`. Image: AI-generated realistic picture — not a photograph. Honest limits: Preview status: local preview only.

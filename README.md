<b>English</b> · [日本語](README.ja.md)

# keifu-3d — a viewing layer for lineage data (prototype storage)

![smoke](https://github.com/taisukey/keifu-3d/actions/workflows/smoke.yml/badge.svg) ![license: MIT](https://img.shields.io/badge/license-MIT-green)

3D prototypes that render [keifu](https://github.com/taisukey/keifu)-format data as a *viewing layer*. Kept in a separate, private repository on purpose: the published keifu library is dependency-zero and single-file, and these experiments (which use three.js) must not blur that line.

## Contents

- `proto3d2.html` — the prototype. Vanilla three.js plus a few hundred lines of hand-written glue code. It does **not** load keifu.js; it consumes keifu-format data (`nodes` / `edges` / `day` / `group`) directly.
- `libs/three.min.js` — three.js r158 (MIT).

## What it does

- **BOM view** — a photo-tile tree of parts (deterministic layout, no physics).
- **Lineage view** — the Z axis is time: each node sits on the layer of its `day`, at a Z fixed by that day.
- **Time playback** — a play button and a day slider; nodes from the future fade to ghosts. With reduced motion, playback jumps straight to the latest day.
- **Time-axis explode** — the day layers spread along Z (×1.0–2.6) while the lineage edges stretch to follow; the layer planes fade as the spacing itself starts to show the time. An exploded view whose axis is time, not assembly.
- **Bloodline lens** — click a node and its ancestors tint warm (orange), its descendants cool (blue), and everything off the bloodline sinks to a ghost. Click empty space to clear.
- **Bird's-eye preset** — one button glides the camera to a top-down view (auto-rotate stops); press again to return to the oblique view.
- Drag to rotate, Ctrl+wheel or pinch — or the + / − buttons — to zoom, click a node — or focus the canvas and step with ←/→ — to glide the camera to it, auto-rotate on by default.

Open `proto3d2.html` in a browser — it works from `file://`. (`index.html` is the landing page / Pages entry.)

![BOM view](screenshot-bom.png)

![Lineage view — the Z axis is time](screenshot-lineage.png)

## Notes

- 3d-force-graph (three-render-objects) never started rendering in our environment — blank screen in both UMD and ESM setups — so it was not adopted. Plain three.js rendered fine in the same environment.
- Verified working on the author's M1 Mac / Brave on 2026-11-28.
- Division of roles: keifu is the *grammar* of lineage (the data model); three.js is just the drawing material for the viewing layer. The 2D reading layer is keifu itself — the two are siblings, not rivals.
- This repository is private by decision (2026-11-28). It is storage for experiments; anything that proves itself here may graduate later.
- 2026-12-01: first GUI polish pass — the page chrome moved to the keifu family palette (near-black, grey lines, yellow accent), with the logo lockup, a favicon, visible focus outlines and a detail card for the info line. Behaviour unchanged.

## Before going public (memo)

A checklist to work through before this repository is made public — written while everything is still small:

- [x] Add badges to this README — CI smoke + license are in (a release badge if a release ever happens; an npm badge only if this ever ships as a package)
- [x] Set up CI (at minimum a smoke check that `proto3d2.html` loads and renders) — `smoke.yml` runs `smoke.mjs` (headless Chromium, software WebGL) on every push
- [x] Give the site an entry point and wire up the logos — `index.html` is the front door (logo, a one-line intro, a link to the viewer; `favicon.svg` wired) (2026-12-03). Pages itself switches on when the repo goes public
- [x] Repay the first accessibility debt: keyboard node selection (see `ACCESSIBILITY.md`) — the canvas is focusable, ←/→ steps through nodes, Esc clears the lens (2026-12-01)
- [x] Add a screenshot or GIF of the 3D views to this README — BOM and lineage views above (2026-12-01)
- [x] Re-check the three.js version and its license notice; decide self-hosting vs CDN for any public page — the bundled `libs/three.min.js` carries its MIT notice (SPDX) in its header; self-hosting is the standing decision
- [x] Run the pre-publication scrub — done 2026-12-03: every commit in the history was scanned (file inventory plus content grep for names, addresses, local paths); the only hits were inside the bundled three.js library itself
- [x] Decide the graduation path — decided 2026-12-03: stay an independent demo repository, published with GitHub Pages

## License

MIT (see `LICENSE`). three.js is MIT-licensed by its authors.

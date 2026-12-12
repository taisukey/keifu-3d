<b>English</b> · [日本語](README.ja.md)

# keifu-3d — a 3D viewer for keifu lineage data

![smoke](https://github.com/taisukey/keifu-3d/actions/workflows/smoke.yml/badge.svg) ![license: MIT](https://img.shields.io/badge/license-MIT-green)

**Live demo: https://taisukey.github.io/keifu-3d/**

A small viewer that renders [keifu](https://github.com/taisukey/keifu)-format data in 3D. It runs on three.js alone — no other dependency, no build step — and it does not load keifu.js: it consumes the keifu data format (`nodes` / `edges` / `day` / `group`) directly. It does not render part geometry — it places photos and relationships in 3D space.

**3D lineage visualization** — a bill of materials and its lineage placed in 3D space, with time as the Z axis and playback along it.

**keifu-3d's seat in the family: time.** The other tools read, check
and ask about a lineage as it stands; keifu-3d is the one that shows
how it got there — structure changing along the time axis, played
back layer by layer. It is deliberately not a general 3D viewer and
not on npm: a Pages demo and a single HTML file you can open.

## Contents

- `proto3d2.html` — the viewer. Vanilla three.js plus a few hundred lines of hand-written glue code.
- `index.html` — the landing page (the GitHub Pages entry point).
- `libs/three.min.js` — three.js r158 (MIT), self-hosted.
- `smoke.mjs` — a headless smoke check (loads the page, renders, switches views, selects nodes); CI runs it on every push.
- `ACCESSIBILITY.md` — notes on using the viewer without a pointer, and what is not covered yet.

## What it does

- **BOM view** — a photo-tile tree of parts (deterministic layout, no physics).
- **Lineage view** — the Z axis is time: each node sits on the layer of its `day`, at a Z fixed by that day.
- **Time playback** — a play button and a day slider; nodes from the future fade to ghosts. With reduced motion, playback jumps straight to the latest day.
- **Time-axis explode** — the day layers spread along Z (×1.0–2.6) while the lineage edges stretch to follow; the layer planes fade as the spacing itself starts to show the time. An exploded view whose axis is time, not assembly.
- **Bloodline lens** — click a node and its ancestors tint warm (orange), its descendants cool (blue), and everything off the bloodline sinks to a ghost. Click empty space to clear.
- **Bird's-eye preset** — one button glides the camera to a top-down view (auto-rotate stops); press again to return to the oblique view.
- **2D list** — every node is also a button in a plain list under the scene; selecting there selects in 3D, and the current selection is marked. The data stays readable where WebGL or a pointer is unavailable.
- Drag to rotate, Ctrl+wheel or pinch — or the + / − buttons — to zoom, click a node — or focus the canvas and step with ←/→ — to glide the camera to it. Auto-rotate is on by default; plain wheel scrolls the page.

To run it locally, open `proto3d2.html` in a browser — it works from `file://`.

![BOM view](screenshot-bom.png)

![Lineage view — the Z axis is time](screenshot-lineage.png)

## Notes

- 3d-force-graph (three-render-objects) never started rendering in our environment — blank screen in both UMD and ESM setups — so it was not adopted. Plain three.js rendered fine in the same environment.
- Verified working on the author's M1 Mac / Brave on 2026-11-28.
- Division of roles: keifu is the *grammar* of lineage (the data model); three.js is just the drawing material for the viewing layer. The 2D reading layer is keifu itself — the two are siblings, not rivals.
- The viewer lives in its own repository on purpose: the keifu library is dependency-zero and single-file, and this experiment depends on three.js, so the two stay separate.
- Kept private while it was an experiment; made public on 2026-12-03 with GitHub Pages, after a scrub of the full history (file inventory plus a content check for names, addresses and local paths — the only hits were inside the bundled three.js itself).

## The family

One grammar, a renderer for each role:

- [keifu](https://github.com/taisukey/keifu) — 2D in the browser, to read
- keifu-3d — 3D, to look at (this repo)
- [keifu-tui](https://github.com/taisukey/keifu-tui) — the terminal, to check from a shell
- [keifu-mcp](https://github.com/taisukey/keifu-mcp) — MCP, for agents to ask the lineage
- [ohgi](https://github.com/taisukey/ohgi) — sunburst / icicle views of the same trees
- [holon](https://github.com/taisukey/holon) — tree exploration where every part can become the whole

Not an all-in-one charting library — a craftsman's toolbox. Each tool
does one job, shares the same steel (the grammar), and adding a tool
never makes the others heavier.

## License

MIT (see `LICENSE`). three.js is MIT-licensed by its authors.

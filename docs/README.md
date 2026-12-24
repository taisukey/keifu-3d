<style>
.logo-dark-only{display:none}
@media (prefers-color-scheme: dark){.logo-dark-only{display:inline}.logo-light-only{display:none}}
</style>

<p align="center">
  <img class="logo-dark-only" src="./logo-dark.svg" alt="keifu-3d logo" width="88"><img class="logo-light-only" src="./logo-light.svg" alt="keifu-3d logo" width="88">
</p>

<p align="center">
  <b>English</b> · <a href="README.ja.html">日本語</a>
</p>

# keifu-3d — a 3D viewer for keifu lineage data

<p align="center">
  <a href="https://github.com/taisukey/keifu-3d/actions/workflows/smoke.yml"><img src="https://github.com/taisukey/keifu-3d/actions/workflows/smoke.yml/badge.svg" alt="smoke" style="display:inline-block;height:20px;width:auto;vertical-align:middle"></a>
  <img src="https://img.shields.io/badge/license-MIT-green" alt="license: MIT" style="display:inline-block;height:20px;width:auto;vertical-align:middle"> <a href="https://deepwiki.com/taisukey/keifu-3d"><img src="https://devin.ai/assets/askdeepwiki.png" alt="Ask DeepWiki" height="20" style="display:inline-block;height:20px;width:auto;vertical-align:middle"></a>
</p>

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
- **Sample data** — beside the parts BOM and a release lineage, two everyday topics ship as fictional sample data: the lineage of a cup of coffee, and one person's network growing with age — its dots carry generated portrait photos, the cat included. The parts BOM, the release lineage and the coffee lineage carry related photos on their dots too (all generated sample images).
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

- Built on plain three.js, no extra dependency. keifu is the grammar; three.js is only the drawing material for this viewing layer.
- Kept in its own repository on purpose: keifu stays dependency-zero and single-file, this layer depends on three.js.

## The family

One grammar, a renderer for each role:

- [keifu](https://github.com/taisukey/keifu) — 2D in the browser, to read
- keifu-3d — 3D, to look at (this repo)
- [keifu-tui](https://github.com/taisukey/keifu-tui) — the terminal, to check from a shell
- [keifu-mcp](https://github.com/taisukey/keifu-mcp) — MCP, for agents to ask the lineage
- [keifu-balloon](https://github.com/taisukey/keifu-balloon) — the expression layer, to play back
- [keifu-quicklook](https://github.com/taisukey/keifu-quicklook) — Quick Look in Finder, to glance
- [ohgi](https://github.com/taisukey/ohgi) — sunburst / icicle views of the same trees
- [holon](https://github.com/taisukey/holon) — tree exploration where every part can become the whole
- [chatmap](https://github.com/taisukey/chatmap) — a skill that maps chat threads
- The grammar itself: [keifu grammar 1](https://taisukey.github.io/keifu/grammar.html) — the spec in words, with the JSON Schema and the conformance guide.


## License

MIT (see `LICENSE`). three.js is MIT-licensed by its authors.

---
name: keifu-3d
description: Show keifu lineage data (parts/BOM, revisions, family or school lineages) in 3D, with time as the Z axis and playback along it, using the keifu-3d viewer — a single HTML file on three.js, no build step, not on npm. Use when the user wants to look at how a lineage or BOM structure changed over time in 3D space, play the days back layer by layer, or inspect one node's bloodline (ancestors and descendants) in 3D.
next: false
---

# keifu-3d

keifu-3d is a 3D viewer for [keifu](https://github.com/taisukey/keifu)
data. It consumes the keifu grammar (`nodes` / `edges` / `day` /
`group`) directly — it does not load keifu.js — and places the nodes
in 3D space on three.js alone: no other dependency, no build step.
It does not render part geometry; it places photos and relationships
in space.

keifu-3d's seat in the family is **time**. The other tools read,
check and ask about a lineage as it stands; keifu-3d shows how it
got there — structure changing along the time axis, played back
layer by layer. It is deliberately not a general 3D viewer and not
on npm: a Pages demo and a single HTML file you can open.

Current state: living demo and single file (`proto3d2.html`, three.js
r158 self-hosted). MIT licensed.

## When to use / when not to

keifu-family: viewing layer, beta. Its seat is time in 3D.

Use keifu-3d when:

- A lineage or BOM should be *looked at* in 3D, with each node on
  the layer of its `day` and time running along the Z axis.
- The change over time is the point: play the days back, spread the
  layers apart (time-axis explode), and watch the structure arrive.
- One node's bloodline matters: the lens tints its ancestors warm,
  its descendants cool, and sinks everything else to a ghost.

Do not use keifu-3d when:

- The lineage should be read closely in 2D — graph, cards, tree,
  matrix, diff between days — that is keifu's seat.
- The whole composition of one tree should read in a single static
  picture — that is ohgi's seat; drilling in is holon's seat.
- The reader is a terminal or an agent — that is keifu-tui /
  keifu-mcp. keifu-3d answers no queries; it only shows.

## Get it

There is no package to install. Either:

- Open the live demo: https://taisukey.github.io/keifu-3d/
- Or take `proto3d2.html` plus `libs/three.min.js` from the
  repository and open the file in a browser — it works from
  `file://`, no server needed.

## The data (minimum shape)

The keifu grammar, unchanged — the same JSON the other family tools
read:

```json
{
  "nodes": [
    { "id": "asm", "label": "Assembly", "group": "design", "day": 0 },
    { "id": "prt", "label": "Part", "group": "design", "day": 1 }
  ],
  "edges": [ { "from": "asm", "to": "prt", "qty": 2, "day": 1 } ],
  "dates": ["2026-01-01", "2026-01-02"]
}
```

- Node: `{ id, label, kind?, group?, day?, meta?, superseded? }`.
  `day` is a 0-based index into `dates`; in keifu-3d it fixes the
  node's layer on the Z axis.
- Edge: `{ from, to, qty?, label?, type?, day? }`. `qty` is the
  count used (BOM quantities).

## What the viewer does

- **BOM view** — a photo-tile tree of parts, deterministic layout,
  no physics.
- **Lineage view** — the Z axis is time; each node sits on the layer
  of its `day`.
- **Time playback** — a play button and a day slider; nodes from
  the future fade to ghosts. With reduced motion, playback jumps
  straight to the latest day.
- **Time-axis explode** — the day layers spread along Z (×1.0–2.6)
  while the lineage edges stretch to follow. An exploded view
  whose axis is time, not assembly.
- **Bloodline lens** — click a node: ancestors warm (orange),
  descendants cool (blue), everything off the bloodline a ghost.
  Click empty space to clear.
- **Bird's-eye preset** — one button glides the camera top-down;
  press again to return.
- **2D list** — every node is also a button in a plain list under
  the scene; selecting there selects in 3D. The data stays
  readable where WebGL or a pointer is unavailable.
- Drag to rotate, Ctrl+wheel or pinch (or + / − buttons) to zoom,
  click a node — or step with ←/→ — to glide the camera to it.

## What it does not do

- No part geometry: no CAD shapes, no measurements. It places
  photos and relationships, nothing more.
- No queries and no answers: it cannot report ancestors, totals or
  diffs as data. Ask keifu-tui (`--query`) or keifu-mcp instead.
- No editing, no data fetching, no server, no tracking. You bring
  the data; nothing is sent anywhere.
- No npm package and no library API: it is a viewer page, not a
  component to embed in another app.

## Common mistakes

- **Looking for it on npm.** There is no `@taisukey/keifu-3d`
  package. The deliverable is the demo page and the single HTML
  file in the repository.
- **Expecting keifu.js inside.** keifu-3d reads the keifu data
  format directly and never loads keifu.js; the 2D views, diff
  mode and `issues()` checks live in keifu and keifu-tui, not here.
- **Dates as strings on nodes.** `day` is a numeric index into the
  `dates` array. A node without a sensible `day` has no layer to
  sit on, and the time axis is the whole point of this viewer.
- **Expecting geometry from photos.** A node's picture is a tile in
  space, not a model of the part.

## Try it

- Live demo: https://taisukey.github.io/keifu-3d/
- Source: https://github.com/taisukey/keifu-3d

One grammar. Many small tools. The data passes between them
unchanged — the same `{ nodes, edges }` feeds keifu (2D, to read)
and keifu-tui (terminal, to check).

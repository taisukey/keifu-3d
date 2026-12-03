<b>English</b> · [日本語](ACCESSIBILITY.ja.md)

# Accessibility — keifu-3d

Status of `proto3d2.html` as of 2026-12-01. This is a prototype; this note states plainly what works and what does not, in the same spirit as the published keifu library's accessibility note.

## What works

- **Controls are real controls.** Every operation is a native `<button>` or `<input type="range">`, so all of them are keyboard-operable and expose correct roles and states (`aria-pressed` on toggles).
- **Sliders have names.** The day slider and the explode slider carry `aria-label`s.
- **Focus stays visible.** No outline is ever removed; the browser's focus indicator applies as-is.
- **Nodes are selectable from the keyboard.** Focus the canvas and step through nodes with ←/→ (or ↑/↓): selection glides the camera and, in the lineage view, applies the bloodline lens — the same behaviour as a pointer pick. Esc clears the lens.
- **A 2D list mirrors the scene.** Every node of the current dataset is also a button in a plain list under the scene; choosing one selects it in 3D (the current selection is marked with `aria-current`), so the data stays readable where WebGL or a pointer is unavailable.
- **Results are announced in text.** The status line is `aria-live="polite"`. Selections, playback state and bloodline-lens results (ancestor/descendant counts) are reported as text — colour is never the only signal.
- **The canvas identifies itself.** The WebGL canvas carries `role="img"` and an `aria-label` describing the current view (BOM tree / lineage layers), updated on view switches.
- **Reduced motion is honoured** (`prefers-reduced-motion: reduce`):
  - auto-rotate is off by default;
  - time playback jumps straight to the latest day instead of stepping;
  - the explode, bird's-eye and camera-glide transitions complete instantly instead of animating;
  - the opening camera drift is skipped.

## Known gaps

- **The 3D scene itself is not screen-reader accessible.** There is no text alternative for the spatial layout. The same keifu-format data is fully readable in the 2D keifu views (Graph / Cards / Tree) — use those as the accessible route to the data.
- **Orbit is pointer-only** (drag). Zoom has a button alternative (the + / − overlay, keyboard-operable); orbit does not yet.
- **Node labels are canvas sprites**, not DOM text, so they are not reachable by assistive technology.

These gaps are recorded, not hidden. The first recorded debt — keyboard node selection — was repaid on 2026-12-01; orbit without a pointer is the largest remaining one.

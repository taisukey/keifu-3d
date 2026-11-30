<b>English</b> · [日本語](ACCESSIBILITY.ja.md)

# Accessibility — keifu-3d

Status of `proto3d2.html` as of 2026-11-28. This is a prototype; this note states plainly what works and what does not, in the same spirit as the published keifu library's accessibility note.

## What works

- **Controls are real controls.** Every operation is a native `<button>` or `<input type="range">`, so all of them are keyboard-operable and expose correct roles and states (`aria-pressed` on toggles).
- **Sliders have names.** The day slider and the explode slider carry `aria-label`s.
- **Focus stays visible.** No outline is ever removed; the browser's focus indicator applies as-is.
- **Results are announced in text.** The status line is `aria-live="polite"`. Selections, playback state and bloodline-lens results (ancestor/descendant counts) are reported as text — colour is never the only signal.
- **The canvas identifies itself.** The WebGL canvas carries `role="img"` and an `aria-label` describing the current view (BOM tree / lineage layers), updated on view switches.
- **Reduced motion is honoured** (`prefers-reduced-motion: reduce`):
  - auto-rotate is off by default;
  - time playback jumps straight to the latest day instead of stepping;
  - the explode, bird's-eye and camera-glide transitions complete instantly instead of animating;
  - the opening camera drift is skipped.

## Known gaps

- **The 3D scene itself is not screen-reader accessible.** There is no text alternative for the spatial layout. The same keifu-format data is fully readable in the 2D keifu views (Graph / Cards / Tree) — use those as the accessible route to the data.
- **Nodes cannot be selected from the keyboard.** Selection (and with it the bloodline lens) is pointer-only.
- **Orbit is pointer-only** (drag). Zoom has a button alternative (the + / − overlay, keyboard-operable); orbit does not yet.
- **Node labels are canvas sprites**, not DOM text, so they are not reachable by assistive technology.

These gaps are recorded, not hidden. If this prototype graduates, keyboard node selection is the first debt to repay.

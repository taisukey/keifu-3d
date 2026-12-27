---
title: "keifu-3d — lineage data in 3D"
---

<style>
.pg-proto3d2 :root{ color-scheme: dark; }.pg-proto3d2{ margin: 0; background: #101012; color: #e8e8ea; font: 13px/1.7 ui-monospace, Menlo, monospace; }.pg-proto3d2 .col{ max-width: 900px; margin: 0 auto; padding: 18px 16px 30px; }.pg-proto3d2 h1{ font-size: 15px; margin: 0; }.pg-proto3d2 .lockup{ display: flex; align-items: center; gap: 10px; margin: 0 0 4px; }.pg-proto3d2 .lockup img{ display: block; }.pg-proto3d2 .dim{ color: #8e8e95; }.pg-proto3d2 .row{ display: flex; flex-wrap: wrap; gap: 8px; margin: 12px 0; }.pg-proto3d2 button{ background: #17171a; color: #e8e8ea; border: 1px solid #333338; border-radius: 8px; padding: 6px 14px; font: inherit; cursor: pointer; transition: border-color .15s, color .15s, background .15s; }.pg-proto3d2 button:hover{ border-color: #8e8e95; }.pg-proto3d2 button:focus-visible{ outline: 2px solid #ffff00; outline-offset: 2px; }
  @media (prefers-reduced-motion: reduce) {.pg-proto3d2 button{ transition: none; } }.pg-proto3d2 button[aria-pressed="true"]{ border-color: #ffff00; color: #ffff00; background: rgba(255,255,0,.08); }.pg-proto3d2 #scene{ position: relative; height: 62vh; min-height: 380px; border: 1px solid #2c2c31; border-radius: 8px; overflow: hidden; cursor: grab; touch-action: pan-y; background: #0b0b0d; }.pg-proto3d2 .zoomctl{ position: absolute; right: 10px; bottom: 10px; display: flex; flex-direction: column; gap: 4px; z-index: 3; }.pg-proto3d2 .zoomctl button{ width: 30px; height: 30px; padding: 0; line-height: 1; font-size: 15px; }.pg-proto3d2 .zoomctl button:disabled{ opacity: .35; cursor: default; }.pg-proto3d2 #scene:active{ cursor: grabbing; }.pg-proto3d2 #scene canvas:focus-visible{ outline: 2px solid #ffff00; outline-offset: -2px; }.pg-proto3d2 #info{ margin-top: 10px; min-height: 1.7em; border: 1px solid #2c2c31; border-radius: 8px; padding: 8px 12px; background: #17171a; }.pg-proto3d2 #info b{ color: #ffff00; font-weight: normal; }.pg-proto3d2 #nodeList{ list-style: none; display: flex; flex-wrap: wrap; gap: 6px; margin: 8px 0 0; padding: 0; }.pg-proto3d2 #nodeList button[aria-current="true"]{ border-color: #ffff00; color: #ffff00; background: rgba(255,255,0,.08); }.pg-proto3d2 .st-lockup{display:flex;align-items:center;gap:16px;color:#f7f7f8;text-decoration:none;margin:0 0 22px}.pg-proto3d2 .st-lockup .mark{flex:none;color:#f7f7f8}.pg-proto3d2 .st-lockup .mark svg{height:52px;width:auto;display:block}.pg-proto3d2 .st-lockup .wordcol{display:flex;flex-direction:column;gap:2px}.pg-proto3d2 .st-lockup .word{font-weight:700;font-size:15px;letter-spacing:.06em;white-space:nowrap}.pg-proto3d2 .st-lockup .tagline{color:#8e8e95;font-size:13px}.pg-proto3d2 .st-lockup .cursor{animation:stblink 1.1s steps(1) infinite}
@keyframes stblink{50%{opacity:0}}
@media (prefers-reduced-motion:reduce){.pg-proto3d2 .st-lockup .cursor{animation:none}}
@media (max-width:560px){.pg-proto3d2 .st-lockup .mark svg{height:44px}}.pg-proto3d2 .st-themerow{display:flex;margin:0 0 4px}.pg-proto3d2 .st-themebtn{margin-left:auto;background:none;border:0;padding:10px 8px;min-height:36px;color:#b9b9be;cursor:pointer;display:inline-flex;align-items:center}.pg-proto3d2 .st-themebtn svg{width:15px;height:15px;display:block}html[data-sttheme="light"]{color-scheme:light}html[data-sttheme="light"] .pg-proto3d2{background:#f7f7f8;color:#151516}html[data-sttheme="light"] .pg-proto3d2 .dim{color:#55555c}html[data-sttheme="light"] .pg-proto3d2 button{background:#fff;color:#151516;border-color:#c9c9ce}html[data-sttheme="light"] .pg-proto3d2 button[aria-pressed="true"]{border-color:#151516;color:#151516;background:rgba(255,255,0,.25)}html[data-sttheme="light"] .pg-proto3d2 #scene{border-color:#e2e2e6}html[data-sttheme="light"] .pg-proto3d2 .st-themebtn{color:#55555c}html[data-sttheme="light"] .pg-proto3d2 .st-lockup{color:#151516}html[data-sttheme="light"] .pg-proto3d2 .st-lockup .mark{color:#151516}html[data-sttheme="light"] .pg-proto3d2 .st-lockup .muted{color:#55555c}

</style>

<div class="pg pg-proto3d2">
<div class="col">
  <div class="lockup"><img src="./public/logo-dark.svg" width="30" height="30" alt=""><h1>keifu-3d — lineage data in 3D</h1></div>
  <div class="dim">Drawn with three.js alone (one file, 650 KB), without 3d-force-graph. BOM as photo tiles; lineage as layers along a Z = time axis. Placement is a deterministic formula, no physics — each time layer sits at its designed Z. Everyday subjects (one cup of coffee’s provenance, a circle of people) are included as fictional sample data. The people dots carry face photos, and the BOM, lineage and coffee dots carry related photos too (all generated sample images).</div>
  <div class="row">
    <button id="btnBom" aria-pressed="true">BOM (photos)</button>
    <button id="btnLin" aria-pressed="false">Lineage (Z = time)</button>
    <button id="btnCoffee" aria-pressed="false">One cup of coffee (time)</button>
    <button id="btnPeople" aria-pressed="false">A circle of people (time)</button>
    <button id="btnSpin" aria-pressed="true">Spin ON</button>
    <button id="btnBird" aria-pressed="false">Bird’s-eye</button>
    <button id="btnSpring" aria-pressed="true">Spring ON</button>
  </div>
  <div class="row" id="playRow" style="display:none; align-items:center">
    <button id="btnPlay" aria-pressed="false">▶ Play</button>
    <input id="daySlider" type="range" min="0" max="2" step="1" value="2" aria-label="Day to show" style="flex:1; min-width:160px; accent-color:#ffff00">
    <span id="dayLabel"></span>
    <button id="btnExplode" aria-pressed="false">Explode</button>
    <input id="exSlider" type="range" min="1" max="2.6" step="0.01" value="1" aria-label="Time-axis spread" style="flex:1; min-width:120px; accent-color:#ffff00">
    <span id="exLabel">Explode ×1.0</span>
  </div>
  <div id="scene"><div class="zoomctl"><button type="button" id="btnZoomIn" aria-label="Zoom in">+</button><button type="button" id="btnZoomOut" aria-label="Zoom out">−</button></div></div>
  <div id="info" aria-live="polite">Loading…</div>
  <div class="dim" style="margin-top:10px">Node list (a 2D list) — selectable here even where the 3D view is not available.</div>
  <ul id="nodeList" aria-label="Node list"></ul>
  <div class="dim">Drag to rotate / Ctrl+wheel (pinch) to zoom / click a node and the camera moves in with details.</div>
</div>
</div>

<PageScript src="/page-js/proto3d2.en.js" :deps="['/libs/three.min.js']" />

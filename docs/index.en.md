---
title: "keifu-3d — lineage data in 3D"
prev: false
---

<style>
.st-lockup{display:flex;align-items:center;gap:16px;color:var(--vp-c-text-1);text-decoration:none}
.vp-doc a.st-lockup{text-decoration:none}
.st-lockup .mark{flex:none;color:var(--vp-c-text-1)}
.st-lockup .mark svg{height:52px;width:auto;display:block}
.st-lockup .wordcol{display:flex;flex-direction:column;gap:2px}
.st-lockup .word{font-weight:700;font-size:15px;letter-spacing:.06em;white-space:nowrap}
.st-lockup .tagline{color:var(--vp-c-text-2);font-size:13px}
.st-lockup .cursor{animation:stblink 1.1s steps(1) infinite}
@keyframes stblink{50%{opacity:0}}
@media (prefers-reduced-motion:reduce){.st-lockup .cursor{animation:none}}
@media (max-width:560px){.st-lockup .mark svg{height:44px}}
.st-practice{margin:14px 0 0;color:var(--vp-c-text-2)}
.btn{display:inline-block;border:1px solid var(--vp-c-text-1);padding:6px 14px;text-decoration:none}
.dim{color:var(--vp-c-text-2)}
.logo-dark-only{display:none}
@media (prefers-color-scheme: dark){.logo-dark-only{display:inline}.logo-light-only{display:none}}
</style>

<p align="center">
  <img class="logo-dark-only" src="./logo-dark.svg" alt="keifu-3d logo" width="88"><img class="logo-light-only" src="./logo-light.svg" alt="keifu-3d logo" width="88">
</p>

# keifu-3d

A 3D viewer for keifu lineage data, built on three.js alone — its only dependency. BOM as photo tiles; lineage as layers along a Z = time axis. An experiment. It does not render part geometry: it places photos and relationships in 3D space.

<p class="dim">keifu（系譜データ）のための 3D ビューア。three.js 単体で、依存はそれだけ。BOM は写真タイルで、系譜は Z 軸＝時間の層で眺める実験です。部品の形状は扱いません。写真とつながりを 3D 空間に置くビューアです。</p>

<div class="vp-raw">
<p><a class="btn" href="proto3d2.en.html">Open the viewer / ビューアを開く</a></p>
</div>

<p class="dim">Source and docs: <a href="https://github.com/taisukey/keifu-3d">github.com/taisukey/keifu-3d</a> / The library itself: <a href="https://github.com/taisukey/keifu">keifu</a></p>

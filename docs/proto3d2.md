---
title: "keifu-3d — 系譜データを 3D で眺める"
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
  <div class="lockup"><img src="./public/logo-dark.svg" width="30" height="30" alt=""><h1>keifu-3d — 系譜データを 3D で眺める</h1></div>
  <div class="dim">3d-force-graph を介さず、three.js（1 本・650KB）だけで描く版。BOM は写真タイル、系譜は Z 軸＝時間の層。配置は物理演算なしの決定式 — 時間層の Z は設計どおりの値に固定される。生活の題材（コーヒー1杯の来歴・人の輪）も、架空の見本データで入れてある。人の輪のドットには顔写真を、BOM・系譜・コーヒーのドットにも関連写真（どちらも生成画像の見本）を組み込んである。</div>
  <div class="row">
    <button id="btnBom" aria-pressed="true">BOM（写真）</button>
    <button id="btnLin" aria-pressed="false">系譜（Z＝時間）</button>
    <button id="btnCoffee" aria-pressed="false">コーヒー1杯（時間）</button>
    <button id="btnPeople" aria-pressed="false">人の輪（時間）</button>
    <button id="btnSpin" aria-pressed="true">回転 ON</button>
    <button id="btnBird" aria-pressed="false">鳥瞰</button>
    <button id="btnSpring" aria-pressed="true">バネ ON</button>
  </div>
  <div class="row" id="playRow" style="display:none; align-items:center">
    <button id="btnPlay" aria-pressed="false">▶ 再生</button>
    <input id="daySlider" type="range" min="0" max="2" step="1" value="2" aria-label="表示する day" style="flex:1; min-width:160px; accent-color:#ffff00">
    <span id="dayLabel"></span>
    <button id="btnExplode" aria-pressed="false">展開</button>
    <input id="exSlider" type="range" min="1" max="2.6" step="0.01" value="1" aria-label="時間軸の展開率" style="flex:1; min-width:120px; accent-color:#ffff00">
    <span id="exLabel">展開 ×1.0</span>
  </div>
  <div id="scene"><div class="zoomctl"><button type="button" id="btnZoomIn" aria-label="拡大">+</button><button type="button" id="btnZoomOut" aria-label="縮小">−</button></div></div>
  <div id="info" aria-live="polite">読み込み中…</div>
  <div class="dim" style="margin-top:10px">ノード一覧（2D リスト）— 3D が見えない環境でも、ここから選べる。</div>
  <ul id="nodeList" aria-label="ノード一覧"></ul>
  <div class="dim">ドラッグで回転／Ctrl+ホイール（ピンチ）で拡大・縮小／ノードをクリックするとカメラが寄って詳細が出る。</div>
</div>
</div>

<PageScript src="/page-js/proto3d2.js" :deps="['/libs/three.min.js']" />

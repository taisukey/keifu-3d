# keifu-3d（試作の保管庫）

keifu 形式データの「眺める層」3D 試作。公開済み keifu（依存ゼロ・単一ファイル）とは**別管理**にするための保管フォルダ（2026-11-28 設置）。まだ repo 化・公開はしていない。

## 構成
- `proto3d2.html` — 本体。Vanilla three.js 単体＋自作の接続コード（約250行）。keifu.js は読み込まない。データは keifu 形式（nodes/edges/day/group）をそのまま食う
- `libs/three.min.js` — three.js r158（MIT、651,651 B）

## 試作の中身
- BOM：写真タイルの木（決定式レイアウト、物理演算なし）
- 系譜：Z 軸＝時間の層。ノードの Z は day から固定値で決まる（実測 −78／0／+78）
- ドラッグ回転／ホイール拡大／クリックでカメラ移動／自動回転
- 開き方：このフォルダの `proto3d2.html` をブラウザで開く（file:// で動く）

## 経緯メモ
- 3d-force-graph（three-render-objects）が UMD／ESM 両構成で描画を開始せず真っ暗になる事象を確認し、不採用。three.js 単体は同環境で正常
- 2026-11-28、taisukey の M1／Brave 実機で動作確認済み
- 役割分担：keifu＝系譜の文法（データ）、three.js＝眺める層の画材。2D の読む層（keifu 本体）とは兄弟

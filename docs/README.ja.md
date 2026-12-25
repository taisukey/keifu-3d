<style>
.logo-dark-only{display:none}
@media (prefers-color-scheme: dark){.logo-dark-only{display:inline}.logo-light-only{display:none}}
</style>

<p align="center">
  <img class="logo-dark-only" src="./logo-dark.svg" alt="keifu-3d ロゴ" width="88"><img class="logo-light-only" src="./logo-light.svg" alt="keifu-3d ロゴ" width="88">
</p>

# keifu-3d — 系譜データを 3D で眺めるビューア

<p align="center">
  <a href="https://github.com/taisukey/keifu-3d/actions/workflows/smoke.yml"><img src="https://github.com/taisukey/keifu-3d/actions/workflows/smoke.yml/badge.svg" alt="smoke" style="display:inline-block;height:20px;width:auto;vertical-align:middle"></a>
  <img src="https://img.shields.io/badge/license-MIT-green" alt="license: MIT" style="display:inline-block;height:20px;width:auto;vertical-align:middle"> <a href="https://deepwiki.com/taisukey/keifu-3d"><img src="https://devin.ai/assets/askdeepwiki.png" alt="Ask DeepWiki" height="20" style="display:inline-block;height:20px;width:auto;vertical-align:middle"></a>
</p>

**ライブデモ： https://taisukey.github.io/keifu-3d/**

[keifu](https://github.com/taisukey/keifu) 形式のデータを 3D で描く、小さなビューアです。依存は three.js だけで、ビルドも不要です。keifu.js は読み込まず、keifu のデータ形式（`nodes` / `edges` / `day` / `group`）をそのまま受け取ります。部品の形状は扱いません。写真とつながりを 3D 空間に置くビューアです。

**系図の3D可視化**——部品表（BOM）と系譜を 3D 空間に置き、Z 軸を時間にして再生できます。

**一家での keifu-3d の席は「時間」です。**他の道具が系譜の現在を読む・確かめる・問うのに対して、keifu-3d は「どうやってここへ来たか」——時間軸に沿って構造が変わる様子を、層ごとに再生して見せます。汎用 3D ビューアではなく、npm にも載せていません。Pages のデモで、この repo のドキュメントサイトの中に住んでいます。

## 構成

- `docs/proto3d2.md` — ビューアのページ。本体のスクリプトは `docs/public/page-js/proto3d2.js`（Vanilla three.js 単体＋自作の接続コード数百行）
- `docs/public/libs/three.min.js` — three.js r158（MIT）。自前ホスト
- `smoke.mjs` — ヘッドレスのスモークチェック（読み込み・描画・ビュー切替・ノード選択）。CI が push のたびに回します
- `ACCESSIBILITY.ja.md` — ポインターなしで使うためのメモと、未対応の範囲

## 中身

- **BOM ビュー** — 写真タイルの木（決定式レイアウト、物理演算なし）
- **系譜ビュー** — Z 軸＝時間の層。ノードの Z は day から固定値で決まる
- **見本データ** — 部品 BOM と版の系譜に加えて、生活の題材2つ（コーヒー1杯の来歴・年齢とともに広がる人の輪）を架空の見本データで入れてあります。人の輪のドットには顔写真（生成画像の見本、猫も含む）が、BOM・系譜・コーヒーのドットにも関連写真（生成画像の見本）が入っています
- **時間再生** — 再生ボタンと day スライダー。未来のノードはゴーストに沈みます。reduced-motion 環境では最新 day へ即座に跳びます
- **時間軸エクスプロード** — day の層が Z 方向に開き（×1.0〜2.6）、系譜エッジが伸びて追従します。層の板は、間隔そのものが時間を示すようになるにつれて薄れます。組み立て軸ではなく**時間軸の展開図**
- **系譜レンズ** — ノードをクリックすると、祖先は橙・子孫は青に色づき、血筋の外はゴーストに沈みます。空き地クリックで解除されます
- **鳥瞰プリセット** — 1ボタンで真上へ滑らかに移動します（自動回転は止まります）。もう一度押すと斜めへ戻ります
- **2D リスト** — 全ノードが場面の下にボタンとしても並びます。ここで選ぶと 3D 側でも選択され、現在の選択には印が付きます。WebGL やポインターが使えない環境でもデータが読めます
- ドラッグ回転／Ctrl+ホイール・ピンチ・＋/−ボタンで拡大／クリックか←→キーでカメラ移動／自動回転。素のホイールはページのスクロール

ローカルで動かすときは `cd docs && npm ci && npm run dev` でドキュメントサイトを起動し、ビューアのページを開きます。ヘッドレスの確認は `node smoke.mjs` です。

![BOM ビュー](screenshot-bom.png)

![系譜ビュー — Z 軸は時間](screenshot-lineage.png)

## メモ

- three.js 単体で作り、依存を増やしていません。試したラッパーライブラリは UMD／ESM 両構成で描画を開始せず真っ暗になりましたが、three.js 単体は同環境で正常でした
- 2026-11-28、taisukey の M1／Brave 実機で動作確認済み
- 役割分担：keifu＝系譜の文法（データ）、three.js＝眺める層の画材。2D の読む層（keifu 本体）とは兄弟です
- 置き場を keifu 本体と分けているのは意図的です。本体は依存ゼロ・単一ファイルが看板で、このビューアは three.js に依存するので、線を混ぜません
- 実験の間は Private で寝かせ、2026-12-03 に GitHub Pages と一緒に公開しました。公開前に全履歴の精査を実施しました（ファイル目録＋固有名・アドレス・ローカルパスの確認。検出は同梱 three.js の内部のみでした）

## 一家

文法は1つ、役割ごとに描く口を分けます。

- [keifu](https://github.com/taisukey/keifu) — ブラウザの 2D、読むため
- keifu-3d — 3D、眺めるため （この repo）
- [keifu-tui](https://github.com/taisukey/keifu-tui) — ターミナル、シェルから確認するため
- [keifu-mcp](https://github.com/taisukey/keifu-mcp) — MCP、エージェントが系譜へ質問するため
- [keifu-balloon](https://github.com/taisukey/keifu-balloon) — 吹き出しの表現層、流すため
- [keifu-quicklook](https://github.com/taisukey/keifu-quicklook) — Finder の Quick Look、ひと目で見るため
- [ohgi](https://github.com/taisukey/ohgi) — 同じ木のサンバースト／icicle 表示
- [holon](https://github.com/taisukey/holon) — どの部分も全体になれる木の探索
- [chatmap](https://github.com/taisukey/chatmap) — チャットのスレッドを地図にするスキル
- 文法そのもの：[keifu 文法 1](https://taisukey.github.io/keifu/grammar.ja.html) — 言葉での仕様。JSON Schema と適合の案内もここから辿れます。


## ライセンス

MIT（`LICENSE` 参照）。three.js は作者らによる MIT ライセンス。

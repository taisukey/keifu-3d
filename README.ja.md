[English](README.md) · <b>日本語</b>

# keifu-3d — 系譜データの「眺める層」（試作の保管庫）

![smoke](https://github.com/taisukey/keifu-3d/actions/workflows/smoke.yml/badge.svg) ![license: MIT](https://img.shields.io/badge/license-MIT-green)

[keifu](https://github.com/taisukey/keifu) 形式のデータを「眺める層」として描く 3D 試作の保管庫。公開済みの keifu 本体は依存ゼロ・単一ファイルが看板なので、three.js を使う実験とは意図的に置き場を分け、私有（Private）repo にしている。

## 構成

- `proto3d2.html` — 本体。Vanilla three.js 単体＋自作の接続コード（数百行）。keifu.js は読み込まない。データは keifu 形式（`nodes` / `edges` / `day` / `group`）をそのまま食う
- `libs/three.min.js` — three.js r158（MIT）

## 試作の中身

- **BOM ビュー** — 写真タイルの木（決定式レイアウト、物理演算なし）
- **系譜ビュー** — Z 軸＝時間の層。ノードの Z は day から固定値で決まる
- **時間再生** — 再生ボタンと day スライダー。未来のノードはゴーストに沈む。reduced-motion 環境では最新 day へ即座に跳ぶ
- **時間軸エクスプロード** — day の層が Z 方向に開き（×1.0〜2.6）、系譜エッジが伸びて追従する。層の板は、間隔そのものが時間を示すようになるにつれて薄れる。組み立て軸ではなく**時間軸の展開図**
- **系譜レンズ** — ノードをクリックすると、祖先は橙・子孫は青に色づき、血筋の外はゴーストに沈む。空き地クリックで解除
- **鳥瞰プリセット** — 1ボタンで真上へ滑らかに移動（自動回転は止まる）。もう一度押すと斜めへ戻る
- ドラッグ回転／Ctrl+ホイール・ピンチ・＋/−ボタンで拡大／クリックか←→キーでカメラ移動／自動回転

開き方：このフォルダの `proto3d2.html` をブラウザで開く（file:// で動く）。（`index.html` は玄関／Pages の入口。）

## 経緯メモ

- 3d-force-graph（three-render-objects）が UMD／ESM 両構成で描画を開始せず真っ暗になる事象を確認し、不採用。three.js 単体は同環境で正常
- 2026-11-28、taisukey の M1／Brave 実機で動作確認済み
- 役割分担：keifu＝系譜の文法（データ）、three.js＝眺める層の画材。2D の読む層（keifu 本体）とは兄弟
- この repo は 2026-11-28 の判断で Private。実験の保管庫であり、ここで実ったものは後から卒業することがある

## 公開前に（備忘録）

この repo を公開する前に片付けることのチェックリスト。小さいうちに書いておく：

- [x] この README にバッジを付ける——CI スモーク＋ライセンスを掲載（リリースバッジはリリースができたら。npm バッジはパッケージとして公開する場合のみ）
- [x] CI を入れる（最低限、`proto3d2.html` が読み込めて描画できるかのスモークチェック）——`smoke.yml` が push のたびに `smoke.mjs`（ヘッドレス Chromium、ソフトウェア WebGL）を回す
- [x] 入口を用意し、ロゴを組み込む——`index.html` が玄関（ロゴ＋一行紹介＋ビューアへのリンク、`favicon.svg` 配線済み）（2026-12-03）。Pages 自体は公開の瞬間に有効化する
- [x] アクセシビリティの最初の借金を返す：キーボードでのノード選択（`ACCESSIBILITY.ja.md` 参照）——キャンバスにフォーカスして←→で移動、Escでレンズ解除（2026-12-01）
- [x] 3D ビューのスクリーンショットか GIF をこの README に載せる——BOM と系譜の2枚を英語版 README に掲載（2026-12-01）
- [x] three.js のバージョンとライセンス表示を再確認し、公開ページでは自前ホストか CDN かを決める——同梱の `libs/three.min.js` の冒頭に MIT 表示（SPDX）を確認。自前ホストが現在の決定
- [x] 公開前の精査を通す——2026-12-03 実施：全コミットの履歴を走査（ファイル目録＋固有名・アドレス・ローカルパスの grep）。検出は同梱 three.js ライブラリ内部のみ
- [x] 卒業の形を決める——2026-12-03 決定：独立したデモ repo のまま、GitHub Pages と一緒に公開する

## ライセンス

MIT（`LICENSE` 参照）。three.js は作者らによる MIT ライセンス。

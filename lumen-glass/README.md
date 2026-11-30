# Lumen Home — Liquid Glass UI

参照画像A（ガラスのピル型コンポーネント）と参照画像B（すりガラスのデザインシステム）を元にした、スマートホーム操作パネルの Web アプリです。

**このテーマにした理由**：照明の ON/OFF（Switch）、在宅モード（Select）、デバイス検索（Text field）、照明シーンの色（スウォッチ）、温度（数値チップ・ステッパー）など、2枚の参照画像の部品をそのまま自然に使えるからです。

## フォルダ構成

| パス | 内容 |
|---|---|
| `app/` | React + Vite + TypeScript のアプリ本体 |
| `tokens/tokens.json` | デザイントークンの元データ（色・角丸・余白・ぼかし・影・文字） |
| `tokens/build.mjs` | `tokens.json` から `app/src/tokens.css`（CSS変数）と `figma-plugin/code.js` を生成するスクリプト |
| `blender/render_assets.py` | 3Dアセットを作るスクリプト（Blender / bpy、Cycles） |
| `blender/out/` | レンダリング画像（PNG、背景透過）と `.blend` ファイル |
| `figma-plugin/` | Figma に変数・コンポーネント・画面を作る開発用プラグイン |
| `screenshots/` | アプリのスクリーンショットと参照画像との比較画像 |

## 起動手順

```bash
cd app
npm install
npm run dev        # http://localhost:5173
```

本番ビルドは `npm run build` で作り、`npm run preview` で確認できます。

## トークンを変更したとき

```bash
node tokens/build.mjs
```

`tokens.json` を編集してからこのコマンドを実行すると、CSS変数と Figma プラグインの両方が更新されます。

## 3Dアセットを作り直すとき

```bash
python3 -m venv .bpy && .bpy/bin/pip install bpy==5.3.0
.bpy/bin/python blender/render_assets.py blender/out samples=128
# 一部だけ作り直す例: only=pill_primary,glass_block
```

作り直した画像は、切り抜いてから `app/public/assets/` に置いてください。切り抜きの範囲は、ピル `(38,23,922,317)`、ガラスブロック `(140,170,1046,846)`、チップ `(75,100,565,560)` です。

## Figma への取り込み

1. Figma デスクトップアプリで「Plugins → Development → Import plugin from manifest…」を開き、`figma-plugin/manifest.json` を選びます。
2. 取り込み先のファイル（例：作成済みの「Liquid Glass — Lumen Home」）を開き、プラグインを実行します。
3. 次のものが作られます。
   - **Variables**：`Primitives`（元の色）、`Glass`（用途別の色。Primitives を参照し、scopes と WEB 用コード構文を設定）、`Dimensions`（角丸・余白・ぼかし量）
   - **Components ページ**：Button（Primary/Secondary × 5状態）、Icon Button、Text Field、Select（Checked × 5状態）、Switch（On × 5状態）、Swatch（6シーン × 選択状態）、Circle Chip、Hex Chip、Frost Panel
   - **Lumen Home ページ**：Home・Climate・Devices の3画面（コンポーネントのインスタンスで構成）

ピルは Figma のネイティブ要素（グラデーション、色付きの影、内側の影、背景ぼかし）で作っているので、そのまま編集できます。ガラスブロックとチップは Blender のレンダリング画像を埋め込んでいます。

## Three.js の背景とガラスの屈折（v2）

参照画像（草原の丘＋ガラスの天気カード）を元に、背景を Three.js の3Dシーンにしました。動画や背景画像は使わず、すべてコードで描画しています。

- **3Dシーン**（`app/src/scene/GlassBackground.tsx`）
  - 空：グラデーションのドーム、太陽の光、Night では星と月
  - 地形：fbm ノイズで作ったなだらかな丘（右奥に大きな丘、手前は平らな草原）
  - 草：インスタンス描画で 52,000 本（スマホは 22,000 本）。風でなびきます
  - 奥行き：距離に応じて空の色に溶け込ませ（大気遠近）、マウスで視差、スクロールでカメラが前に進みます
  - ライトシーン（Sunset / Lagoon / Mint / Violet / Night / Ember）を選ぶと、空・太陽・草の色が約1秒かけて切り替わります
- **ガラスの屈折**：背景をいったんテクスチャに描き、合成パスで `data-glass` を付けた DOM 要素の範囲だけを歪ませます。
  - 角丸の形を距離関数（SDF）で計算し、縁に近いほど内側へ強く曲げます（屈折）
  - RGB をずらして色収差を出し、軽いすりガラスのぼかしと、太陽側の縁のハイライトを加えます
  - 要素の位置は毎フレーム取得するので、スクロールやレイアウトの変化にも追従します
  - 指定は `data-glass="強さ 効く幅 ぼかし 色収差"`（単位は px）です。適用先は天気カード・タブ・各パネルです
- **天気カード**（`app/src/weather.tsx`）：曜日を選ぶと日付・気温・天気アイコンが切り替わります（予報は仮のデータです）。
- **安全策**
  - WebGL が使えない、または GPU のコンテキストが失われた場合は、CSS の背景と `backdrop-filter` に自動で戻ります
  - 描画が重い端末では、自動で解像度を下げます
  - `prefers-reduced-motion` のときは、草の揺れ・視差・切り替えのアニメーションを止めます

検証環境には GPU がなく、CPU による描画（SwiftShader）で確認しました。そのため遠くの丘の輪郭が粗く見えるスクリーンショットがありますが、GPU のある端末では MSAA が効いて滑らかになります。

## 作業レポート

### Higgsfield から Blender に切り替えた経緯

- Higgsfield の残高は **1.7 クレジット**でした。透過画像1枚の見積もりは 1 クレジット（gpt_image_2_6、medium、1k）で、必要なアセット（ピル6種、ガラスブロック、チップ3種）は作れません。
- そのため Higgsfield のクレジットは使わず、Blender 5.3（bpy）と Cycles でモデリングとレンダリングを行いました。
  - **ピル**：厚いクリアガラスのシェル（IOR 1.5、薄膜干渉）、色付きの暗いコア、コアとシェルの隙間に入れたグラデーション発光のリング
  - **ガラスブロック**：Bevel をかけた角丸の直方体。分散光（Dispersion）、薄膜干渉、シアンとマゼンタのライトで虹色の屈折を出しています
  - **ポーカーチップ**：シェーダーで縞模様を作り、数字は押し出したテキストです

### Figma について

- MCP 経由でファイル「Liquid Glass — Lumen Home」を作成しました：https://www.figma.com/design/ATUMPG92tVf5bTH9Y6c7OA
- ただし、変数を書き込む段階で **Starter プランの MCP 呼び出し上限**に達し、ファイルの中身は空のままです。上限は操作の承認では解消できません。
- そこで、同じ内容を作る開発用プラグイン（`figma-plugin/`）を用意しました。Figma API のモック上では最後まで実行できることを確認済みですが、Figma 本体ではまだ実行していません。

### 再現できた点

- 厚いガラスのピル、縁の白いハイライト、色付きのリング、本体の色（Secondary はマゼンタ、Icon は深い青など）
- 右上から光が当たり、色付きの影（コースティクス）が左下に落ちる表現
- 参照画像Bの斜めの格子状の光が入った背景、すりガラスのパネル、スウォッチ、ステッパー、白いすりガラスのチップ、円形チップ、六角形チップ、ガラスブロック、ポーカーチップ
- 操作時の反応：Hover で光が強まる、Press で沈む、光沢がポインタについてくる、Switch のノブがばね状に動く
- キーボード操作、`role="switch"` と `role="checkbox"`、フォーカスリング、`prefers-reduced-motion` への対応、375px 幅で横スクロールしないこと

### 難しかった点・今後の課題

- 外側のシェルが、参照画像よりやや乳白色に見えます。ブラウザ上では背景の屈折を再現できないため、透明感は参照画像に一歩届いていません。
- Figma 版のピルはネイティブ要素で近似したもので、レンダリング画像ほどの立体感はありません。
- 参照画像Bのステッパー「4—12—24—32」は、温度プリセット（16—20—24—28°C）に読み替えました。崩れた文字（「Elur reipes」など）は、Lagoon などの意味の通るシーン名に置き換えています。

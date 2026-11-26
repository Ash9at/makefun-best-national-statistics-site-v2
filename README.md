[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/Ash9at/makefun-best-national-statistics-site-v2/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/Ash9at/makefun-best-national-statistics-site-v2/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

# 日本統計アトラス — Japan Statistics Atlas

日本の公的統計を、出典と年つきで読むポータルサイトです。人口・経済・労働・物価の主要な数字を、総務省統計局・内閣府・厚生労働省などの公的統計の公表値で掲載しています。

[make.fun バウンティ「best-national-statistics-site-20261126-0539」](https://make.fun/bounty/best-national-statistics-site-20261126-0539)への提出作品です。

## 収録コンテンツ

- **概要** — 総人口・65歳以上割合・名目GDP・完全失業率の主要4指標と、人口推移グラフ
- **人口** — 総人口の推移（2015〜2024年）、年齢3区分、出生・死亡の動き
- **年齢ピラミッド** — 5歳階級・男女別の人口ピラミッド（日本人人口、2024年10月1日現在）
- **経済** — 名目GDP 609.3兆円（2024年）、暦年・年度のGDP、設備投資
- **労働** — 完全失業率2.5%、就業者6,781万人（2024年平均）
- **物価** — 消費者物価指数108.5、前年比＋2.7%（2024年平均）
- **47都道府県** — 都道府県別人口ランキングとピッカー（選択した県の詳細表示）
- **指標エクスプローラ** — 29の主要指標をキーワード検索・分野絞り込みで探せる一覧

## 特徴

- すべての数値に公的統計の出典と年を明記（捏造なし）
- グラフはすべて自作SVG描画（外部ライブラリ不使用）
- 静的サイト、ビルド不要、外部ネットワーク参照なし
- スマホレイアウト対応（390px幅）
- ハッシュルーティングで各セクションに直接リンク可能

## 起動方法

```sh
node serve.ts
```

ブラウザで http://localhost:8080 を開いてください。

## 構成

- `app/index.html` — ページの骨格
- `app/main.js` — ハッシュルーティング
- `app/views.js` — 各ページの描画
- `app/charts.js` — 自作SVGチャート（折れ線・棒・ピラミッド・ドーナツ）
- `app/data.js` — 公的統計の収録データ（出典・年つき）
- `app/style.css` — デザイン
- `main.ts` — make.fun 提出用プログラム

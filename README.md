# くろばっぷ Portfolio — 墨と波

Webライター・ブロガー「くろばっぷ (kurobapp)」のポートフォリオサイト。

**公開URL:** https://kurobapp.github.io/writer-portfolio/

## デザインコンセプト

**墨と波(Ink & Wave)** — インクスプラッターと和の波を組み合わせた和モダンデザイン。

- 和紙色の背景 × 青海波(せいがいは)パターン
- 墨の飛沫 SVG をアクセントに配置
- ヒーローとフッターに北斎風のアニメーション波
- 朱色の落款(はんこ)・筆ストロークで「書く人」の世界観を表現
- 遊び心: ページの余白をクリックすると墨が飛び散る

## 構成

- `index.html` — 本体(Hero / About / Skills / Works / Contact)
- `css/style.css` — スタイル(フォント: Shippori Mincho / Zen Kaku Gothic New)
- `js/main.js` — データ描画・Worksフィルター・スクロール演出・墨エフェクト
- `data.json` — スキル・実績・ブログ記事のデータ(ここを編集すれば内容を更新できる)

## ブログ記事の追加方法

`data.json` の `posts` 配列に追記して push するだけ。

```json
{
  "date": "2026-07-20",
  "tag": "技術解説",
  "title": "記事タイトル",
  "description": "記事の概要文。",
  "url": "https://example.com/article"
}
```

`url` を空文字にすると「(近日公開)」表示になる。新しい記事を配列の先頭に置く。

## 更新の反映

```
git add -A
git commit -m "Update"
git push
```

push すると GitHub Pages(main ブランチ直下)に自動反映される。

## ローカルで見る

`fetch` を使うためローカルサーバーが必要です。

```
python -m http.server 4173
```

→ http://localhost:4173

## 注意

このサイトはペンネーム「くろばっぷ」名義で運用する。**本名・本名を含むメールアドレスは掲載しないこと。**

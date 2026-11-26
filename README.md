# Drive Opener 紹介サイト

Astro製の1ページサイト（日本語 `/` ・英語 `/en/`）。文章はすべて `src/content.ts` にあります。

## ローカルで確認
```
npm install
npm run dev
```

## Cloudflare Pages に公開（GitHub連携）
1. このフォルダをGitHubのリポジトリにpushする
2. Cloudflare ダッシュボード → Workers & Pages → 作成 → Pages → Gitに接続
3. フレームワークのプリセット：Astro（ビルドコマンド `npm run build`、出力ディレクトリ `dist`）
4. プロジェクト名を `drive-opener` にすると URL が https://drive-opener.pages.dev になる
   - 別の名前・独自ドメインにした場合は、`astro.config.mjs` の `site`、`public/robots.txt`、`public/sitemap.xml` のURLを書き換える

## 公開後
- Google Search Console にURLを登録し、sitemap.xml を送信する
- Chromeウェブストアの掲載情報の「ウェブサイト」欄、GitHubのREADME、noteの記事からこのサイトにリンクする

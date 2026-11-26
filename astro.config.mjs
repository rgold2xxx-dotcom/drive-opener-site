import { defineConfig } from 'astro/config';

// 公開URLが決まったら書き換える（独自ドメインを使う場合もここ）
export default defineConfig({
  site: 'https://drive-opener.pages.dev',
  trailingSlash: 'ignore',
});

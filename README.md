# 副首都新聞（別サイト）

大阪の副首都構想と大阪に関することだけを伝える朝刊・全5ページのミニ新聞サイト。
大阪副首都構想 応援サイト（非公式）の姉妹サイトで、同じ号は応援サイトの
新聞タブ（https://ryonaidn.github.io/osaka-fukushuto-ouen/assets/shimbun.html）
でも読める。検索で見つけてもらうため、紙面画像に加えて記事本文を
HTMLテキストでも掲載する。

- 公開URL: https://ryonaidn.github.io/fukusyuto-shimbun/
- リポジトリ: ryonaidn/fukusyuto-shimbun（GitHub Pages、main ブランチ直下）
- ソース: ~/workspace/fukushuto-shimbun-site/

## 構成

- `index.html` トップ（最新号・今日の紙面リスト・新着）
- `reader.html?no=N&p=M` 紙面リーダー（ページめくり）
- `archive.html` バックナンバー
- `about.html` この新聞について
- `issues/no<N>.html` 号ごとの記事ページ（本文テキスト、gen_pages.py が生成）
- `issues/no<N>-<面>.jpg` / `issues/no<N>.pdf` 紙面ファイル
- `issues/latest-1.jpg` / `issues/latest.pdf` 最新号のコピー
  （JS無効時の静的フォールバック用、RC-26）
- `issues-data.js` 号データ（新しい順。JSONとして読める形を維持）
- `gen_pages.py` 記事ページと `sitemap.xml` の生成
- `style.css` / `app.js` 共通スタイル・スクリプト

## 毎日の投函手順（別サイト分）

新しい号（第N号）ができたら、以下を全部行う。
応援サイト側（新聞タブ）への投函とセットで、両サイトに同じ号を載せる。

1. 紙面ファイルを配置する:
   - `issues/no<N>-1.jpg` 〜 `issues/no<N>-5.jpg`、`issues/no<N>.pdf`
   - `issues/latest-1.jpg` と `issues/latest.pdf` を新号のものに差し替える
2. `issues-data.js` の `ISSUES` 配列の先頭に1件追加する。
   - `no` / `date`（曜日つき）/ `dateISO` / `edition` / `headline`（大見出し）
     / `sub` / `pdf` / `pages`（面ごとの label・kicker・headline・img）
   - `articles` に記事本文テキストを入れる（kicker・headline・body段落配列・
     links）。見出しには「大阪」「副首都」等の検索語を自然に入れる。
     links は応援サイトの関連ページ（Q&A・判定所・ブログ等）へ。
   - 内容は副首都構想と大阪に関することだけ。一般ニュースは入れない。
3. 解説動画（毎回、紙面と両方貼る）:
   - `issues-data.js` のその号に `"video": {"no": 動画番号, "title": …,
     "src": …, "poster": …, "page": …}` を入れる。動画ファイルは
     応援サイト側の公開URL（assets/video-shimbun-kaisetsu-<N>.mp4 等）を
     参照し、こちらへコピーしない（1本約22MBを毎号複製しないため）。
     動画がまだ無い号は `"video": null`（自動で非表示、後付け可）。
   - `index.html` と `reader.html` の静的フォールバック動画
     （#kaisetsu-video / #reader-video 内）も最新号のものに差し替える。
   - トップ・記事ページ・紙面リーダーにポスター付きで埋め込み再生される。
     リーダーでは動画が上部に張り付くので、見聞きしながら紙面が読める。
4. `python3 gen_pages.py` を実行し、`issues/no<N>.html` と `sitemap.xml`
   が再生成されたことを確認する。
5. バージョン表記を +0.1 する（全HTMLのフッター「バージョン vX.Y」。
   gen_pages.py 内の FOOTER も合わせて更新する）。
6. スクリプト構文チェック（RC-21）: `node --check issues-data.js` と
   `node --check app.js`、生成HTMLの目視確認。
7. git commit して push する。GitHub Pages のビルド完了後、
   トップ・新号の記事ページ・紙面画像・PDFが HTTP 200 で
   最新内容になっていることをライブ確認する。

## 応援サイト側（新聞タブ）への投函

応援サイト側の手順は series-state.md の記録に従う
（assets/shimbun/ へ画像・PDF配置、assets/shimbun-data.js 先頭に1件追加、
バージョン +0.1、同期・デプロイ・ライブ確認）。
両サイトとも同じ号・同じ大見出しでそろえる。

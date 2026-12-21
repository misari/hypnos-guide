# ヒュプノスの歩き方

静的な HTML / CSS / JavaScript サイト。ビルド不要、外部ライブラリ不要。
展開後の `index.html` はブラウザでそのまま確認できます。

## GitHub Pages で公開

1. GitHub の New repository で新規の公開リポジトリ（例：`hypnos-guide`）を作成。
2. このフォルダの中身（`index.html`、`style.css`、`main.js`、`tracks.js`、`assets/`、`.nojekyll`）をリポジトリのルートに置き、main へコミット。
3. Settings → Pages → Build and deployment で Deploy from a branch を選び、Branch を main / (root) にして Save。
4. GitHub Pages の公開 URL が表示されたらアクセスして確認。

コマンドラインでの初回コミット例（owner とリポジトリ名は実際のものに変更）：

```sh
git init -b main
git add .
git commit -m "Initial reader guide"
git remote add origin https://github.com/OWNER/hypnos-guide.git
git push -u origin main
```

## 更新

- 掲載サイト・更新時刻・北棟：`index.html`
- 読書順・各部・オネイロスのリンク：`main.js` の `parts` と `common`
- 曲名・種類・音源・ジャケット・歌詞：`tracks.js`（`TRACKS` に楽曲ID単位で追加）
- 画像・MP3：`assets/`
- 第四部表紙：`assets/covers/part-4.png` を追加し、`main.js` の第四部の `cover: null` を `cover:'assets/covers/part-4.png'` に変更。

歌詞について：英語等の対訳は新規作成した参考訳です。第四部テーマ曲の歌詞は提供MP3内の歌詞タグから抽出。公開前に作者のチェックを推奨します。

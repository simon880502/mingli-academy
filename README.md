# 命理學堂

純靜態 PWA，不需要建置。

- 課文在 `content/u1.js` 到 `u9.js`，名詞在 `content/terms.js`。
- 每課格式：`t` 標題、`m:1` 必修、`b` 課文、`q` 測驗（第一個選項是正確答案，最後一項是解說，顯示時會自動打亂）。
- 課文支援 `###` 標題、`-` 清單、表格、`>` 提示、`**粗體**`、`[[名詞]]`。
- 新增單元：建立新檔，並加進 `index.html` 和 `sw.js` 的清單。課程編號由順序決定，新課請加在單元最後，以免學習進度對錯課。

Cloudflare Pages：Framework 選 None，Build command 留空，Output directory 填 `/`。

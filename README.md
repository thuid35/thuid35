# thuid.net

東海大學工業設計學系第 35 屆（THUiD 35）官方入口，v1 為單頁「2023–2026 四年活動回顧面板」。

純靜態：HTML + CSS + 原生 JS，無 build step、無框架、無追蹤碼。

## 檔案結構

```
index.html            唯一頁面（4 張回顧卡片與時間軸為靜態 HTML）
assets/css/style.css  全部樣式（design tokens 於 :root）
assets/js/events.js   活動資料（window.THUID_EVENTS）
assets/js/main.js     index 預覽切換、subnav 高亮、進場動畫
favicon.svg
CNAME                 thuid.net
404.html
```

## 新增或修改活動

資料在 `assets/js/events.js`；`index.html` 內的卡片、時間軸與 JSON-LD 為靜態內容（JS 失效時仍可閱讀），修改活動時需同步更新。

## 本機預覽

```
python3 -m http.server 8000
```

開啟 http://localhost:8000。

## 部署（GitHub Pages）

1. repo 根目錄即站台根目錄；`CNAME` 內容為 `thuid.net`。
2. 於 repo Settings → Pages 選擇 branch 與根目錄 `/`，並設定 Custom domain 為 `thuid.net`，勾選 Enforce HTTPS。
3. DNS 設定：
   - `thuid.net`：A 記錄指向 GitHub Pages 的 4 個 IP：`185.199.108.153`、`185.199.109.153`、`185.199.110.153`、`185.199.111.153`。
   - `www`：CNAME 指向 `<user>.github.io`（`<user>` 為 GitHub 使用者或組織名稱）。
   - 子網域 `2023ex`、`2024ex`、`2025ex`、`idweek` 維持各自現有設定不變。

也可部署至 Cloudflare Pages 或 Netlify，不需任何 build 指令，輸出目錄為根目錄。

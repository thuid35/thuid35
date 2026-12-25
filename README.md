# thuid.net

東海大學工業設計學系（東海大學工設系）第 35 屆（THUiD 35）2023–2026 四年活動回顧網站。

## 開發與建置

```bash
npm ci
npm run dev
npm run lint
npm run build
```

## 上線後 SEO 檢查與外部排名策略

### 1. 搜尋引擎驗證與索引提交
- **Google Search Console**：於 Vercel 專案設定環境變數 `GOOGLE_SITE_VERIFICATION`，完成網域驗證後提交 `https://thuid.net/sitemap.xml`，並使用「網址審查」主動請求索引首頁與 `/events/2023`～`/events/2026`。
- **Bing Webmaster Tools**：設定環境變數 `BING_SITE_VERIFICATION`，同步提交 `https://thuid.net/sitemap.xml`（同時涵蓋 Yahoo / DuckDuckGo / Copilot 搜尋）。
- **端點驗證**：確認上線後以下路徑皆可正常開啟（HTTP 200）：
  - `https://thuid.net/robots.txt`
  - `https://thuid.net/sitemap.xml`
  - `https://thuid.net/llms.txt` 與 `https://thuid.net/llms-full.txt`
  - `https://thuid.net/opengraph-image`
  - `https://thuid.net/events/2023`、`2024`、`2025`、`2026` 及其 `/opengraph-image`

### 2. 結構化資料與效能檢測
- 使用 **Google Rich Results Test** 檢查首頁與 `/events/[id]` 的 `ExhibitionEvent`、`BreadcrumbList`、`FAQPage` 與 `CollectionPage` JSON-LD。
- 使用 **PageSpeed Insights** 確認行動版與桌機版 LCP、INP、CLS 達標。

### 3. 提升「東海大學」、「東海大學工設系」排名的關鍵站外 SEO（Off-page SEO）
站內技術與內容優化完成後，決定高競爭度關鍵字排名的核心因素為**權威反向連結（Backlinks）與實體關聯**：
1. **四個展覽子網域回連主站**：在 `2023ex.thuid.net`、`2024ex.thuid.net`、`2025ex.thuid.net`、`idweek.thuid.net` 的頁首或頁尾加入清楚錨點文字的連結指回 `https://thuid.net/`（例如：「東海大學工設系第35屆 THUiD 35 活動回顧」），集中整個 `thuid.net` 網域權重。
2. **爭取 `.edu.tw` 官方反向連結**：若可在東海大學工業設計學系官網（`id.thu.edu.tw`）的歷屆展覽／學生作品／活動公告頁中加入指向 `https://thuid.net/` 的連結，`.edu.tw` 權威來源對「東海大學工設系」排名拉升效果最顯著。
3. **社群與媒體導流**：確認 Instagram（`@thuid.35`）、展覽新聞稿、活動貼文與宣傳頁皆以 `https://thuid.net/` 作為主要入口連結，累積品牌搜尋量與自然點擊訊號。

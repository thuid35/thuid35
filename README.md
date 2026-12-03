# thuid.net

東海大學工業設計學系第 35 屆（THUiD 35）官方入口：單頁「2023–2026 四年活動回顧面板」。

技術：Next.js 15（App Router）+ React 19 + TypeScript，純 CSS（無 Tailwind），無追蹤碼。部署於 Vercel。

## 本機開發

```
npm install
npm run dev     # http://localhost:3000
npm run build   # 正式建置
npm run start   # 啟動建置後的站台
npm run lint
```

## 檔案結構

```
app/
  layout.tsx       html、metadata、字型 link、JSON-LD
  page.tsx         組合各區塊
  not-found.tsx    404 頁
  globals.css      全站樣式（design tokens 於 :root）
  icon.svg         favicon
components/        Ticker、Header、Hero、ReviewPanel、EventCard、EventImage、
                   IndexPreview、Timeline、Footer、RevealObserver
lib/events.ts      活動資料（卡片、索引、時間軸、JSON-LD 皆由此產生）
vercel.json        www.thuid.net → thuid.net 永久轉址
```

## 新增或修改活動

只需修改 `lib/events.ts`，卡片、索引預覽、時間軸、頁尾連結與 JSON-LD 會一併更新。年份顏色 token（`--yXXXX`、`--yXXXX-on`）定義於 `app/globals.css`。

## 部署（Vercel）

1. 在 Vercel 匯入此 GitHub repo，Framework Preset 會自動偵測為 Next.js，不需額外設定。
2. Domains 加入 `thuid.net`（主要網域）與 `www.thuid.net`（redirect 到主網域）。
3. DNS 設定：
   - `thuid.net`：apex A 記錄指向 `76.76.21.21`。
   - `www`：CNAME 指向 `cname.vercel-dns.com`。
   - 子網域 `2023ex`、`2024ex`、`2025ex`、`idweek` 維持各自現有設定不變。

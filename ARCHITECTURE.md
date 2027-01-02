# thuid.net — 架構規格（v1：四年活動回顧面板）

> 由 Opus 規劃，交給實作者照此規格寫程式。實作者不要自行改動資訊架構或設計 token。

## 1. 目標與範圍

- 網域：`thuid.net` 與 `www.thuid.net`（同一份站，`www` 以 DNS CNAME 指向主站）。
- v1 只有**一頁**：東海大學工業設計學系第 35 屆，2023–2026 四個活動的**大型回顧面板**，一眼看完四年。
- 每個活動導向其子網域：
  | 標籤年份 | 子網域 | 活動 |
  |---|---|---|
  | 2023 | https://2023ex.thuid.net | 大一期末展「你說的今天，是昨天還是明天？」 |
  | 2024 | https://2024ex.thuid.net | 期末展「綺想」 |
  | 2025 | https://2025ex.thuid.net | 期中展「大厝特厝」 |
  | 2026 | https://idweek.thuid.net | 東海工設週「孵化 INKUBATION」（IDWeek - INKUBATION） |

## 2. 技術選型

- **純靜態**：HTML + CSS + 原生 JS（ES module 不必要，用一般 `<script defer>`）。無 build step，可直接部署 GitHub Pages / Cloudflare Pages / Netlify。
- 字型（Google Fonts）：`Mona Sans`（英文主字，可變字重 200–900）、`JetBrains Mono`（mono 標籤）、`Noto Sans TC`（中文）。
- 不使用任何框架與 CDN JS 套件。

### 檔案結構

```
/
├── index.html            # 唯一頁面
├── assets/
│   ├── css/style.css     # 全部樣式（token 於 :root）
│   └── js/
│       ├── events.js     # 活動資料（window.THUID_EVENTS = [...]）
│       └── main.js       # 渲染 + 互動
├── favicon.svg           # 簡單 "35" 方塊
├── CNAME                 # 內容：thuid.net
├── 404.html              # 同風格簡易 404，連回首頁
└── README.md             # 部署與 DNS 說明
```

資料一律在 `events.js`，`main.js` 依資料渲染面板/索引/時間軸，之後新增活動只改資料檔。

## 3. 設計語言（取自 githubuniverse.com，自行重新詮釋，不複製其 logo / 文案 / 圖片）

### 3.1 Design tokens（寫在 `:root`）

```css
--bg:        #E9EDEC;  /* 淺灰綠底 */
--surface:   #DEE2E1;  /* 按鈕/卡片灰 */
--line:      #D2D9D4;  /* 1px 格線 */
--line-strong:#B6BFB8;
--ink:       #000000;
--muted:     #58635B;
--green:     #08872B;  /* 主 CTA */
--green-hi:  #01B000;
--mint:      #5FED83;
--night:     #180E27;
/* 年份識別色（色條、像素方塊） */
--y2023: #583AF7;  /* violet */
--y2024: #F73678;  /* pink */
--y2025: #BBA00A;  /* mustard */
--y2026: #C05200;  /* orange */
```

深色模式（`prefers-color-scheme: dark`）：`--bg:#0E1210; --surface:#1A201C; --line:#2A332D; --line-strong:#3A453E; --ink:#F2F5F3; --muted:#9AA69E;` 其餘不變。

### 3.2 視覺原則

1. **格線系統**：整頁是 1px `--line` 的框格（左右各 24px 內縮的外框，區塊之間以 border 分隔，不用陰影、不用圓角，按鈕可 4px 圓角）。
2. **巨型字標**：Hero 一行滿版 `THUiD` + 像素方塊 + `35`，`font-weight:800`、`font-size: clamp(72px, 17vw, 300px)`、`letter-spacing:-0.04em`、`line-height:.8`，下緣被下一個格子裁切（`overflow:hidden`，字高約露出 85%）。
3. **斜線標題**：區塊標題為小寫 kebab-case + 結尾 `/`，例：`four-years-in-review/`、`index/`、`timeline/`。`font-weight:440`、`clamp(36px,5vw,64px)`。中文副標接在下方，`--muted`。
4. **Mono 標籤**：日期、地點、編號一律 `JetBrains Mono` 13–14px，小寫，例：`2024.01.06 → 01.12 / id101`。
5. **像素方塊**：12–16px 實心方塊作裝飾（字標冒號、標籤後綴 `■`），顏色取年份色或 `--mint`。
6. **色條**：每個年份卡片/列左側 24px 寬實色條（年份色）。
7. **黑色跑馬燈**：頁首最上方黑底白字 mono 一行，無限水平捲動。
8. **按鈕**：主按鈕 `--green` 底白字，次按鈕 `--surface` 底黑字；皆為「左下文字 + 右下 ↗」的高方塊（高 56–64px），hover 時 ↗ 往右上位移 2px。
9. **動態**：只做 (a) 跑馬燈、(b) 進場 fade-up（IntersectionObserver）、(c) 字標像素方塊緩慢閃爍、(d) hover。全部包在 `@media (prefers-reduced-motion: no-preference)`。

## 4. 頁面結構（由上到下）

### 4.1 `ticker`（黑條跑馬燈）
文字：`thuid 35th — 2023 → 2026 — four exhibitions, one class — 東海大學工業設計學系 第35屆 — ` 重複。

### 4.2 `header`（sticky）
- 左：文字 logo `THUiD■35`（■ 為 mint 方塊）。
- 右：次連結 `id.thu.edu.tw ↗`（系網 https://id.thu.edu.tw/），主按鈕 `instagram ↗`（https://www.instagram.com/thuid.35/）。
- 下方第二列 subnav（左側留空一格，同 Universe）：`2023` `2024` `2025` `2026` `index` `timeline`，點擊捲動到面板對應卡片/區塊；目前所在區塊用 `--green` 文字標示（IntersectionObserver）。

### 4.3 `hero`
- 巨型字標 `THUiD:35`（冒號用兩個像素方塊，上 mint、下 violet；右側 `35` 與主字同大）。
- 下方兩欄格子：
  - 左欄：mono `2023 → 2026 / tunghai university, taichung`；底部大字斜線標題 `four-years-in-review/`。
  - 右欄：`--muted` 28px 導言：「從大一期末展到工設週，四年、四場展覽、一個班。這裡把東海工設第 35 屆走過的每一場活動，一次攤開在同一張面板上。」；下方兩顆按鈕：主 `瀏覽回顧面板 ↓`（#review），次 `時間軸 ↓`（#timeline）。

### 4.4 `#review` — 大型回顧面板（本頁核心）
- 區塊標題 `four-years-in-review/` + 中文副標「四年活動回顧」。
- **桌機 ≥1100px：4 欄並排、單一畫面可見全部**（面板高度約 `min(88vh, 900px)`），每欄一張卡片；768–1099px：2×2；<768px：單欄堆疊。
- 卡片結構（由上到下，欄與欄之間 1px 格線）：
  1. 頂部 8px 年份色條 + mono 編號 `01 / 04`。
  2. 巨型年份數字 `2023`（`clamp(56px, 6vw, 112px)`，weight 700）。
  3. 主視覺圖區（4:3，`object-fit:contain`，背景用年份色 12% 透明度）。圖片 `loading="lazy"`；`onerror` 時隱藏 img，顯示以年份色為底、白色大字活動名稱的備援區塊。
  4. 類型 tag（mono，外框 1px）：如 `final-exhibition`。
  5. 活動名稱（中文 24–28px，weight 700）＋英文/副題（muted）。
  6. 一句 slogan（muted，2 行內）。
  7. mono 資訊表：`date` / `venue` 兩列，左標籤右值，每列上方 1px 線。
  8. 底部主按鈕（年份色底、白字）：`2023ex.thuid.net ↗`，`target="_blank" rel="noopener"`。
- Hover 卡片：色條加高到 16px、圖片 scale 1.03。
- 鍵盤：整張卡片可 Tab 到按鈕即可，按鈕有清楚 `:focus-visible` 外框（2px `--green` offset 2px）。

### 4.5 `#index` — 檔案列表 + 預覽（仿 Universe 影片清單的互動）
- 標題 `index/`，副標「網站索引」。
- 兩欄：左欄列出 4 列，每列 = 左側年份色條 + mono 檔名式文字 `2023ex.thuid.net`、右側小字活動名；右欄是預覽面板（大圖 + 標題 + 描述 + `← / Next →` 按鈕 + 前往網站按鈕）。
- 點擊/Enter 列可切換預覽；左右鍵與按鈕可上一筆/下一筆；作用中的列背景 `--surface`。左欄用 `role="tablist"`/`role="tab"`，右欄 `role="tabpanel"`，`aria-selected` 正確切換。
- <768px：列表在上，預覽在下。

### 4.6 `#timeline` — 時間軸
- 標題 `timeline/`。
- 一條水平 1px 線（手機改垂直），4 個節點（年份色方塊 16px），節點下方：mono 日期、活動名稱、類型。
- 下方 stats 列（4 格，格線分隔）：`04 / exhibitions`、`03 / years`（2024.01 → 2025.12）、`01 / class`、`35 / th`。大數字 64px weight 300。

### 4.7 `footer`
- 黑底（`--night`）白字。左：`THUiD■35` 與「東海大學工業設計學系 第35屆」；中：四個子網域連結列表；右：系網、IG。底列 mono：`© 2026 thuid.net — made by thuid35`。

## 5. 資料（`assets/js/events.js`，照抄）

```js
window.THUID_EVENTS = [
  {
    id: "2023", index: 1, color: "var(--y2023)",
    url: "https://2023ex.thuid.net", host: "2023ex.thuid.net",
    type: "final-exhibition", typeZh: "大一期末展",
    title: "你說的今天，是昨天還是明天？",
    subtitle: "Today, Yesterday, Tomorrow",
    slogan: "#工設就是沒日沒夜 —— 既然搞不清楚現在到底是哪天，那就今天昨天明天都來看。",
    dateText: "2024.01.06 (六) → 01.12 (五)", dateISO: "2024-01-06",
    venue: "東海大學工業設計系館 ID101",
    image: "https://2023ex.thuid.net/assets/mid_logo.png"
  },
  {
    id: "2024", index: 2, color: "var(--y2024)",
    url: "https://2024ex.thuid.net", host: "2024ex.thuid.net",
    type: "final-exhibition", typeZh: "期末展",
    title: "綺想",
    subtitle: "fantasy",
    slogan: "這是對於未來，我們的瘋狂想法。",
    dateText: "2025.01.02 (四) → 01.09 (四)", dateISO: "2025-01-02",
    venue: "東海大學工業設計系館",
    image: "https://2024ex.thuid.net/assets/img/heart_fixed.png"
  },
  {
    id: "2025", index: 3, color: "var(--y2025)",
    url: "https://2025ex.thuid.net", host: "2025ex.thuid.net",
    type: "midterm-exhibition", typeZh: "期中展",
    title: "大厝特厝",
    subtitle: "Home, Redefined",
    slogan: "用設計改變家的定義，用未來重新詮釋生活。",
    dateText: "2025.05.17 (六) → 05.23", dateISO: "2025-05-17",
    venue: "東海大學工設館 102 教室",
    image: "https://2025ex.thuid.net/logo/big_logo.svg"
  },
  {
    id: "2026", index: 4, color: "var(--y2026)",
    url: "https://idweek.thuid.net", host: "idweek.thuid.net",
    type: "id-week", typeZh: "東海工設週",
    title: "孵化 INKUBATION",
    subtitle: "IDWeek - INKUBATION",
    slogan: "孕育・校驗・重生 —— 工業設計、展場規劃、互動藝術、產品設計、3D 列印。",
    dateText: "2025.12.23 (二) → 12.29 (一)", dateISO: "2025-12-23",
    venue: "東海大學工業設計系館 ID105",
    image: "https://idweek.thuid.net/images_background/main_background.png"
  }
];
```

## 6. `<head>` 要求

- `lang="zh-Hant-TW"`、viewport、`<title>THUiD 35 — 2023→2026 回顧</title>`。
- `meta description`：「東海大學工業設計學系第35屆，2023–2026 四年活動回顧：大一期末展、綺想、大厝特厝、東海工設週 IDWeek。」
- Open Graph：`og:title`、`og:description`、`og:url=https://thuid.net/`、`og:type=website`、`og:locale=zh_TW`。
- `<link rel="canonical" href="https://thuid.net/">`。
- JSON-LD：`Organization`（name: THUiD 35, url）+ 4 個 `ExhibitionEvent`（name、startDate、location、url）。由 events.js 資料手動寫入 head 即可（靜態）。
- `color-scheme: light dark`；`<meta name="theme-color" content="#E9EDEC">`。

## 7. 品質門檻

- 無水平捲動：375px 寬時兩側 16px gutter，巨型字標用 `clamp` 縮放不溢出。
- Lighthouse 目標：Accessibility ≥ 95、Best Practices ≥ 95。對比度：`--muted` 只用在 ≥16px 文字。
- 所有外部連結 `target="_blank" rel="noopener"`。
- JS 失效時：面板卡片仍需以靜態 HTML 呈現？——**是**。`index.html` 內直接寫好 4 張卡片的靜態 HTML（與 events.js 相同內容），`main.js` 只負責 index 預覽切換、subnav 高亮、進場動畫。events.js 仍提供資料給 index 預覽與時間軸渲染；時間軸也直接寫靜態 HTML。
- 不引入任何追蹤碼。

## 8. 部署（README 說明即可，不要實際執行）

- GitHub Pages：repo 根目錄即站台，`CNAME` = `thuid.net`。
- DNS：`thuid.net` A 記錄指向 GitHub Pages 4 個 IP（185.199.108–111.153）；`www` CNAME → `<user>.github.io`；子網域 `2023ex / 2024ex / 2025ex / idweek` 維持各自現有設定不變。

---

# v2 變更（覆寫上方第 2、3.1、4.7、8 節；其餘不變）

## A. 色彩重新配置

方向：底色從冷灰綠改為**暖紙色中性底**；主按鈕改為**墨黑**；全站唯一的亮點色是**螢光萊姆**（像素方塊、focus、目前所在的導覽項）；四個年份色改從**各屆展覽自己的視覺**取色，而不是隨意的彩色。所有組合都檢查過 WCAG AA 對比。

```css
:root {
  --bg:          #EEEDE8;  /* 暖紙底 */
  --surface:     #E3E1DA;  /* 次按鈕、作用中列 */
  --line:        #D6D3CA;  /* 1px 格線 */
  --line-strong: #B9B5AA;
  --ink:         #111111;
  --muted:       #5E5B53;  /* 對 bg 5.78:1 */
  --cta:         #111111;  /* 主按鈕底 */
  --cta-ink:     #FFFFFF;
  --accent:      #D4FF3A;  /* 萊姆：像素方塊、focus、current nav 底線 */
  --night:       #111111;  /* footer 底 */
  --night-ink:   #EEEDE8;

  /* 年份色（取自各展主視覺）+ 該色上的文字色 */
  --y2023: #4F4FD9;  --y2023-on: #FFFFFF;  /* 你說的今天：靛藍 6.08:1 */
  --y2024: #B0505B;  --y2024-on: #FFFFFF;  /* 綺想：乾燥玫瑰 5.07:1 */
  --y2025: #6B7A2E;  --y2025-on: #FFFFFF;  /* 大厝特厝：橄欖 4.72:1 */
  --y2026: #E08A1E;  --y2026-on: #111111;  /* 孵化：琥珀 7.03:1 */
}
@media (prefers-color-scheme: dark) {
  :root {
    --bg: #111110; --surface: #1C1C1A; --line: #2C2B28; --line-strong: #44423D;
    --ink: #EEEDE8; --muted: #A19E95;
    --cta: #D4FF3A; --cta-ink: #111111;
    --night: #0A0A09; --night-ink: #EEEDE8;
  }
}
```

規則：
- 移除舊的 `--green / --green-hi / --mint` 與所有直接寫死的舊色值；原本用 green 的地方 → `--cta`（按鈕）或 `--accent`（像素方塊、focus 外框、目前導覽項）。
- 目前導覽項：文字維持 `--ink`，下方加 2px `--accent` 底線（萊姆字在淺底上看不清楚）。focus 外框：淺色模式 `outline: 2px solid var(--ink)` + `box-shadow: 0 0 0 4px var(--accent)`；深色模式外框用 `--accent`。
- 字標冒號兩個像素方塊：上 `--accent`、下 `--y2023`。
- 年份按鈕／備援色塊文字一律用對應的 `--yXXXX-on`，不再用 `[data-year] { --on }` 的特例覆寫。
- 2025 的白色 logo 圖區底色：`#3E4521`（`--y2025` 加深），取代原本寫死的 `#4A5236`。
- 圖片區淡底：`color-mix(in srgb, var(--c) 14%, var(--bg))`。
- `theme-color` meta 改 `#EEEDE8`。

## B. 技術：改為 Next.js，部署於 Vercel（視覺 1:1，不改設計）

- Next.js 15（App Router）+ TypeScript + React 19。**不用 Tailwind**；把 style.css 原樣移植為 `app/globals.css`（套用 A 節的新色）。class 名稱保持不變，避免設計走樣。
- 字型：維持 Google Fonts `<link>`（放在 `app/layout.tsx` 的 `<head>`），與現在相同，不改 next/font，以免字重/字距變化。
- 圖片：維持一般 `<img>`（外部子網域圖片，不經 Image Optimization），關閉 `@next/next/no-img-element` 規則。
- 全頁為 Server Component 靜態產生；只有需要互動的部分是 Client Component。
- 結構：

```
app/
  layout.tsx        # <html lang="zh-Hant-TW">、metadata（title/description/OG/canonical/themeColor）、字型 link、JSON-LD
  page.tsx          # 組合各區塊
  not-found.tsx     # 取代 404.html，同樣式
  globals.css       # 原 style.css + 新色
  icon.svg          # 原 favicon.svg
components/
  Ticker.tsx  Header.tsx(client: subnav 高亮)  Hero.tsx
  ReviewPanel.tsx  EventCard.tsx  EventImage.tsx(client: onError 備援)
  IndexPreview.tsx(client: tablist/鍵盤)  Timeline.tsx  Footer.tsx
  Reveal.tsx(client: IntersectionObserver 進場，或一個掛在 layout 的 RevealObserver)
lib/events.ts       # 型別化的活動資料（內容照 events.js）
next.config.ts      # 不需特別設定；可加 poweredByHeader:false
vercel.json         # www.thuid.net → thuid.net 301
```

- 無 JS 時進場動畫元素必須可見（保留 `html.js` 機制：layout 內 inline script 加上 class）。
- metadata 用 Next 的 `export const metadata`；`metadataBase: new URL("https://thuid.net")`。
- 刪除舊的 `index.html`、`404.html`、`assets/`、`favicon.svg`、`CNAME`（Vercel 不用 CNAME 檔）。
- `package.json` scripts：`dev`、`build`、`start`、`lint`。`.gitignore` 含 `node_modules`、`.next`、`.vercel`。

## C. Footer：滿版巨型字

- footer 最下方新增一列：`THUiD35` 從左到右**剛好撐滿**內容寬度（左右各對齊外框 gutter），像 github.com / discord.com 的 footer 大字。
- 實作：inline SVG，`viewBox` 固定，`<text>` 使用 `textLength` = viewBox 寬 + `lengthAdjust="spacingAndGlyphs"`，`font-family` = Mona Sans、`font-weight: 800`、`letter-spacing:-0.04em`、`fill: var(--night-ink)`；SVG `width:100%; height:auto; display:block`。`i` 後的位置（`THUiD` 與 `35` 之間）放一個 `--accent` 像素方塊（SVG `<rect>`），呼應頁首字標。
- 字底部貼齊 footer 底邊（可被裁掉約 8%，像 Universe hero 那樣），上方保留原本 footer 三欄與 © 列（© 列移到大字上方）。
- `aria-hidden="true"`（裝飾用），旁邊已有可讀的 logo 文字。

## D. 部署（README 改寫）

- Vercel 匯入 GitHub repo，Framework Preset 自動偵測 Next.js，不需設定。
- Domains 加 `thuid.net`（主要）與 `www.thuid.net`（redirect 到主網域）。DNS：apex A 記錄 → `76.76.21.21`；`www` CNAME → `cname.vercel-dns.com`。子網域 `2023ex / 2024ex / 2025ex / idweek` 保持原設定。

---

# v3：SEO 與爬蟲（搜尋引擎 + AI crawler）

目標：thuid.net 可被 Google / Bing 等搜尋引擎與 AI 爬蟲（訓練、搜尋、使用者即時抓取）完整讀取與引用。**不改任何視覺設計。**

## E1. `app/robots.ts`（Next MetadataRoute.Robots）

- 第一組 `userAgent: "*"`，`allow: "/"`，無 disallow。
- 第二組：明確列出 AI 與搜尋爬蟲，同樣 `allow: "/"`（明示歡迎，避免主機商或預設規則誤擋）：
  `Googlebot, Bingbot, Google-Extended, GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-User, Claude-SearchBot, anthropic-ai, PerplexityBot, Perplexity-User, CCBot, Applebot, Applebot-Extended, Amazonbot, meta-externalagent, DuckAssistBot, cohere-ai, MistralAI-User, YouBot`
  （放在 `lib/seo.ts` 的 `CRAWLERS` 常數，robots.ts 引用。）
- `sitemap: "https://thuid.net/sitemap.xml"`，`host: "https://thuid.net"`。

## E2. `app/sitemap.ts`

- 單一 URL `https://thuid.net/`，`lastModified` = 建置時間，`changeFrequency: "monthly"`，`priority: 1`。
- 子網域屬於各自的站，不列入（sitemap 不能跨主機）。

## E3. `llms.txt` / `llms-full.txt`（給 LLM 的站點說明）

- 以 Route Handler 產生，資料來自 `lib/events.ts`，`export const dynamic = "force-static"`，`Content-Type: text/plain; charset=utf-8`：
  - `app/llms.txt/route.ts`：依 llmstxt.org 格式——`# THUiD 35 — 東海大學工業設計學系第35屆`、`> ` 一句摘要、一段說明，`## Events` 下每場活動一行 `- [活動名](子網域): 類型・日期・地點・slogan`，`## Links` 列系網與 IG，`## Optional` 指向 `/llms-full.txt`。
  - `app/llms-full.txt/route.ts`：完整版，每場活動一個 `##` 小節，含所有欄位（中文名、英文副題、類型、起訖日期、地點與完整地址、slogan、網址）。

## E4. Metadata 強化（`app/layout.tsx`，集中常數放 `lib/seo.ts`）

- `title: { default: "THUiD 35 — 東海大學工業設計學系第35屆 2023–2026 活動回顧", template: "%s — THUiD 35" }`
- `description`（約 120 字中文）：「東海大學工業設計學系（東海工設）第35屆 THUiD 35 的四年活動回顧，收錄 2023 大一期末展《你說的今天，是昨天還是明天？》、2024 期末展《綺想》、2025 期中展《大厝特厝》與 2026 東海工設週 IDWeek《孵化 INKUBATION》，一次看完展覽日期、地點與官方網站。」
- `keywords`：東海大學, 東海工設, 東海大學工業設計學系, 工業設計, THUiD, THUiD35, 東海工設35屆, 期末展, 期中展, 東海工設週, IDWeek, 綺想, 大厝特厝, 孵化, 設計展, 台中設計展
- `applicationName: "THUiD 35"`, `authors/creator/publisher: "THUiD 35"`, `category: "design"`
- `robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } }`
- `alternates: { canonical: "/", languages: { "zh-Hant-TW": "/" } }`
- `openGraph`: `siteName: "THUiD 35"`, `locale: "zh_TW"`, type website, url `/`；圖片由 E5 自動帶入。
- `twitter: { card: "summary_large_image", title, description }`
- `formatDetection: { telephone: false, address: false, email: false }`
- `verification`：從環境變數讀 `GOOGLE_SITE_VERIFICATION` → `google`，`BING_SITE_VERIFICATION` → `other: { "msvalidate.01": ... }`；未設定時不輸出。
- `app/not-found.tsx`：`metadata.robots = { index: false, follow: true }`，title「找不到頁面」。

## E5. 社群分享圖 `app/opengraph-image.tsx` + `app/twitter-image.tsx`

- `next/og` `ImageResponse`，1200×630，`alt`：「THUiD 35 — 東海大學工業設計學系第35屆 2023–2026 活動回顧」。
- 構圖（同網站語言，**僅用英數字**，避免在 edge 打包 CJK 字型）：底 `#EEEDE8`；左上 mono `2023 → 2026 / thuid.net`；中間巨型 `THUiD` + 兩個像素方塊（上 `#D4FF3A`、下 `#4F4FD9`）+ `35`，黑色 800 字重；底部四條等寬色條（四個年份色）各標 `2023 / 2024 / 2025 / 2026`（白或黑字依 `-on` 色）。字型可用 ImageResponse 預設字型。
- `twitter-image.tsx` 直接 re-export 同一張（`export { default, alt, size, contentType } from "./opengraph-image"`）。

## E6. `app/manifest.ts`

- `name: "THUiD 35 — 東海工設第35屆活動回顧"`, `short_name: "THUiD 35"`, `start_url: "/"`, `display: "browser"`, `background_color/theme_color: "#EEEDE8"`, `lang: "zh-Hant-TW"`, icons：`/icon.svg`（`sizes: "any"`, `type: "image/svg+xml"`）。

## E7. 結構化資料（取代 layout 內現有 JSON-LD；產生函式放 `lib/jsonld.ts`）

`@graph`，各節點用 `@id` 互相引用：
- `WebSite`（`https://thuid.net/#website`）：name「THUiD 35」、alternateName [「THUiD35」,「東海工設35屆」,「東海大學工業設計學系第35屆」]、url、inLanguage `zh-Hant-TW`、publisher → `#org`。
- `Organization`（`#org`）：name「THUiD 35 — 東海大學工業設計學系第35屆」、url、logo（`https://thuid.net/opengraph-image`）、sameAs：IG + 四個子網域、`parentOrganization`：`{ "@type": "EducationalOrganization", name: "東海大學工業設計學系", url: "https://id.thu.edu.tw/", parentOrganization: { "@type": "CollegeOrUniversity", name: "東海大學", url: "https://www.thu.edu.tw/" } }`。
- `WebPage`（`#webpage`）：url、name=title default、description、isPartOf `#website`、about `#org`、inLanguage、`primaryImageOfPage` → og 圖、`mainEntity` → `#events`。
- `ItemList`（`#events`）：4 個 `ListItem`（position 1–4，item → 各活動 `@id`）。
- 每場 `ExhibitionEvent`（`@id` = `${url}/#event`）：name、alternateName=subtitle、description=slogan、startDate、**endDate**、`eventStatus: EventScheduled`、`eventAttendanceMode: OfflineEventAttendanceMode`、`isAccessibleForFree: true`、`inLanguage`、image、url、organizer → `#org`、location：
  `{ "@type": "Place", name: venue, address: { "@type": "PostalAddress", streetAddress: "台灣大道四段1727號 東海大學工業設計系館", addressLocality: "西屯區", addressRegion: "臺中市", postalCode: "407224", addressCountry: "TW" } }`

`lib/events.ts` 新增欄位 `endISO`：2023 → `2024-01-12`、2024 → `2025-01-09`、2025 → `2025-05-23`、2026 → `2025-12-29`。

## E8. 頁面語意（不改外觀）

- `globals.css` 新增標準 `.sr-only`。
- Hero `<h1>`：移除 `aria-label`，在字標後加 `<span className="sr-only">THUiD 35 — 東海大學工業設計學系第35屆 2023–2026 活動回顧</span>`，讓 h1 有可索引的完整文字（裝飾 span 維持 aria-hidden）。
- 卡片與預覽 `<img>` 的 alt：`${title}（${id} ${typeZh}）主視覺`；加 `width`/`height` 屬性（用 4:3 的 800×600）避免 CLS，CSS 已控制實際尺寸。
- 卡片、時間軸、預覽中的日期用 `<time dateTime={startISO}>`（顯示文字不變）。
- 每張活動卡片的外連按鈕保留 `rel="noopener"`（**不要**加 nofollow，讓子網域獲得連結權重）。

## E9. 不做的事

- 不加任何追蹤碼、不加 `X-Robots-Tag`。Vercel 的 preview 部署會自動 noindex，production 不受影響。

## E10. README 補充「上線後 SEO 步驟」

- Google Search Console、Bing Webmaster Tools 驗證網域（Vercel 環境變數 `GOOGLE_SITE_VERIFICATION`、`BING_SITE_VERIFICATION`），提交 `https://thuid.net/sitemap.xml`。
- 用 Rich Results Test 檢查 ExhibitionEvent。
- 確認 `/robots.txt`、`/sitemap.xml`、`/llms.txt`、`/llms-full.txt`、`/opengraph-image` 可正常開啟。
- 建議各子網域也加上指回 `https://thuid.net/` 的連結與各自的 robots/sitemap。

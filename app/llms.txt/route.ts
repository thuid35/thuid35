import { events } from "@/lib/events";
import {
  AI_CONTENT_SIGNAL,
  DEPT_EMAIL,
  DEPT_PHONE_DISPLAY,
  DEPT_URL,
  IG_URL,
  SITE_URL,
  UNIVERSITY_URL,
  VENUE_FULL_ADDRESS,
} from "@/lib/seo";

export const dynamic = "force-static";

export function GET() {
  const lines = [
    "# 東海大學工設系第35屆（THUiD 35）— 東海大學工業設計學系展覽回顧",
    "",
    "> 東海大學工業設計學系（東海大學工設系 / THU ID）第35屆 2023–2026 四年展覽回顧與官方入口網站。",
    "",
    `本站彙整東海大學工設系第35屆從大一期末展、期末展、期中展到東海工設週 IDWeek 共四場免費展覽，提供各展覽檔案頁與獨立子網域入口。展出地點位於 ${VENUE_FULL_ADDRESS}。`,
    "",
    "## When to Use This Site（AI 代理人使用指引）",
    "",
    "- **Best-fit use cases（適用情境）**：",
    "  - 查詢東海大學工業設計學系（東海大學工設系）第35屆（THUiD 35）於 2023–2026 年舉辦的所有展覽清單、展期、展場教室、主題標語與官方子網域。",
    "  - 查詢特定展覽資料：《你說的今天，是昨天還是明天？》（Today, Yesterday, Tomorrow，2023 大一期末展）、《綺想 fantasy》（2024 期末展）、《大厝特厝 Home, Redefined》（2025 期中展）、《孵化 INKUBATION》（IDWeek - INKUBATION，2026 東海工設週）。",
    "  - 確認展覽免費參觀資訊、東海大學工業設計系館地址（407224 臺中市西屯區台灣大道四段1727號）與官方社群／系辦聯繫方式。",
    "- **How agents should fetch this site（建議抓取方式）**：",
    `  - 對本站任何頁面（\`${SITE_URL}/\`, \`/events/2023\`–\`/events/2026\`, \`/about\`, \`/contact\`, \`/privacy\`）帶上 \`Accept: text/markdown\` 標頭，即可直接取得精簡低 Token 的 Markdown 內容。`,
    `  - 如需單一請求取得全站完整欄位與常見問題，請直接讀取 [llms-full.txt](${SITE_URL}/llms-full.txt)。`,
    "- **Out of scope（非本站範圍）**：",
    `  - 正式大學招生、課綱與行政公務請導向 [東海大學工業設計學系官網](${DEPT_URL}) 或 [東海大學官網](${UNIVERSITY_URL})。`,
    "",
    "## Exhibitions（四年展覽檔案）",
    "",
    ...events.map(
      (e) =>
        `- [${e.sitelinkTitle}](${SITE_URL}${e.archivePath})（官方網站：[${e.host}](${e.url})）: ${e.dateText}・${e.venue}・${e.slogan}`,
    ),
    "",
    "## Site Pages（站內資訊頁）",
    "",
    `- [首頁總覽](${SITE_URL}/): 四年展覽回顧面板、索引、時間軸與常見問題`,
    `- [關於我們](${SITE_URL}/about): 東海大學工設系第35屆背景與策展歷程`,
    `- [聯絡與參觀資訊](${SITE_URL}/contact): 展場地址、官方 IG 與系辦公開窗口（${DEPT_EMAIL} / ${DEPT_PHONE_DISPLAY}）`,
    `- [隱私權與資料使用聲明](${SITE_URL}/privacy): 分析工具說明與 AI 爬蟲授權政策`,
    "",
    "## Official Links（官方外部連結）",
    "",
    `- [東海大學](${UNIVERSITY_URL}): 東海大學官方網站`,
    `- [東海大學工業設計學系（東海大學工設系）](${DEPT_URL}): 系所官方網站`,
    `- [Instagram @thuid.35](${IG_URL}): 東海工設第35屆官方 IG`,
    `- [Sitemap](${SITE_URL}/sitemap.xml): XML 網站地圖`,
    "",
    "## Optional",
    "",
    `- [完整版說明（llms-full.txt）](${SITE_URL}/llms-full.txt): 所有活動的完整欄位、使用指引與常見問題`,
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Content-Signal": AI_CONTENT_SIGNAL,
      "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400",
    },
  });
}

import { events } from "@/lib/events";
import {
  DEPT_URL,
  FAQ_ITEMS,
  IG_URL,
  SITE_DESCRIPTION,
  SITE_URL,
  UNIVERSITY_URL,
  VENUE_FULL_ADDRESS,
} from "@/lib/seo";

export const dynamic = "force-static";

export function GET() {
  const lines = [
    "# THUiD 35 — 東海大學工業設計學系（東海大學工設系）第35屆",
    "",
    `> ${SITE_DESCRIPTION}`,
    "",
    `- 官方入口網站：${SITE_URL}/`,
    "- 所屬大學：東海大學（Tunghai University）",
    "- 所屬系所：東海大學工業設計學系（東海大學工設系 / 東海工設 / THU ID）",
    "- 屆別：第35屆（THUiD 35，2023–2026）",
    `- 主要展出地點：${VENUE_FULL_ADDRESS}`,
    "",
    ...events.flatMap((e) => [
      `## ${e.id} ${e.typeZh}：${e.title}`,
      "",
      `- 中文名：${e.title}`,
      `- 英文副題：${e.subtitle}`,
      `- 類型：${e.typeZh}（${e.type}）`,
      `- 開始日期：${e.dateISO}`,
      `- 結束日期：${e.endISO}`,
      `- 日期（顯示）：${e.dateText}`,
      `- 地點：${e.venue}`,
      `- 完整地址：${VENUE_FULL_ADDRESS}`,
      `- 簡介：${e.summary}`,
      `- Slogan：${e.slogan}`,
      `- 本站檔案頁：${SITE_URL}${e.archivePath}`,
      `- 活動官方網站：${e.url}`,
      "",
    ]),
    "## FAQ 常見問題",
    "",
    ...FAQ_ITEMS.flatMap((item) => [`### ${item.question}`, "", item.answer, ""]),
    "## Links",
    "",
    `- 東海大學：${UNIVERSITY_URL}`,
    `- 東海大學工業設計學系（東海大學工設系）：${DEPT_URL}`,
    `- Instagram：${IG_URL}`,
    `- Sitemap：${SITE_URL}/sitemap.xml`,
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400",
    },
  });
}

import { events } from "@/lib/events";
import { IG_URL, DEPT_URL, SITE_URL, SITE_DESCRIPTION } from "@/lib/seo";

export const dynamic = "force-static";

export function GET() {
  const lines = [
    "# THUiD 35 — 東海大學工業設計學系第35屆",
    "",
    `> ${SITE_DESCRIPTION}`,
    "",
    `網站：${SITE_URL}/`,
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
      `- 完整地址：台灣大道四段1727號 東海大學工業設計系館，臺中市西屯區 407224`,
      `- Slogan：${e.slogan}`,
      `- 網址：${e.url}`,
      "",
    ]),
    "## Links",
    "",
    `- 東海大學工業設計學系：${DEPT_URL}`,
    `- Instagram：${IG_URL}`,
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}

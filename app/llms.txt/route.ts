import { events } from "@/lib/events";
import { IG_URL, DEPT_URL, SITE_URL } from "@/lib/seo";

export const dynamic = "force-static";

export function GET() {
  const lines = [
    "# THUiD 35 — 東海大學工業設計學系第35屆",
    "",
    "> 東海大學工業設計學系（東海工設）第35屆 2023–2026 四年活動回顧的官方入口網站。",
    "",
    "本站為單頁回顧面板，彙整第35屆從大一期末展、期末展、期中展到東海工設週 IDWEEK 共四場活動，每場活動皆有獨立的官方網站（子網域）。",
    "",
    "## Events",
    "",
    ...events.map(
      (e) => `- [${e.title}](${e.url}): ${e.typeZh}・${e.dateText}・${e.venue}・${e.slogan}`,
    ),
    "",
    "## Links",
    "",
    `- [東海大學工業設計學系](${DEPT_URL}): 系網`,
    `- [Instagram @thuid_35](${IG_URL}): 第35屆 IG`,
    `- [thuid.net](${SITE_URL}/): 本站首頁`,
    "",
    "## Optional",
    "",
    `- [完整版說明](${SITE_URL}/llms-full.txt): 所有活動的完整欄位`,
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}

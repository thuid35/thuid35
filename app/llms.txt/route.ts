import { events } from "@/lib/events";
import { DEPT_URL, IG_URL, SITE_URL, UNIVERSITY_URL, VENUE_FULL_ADDRESS } from "@/lib/seo";

export const dynamic = "force-static";

export function GET() {
  const lines = [
    "# THUiD 35 — 東海大學工業設計學系（東海大學工設系）第35屆",
    "",
    "> 東海大學工業設計學系（簡稱東海大學工設系、東海工設）第35屆 2023–2026 四年活動回顧的官方入口網站。",
    "",
    `本站彙整東海大學工設系第35屆從大一期末展、期末展、期中展到東海工設週 THU IDWEEK 共四場展覽，提供各展覽檔案頁與獨立官方網站（子網域）入口。展出地點位於 ${VENUE_FULL_ADDRESS}。`,
    "",
    "## Events",
    "",
    ...events.map(
      (e) =>
        `- [${e.id} ${e.typeZh}：${e.title}](${SITE_URL}${e.archivePath})（官方網站：[${e.host}](${e.url})）: ${e.dateText}・${e.venue}・${e.slogan}`,
    ),
    "",
    "## Links",
    "",
    `- [東海大學](${UNIVERSITY_URL}): 東海大學官方網站`,
    `- [東海大學工業設計學系（東海大學工設系）](${DEPT_URL}): 系所官方網站`,
    `- [Instagram @thuid.35](${IG_URL}): 東海工設第35屆官方 IG`,
    `- [thuid.net](${SITE_URL}/): 本站首頁`,
    `- [Sitemap](${SITE_URL}/sitemap.xml): 網站地圖`,
    "",
    "## Optional",
    "",
    `- [完整版說明](${SITE_URL}/llms-full.txt): 所有活動的完整欄位與常見問題`,
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400",
    },
  });
}

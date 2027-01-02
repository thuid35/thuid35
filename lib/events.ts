import type React from "react";

export type EventItem = {
  id: string;
  index: number;
  color: string;
  hex: string;
  on: string;
  onHex: string;
  url: string;
  host: string;
  archivePath: string;
  type: string;
  typeZh: string;
  title: string;
  subtitle: string;
  sitelinkTitle: string;
  sitelinkDescription: string;
  slogan: string;
  summary: string;
  dateText: string;
  dateISO: string;
  endISO: string;
  venue: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  imageIsSvg?: boolean;
  keywords: string[];
};

export const events: EventItem[] = [
  {
    id: "2023",
    index: 1,
    color: "var(--y2023)",
    hex: "#4F4FD9",
    on: "var(--y2023-on)",
    onHex: "#FFFFFF",
    url: "https://2023ex.thuid.net",
    host: "2023ex.thuid.net",
    archivePath: "/events/2023",
    type: "final-exhibition",
    typeZh: "大一期末展",
    title: "你說的今天，是昨天還是明天？",
    subtitle: "Today, Yesterday, Tomorrow",
    sitelinkTitle: "2023 大一期末展《你說的今天，是昨天還是明天？》",
    sitelinkDescription:
      "東海大學工設系第35屆 2023 大一期末展《你說的今天，是昨天還是明天？》（Today, Yesterday, Tomorrow）：2024.01.06–01.12 於系館 ID101 展出，附官網入口。",
    slogan: "#工設就是沒日沒夜 —— 既然搞不清楚現在到底是哪天，那就今天昨天明天都來看。",
    summary:
      "東海大學工業設計學系（東海大學工設系）第35屆大一期末展《你說的今天，是昨天還是明天？》（Today, Yesterday, Tomorrow），於 2024 年 1 月 6 日至 1 月 12 日在東海大學工業設計系館 ID101 展出，記錄工設系新生沒日沒夜投入基礎設計與實作的第一場展覽。",
    dateText: "2024.01.06 (六) → 01.12 (五)",
    dateISO: "2024-01-06",
    endISO: "2024-01-12",
    venue: "東海大學工業設計系館 ID101",
    image: "/images/events/2023.webp",
    imageWidth: 960,
    imageHeight: 540,
    keywords: [
      "東海大學",
      "東海大學工設系",
      "東海大學工業設計學系",
      "THUiD 35",
      "大一期末展",
      "你說的今天，是昨天還是明天？",
      "Today, Yesterday, Tomorrow",
      "2023ex.thuid.net",
    ],
  },
  {
    id: "2024",
    index: 2,
    color: "var(--y2024)",
    hex: "#B0505B",
    on: "var(--y2024-on)",
    onHex: "#FFFFFF",
    url: "https://2024ex.thuid.net",
    host: "2024ex.thuid.net",
    archivePath: "/events/2024",
    type: "final-exhibition",
    typeZh: "期末展",
    title: "綺想",
    subtitle: "fantasy",
    sitelinkTitle: "2024 期末展《綺想 fantasy》",
    sitelinkDescription:
      "東海大學工設系第35屆 2024 期末展《綺想 fantasy》：2025.01.02–01.09 於東海大學工業設計系館展出，呈現對未來的瘋狂想像。",
    slogan: "這是對於未來，我們的瘋狂想法。",
    summary:
      "東海大學工業設計學系（東海大學工設系）第35屆期末展《綺想 fantasy》，於 2025 年 1 月 2 日至 1 月 9 日在東海大學工業設計系館展出，以「這是對於未來，我們的瘋狂想法。」為主題，展現工設系學生對未來產品與生活型態的想像與實驗。",
    dateText: "2025.01.02 (四) → 01.09 (四)",
    dateISO: "2025-01-02",
    endISO: "2025-01-09",
    venue: "東海大學工業設計系館",
    image: "/images/events/2024.webp",
    imageWidth: 800,
    imageHeight: 800,
    keywords: [
      "東海大學",
      "東海大學工設系",
      "東海大學工業設計學系",
      "THUiD 35",
      "期末展",
      "綺想",
      "fantasy",
      "2024ex.thuid.net",
    ],
  },
  {
    id: "2025",
    index: 3,
    color: "var(--y2025)",
    hex: "#6B7A2E",
    on: "var(--y2025-on)",
    onHex: "#FFFFFF",
    url: "https://2025ex.thuid.net",
    host: "2025ex.thuid.net",
    archivePath: "/events/2025",
    type: "midterm-exhibition",
    typeZh: "期中展",
    title: "大厝特厝",
    subtitle: "Home, Redefined",
    sitelinkTitle: "2025 期中展《大厝特厝 Home, Redefined》",
    sitelinkDescription:
      "東海大學工設系第35屆 2025 期中展《大厝特厝 Home, Redefined》：2025.05.17–05.23 於工設館 102 教室展出，重新定義家與生活。",
    slogan: "用設計改變家的定義，用未來重新詮釋生活。",
    summary:
      "東海大學工業設計學系（東海大學工設系）第35屆期中展《大厝特厝 Home, Redefined》，於 2025 年 5 月 17 日至 5 月 23 日在東海大學工設館 102 教室舉辦，透過工業設計視角重新思考居住空間與家的定義，詮釋未來生活樣貌。",
    dateText: "2025.05.17 (六) → 05.23 (五)",
    dateISO: "2025-05-17",
    endISO: "2025-05-23",
    venue: "東海大學工設館 102 教室",
    image: "/images/events/2025.svg",
    imageWidth: 800,
    imageHeight: 600,
    imageIsSvg: true,
    keywords: [
      "東海大學",
      "東海大學工設系",
      "東海大學工業設計學系",
      "THUiD 35",
      "期中展",
      "大厝特厝",
      "Home, Redefined",
      "2025ex.thuid.net",
    ],
  },
  {
    id: "2026",
    index: 4,
    color: "var(--y2026)",
    hex: "#E08A1E",
    on: "var(--y2026-on)",
    onHex: "#111111",
    url: "https://idweek.thuid.net",
    host: "idweek.thuid.net",
    archivePath: "/events/2026",
    type: "id-week",
    typeZh: "東海工設週",
    title: "孵化 INKUBATION",
    subtitle: "IDWeek - INKUBATION",
    sitelinkTitle: "2026 東海工設週《孵化 INKUBATION》",
    sitelinkDescription:
      "東海大學工設系第35屆 2026 東海工設週《孵化 INKUBATION》（IDWeek - INKUBATION）：2025.12.23–12.29 於 ID105 展出，涵蓋工業設計、互動藝術與 3D 列印。",
    slogan: "孕育・校驗・重生 —— 工業設計、展場規劃、互動藝術、產品設計、3D 列印。",
    summary:
      "東海大學工業設計學系（東海大學工設系）第35屆東海工設週《孵化 INKUBATION》（IDWeek - INKUBATION），於 2025 年 12 月 23 日至 12 月 29 日在東海大學工業設計系館 ID105 登場，集結工業設計、展場規劃、互動藝術、產品設計與 3D 列印等多元創作能量。",
    dateText: "2025.12.23 (二) → 12.29 (一)",
    dateISO: "2025-12-23",
    endISO: "2025-12-29",
    venue: "東海大學工業設計系館 ID105",
    image: "/images/events/2026.webp",
    imageWidth: 800,
    imageHeight: 1121,
    keywords: [
      "東海大學",
      "東海大學工設系",
      "東海大學工業設計學系",
      "THUiD 35",
      "東海工設週",
      "IDWeek - INKUBATION",
      "IDWeek",
      "孵化",
      "INKUBATION",
      "idweek.thuid.net",
    ],
  },
];

export function getEventById(id: string): EventItem | undefined {
  return events.find((ev) => ev.id === id);
}

export const colorStyle = (ev: EventItem) =>
  ({ "--c": ev.color, "--on": ev.on }) as React.CSSProperties;

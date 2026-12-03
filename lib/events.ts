export type EventItem = {
  id: string;
  index: number;
  color: string;
  on: string;
  url: string;
  host: string;
  type: string;
  typeZh: string;
  title: string;
  subtitle: string;
  slogan: string;
  dateText: string;
  dateISO: string;
  endISO: string;
  venue: string;
  image: string;
};

export const events: EventItem[] = [
  {
    id: "2023", index: 1, color: "var(--y2023)", on: "var(--y2023-on)",
    url: "https://2023ex.thuid.net", host: "2023ex.thuid.net",
    type: "final-exhibition", typeZh: "大一期末展",
    title: "你說的今天，是昨天還是明天？",
    subtitle: "Today, Yesterday, Tomorrow",
    slogan: "#工設就是沒日沒夜 —— 既然搞不清楚現在到底是哪天，那就今天昨天明天都來看。",
    dateText: "2024.01.06 (六) → 01.12 (五)", dateISO: "2024-01-06", endISO: "2024-01-12",
    venue: "東海大學工業設計系館 ID101",
    image: "https://2023ex.thuid.net/assets/mid_logo.png",
  },
  {
    id: "2024", index: 2, color: "var(--y2024)", on: "var(--y2024-on)",
    url: "https://2024ex.thuid.net", host: "2024ex.thuid.net",
    type: "final-exhibition", typeZh: "期末展",
    title: "綺想",
    subtitle: "Whimsy",
    slogan: "這是對於未來，我們的瘋狂想法。",
    dateText: "2025.01.02 (四) → 01.09 (四)", dateISO: "2025-01-02", endISO: "2025-01-09",
    venue: "東海大學工業設計系館",
    image: "https://2024ex.thuid.net/assets/img/heart_fixed.png",
  },
  {
    id: "2025", index: 3, color: "var(--y2025)", on: "var(--y2025-on)",
    url: "https://2025ex.thuid.net", host: "2025ex.thuid.net",
    type: "midterm-exhibition", typeZh: "期中展",
    title: "大厝特厝",
    subtitle: "Home, Redefined",
    slogan: "用設計改變家的定義，用未來重新詮釋生活。",
    dateText: "2025.05.17 (六) → 05.23", dateISO: "2025-05-17", endISO: "2025-05-23",
    venue: "東海大學工設館 102 教室",
    image: "https://2025ex.thuid.net/logo/big_logo.svg",
  },
  {
    id: "2026", index: 4, color: "var(--y2026)", on: "var(--y2026-on)",
    url: "https://idweek.thuid.net", host: "idweek.thuid.net",
    type: "id-week", typeZh: "東海工設週",
    title: "孵化 INKUBATION",
    subtitle: "THU IDWEEK",
    slogan: "孕育・校驗・重生 —— 工業設計、展場規劃、互動藝術、產品設計、3D 列印。",
    dateText: "2025.12.23 (二) → 12.29 (一)", dateISO: "2025-12-23", endISO: "2025-12-29",
    venue: "東海大學工業設計系館 ID105",
    image: "https://idweek.thuid.net/images_background/main_background.png",
  },
];

export const colorStyle = (ev: EventItem) =>
  ({ "--c": ev.color, "--on": ev.on }) as React.CSSProperties;

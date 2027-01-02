export const SITE_URL = "https://thuid.net";
export const SITE_NAME = "東海大學工設系第35屆";
export const SITE_TITLE = "東海大學工設系第35屆｜東海大學工業設計學系 THUiD 35";
export const SITE_DESCRIPTION =
  "東海大學工設系第35屆（東海大學工業設計學系 THUiD 35）2023–2026 展覽回顧：大一期末展、綺想、大厝特厝與東海工設週 IDWeek。";

export const SITE_KEYWORDS = [
  "展覽回顧",
  "活動回顧",
  "THUiD 35",
  "東海工設週 IDWeek",
  "東海大學工設系",
  "東海大學",
  "東海大學工業設計學系",
  "東海工設",
  "東海工設系",
  "東海大學工設系第35屆",
  "東海大學工業設計學系第35屆",
  "東海工設35屆",
  "東海工設35",
  "THUiD",
  "THUiD35",
  "Tunghai University Industrial Design",
  "東海大學設計展",
  "東海工設展覽",
  "東海大學工設系期末展",
  "東海大學工設系期中展",
  "東海工設週",
  "IDWeek - INKUBATION",
  "IDWeek",
  "你說的今天，是昨天還是明天？",
  "Today, Yesterday, Tomorrow",
  "綺想",
  "fantasy",
  "大厝特厝",
  "Home, Redefined",
  "孵化 INKUBATION",
  "工業設計",
  "台中設計展",
];

export const SITE_PUBLISHED_ISO = "2025-12-23";
export const SITE_LAST_MODIFIED_ISO = "2026-12-25";

export const OG_IMAGE_URL = `${SITE_URL}/opengraph-image`;
export const LOGO_IMAGE_URL = `${SITE_URL}/apple-touch-icon.png`;
export const IG_URL = "https://www.instagram.com/thuid.35/";
export const DEPT_URL = "https://id.thu.edu.tw/";
export const DEPT_EMAIL = "id@thu.edu.tw";
export const DEPT_PHONE = "+886-4-2359-0492";
export const DEPT_PHONE_DISPLAY = "(04) 2359-0492";
export const UNIVERSITY_URL = "https://www.thu.edu.tw/";
export const UNIVERSITY_WIKI_URL = "https://zh.wikipedia.org/wiki/%E6%9D%B1%E6%B5%B7%E5%A4%A7%E5%AD%B8";

export const VENUE_NAME = "東海大學工業設計系館";
export const VENUE_STREET = "台灣大道四段1727號 東海大學工業設計系館";
export const VENUE_LOCALITY = "西屯區";
export const VENUE_REGION = "臺中市";
export const VENUE_POSTAL_CODE = "407224";
export const VENUE_COUNTRY = "TW";
export const VENUE_ADDRESS = VENUE_STREET;
export const VENUE_FULL_ADDRESS = `${VENUE_POSTAL_CODE} ${VENUE_REGION}${VENUE_LOCALITY}${VENUE_STREET}`;

export const AI_CONTENT_SIGNAL = "search=yes, ai-input=yes, ai-train=yes";
export const AI_LINK_HEADER = `<${SITE_URL}/llms.txt>; rel="describedby"; type="text/plain", <${SITE_URL}/sitemap.xml>; rel="sitemap"; type="application/xml"`;

export type FaqItem = {
  question: string;
  answer: string;
};

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "東海大學工設系第35屆（THUiD 35）是什麼？",
    answer:
      "THUiD 35 是東海大學工業設計學系（東海大學工設系）第35屆的官方活動回顧網站，完整彙整本屆學生在 2023 至 2026 學年度期間策劃與展出的四場代表性設計展覽與子網站入口。",
  },
  {
    question: "東海大學工業設計學系第35屆舉辦過哪些展覽？",
    answer:
      "共有四場展覽：2023 學年大一期末展《你說的今天，是昨天還是明天？》（Today, Yesterday, Tomorrow）、2024 學年期末展《綺想 fantasy》、2025 學年期中展《大厝特厝 Home, Redefined》，以及 2025–2026 東海工設週《孵化 INKUBATION》（IDWeek - INKUBATION）。",
  },
  {
    question: "東海大學工設系的展覽都在哪裡舉辦？需要門票嗎？",
    answer:
      "四場展覽皆於臺中市西屯區台灣大道四段1727號「東海大學工業設計系館」（包含 ID101、102 教室、ID105 等系館空間）舉辦，全面免費開放參觀。",
  },
  {
    question: "如何前往東海大學工設系官網與 THUiD 35 各展覽官方網站？",
    answer:
      "您可以透過本頁的回顧面板、網站索引或各展覽檔案頁直接前往 2023ex.thuid.net、2024ex.thuid.net、2025ex.thuid.net 與 idweek.thuid.net，也可造訪東海大學工業設計學系官網（id.thu.edu.tw）或追蹤官方 Instagram（@thuid.35）。",
  },
];

export const CRAWLERS = [
  "Googlebot",
  "Googlebot-Image",
  "Bingbot",
  "DuckDuckBot",
  "YandexBot",
  "Baiduspider",
  "Google-Extended",
  "Google-CloudVertexBot",
  "Gemini-Deep-Research",
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-User",
  "Claude-SearchBot",
  "anthropic-ai",
  "PerplexityBot",
  "Perplexity-User",
  "CCBot",
  "Applebot",
  "Applebot-Extended",
  "Amazonbot",
  "meta-externalagent",
  "Meta-ExternalFetcher",
  "FacebookBot",
  "DuckAssistBot",
  "cohere-ai",
  "cohere-training-data-crawler",
  "MistralAI-User",
  "YouBot",
  "Bytespider",
  "AI2Bot",
  "Diffbot",
  "Timpibot",
  "Webzio-Extended",
  "Manus-User",
  "Devin",
  "facebookexternalhit",
  "Twitterbot",
  "LinkedInBot",
  "Linespider",
];

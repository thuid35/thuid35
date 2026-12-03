import type { Metadata, Viewport } from "next";
import { events } from "@/lib/events";
import "./globals.css";

const title = "THUiD 35 — 2023→2026 回顧";
const description =
  "東海大學工業設計學系第35屆，2023–2026 四年活動回顧：大一期末展、綺想、大厝特厝、東海工設週 IDWEEK。";

export const metadata: Metadata = {
  metadataBase: new URL("https://thuid.net"),
  title,
  description,
  alternates: { canonical: "https://thuid.net/" },
  openGraph: {
    title,
    description,
    url: "https://thuid.net/",
    type: "website",
    locale: "zh_TW",
  },
};

export const viewport: Viewport = {
  themeColor: "#EEEDE8",
  colorScheme: "light dark",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: "THUiD 35",
      url: "https://thuid.net/",
      description: "東海大學工業設計學系第35屆",
    },
    ...events.map((ev) => ({
      "@type": "ExhibitionEvent",
      name: ev.title,
      startDate: ev.dateISO,
      location: { "@type": "Place", name: ev.venue, address: "臺中市, 東海大學" },
      url: ev.url,
    })),
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-Hant-TW" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;600&family=Mona+Sans:wght@200..900&family=Noto+Sans+TC:wght@300;400;500;700&display=swap"
          rel="stylesheet"
        />
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js');" }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}

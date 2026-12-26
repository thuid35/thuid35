import type { MetadataRoute } from "next";
import { SITE_DESCRIPTION } from "@/lib/seo";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "東海大學工設系第35屆 — THUiD 35 活動回顧",
    short_name: "東海工設35屆",
    description: SITE_DESCRIPTION,
    start_url: "/",
    display: "browser",
    background_color: "#EEEDE8",
    theme_color: "#EEEDE8",
    lang: "zh-Hant-TW",
    categories: ["design", "education"],
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/favicon.ico", sizes: "48x48", type: "image/x-icon" },
      { src: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}

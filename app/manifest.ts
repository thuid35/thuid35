import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "THUiD 35 — 東海工設第35屆活動回顧",
    short_name: "THUiD 35",
    start_url: "/",
    display: "browser",
    background_color: "#EEEDE8",
    theme_color: "#EEEDE8",
    lang: "zh-Hant-TW",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}

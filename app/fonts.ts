import { JetBrains_Mono, Mona_Sans } from "next/font/google";

// Latin fonts: self-hosted at build time by next/font (no request to Google,
// no render-blocking CSS, size-adjusted fallbacks to avoid layout shift).
// Chinese uses the system CJK font stack defined in globals.css (no web font).
export const monaSans = Mona_Sans({
  subsets: ["latin"],
  weight: "variable",
  display: "swap",
  variable: "--font-mona",
});

export const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "600"],
  display: "swap",
  variable: "--font-jetbrains",
});

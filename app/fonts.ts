import { Instrument_Serif, JetBrains_Mono, Mona_Sans, Noto_Serif_TC } from "next/font/google";

// Latin display/UI fonts: self-hosted at build time by next/font.
export const monaSans = Mona_Sans({
  subsets: ["latin"],
  weight: "variable",
  display: "swap",
  variable: "--font-mona",
});

export const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-serif-latin",
});

// Traditional Chinese editorial display serif for headings & exhibition titles.
// preload: false avoids preloading dozens of unused CJK unicode-range slices;
// browsers fetch only the exact slices matching characters on screen.
export const notoSerifTC = Noto_Serif_TC({
  subsets: ["latin"],
  weight: ["500", "700"],
  display: "swap",
  preload: false,
  variable: "--font-serif-tc",
});

export const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-jetbrains",
});

import { ImageResponse } from "next/og";

export const alt = "THUiD 35 — 東海大學工設系（東海大學工業設計學系）第35屆 2023–2026 展覽回顧";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const years = [
  { y: "2023", bg: "#4F4FD9", fg: "#FFFFFF" },
  { y: "2024", bg: "#B0505B", fg: "#FFFFFF" },
  { y: "2025", bg: "#6B7A2E", fg: "#FFFFFF" },
  { y: "2026", bg: "#E08A1E", fg: "#111111" },
];

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%", height: "100%", display: "flex", flexDirection: "column",
          justifyContent: "space-between", background: "#EEEDE8", color: "#111111",
          padding: 64, fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, letterSpacing: 2 }}>2023 → 2026 / thuid.net</div>
        <div style={{ display: "flex", alignItems: "flex-end", fontWeight: 800, fontSize: 220, lineHeight: 1 }}>
          <span>THUiD</span>
          <div style={{ display: "flex", flexDirection: "column", margin: "0 24px 36px" }}>
            <div style={{ width: 44, height: 44, background: "#D4FF3A" }} />
            <div style={{ width: 44, height: 44, background: "#4F4FD9", marginTop: 12 }} />
          </div>
          <span>35</span>
        </div>
        <div style={{ display: "flex" }}>
          {years.map((c) => (
            <div
              key={c.y}
              style={{
                display: "flex", flex: 1, height: 72, background: c.bg, color: c.fg,
                alignItems: "center", paddingLeft: 24, fontSize: 30,
              }}
            >
              {c.y}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size },
  );
}

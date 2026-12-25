import { ImageResponse } from "next/og";

export const alt = "THUiD 35 — 東海大學工設系（東海大學工業設計學系）第35屆 2023–2026 展覽回顧";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const years = [
  { y: "2023", label: "Final", bg: "#4F4FD9", fg: "#FFFFFF" },
  { y: "2024", label: "Whimsy", bg: "#B0505B", fg: "#FFFFFF" },
  { y: "2025", label: "Home", bg: "#6B7A2E", fg: "#FFFFFF" },
  { y: "2026", label: "IDWEEK", bg: "#D97A0E", fg: "#0A0D14" },
];

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#F4F4F1",
          color: "#0A0D14",
          padding: 56,
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid rgba(10,13,20,0.16)",
            paddingBottom: 20,
            fontSize: 22,
            letterSpacing: 1.5,
            color: "#545963",
          }}
        >
          <span>TUNGHAI UNIVERSITY INDUSTRIAL DESIGN · 35TH</span>
          <span>2023 → 2026 / thuid.net</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 24 }}>
            <span style={{ fontSize: 184, fontWeight: 800, letterSpacing: -8, lineHeight: 0.9 }}>THUiD</span>
            <span style={{ fontSize: 184, fontWeight: 400, fontStyle: "italic", lineHeight: 0.9, color: "#004AC3" }}>35</span>
          </div>
          <div style={{ display: "flex", fontSize: 28, color: "#545963", marginTop: 8 }}>
            Four Years · Four Exhibitions · One Class
          </div>
        </div>

        <div style={{ display: "flex", gap: 12 }}>
          {years.map((c) => (
            <div
              key={c.y}
              style={{
                display: "flex",
                flex: 1,
                height: 76,
                background: c.bg,
                color: c.fg,
                borderRadius: 12,
                alignItems: "center",
                justifyContent: "space-between",
                padding: "0 20px",
                fontSize: 24,
                fontWeight: 700,
              }}
            >
              <span>{c.y}</span>
              <span style={{ fontSize: 18, fontWeight: 400, opacity: 0.85 }}>{c.label}</span>
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size },
  );
}

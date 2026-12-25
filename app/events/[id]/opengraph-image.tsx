import { ImageResponse } from "next/og";
import { events, getEventById } from "@/lib/events";

export const alt = "THUiD 35 — 東海大學工設系（東海大學工業設計學系）第35屆展覽檔案";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return events.map((ev) => ({ id: ev.id }));
}

export default async function Image({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const ev = getEventById(id) ?? events[0];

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
          fontFamily: "sans-serif",
          padding: 56,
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
            letterSpacing: 1,
            color: "#545963",
          }}
        >
          <span>THUiD 35 · ARCHIVE {String(ev.index).padStart(2, "0")} / 04</span>
          <span>thuid.net/events/{ev.id}</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div style={{ display: "flex", fontSize: 156, fontWeight: 800, letterSpacing: -6, lineHeight: 0.92, color: ev.hex }}>
            {ev.id}
          </div>
          <div style={{ display: "flex", fontSize: 54, fontWeight: 600, lineHeight: 1.1 }}>
            {ev.subtitle}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "20px 28px",
            borderRadius: 16,
            background: ev.hex,
            color: ev.onHex,
            fontSize: 26,
            fontWeight: 600,
          }}
        >
          <span>{ev.host}</span>
          <span>{ev.dateISO} → {ev.endISO}</span>
        </div>
      </div>
    ),
    { ...size },
  );
}

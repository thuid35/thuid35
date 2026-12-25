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
          background: "#EEEDE8",
          color: "#111111",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ width: "100%", height: 24, background: ev.hex, display: "flex" }} />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            flex: 1,
            padding: "48px 64px 56px",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, letterSpacing: 1 }}>
            <span>THUiD 35 / {ev.type}</span>
            <span>thuid.net/events/{ev.id}</span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={{ display: "flex", fontSize: 168, fontWeight: 800, lineHeight: 0.95, color: ev.hex }}>
              {ev.id}
            </div>
            <div style={{ display: "flex", fontSize: 52, fontWeight: 700, lineHeight: 1.1 }}>
              {ev.subtitle}
            </div>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "20px 28px",
              background: ev.hex,
              color: ev.onHex,
              fontSize: 28,
              fontWeight: 600,
            }}
          >
            <span>{ev.host}</span>
            <span>{ev.dateISO} → {ev.endISO}</span>
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}

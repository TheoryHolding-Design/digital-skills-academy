import { ImageResponse } from "next/og";
import { BRAND } from "@/lib/content";

export const runtime = "edge";
export const alt = `${BRAND.name} — ${BRAND.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const BG = "#f7f6f2";
const INK = "#1a1f2e";
const MUTED = "#5c6370";
const ACCENT = "#003576";

export default function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: BG,
          color: INK,
          fontFamily: "system-ui, -apple-system, Segoe UI, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            fontSize: 26,
            fontWeight: 600,
          }}
        >
          <div
            style={{
              width: 44,
              height: 44,
              background: ACCENT,
              color: "#ffffff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 700,
              fontSize: 22,
            }}
          >
            Z
          </div>
          <div>{BRAND.name}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              width: 72,
              height: 4,
              background: ACCENT,
            }}
          />
          <div
            style={{
              fontSize: 56,
              fontWeight: 600,
              lineHeight: 1.08,
              letterSpacing: -1.5,
              maxWidth: 980,
            }}
          >
            {BRAND.tagline}
          </div>
          <div style={{ fontSize: 24, color: MUTED, maxWidth: 820 }}>
            10 professioni digitali · Affiancamento · {BRAND.city}
          </div>
        </div>
      </div>
    ),
    size,
  );
}

import { ImageResponse } from "next/og";

export const alt = "9tivity: growth plans for businesses";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 90, background: "#0a0a0a", color: "#ffffff" }}>
        <div style={{ fontSize: 40, color: "#6abf2e" }}>9TIVITY</div>
        <div style={{ fontSize: 88, marginTop: 30 }}>Get found. Get enquiries. Grow.</div>
      </div>
    ),
    size,
  );
}

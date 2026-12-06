import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

export const alt = "9tivity: growth plans for businesses";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  // The real 9tivity wordmark (trimmed copy of public/9tivity_wordmark_white.png).
  const logo = await readFile(path.join(process.cwd(), "public/brand/9tivity-wordmark-white.png"));
  const src = `data:image/png;base64,${logo.toString("base64")}`;
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 90, background: "#0a0a0a", color: "#ffffff" }}>
        {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse renders plain img only */}
        <img src={src} width={420} height={72} alt="" />
        <div style={{ fontSize: 88, marginTop: 44, fontWeight: 700 }}>Get found. Get enquiries.</div>
        <div style={{ fontSize: 88, fontWeight: 700, color: "#6abf2e" }}>Grow.</div>
      </div>
    ),
    size,
  );
}

import { ImageResponse } from "next/og";

export const alt = "Cultre Boat, a creative studio in Delhi";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#f6f1e9",
          padding: 80,
          color: "#1a1f24",
        }}
      >
        <div style={{ fontSize: 40, fontWeight: 700, color: "#2a4862" }}>Cultre Boat</div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 84, lineHeight: 1.05 }}>
          <div>Everybody loves a good story.</div>
          <div style={{ color: "#c4552a" }}>We build them.</div>
        </div>
        <div style={{ fontSize: 28, color: "#56616b" }}>Brand strategy, design, PR and social · Delhi</div>
      </div>
    ),
    size
  );
}
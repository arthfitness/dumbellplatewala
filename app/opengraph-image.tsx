import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Arth Fitness — Fitness Equipment Manufacturer in India";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#12141c",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            width: 64,
            height: 8,
            background: "#f2632c",
            borderRadius: 4,
            marginBottom: 32,
          }}
        />
        <div style={{ display: "flex", fontSize: 26, letterSpacing: 4, color: "#f2632c", textTransform: "uppercase", fontWeight: 700 }}>
          Arth Fitness
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 64,
            fontWeight: 800,
            lineHeight: 1.1,
            marginTop: 20,
            maxWidth: 900,
            textTransform: "uppercase",
          }}
        >
          Fitness Equipment Manufacturer in India
        </div>
        <div style={{ display: "flex", fontSize: 28, color: "#c8c9d1", marginTop: 28 }}>
          Manufacturing since 1984 · Delhi, India
        </div>
      </div>
    ),
    { ...size },
  );
}

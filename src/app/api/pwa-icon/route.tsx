import { ImageResponse } from "next/og";
import { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const rawSize = Number(searchParams.get("size") || 512);
  const size = rawSize === 192 ? 192 : 512;
  const radius = Math.round(size * 0.18);
  const fontSize = Math.round(size * 0.42);
  const barHeight = Math.round(size * 0.08);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(145deg, #0c4a6e 0%, #082f49 100%)",
          borderRadius: `${radius}px`,
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: `${barHeight}px`,
            background: "#dc2626",
            display: "flex",
          }}
        />
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            fontWeight: 800,
            fontSize: `${fontSize}px`,
            letterSpacing: "-0.04em",
            fontFamily: "sans-serif",
          }}
        >
          <span style={{ color: "#ffffff" }}>P</span>
          <span style={{ color: "#ef4444" }}>C</span>
        </div>
        <div
          style={{
            marginTop: `${Math.round(size * 0.03)}px`,
            width: `${Math.round(size * 0.45)}px`,
            height: `${Math.round(size * 0.035)}px`,
            borderRadius: "999px",
            background: "#10b981",
            display: "flex",
          }}
        />
      </div>
    ),
    {
      width: size,
      height: size,
    }
  );
}
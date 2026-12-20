import { ImageResponse } from "next/og";

export const alt = "Talha Khalil — Frontend Developer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px 96px",
          backgroundColor: "#030303",
          color: "#f8fafc",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "6px",
            backgroundColor: "#3b82f6",
          }}
        />
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            marginBottom: "28px",
          }}
        >
          <div
            style={{
              width: "12px",
              height: "12px",
              borderRadius: "9999px",
              backgroundColor: "#3b82f6",
            }}
          />
          <span
            style={{
              fontSize: "24px",
              color: "#3b82f6",
              fontWeight: 600,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            Portfolio
          </span>
        </div>
        <div
          style={{
            fontSize: "76px",
            fontWeight: 800,
            letterSpacing: "-0.03em",
            lineHeight: 1.1,
            marginBottom: "20px",
            color: "#f8fafc",
          }}
        >
          Talha Khalil
        </div>
        <div
          style={{
            fontSize: "38px",
            fontWeight: 500,
            color: "#94a3b8",
          }}
        >
          Frontend Developer
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}

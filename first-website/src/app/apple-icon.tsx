import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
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
          background: "#101b14",
          color: "#eee2c9",
          fontFamily: "Georgia, serif",
          border: "7px solid #26372a",
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            width: 91,
            height: 91,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            border: "2px solid #d9c9a8",
            fontSize: 75,
            lineHeight: 1,
          }}
        >
          N
        </div>
        <div style={{ display: "flex", marginTop: 7, fontSize: 23, letterSpacing: 4 }}>
          NOVA
        </div>
        <div style={{ display: "flex", marginTop: 0, fontSize: 7, letterSpacing: 4 }}>
          ESTATES
        </div>
      </div>
    ),
    { ...size }
  );
}

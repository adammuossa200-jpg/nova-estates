import { ImageResponse } from "next/og";

export const size = { width: 512, height: 512 };
export const contentType = "image/png";

export default function Icon() {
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
          border: "18px solid #26372a",
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            width: 238,
            height: 238,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            border: "5px solid #d9c9a8",
            fontSize: 190,
            lineHeight: 1,
            fontWeight: 400,
          }}
        >
          N
        </div>
        <div style={{ display: "flex", marginTop: 22, fontSize: 62, letterSpacing: 13 }}>
          NOVA
        </div>
        <div style={{ display: "flex", marginTop: 2, fontSize: 20, letterSpacing: 12 }}>
          ESTATES
        </div>
      </div>
    ),
    { ...size }
  );
}

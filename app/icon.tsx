import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 22,
          background: "#0a0a0a",
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#ffffff",
          fontFamily: "sans-serif",
          fontWeight: 800,
          borderRadius: "6px",
          border: "1px solid rgba(255, 255, 255, 0.15)",
        }}
      >
        V
      </div>
    ),
    {
      ...size,
    }
  );
}

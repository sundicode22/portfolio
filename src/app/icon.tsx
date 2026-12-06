import { ImageResponse } from "next/og"

export const size = {
  width: 64,
  height: 64,
}
export const contentType = "image/png"

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "9999px",
          background: "linear-gradient(135deg, #6495ed 0%, #4b7ee6 100%)",
          color: "#ffffff",
          fontSize: "26px",
          fontWeight: 700,
          fontFamily: "sans-serif",
          letterSpacing: "-0.04em",
        }}
      >
        EC
      </div>
    ),
    { ...size }
  )
}

import { ImageResponse } from "next/og"

export const alt =
  "Ekema Charles Sundi — Senior Full-Stack Mobile & Web Developer"
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = "image/png"

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0c111d",
          backgroundImage:
            "radial-gradient(circle at 85% 15%, rgba(100, 149, 237, 0.32), transparent 45%), radial-gradient(circle at 15% 85%, rgba(100, 149, 237, 0.18), transparent 45%)",
          padding: "64px",
          color: "#f8fafc",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            style={{
              width: "54px",
              height: "54px",
              borderRadius: "9999px",
              backgroundColor: "#6495ed",
              color: "#ffffff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "20px",
              fontWeight: 700,
            }}
          >
            EC
          </div>
          <div
            style={{
              fontSize: "24px",
              fontWeight: 600,
              color: "#cbd5e1",
            }}
          >
            sundicode
          </div>
          <div
            style={{
              marginLeft: "auto",
              padding: "8px 18px",
              borderRadius: "9999px",
              border: "1px solid rgba(100, 149, 237, 0.45)",
              backgroundColor: "rgba(100, 149, 237, 0.14)",
              color: "#9ec1ff",
              fontSize: "18px",
              fontWeight: 500,
            }}
          >
            Open to Remote Full-Time &amp; Contract
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "64px",
              fontWeight: 700,
              letterSpacing: "-0.03em",
              lineHeight: 1.08,
            }}
          >
            Ekema Charles Sundi
          </div>
          <div
            style={{
              fontSize: "32px",
              fontWeight: 500,
              color: "#6495ed",
            }}
          >
            Senior Full-Stack Mobile &amp; Web Developer
          </div>
          <div
            style={{
              fontSize: "22px",
              color: "#94a3b8",
              maxWidth: "900px",
              lineHeight: 1.45,
            }}
          >
            Fintech, Mobile Money (MTN MoMo &amp; Orange Money), Logistics,
            POS, E-Commerce &amp; Hiring Platforms — Next.js, NestJS, React
            Native, Go &amp; Supabase.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(148, 163, 184, 0.2)",
            paddingTop: "24px",
            fontSize: "20px",
            color: "#94a3b8",
          }}
        >
          <span>Douala, Cameroon (UTC+1)</span>
          <span>17+ Shipped Products · EN / FR / ZH</span>
        </div>
      </div>
    ),
    { ...size }
  )
}

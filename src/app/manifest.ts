import type { MetadataRoute } from "next"

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Ekema Charles Sundi — Portfolio",
    short_name: "sundicode",
    description:
      "Senior Full-Stack Mobile & Web Developer building fintech, logistics, e-commerce, and hiring products.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#6495ed",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  }
}

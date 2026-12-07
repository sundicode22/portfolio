import type { MetadataRoute } from "next"

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Ekema Charles Sundi — Portfolio",
    short_name: "sundicode",
    description:
      "Senior Full-Stack Mobile & Web Developer building fintech, mobile money, logistics, e-commerce, and hiring products.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#6495ed",
    icons: [
      {
        src: "/icon.png",
        sizes: "64x64",
        type: "image/png",
      },
      {
        src: "/apple-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  }
}

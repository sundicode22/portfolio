export function getSiteUrl(): string {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.VERCEL_PROJECT_PRODUCTION_URL ||
    process.env.VERCEL_URL ||
    "https://sundicode.dev"

  if (raw.startsWith("http://") || raw.startsWith("https://")) {
    return raw.replace(/\/+$/, "")
  }
  return `https://${raw.replace(/\/+$/, "")}`
}

export const SITE_KEYWORDS = [
  "Ekema Charles Sundi",
  "Charles Sundi",
  "sundicode",
  "Senior Full-Stack Developer",
  "Full-Stack Mobile & Web Developer",
  "Software Engineer Douala Cameroon",
  "Remote Full-Stack Developer",
  "Next.js Developer",
  "React Native Developer",
  "NestJS Backend Engineer",
  "Go Backend Developer",
  "TypeScript Engineer",
  "Supabase Developer",
  "MTN MoMo API Integration",
  "Orange Money Integration",
  "Fintech Software Engineer",
  "Logistics & POS Systems",
  "Instanvi Pay",
  "Glotesta",
  "NTIGI Kassongo",
  "Suuneo",
  "Nextiaa Vote",
  "Uwa House of Style",
]

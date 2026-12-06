export function getSiteUrl(): string {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.VERCEL_PROJECT_PRODUCTION_URL ||
    "https://sundicode.dev"

  if (raw.startsWith("http://") || raw.startsWith("https://")) {
    return raw.replace(/\/+$/, "")
  }
  return `https://${raw.replace(/\/+$/, "")}`
}

export const SITE_KEYWORDS = [
  "Ekema Charles Sundi",
  "sundicode",
  "Senior Full-Stack Developer",
  "Mobile Developer Cameroon",
  "Douala Software Engineer",
  "Next.js Developer",
  "React Native Developer",
  "NestJS Backend Engineer",
  "Go Backend Developer",
  "MTN MoMo Integration",
  "Orange Money API",
  "Fintech Engineer",
  "Logistics Software",
  "Supabase Developer",
]

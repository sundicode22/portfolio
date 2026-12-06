import type { Metadata, Viewport } from "next"
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google"
import { ThemeProvider } from "@/components/theme-provider"
import { TooltipProvider } from "@/components/ui/tooltip"
import { SITE_KEYWORDS, getSiteUrl } from "@/lib/site-config"
import "./globals.css"

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
})

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
})

const siteUrl = getSiteUrl()

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#6495ed" },
    { media: "(prefers-color-scheme: dark)", color: "#0c111d" },
  ],
  width: "device-width",
  initialScale: 1,
}

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Ekema Charles Sundi — Senior Full-Stack Mobile & Web Developer",
    template: "%s | Ekema Charles Sundi",
  },
  description:
    "Portfolio of Ekema Charles Sundi (sundicode). Senior full-stack mobile and web developer with 4+ years shipping fintech, mobile money (MTN MoMo, Orange Money), logistics, POS, and hiring platforms using Next.js, NestJS, React Native, Go, and Supabase.",
  applicationName: "Ekema Charles Sundi — Portfolio",
  keywords: SITE_KEYWORDS,
  authors: [{ name: "Ekema Charles Sundi", url: "https://github.com/sundicode22" }],
  creator: "Ekema Charles Sundi",
  publisher: "Ekema Charles Sundi",
  category: "technology",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "profile",
    firstName: "Ekema Charles",
    lastName: "Sundi",
    username: "sundicode",
    locale: "en_US",
    alternateLocale: ["fr_FR"],
    url: siteUrl,
    siteName: "Ekema Charles Sundi · sundicode",
    title: "Ekema Charles Sundi — Senior Full-Stack Mobile & Web Developer",
    description:
      "Senior full-stack developer shipping fintech, mobile money, logistics, e-commerce, and hiring products with Next.js, NestJS, React Native, Go, and Supabase.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ekema Charles Sundi — Senior Full-Stack Mobile & Web Developer",
    description:
      "Fintech, logistics, e-commerce, and hiring products built with Next.js, NestJS, React Native, Go & Supabase.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${plusJakarta.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <TooltipProvider>{children}</TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}

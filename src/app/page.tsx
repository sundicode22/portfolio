import { Suspense } from "react"
import type { Metadata } from "next"
import { cacheLife, cacheTag } from "next/cache"
import { connection } from "next/server"
import { PortfolioView } from "@/components/portfolio-view"
import { readPortfolio } from "@/lib/portfolio-store"
import { getSiteUrl } from "@/lib/site-config"

export async function generateMetadata(): Promise<Metadata> {
  "use cache"
  cacheTag("portfolio")
  cacheLife("hours")

  const data = await readPortfolio()
  const siteUrl = getSiteUrl()
  const { profile, projects } = data
  const publishedCount = projects.filter((p) => p.published).length
  const title = `${profile.name} — ${profile.role}`
  const description = `${profile.summary} ${publishedCount}+ shipped web & mobile products across fintech, mobile money, logistics, e-commerce, and SaaS.`

  return {
    title: {
      absolute: title,
    },
    description,
    alternates: {
      canonical: "/",
    },
    openGraph: {
      type: "profile",
      firstName: "Ekema Charles",
      lastName: "Sundi",
      username: profile.handle,
      url: siteUrl,
      title,
      description,
      images: [
        {
          url: `${siteUrl}/opengraph-image`,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${siteUrl}/twitter-image`],
    },
  }
}

async function DynamicPortfolio() {
  await connection()
  const data = await readPortfolio()
  const siteUrl = getSiteUrl()

  const publishedProjects = data.projects.filter((p) => p.published)
  const skillsFlat = data.skillGroups.flatMap((g) => g.items)
  const currentExp = data.experiences.find((e) => e.current) ?? data.experiences[0]
  const avatarAbsoluteUrl = data.profile.avatarUrl
    ? data.profile.avatarUrl.startsWith("http")
      ? data.profile.avatarUrl
      : `${siteUrl}${data.profile.avatarUrl}`
    : undefined

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: `${data.profile.name} · ${data.profile.handle}`,
        description: data.profile.summary,
        inLanguage: ["en", "fr"],
      },
      {
        "@type": "ProfilePage",
        "@id": `${siteUrl}/#profilepage`,
        url: siteUrl,
        name: `${data.profile.name} — ${data.profile.role}`,
        dateModified: data.updatedAt,
        inLanguage: "en",
        isPartOf: { "@id": `${siteUrl}/#website` },
        mainEntity: { "@id": `${siteUrl}/#person` },
      },
      {
        "@type": "Person",
        "@id": `${siteUrl}/#person`,
        name: data.profile.name,
        alternateName: data.profile.handle,
        jobTitle: data.profile.role,
        description: data.profile.summary,
        url: siteUrl,
        image: avatarAbsoluteUrl,
        email: `mailto:${data.profile.email}`,
        telephone: data.profile.phone,
        sameAs: [
          data.profile.github,
          data.profile.linkedin,
          ...publishedProjects
            .map((p) => p.liveUrl)
            .filter((u): u is string => Boolean(u)),
        ].filter((u): u is string => Boolean(u)),
        address: {
          "@type": "PostalAddress",
          addressLocality: "Douala",
          addressCountry: "CM",
        },
        worksFor: currentExp
          ? {
              "@type": "Organization",
              name: currentExp.company,
            }
          : undefined,
        hasOccupation: {
          "@type": "Occupation",
          name: data.profile.role,
          occupationLocation: {
            "@type": "Country",
            name: "Cameroon",
          },
        },
        alumniOf: data.education.map((edu) => ({
          "@type": "EducationalOrganization",
          name: edu.institution,
        })),
        knowsLanguage: data.languages.map((l) => l.name),
        knowsAbout: skillsFlat,
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${siteUrl}/#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: siteUrl,
          },
        ],
      },
      {
        "@type": "ItemList",
        "@id": `${siteUrl}/#projects`,
        name: `Products Shipped by ${data.profile.name}`,
        numberOfItems: publishedProjects.length,
        itemListElement: publishedProjects.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "SoftwareApplication",
            name: project.title,
            description: project.description,
            applicationCategory: project.category,
            operatingSystem: project.platforms.join(", "),
            keywords: project.stack.join(", "),
            url: project.liveUrl || project.playStoreUrl || siteUrl,
            author: { "@id": `${siteUrl}/#person` },
          },
        })),
      },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <PortfolioView data={data} />
    </>
  )
}

function PortfolioShellFallback() {
  return (
    <div className="mx-auto flex min-h-screen w-full max-w-4xl flex-col gap-8 px-4 pt-14 sm:px-6 sm:pt-20">
      <div className="h-14 w-full animate-pulse rounded-full border border-border/60 bg-muted/40" />
      <div className="h-72 w-full animate-pulse rounded-3xl border border-border/60 bg-muted/30" />
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div className="h-56 animate-pulse rounded-3xl border border-border/60 bg-muted/30" />
        <div className="h-56 animate-pulse rounded-3xl border border-border/60 bg-muted/30" />
      </div>
    </div>
  )
}

export default function HomePage() {
  return (
    <Suspense fallback={<PortfolioShellFallback />}>
      <DynamicPortfolio />
    </Suspense>
  )
}

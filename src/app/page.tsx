import { Suspense } from "react"
import { connection } from "next/server"
import { PortfolioView } from "@/components/portfolio-view"
import { readPortfolio } from "@/lib/portfolio-store"
import { getSiteUrl } from "@/lib/site-config"

async function DynamicPortfolio() {
  await connection()
  const data = await readPortfolio()
  const siteUrl = getSiteUrl()

  const publishedProjects = data.projects.filter((p) => p.published)
  const skillsFlat = data.skillGroups.flatMap((g) => g.items)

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
        "@type": "Person",
        "@id": `${siteUrl}/#person`,
        name: data.profile.name,
        alternateName: data.profile.handle,
        jobTitle: data.profile.role,
        description: data.profile.summary,
        url: siteUrl,
        email: `mailto:${data.profile.email}`,
        telephone: data.profile.phone,
        sameAs: [data.profile.github].filter(Boolean),
        address: {
          "@type": "PostalAddress",
          addressLocality: "Douala",
          addressCountry: "CM",
        },
        alumniOf: data.education.map((edu) => ({
          "@type": "EducationalOrganization",
          name: edu.institution,
        })),
        knowsLanguage: data.languages.map((l) => l.name),
        knowsAbout: skillsFlat,
      },
      {
        "@type": "ItemList",
        "@id": `${siteUrl}/#projects`,
        name: "Products Shipped by Ekema Charles Sundi",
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
    <div className="mx-auto flex min-h-screen w-full max-w-4xl flex-col gap-8 px-4 pt-6 sm:px-6">
      <div className="h-14 w-full animate-pulse rounded-full border border-border/60 bg-muted/40" />
      <div className="h-64 w-full animate-pulse rounded-3xl border border-border/60 bg-muted/30" />
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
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

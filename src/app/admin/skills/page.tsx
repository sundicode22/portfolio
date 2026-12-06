import type { Metadata } from "next"
import { connection } from "next/server"
import { SkillsPageClient } from "@/components/admin/skills-page-client"
import { readPortfolio } from "@/lib/portfolio-store"

export const metadata: Metadata = {
  title: "Skills & Education · Admin Studio",
}

export default async function AdminSkillsPage() {
  await connection()
  const data = await readPortfolio()

  return (
    <SkillsPageClient
      skillGroups={data.skillGroups}
      education={data.education}
      languages={data.languages}
    />
  )
}

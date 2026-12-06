import type { Metadata } from "next"
import { connection } from "next/server"
import { ExperienceManager } from "@/components/admin/experience-manager"
import { readPortfolio } from "@/lib/portfolio-store"

export const metadata: Metadata = {
  title: "Experience · Admin Studio",
}

export default async function AdminExperiencePage() {
  await connection()
  const data = await readPortfolio()

  return <ExperienceManager initialExperiences={data.experiences} />
}

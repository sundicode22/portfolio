import type { Metadata } from "next"
import { connection } from "next/server"
import { ProjectsManager } from "@/components/admin/projects-manager"
import { isCloudinaryConfigured } from "@/lib/cloudinary"
import { readPortfolio } from "@/lib/portfolio-store"

export const metadata: Metadata = {
  title: "Projects · Admin Studio",
}

export default async function AdminProjectsPage() {
  await connection()
  const data = await readPortfolio()

  return (
    <ProjectsManager
      initialProjects={data.projects}
      cloudinaryConfigured={isCloudinaryConfigured()}
    />
  )
}

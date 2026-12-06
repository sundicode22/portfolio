import { NextResponse } from "next/server"
import { isAdminAuthenticated } from "@/lib/auth"
import { readPortfolio } from "@/lib/portfolio-store"

export async function GET() {
  const data = await readPortfolio()
  const isAdmin = await isAdminAuthenticated()

  return NextResponse.json({
    ...data,
    projects: isAdmin
      ? data.projects
      : data.projects.filter((project) => project.published),
  })
}

import { NextResponse } from "next/server"
import { requireAdmin, revalidatePortfolioViews } from "@/lib/api-helpers"
import { createProject, readPortfolio } from "@/lib/portfolio-store"
import { projectApiSchema } from "@/lib/validations"

export async function GET() {
  const data = await readPortfolio()
  return NextResponse.json({ projects: data.projects })
}

export async function POST(request: Request) {
  const unauthorized = await requireAdmin()
  if (unauthorized) return unauthorized

  try {
    const raw = await request.json()
    const parsed = projectApiSchema.safeParse(raw)
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid project data." },
        { status: 400 }
      )
    }
    const body = parsed.data

    const current = await readPortfolio()
    const nextOrder =
      typeof body.order === "number"
        ? body.order
        : current.projects.length + 1

    const { project } = await createProject({
      title: body.title,
      slug: body.slug || undefined,
      tagline: body.tagline,
      description: body.description || body.tagline,
      category: body.category,
      stack: body.stack,
      platforms: body.platforms,
      liveUrl: body.liveUrl || undefined,
      playStoreUrl: body.playStoreUrl || undefined,
      githubUrl: body.githubUrl || undefined,
      imageUrl: body.imageUrl || undefined,
      imagePublicId: body.imagePublicId || undefined,
      highlights: body.highlights ?? [],
      featured: Boolean(body.featured),
      published: body.published ?? true,
      order: nextOrder,
    })

    revalidatePortfolioViews()
    return NextResponse.json({ project }, { status: 201 })
  } catch {
    return NextResponse.json(
      { error: "Failed to create project." },
      { status: 400 }
    )
  }
}

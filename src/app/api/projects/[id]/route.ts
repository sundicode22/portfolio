import { NextResponse } from "next/server"
import { requireAdmin, revalidatePortfolioViews } from "@/lib/api-helpers"
import { deleteFromCloudinary } from "@/lib/cloudinary"
import { deleteProject, updateProject } from "@/lib/portfolio-store"
import { projectApiSchema } from "@/lib/validations"

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const unauthorized = await requireAdmin()
  if (unauthorized) return unauthorized

  const { id } = await context.params
  try {
    const raw = await request.json()
    const parsed = projectApiSchema.partial().safeParse(raw)
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid project update." },
        { status: 400 }
      )
    }
    const { project } = await updateProject(id, parsed.data)
    if (!project) {
      return NextResponse.json({ error: "Project not found." }, { status: 404 })
    }
    revalidatePortfolioViews()
    return NextResponse.json({ project })
  } catch {
    return NextResponse.json(
      { error: "Failed to update project." },
      { status: 400 }
    )
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const unauthorized = await requireAdmin()
  if (unauthorized) return unauthorized

  const { id } = await context.params
  const { deleted } = await deleteProject(id)
  if (!deleted) {
    return NextResponse.json({ error: "Project not found." }, { status: 404 })
  }

  if (deleted.imagePublicId) {
    try {
      await deleteFromCloudinary(deleted.imagePublicId)
    } catch {
      // Non-fatal: record is already removed from portfolio data
    }
  }

  revalidatePortfolioViews()
  return NextResponse.json({ deletedId: deleted.id })
}

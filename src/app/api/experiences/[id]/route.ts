import { NextResponse } from "next/server"
import { requireAdmin, revalidatePortfolioViews } from "@/lib/api-helpers"
import { deleteExperience, updateExperience } from "@/lib/portfolio-store"
import { experienceApiSchema } from "@/lib/validations"

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const unauthorized = await requireAdmin()
  if (unauthorized) return unauthorized

  const { id } = await context.params
  try {
    const raw = await request.json()
    const parsed = experienceApiSchema.partial().safeParse(raw)
    if (!parsed.success) {
      return NextResponse.json(
        {
          error:
            parsed.error.issues[0]?.message ?? "Invalid experience update.",
        },
        { status: 400 }
      )
    }
    const { experience } = await updateExperience(id, parsed.data)
    if (!experience) {
      return NextResponse.json(
        { error: "Experience entry not found." },
        { status: 404 }
      )
    }
    revalidatePortfolioViews()
    return NextResponse.json({ experience })
  } catch {
    return NextResponse.json(
      { error: "Failed to update experience entry." },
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
  const { deleted } = await deleteExperience(id)
  if (!deleted) {
    return NextResponse.json(
      { error: "Experience entry not found." },
      { status: 404 }
    )
  }
  revalidatePortfolioViews()
  return NextResponse.json({ deletedId: id })
}

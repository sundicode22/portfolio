import { NextResponse } from "next/server"
import { requireAdmin, revalidatePortfolioViews } from "@/lib/api-helpers"
import { replaceSkillGroups } from "@/lib/portfolio-store"
import { skillsApiSchema } from "@/lib/validations"

export async function PUT(request: Request) {
  const unauthorized = await requireAdmin()
  if (unauthorized) return unauthorized

  try {
    const raw = await request.json()
    const parsed = skillsApiSchema.safeParse(raw)
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid skill groups." },
        { status: 400 }
      )
    }
    const portfolio = await replaceSkillGroups(parsed.data.skillGroups)
    revalidatePortfolioViews()
    return NextResponse.json({ skillGroups: portfolio.skillGroups })
  } catch {
    return NextResponse.json(
      { error: "Failed to update skills." },
      { status: 400 }
    )
  }
}

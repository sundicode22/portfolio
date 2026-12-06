import { NextResponse } from "next/server"
import { requireAdmin, revalidatePortfolioViews } from "@/lib/api-helpers"
import { createExperience, readPortfolio } from "@/lib/portfolio-store"
import { experienceApiSchema } from "@/lib/validations"

export async function POST(request: Request) {
  const unauthorized = await requireAdmin()
  if (unauthorized) return unauthorized

  try {
    const raw = await request.json()
    const parsed = experienceApiSchema.safeParse(raw)
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid experience data." },
        { status: 400 }
      )
    }
    const body = parsed.data

    const currentData = await readPortfolio()
    const { experience } = await createExperience({
      role: body.role,
      company: body.company,
      period: body.period,
      location: body.location || undefined,
      summary: body.summary || undefined,
      highlights: body.highlights ?? [],
      current: Boolean(body.current),
      order:
        typeof body.order === "number"
          ? body.order
          : currentData.experiences.length + 1,
    })

    revalidatePortfolioViews()
    return NextResponse.json({ experience }, { status: 201 })
  } catch {
    return NextResponse.json(
      { error: "Failed to create experience entry." },
      { status: 400 }
    )
  }
}

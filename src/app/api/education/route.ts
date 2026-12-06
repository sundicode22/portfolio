import { NextResponse } from "next/server"
import { requireAdmin, revalidatePortfolioViews } from "@/lib/api-helpers"
import { replaceEducationAndLanguages } from "@/lib/portfolio-store"
import { educationApiSchema } from "@/lib/validations"

export async function PUT(request: Request) {
  const unauthorized = await requireAdmin()
  if (unauthorized) return unauthorized

  try {
    const raw = await request.json()
    const parsed = educationApiSchema.safeParse(raw)
    if (!parsed.success) {
      return NextResponse.json(
        {
          error:
            parsed.error.issues[0]?.message ??
            "Invalid education or languages data.",
        },
        { status: 400 }
      )
    }
    const portfolio = await replaceEducationAndLanguages(parsed.data)
    revalidatePortfolioViews()
    return NextResponse.json({
      education: portfolio.education,
      languages: portfolio.languages,
    })
  } catch {
    return NextResponse.json(
      { error: "Failed to update education and languages." },
      { status: 400 }
    )
  }
}

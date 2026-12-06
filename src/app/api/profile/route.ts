import { NextResponse } from "next/server"
import { requireAdmin, revalidatePortfolioViews } from "@/lib/api-helpers"
import { updateProfile } from "@/lib/portfolio-store"
import { profileFormSchema } from "@/lib/validations"

export async function PATCH(request: Request) {
  const unauthorized = await requireAdmin()
  if (unauthorized) return unauthorized

  try {
    const body = await request.json()
    const parsed = profileFormSchema.partial().safeParse(body)
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid profile data." },
        { status: 400 }
      )
    }
    const portfolio = await updateProfile(parsed.data)
    revalidatePortfolioViews()
    return NextResponse.json({ profile: portfolio.profile })
  } catch {
    return NextResponse.json(
      { error: "Failed to update profile." },
      { status: 400 }
    )
  }
}

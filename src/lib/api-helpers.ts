import { revalidatePath, revalidateTag } from "next/cache"
import { NextResponse } from "next/server"
import { isAdminAuthenticated } from "@/lib/auth"

export async function requireAdmin(): Promise<NextResponse | null> {
  const authed = await isAdminAuthenticated()
  if (!authed) {
    return NextResponse.json(
      { error: "Unauthorized. Please sign in to the admin panel." },
      { status: 401 }
    )
  }
  return null
}

export function revalidatePortfolioViews() {
  revalidateTag("portfolio", "max")
  revalidatePath("/")
  revalidatePath("/sitemap.xml")
  revalidatePath("/admin")
  revalidatePath("/admin/experience")
  revalidatePath("/admin/profile")
  revalidatePath("/admin/skills")
}

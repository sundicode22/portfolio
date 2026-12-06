import { NextResponse } from "next/server"
import {
  ADMIN_COOKIE_NAME,
  createSessionToken,
  getAdminPassword,
} from "@/lib/auth"
import { loginFormSchema } from "@/lib/validations"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const parsed = loginFormSchema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Invalid credentials." },
        { status: 400 }
      )
    }

    if (parsed.data.password !== getAdminPassword()) {
      return NextResponse.json(
        { error: "Invalid admin password." },
        { status: 401 }
      )
    }

    const token = createSessionToken()
    const response = NextResponse.json({ authenticated: true })
    response.cookies.set(ADMIN_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    })
    return response
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 })
  }
}

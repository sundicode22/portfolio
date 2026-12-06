import { NextResponse } from "next/server"
import { isAdminAuthenticated, isUsingDefaultAdminPassword } from "@/lib/auth"
import { isCloudinaryConfigured } from "@/lib/cloudinary"

export async function GET() {
  const authenticated = await isAdminAuthenticated()
  return NextResponse.json({
    authenticated,
    cloudinaryConfigured: isCloudinaryConfigured(),
    usingDefaultPassword: isUsingDefaultAdminPassword(),
  })
}

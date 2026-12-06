import type { Metadata } from "next"
import { connection } from "next/server"
import { ProfilePageClient } from "@/components/admin/profile-page-client"
import { isCloudinaryConfigured } from "@/lib/cloudinary"
import { readPortfolio } from "@/lib/portfolio-store"

export const metadata: Metadata = {
  title: "Profile · Admin Studio",
}

export default async function AdminProfilePage() {
  await connection()
  const data = await readPortfolio()

  return (
    <ProfilePageClient
      profile={data.profile}
      cloudinaryConfigured={isCloudinaryConfigured()}
    />
  )
}

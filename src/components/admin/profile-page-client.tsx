"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import {
  AdminPageHeading,
  AdminToast,
} from "@/components/admin/admin-page-heading"
import { ProfileForm } from "@/components/admin/profile-form"
import type { ProfileData } from "@/types/portfolio"

export function ProfilePageClient({
  profile,
  cloudinaryConfigured,
}: {
  profile: ProfileData
  cloudinaryConfigured: boolean
}) {
  const router = useRouter()
  const [toast, setToast] = React.useState<string | null>(null)

  return (
    <div className="space-y-5">
      <AdminPageHeading
        eyebrow="Admin · Profile"
        title="Identity & Bio"
        description="Update your hero headline, bio, contact links, availability badge, and Cloudinary portrait."
      />

      <ProfileForm
        profile={profile}
        cloudinaryConfigured={cloudinaryConfigured}
        onSaved={async (msg) => {
          router.refresh()
          setToast(msg)
          setTimeout(() => setToast(null), 3000)
        }}
      />

      <AdminToast message={toast} />
    </div>
  )
}

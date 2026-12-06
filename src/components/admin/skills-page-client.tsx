"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import {
  AdminPageHeading,
  AdminToast,
} from "@/components/admin/admin-page-heading"
import { SkillsEducationForm } from "@/components/admin/skills-education-form"
import type {
  EducationItem,
  LanguageItem,
  SkillGroup,
} from "@/types/portfolio"

export function SkillsPageClient({
  skillGroups,
  education,
  languages,
}: {
  skillGroups: SkillGroup[]
  education: EducationItem[]
  languages: LanguageItem[]
}) {
  const router = useRouter()
  const [toast, setToast] = React.useState<string | null>(null)

  return (
    <div className="space-y-5">
      <AdminPageHeading
        eyebrow="Admin · Capabilities"
        title="Skills, Education & Languages"
        description="Manage grouped technical skills, academic credentials, and spoken languages."
      />

      <SkillsEducationForm
        skillGroups={skillGroups}
        education={education}
        languages={languages}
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

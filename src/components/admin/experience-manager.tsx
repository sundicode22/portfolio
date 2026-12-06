"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { Pencil, Plus, Trash2 } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import {
  AdminPageHeading,
  AdminToast,
} from "@/components/admin/admin-page-heading"
import { ExperienceFormDialog } from "@/components/admin/experience-form-dialog"
import type { ExperienceItem, PortfolioData } from "@/types/portfolio"

export function ExperienceManager({
  initialExperiences,
}: {
  initialExperiences: ExperienceItem[]
}) {
  const router = useRouter()
  const [experiences, setExperiences] = React.useState(initialExperiences)
  const [dialogOpen, setDialogOpen] = React.useState(false)
  const [editing, setEditing] = React.useState<ExperienceItem | null>(null)
  const [toast, setToast] = React.useState<string | null>(null)

  const notify = (msg: string) => {
    setToast(msg)
    setTimeout(() => setToast(null), 3000)
  }

  const refresh = async (msg: string) => {
    const res = await fetch("/api/portfolio")
    if (res.ok) {
      const payload = (await res.json()) as PortfolioData
      setExperiences(payload.experiences)
    }
    router.refresh()
    notify(msg)
  }

  const removeExperience = async (exp: ExperienceItem) => {
    const res = await fetch(`/api/experiences/${exp.id}`, {
      method: "DELETE",
    })
    if (res.ok) {
      await refresh(`Removed ${exp.company}.`)
    }
  }

  return (
    <div className="space-y-5">
      <AdminPageHeading
        eyebrow="Admin · Experience"
        title="Career Track"
        description="Add, reorder, or refine roles displayed on your single-page portfolio."
        action={
          <Button
            onClick={() => {
              setEditing(null)
              setDialogOpen(true)
            }}
            className="h-9 rounded-full px-4 text-xs"
          >
            <Plus className="mr-1.5 size-3.5" />
            Add Role
          </Button>
        }
      />

      <div className="grid grid-cols-1 gap-3">
        {experiences.map((exp) => (
          <Card
            key={exp.id}
            className="rounded-3xl border border-border/70 bg-card/85 p-4 ring-0"
          >
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-sm font-semibold">{exp.role}</h2>
                  {exp.current && (
                    <Badge className="rounded-full bg-[#6495ED] text-[10px] text-white">
                      Current
                    </Badge>
                  )}
                </div>
                <p className="text-xs text-muted-foreground">
                  {exp.company} · {exp.period}
                </p>
              </div>
              <div className="flex items-center gap-1 self-end sm:self-center">
                <Button
                  variant="outline"
                  size="icon-sm"
                  aria-label={`Edit ${exp.company}`}
                  onClick={() => {
                    setEditing(exp)
                    setDialogOpen(true)
                  }}
                  className="rounded-full"
                >
                  <Pencil className="size-3.5" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon-sm"
                  aria-label={`Delete ${exp.company}`}
                  onClick={() => void removeExperience(exp)}
                  className="rounded-full text-destructive hover:text-destructive"
                >
                  <Trash2 className="size-3.5" />
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <ExperienceFormDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        experience={editing}
        nextOrder={experiences.length + 1}
        onSaved={refresh}
      />

      <AdminToast message={toast} />
    </div>
  )
}

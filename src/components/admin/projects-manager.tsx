"use client"

import * as React from "react"
import { useRouter } from "next/navigation"
import { FolderGit2, Pencil, Plus, Search, Sparkles, Trash2 } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import {
  AdminPageHeading,
  AdminToast,
} from "@/components/admin/admin-page-heading"
import { ProjectFormDialog } from "@/components/admin/project-form-dialog"
import type { ProjectItem } from "@/types/portfolio"

interface ProjectsManagerProps {
  initialProjects: ProjectItem[]
  cloudinaryConfigured: boolean
}

export function ProjectsManager({
  initialProjects,
  cloudinaryConfigured,
}: ProjectsManagerProps) {
  const router = useRouter()
  const [projects, setProjects] = React.useState(initialProjects)
  const [search, setSearch] = React.useState("")
  const [dialogOpen, setDialogOpen] = React.useState(false)
  const [editing, setEditing] = React.useState<ProjectItem | null>(null)
  const [toast, setToast] = React.useState<string | null>(null)

  const notify = (msg: string) => {
    setToast(msg)
    setTimeout(() => setToast(null), 3000)
  }

  const refresh = async (msg: string) => {
    const res = await fetch("/api/projects")
    if (res.ok) {
      const payload = (await res.json()) as { projects: ProjectItem[] }
      setProjects(payload.projects)
    }
    router.refresh()
    notify(msg)
  }

  const toggleFlag = async (
    project: ProjectItem,
    field: "featured" | "published",
    value: boolean
  ) => {
    const res = await fetch(`/api/projects/${project.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ [field]: value }),
    })
    if (res.ok) {
      await refresh(`Updated ${project.title}.`)
    }
  }

  const removeProject = async (project: ProjectItem) => {
    const res = await fetch(`/api/projects/${project.id}`, {
      method: "DELETE",
    })
    if (res.ok) {
      await refresh(`Deleted ${project.title}.`)
    }
  }

  const filtered = projects.filter((p) => {
    const q = search.trim().toLowerCase()
    if (!q) return true
    return (
      p.title.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.stack.some((s) => s.toLowerCase().includes(q))
    )
  })

  return (
    <div className="space-y-5">
      <AdminPageHeading
        eyebrow="Admin · Projects"
        title="Shipped Products"
        description="Add projects, upload cover screenshots via Cloudinary, and toggle live visibility."
        action={
          <Button
            onClick={() => {
              setEditing(null)
              setDialogOpen(true)
            }}
            className="h-9 rounded-full px-4 text-xs"
          >
            <Plus className="mr-1.5 size-3.5" />
            Add Project
          </Button>
        }
      />

      <div className="relative max-w-xs">
        <Search className="absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Filter projects or tech..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="h-9 rounded-full pl-9 text-xs"
        />
      </div>

      <div className="grid grid-cols-1 gap-3">
        {filtered.map((project) => (
          <Card
            key={project.id}
            className="card-border-beam rounded-3xl border border-border/60 bg-card/85 p-4 ring-0"
          >
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div className="flex items-start gap-3.5">
                <div className="flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-border/60 bg-muted/50">
                  {project.imageUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={project.imageUrl}
                      alt={project.title}
                      className="size-full object-cover"
                    />
                  ) : (
                    <FolderGit2 className="size-5 text-muted-foreground" />
                  )}
                </div>
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-sm font-semibold">{project.title}</h2>
                    <Badge
                      variant="secondary"
                      className="rounded-full text-[10px]"
                    >
                      {project.category}
                    </Badge>
                    {!project.published && (
                      <Badge
                        variant="outline"
                        className="rounded-full text-[10px]"
                      >
                        Draft
                      </Badge>
                    )}
                  </div>
                  <p className="line-clamp-1 text-xs text-muted-foreground">
                    {project.tagline}
                  </p>
                  <div className="flex flex-wrap gap-1 pt-0.5">
                    {project.stack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full bg-muted px-2 py-0.5 text-[10px] text-muted-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-3 border-t border-border/50 pt-3 sm:border-t-0 sm:pt-0">
                <label className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Sparkles className="size-3 text-[#6495ED]" />
                  Featured
                  <Switch
                    size="sm"
                    checked={project.featured}
                    onCheckedChange={(checked) =>
                      void toggleFlag(project, "featured", checked)
                    }
                  />
                </label>

                <label className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  Live
                  <Switch
                    size="sm"
                    checked={project.published}
                    onCheckedChange={(checked) =>
                      void toggleFlag(project, "published", checked)
                    }
                  />
                </label>

                <div className="flex items-center gap-1">
                  <Button
                    variant="outline"
                    size="icon-sm"
                    aria-label={`Edit ${project.title}`}
                    onClick={() => {
                      setEditing(project)
                      setDialogOpen(true)
                    }}
                    className="rounded-full"
                  >
                    <Pencil className="size-3.5" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    aria-label={`Delete ${project.title}`}
                    onClick={() => void removeProject(project)}
                    className="rounded-full text-destructive hover:text-destructive"
                  >
                    <Trash2 className="size-3.5" />
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <ProjectFormDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        project={editing}
        nextOrder={projects.length + 1}
        cloudinaryConfigured={cloudinaryConfigured}
        onSaved={refresh}
      />

      <AdminToast message={toast} />
    </div>
  )
}

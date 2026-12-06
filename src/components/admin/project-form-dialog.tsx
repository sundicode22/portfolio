"use client"

import * as React from "react"
import { Controller, useForm, useWatch } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  Field,
  FieldContent,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { CloudinaryUploader } from "@/components/cloudinary-uploader"
import {
  PROJECT_CATEGORIES,
  projectFormSchema,
  type ProjectFormValues,
} from "@/lib/validations"
import type { ProjectItem } from "@/types/portfolio"

interface ProjectFormDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  project: ProjectItem | null
  nextOrder: number
  cloudinaryConfigured: boolean
  onSaved: (message: string) => Promise<void>
}

function getDefaults(
  project: ProjectItem | null,
  nextOrder: number
): ProjectFormValues {
  if (!project) {
    return {
      title: "",
      slug: "",
      tagline: "",
      description: "",
      category: "Fintech",
      stackText: "Next.js, TypeScript",
      platformsText: "Web",
      liveUrl: "",
      playStoreUrl: "",
      githubUrl: "",
      imageUrl: "",
      imagePublicId: undefined,
      highlightsText: "",
      featured: false,
      published: true,
      order: nextOrder,
    }
  }
  return {
    id: project.id,
    title: project.title,
    slug: project.slug,
    tagline: project.tagline,
    description: project.description,
    category: project.category,
    stackText: project.stack.join(", "),
    platformsText: project.platforms.join(", "),
    liveUrl: project.liveUrl ?? "",
    playStoreUrl: project.playStoreUrl ?? "",
    githubUrl: project.githubUrl ?? "",
    imageUrl: project.imageUrl ?? "",
    imagePublicId: project.imagePublicId,
    highlightsText: project.highlights.join("\n"),
    featured: project.featured,
    published: project.published,
    order: project.order,
  }
}

export function ProjectFormDialog({
  open,
  onOpenChange,
  project,
  nextOrder,
  cloudinaryConfigured,
  onSaved,
}: ProjectFormDialogProps) {
  const form = useForm<ProjectFormValues>({
    resolver: zodResolver(projectFormSchema),
    defaultValues: getDefaults(project, nextOrder),
  })

  const imagePublicId = useWatch({
    control: form.control,
    name: "imagePublicId",
  })

  React.useEffect(() => {
    if (open) {
      form.reset(getDefaults(project, nextOrder))
    }
  }, [open, project, nextOrder, form])

  const onSubmit = async (values: ProjectFormValues) => {
    form.clearErrors("root")
    const splitCsv = (text: string) =>
      text
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean)
    const splitLines = (text: string) =>
      text
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean)

    const payload = {
      title: values.title,
      slug: values.slug || undefined,
      tagline: values.tagline,
      description: values.description || undefined,
      category: values.category,
      stack: splitCsv(values.stackText),
      platforms: splitCsv(values.platformsText),
      liveUrl: values.liveUrl || undefined,
      playStoreUrl: values.playStoreUrl || undefined,
      githubUrl: values.githubUrl || undefined,
      imageUrl: values.imageUrl || undefined,
      imagePublicId: values.imagePublicId,
      highlights: splitLines(values.highlightsText),
      featured: values.featured,
      published: values.published,
      order: values.order,
    }

    const isEdit = Boolean(values.id)
    try {
      const res = await fetch(
        isEdit ? `/api/projects/${values.id}` : "/api/projects",
        {
          method: isEdit ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      )

      if (!res.ok) {
        const err = (await res.json()) as { error?: string }
        form.setError("root", {
          message: err.error || "Failed to save project.",
        })
        return
      }

      onOpenChange(false)
      await onSaved(isEdit ? "Project updated." : "Project added.")
    } catch {
      form.setError("root", {
        message: "Network error while saving project.",
      })
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto rounded-3xl p-6 sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>
            {project ? "Edit Project" : "Add New Project"}
          </DialogTitle>
          <DialogDescription className="text-xs">
            Publish a product or upload a cover screenshot via Cloudinary.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={form.handleSubmit(onSubmit)} noValidate>
          <FieldGroup className="gap-4">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <Controller
                name="title"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="proj-title" className="text-xs">
                      Title *
                    </FieldLabel>
                    <Input
                      {...field}
                      id="proj-title"
                      aria-invalid={fieldState.invalid}
                      placeholder="e.g. Instanvi Pay"
                      className="rounded-xl"
                    />
                    {fieldState.invalid && (
                      <FieldError
                        className="text-xs"
                        errors={[fieldState.error]}
                      />
                    )}
                  </Field>
                )}
              />

              <Controller
                name="category"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel className="text-xs">Category</FieldLabel>
                    <Select
                      value={field.value}
                      onValueChange={(val) => {
                        if (val) field.onChange(val)
                      }}
                    >
                      <SelectTrigger
                        aria-invalid={fieldState.invalid}
                        className="h-9 w-full rounded-xl"
                      >
                        <SelectValue placeholder="Category" />
                      </SelectTrigger>
                      <SelectContent className="rounded-2xl">
                        {PROJECT_CATEGORIES.map((cat) => (
                          <SelectItem key={cat} value={cat}>
                            {cat}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    {fieldState.invalid && (
                      <FieldError
                        className="text-xs"
                        errors={[fieldState.error]}
                      />
                    )}
                  </Field>
                )}
              />
            </div>

            <Controller
              name="tagline"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="proj-tagline" className="text-xs">
                    Tagline *
                  </FieldLabel>
                  <Input
                    {...field}
                    id="proj-tagline"
                    aria-invalid={fieldState.invalid}
                    placeholder="One-sentence summary shown on project cards"
                    className="rounded-xl"
                  />
                  {fieldState.invalid && (
                    <FieldError
                      className="text-xs"
                      errors={[fieldState.error]}
                    />
                  )}
                </Field>
              )}
            />

            <Controller
              name="description"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="proj-desc" className="text-xs">
                    Full Description
                  </FieldLabel>
                  <Textarea
                    {...field}
                    id="proj-desc"
                    rows={3}
                    aria-invalid={fieldState.invalid}
                    placeholder="Architecture, problem solved, and impact..."
                    className="rounded-2xl"
                  />
                  {fieldState.invalid && (
                    <FieldError
                      className="text-xs"
                      errors={[fieldState.error]}
                    />
                  )}
                </Field>
              )}
            />

            <Controller
              name="imageUrl"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel className="text-xs">
                    Cover Image (Cloudinary)
                  </FieldLabel>
                  <CloudinaryUploader
                    value={field.value}
                    publicId={imagePublicId}
                    cloudinaryConfigured={cloudinaryConfigured}
                    folder="sundicode-portfolio/projects"
                    onChange={({ url, publicId }) => {
                      field.onChange(url)
                      form.setValue("imagePublicId", publicId)
                    }}
                  />
                  {fieldState.invalid && (
                    <FieldError
                      className="text-xs"
                      errors={[fieldState.error]}
                    />
                  )}
                </Field>
              )}
            />

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <Controller
                name="stackText"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="proj-stack" className="text-xs">
                      Tech Stack (comma-separated) *
                    </FieldLabel>
                    <Input
                      {...field}
                      id="proj-stack"
                      aria-invalid={fieldState.invalid}
                      placeholder="Next.js, NestJS, Go"
                      className="rounded-xl"
                    />
                    {fieldState.invalid && (
                      <FieldError
                        className="text-xs"
                        errors={[fieldState.error]}
                      />
                    )}
                  </Field>
                )}
              />

              <Controller
                name="platformsText"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="proj-platforms" className="text-xs">
                      Platforms (comma-separated) *
                    </FieldLabel>
                    <Input
                      {...field}
                      id="proj-platforms"
                      aria-invalid={fieldState.invalid}
                      placeholder="Web, Android (Google Play)"
                      className="rounded-xl"
                    />
                    {fieldState.invalid && (
                      <FieldError
                        className="text-xs"
                        errors={[fieldState.error]}
                      />
                    )}
                  </Field>
                )}
              />
            </div>

            <Controller
              name="highlightsText"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="proj-highlights" className="text-xs">
                    Key Highlights (one per line)
                  </FieldLabel>
                  <Textarea
                    {...field}
                    id="proj-highlights"
                    rows={3}
                    aria-invalid={fieldState.invalid}
                    placeholder={
                      "MTN MoMo & Orange Money integration\nOffline-first sync"
                    }
                    className="rounded-2xl"
                  />
                  {fieldState.invalid && (
                    <FieldError
                      className="text-xs"
                      errors={[fieldState.error]}
                    />
                  )}
                </Field>
              )}
            />

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <Controller
                name="liveUrl"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="proj-live" className="text-xs">
                      Live URL
                    </FieldLabel>
                    <Input
                      {...field}
                      id="proj-live"
                      type="url"
                      aria-invalid={fieldState.invalid}
                      placeholder="https://..."
                      className="rounded-xl text-xs"
                    />
                    {fieldState.invalid && (
                      <FieldError
                        className="text-xs"
                        errors={[fieldState.error]}
                      />
                    )}
                  </Field>
                )}
              />

              <Controller
                name="playStoreUrl"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="proj-play" className="text-xs">
                      Google Play URL
                    </FieldLabel>
                    <Input
                      {...field}
                      id="proj-play"
                      type="url"
                      aria-invalid={fieldState.invalid}
                      placeholder="https://play.google.com/..."
                      className="rounded-xl text-xs"
                    />
                    {fieldState.invalid && (
                      <FieldError
                        className="text-xs"
                        errors={[fieldState.error]}
                      />
                    )}
                  </Field>
                )}
              />

              <Controller
                name="order"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="proj-order" className="text-xs">
                      Display Order
                    </FieldLabel>
                    <Input
                      id="proj-order"
                      type="number"
                      min={1}
                      value={field.value}
                      onBlur={field.onBlur}
                      onChange={(e) =>
                        field.onChange(Number(e.target.value) || 0)
                      }
                      aria-invalid={fieldState.invalid}
                      className="rounded-xl text-xs"
                    />
                    {fieldState.invalid && (
                      <FieldError
                        className="text-xs"
                        errors={[fieldState.error]}
                      />
                    )}
                  </Field>
                )}
              />
            </div>

            <div className="flex flex-wrap items-center gap-6 rounded-2xl border border-border/60 bg-muted/30 px-4 py-3">
              <Controller
                name="featured"
                control={form.control}
                render={({ field }) => (
                  <Field orientation="horizontal" className="w-auto gap-2">
                    <Switch
                      id="proj-featured"
                      checked={field.value}
                      onCheckedChange={field.onChange}
                    />
                    <FieldContent>
                      <FieldLabel
                        htmlFor="proj-featured"
                        className="text-xs font-medium"
                      >
                        Featured project
                      </FieldLabel>
                    </FieldContent>
                  </Field>
                )}
              />

              <Controller
                name="published"
                control={form.control}
                render={({ field }) => (
                  <Field orientation="horizontal" className="w-auto gap-2">
                    <Switch
                      id="proj-published"
                      checked={field.value}
                      onCheckedChange={field.onChange}
                    />
                    <FieldContent>
                      <FieldLabel
                        htmlFor="proj-published"
                        className="text-xs font-medium"
                      >
                        Published publicly
                      </FieldLabel>
                    </FieldContent>
                  </Field>
                )}
              />
            </div>

            {form.formState.errors.root && (
              <FieldError
                className="text-xs"
                errors={[form.formState.errors.root]}
              />
            )}

            <DialogFooter className="-mx-6 -mb-6 rounded-b-3xl px-6 py-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenChange(false)}
                className="rounded-full text-xs"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={form.formState.isSubmitting}
                className="rounded-full px-5 text-xs"
              >
                {form.formState.isSubmitting && (
                  <Loader2 className="mr-1.5 size-3.5 animate-spin" />
                )}
                {project ? "Save Changes" : "Create Project"}
              </Button>
            </DialogFooter>
          </FieldGroup>
        </form>
      </DialogContent>
    </Dialog>
  )
}

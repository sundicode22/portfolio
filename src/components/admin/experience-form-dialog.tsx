"use client"

import * as React from "react"
import { Controller, useForm } from "react-hook-form"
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
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import {
  experienceFormSchema,
  type ExperienceFormValues,
} from "@/lib/validations"
import type { ExperienceItem } from "@/types/portfolio"

interface ExperienceFormDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  experience: ExperienceItem | null
  nextOrder: number
  onSaved: (message: string) => Promise<void>
}

function getDefaults(
  experience: ExperienceItem | null,
  nextOrder: number
): ExperienceFormValues {
  if (!experience) {
    return {
      role: "",
      company: "",
      period: "",
      location: "",
      summary: "",
      highlightsText: "",
      current: false,
      order: nextOrder,
    }
  }
  return {
    id: experience.id,
    role: experience.role,
    company: experience.company,
    period: experience.period,
    location: experience.location ?? "",
    summary: experience.summary ?? "",
    highlightsText: experience.highlights.join("\n"),
    current: Boolean(experience.current),
    order: experience.order,
  }
}

export function ExperienceFormDialog({
  open,
  onOpenChange,
  experience,
  nextOrder,
  onSaved,
}: ExperienceFormDialogProps) {
  const form = useForm<ExperienceFormValues>({
    resolver: zodResolver(experienceFormSchema),
    defaultValues: getDefaults(experience, nextOrder),
  })

  React.useEffect(() => {
    if (open) {
      form.reset(getDefaults(experience, nextOrder))
    }
  }, [open, experience, nextOrder, form])

  const onSubmit = async (values: ExperienceFormValues) => {
    form.clearErrors("root")
    const payload = {
      role: values.role,
      company: values.company,
      period: values.period,
      location: values.location || undefined,
      summary: values.summary || undefined,
      highlights: values.highlightsText
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
      current: values.current,
      order: values.order,
    }

    const isEdit = Boolean(values.id)
    try {
      const res = await fetch(
        isEdit ? `/api/experiences/${values.id}` : "/api/experiences",
        {
          method: isEdit ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      )
      if (!res.ok) {
        const err = (await res.json()) as { error?: string }
        form.setError("root", {
          message: err.error || "Failed to save experience.",
        })
        return
      }
      onOpenChange(false)
      await onSaved(isEdit ? "Experience updated." : "Experience added.")
    } catch {
      form.setError("root", {
        message: "Network error while saving experience.",
      })
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto rounded-3xl p-6 sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>
            {experience ? "Edit Experience" : "Add Experience Role"}
          </DialogTitle>
          <DialogDescription className="text-xs">
            Update roles displayed in your Career Track timeline.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={form.handleSubmit(onSubmit)} noValidate>
          <FieldGroup className="gap-4">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <Controller
                name="role"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="exp-role" className="text-xs">
                      Role Title *
                    </FieldLabel>
                    <Input
                      {...field}
                      id="exp-role"
                      aria-invalid={fieldState.invalid}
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
                name="company"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="exp-company" className="text-xs">
                      Company *
                    </FieldLabel>
                    <Input
                      {...field}
                      id="exp-company"
                      aria-invalid={fieldState.invalid}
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
                name="period"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="exp-period" className="text-xs">
                      Period *
                    </FieldLabel>
                    <Input
                      {...field}
                      id="exp-period"
                      aria-invalid={fieldState.invalid}
                      placeholder="Jan 2025 – Present"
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
                name="order"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="exp-order" className="text-xs">
                      Order
                    </FieldLabel>
                    <Input
                      id="exp-order"
                      type="number"
                      min={1}
                      value={field.value}
                      onBlur={field.onBlur}
                      onChange={(e) =>
                        field.onChange(Number(e.target.value) || 0)
                      }
                      aria-invalid={fieldState.invalid}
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
              name="location"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="exp-location" className="text-xs">
                    Location (optional)
                  </FieldLabel>
                  <Input
                    {...field}
                    id="exp-location"
                    aria-invalid={fieldState.invalid}
                    placeholder="Douala, Cameroon"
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
              name="summary"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="exp-summary" className="text-xs">
                    Summary
                  </FieldLabel>
                  <Input
                    {...field}
                    id="exp-summary"
                    aria-invalid={fieldState.invalid}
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
              name="highlightsText"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="exp-highlights" className="text-xs">
                    Highlights (one per line)
                  </FieldLabel>
                  <Textarea
                    {...field}
                    id="exp-highlights"
                    rows={4}
                    aria-invalid={fieldState.invalid}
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
              name="current"
              control={form.control}
              render={({ field }) => (
                <Field
                  orientation="horizontal"
                  className="rounded-2xl border border-border/60 bg-muted/30 px-4 py-3"
                >
                  <Switch
                    id="exp-current"
                    checked={field.value}
                    onCheckedChange={field.onChange}
                  />
                  <FieldContent>
                    <FieldLabel
                      htmlFor="exp-current"
                      className="text-xs font-medium"
                    >
                      Current role
                    </FieldLabel>
                  </FieldContent>
                </Field>
              )}
            />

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
                {experience ? "Save Changes" : "Add Role"}
              </Button>
            </DialogFooter>
          </FieldGroup>
        </form>
      </DialogContent>
    </Dialog>
  )
}

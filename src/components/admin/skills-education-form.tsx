"use client"

import * as React from "react"
import { Controller, useFieldArray, useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Loader2, Plus, Save, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import {
  Field,
  FieldError,
  FieldGroup,
  FieldSet,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  skillsAndEducationFormSchema,
  type SkillsAndEducationFormValues,
} from "@/lib/validations"
import type {
  EducationItem,
  LanguageItem,
  SkillGroup,
} from "@/types/portfolio"

interface SkillsEducationFormProps {
  skillGroups: SkillGroup[]
  education: EducationItem[]
  languages: LanguageItem[]
  onSaved: (message: string) => Promise<void>
}

function toDefaults(
  skillGroups: SkillGroup[],
  education: EducationItem[],
  languages: LanguageItem[]
): SkillsAndEducationFormValues {
  return {
    skillGroups: skillGroups.map((g) => ({
      id: g.id,
      category: g.category,
      itemsText: g.items.join(", "),
    })),
    education: education.map((e) => ({
      id: e.id,
      degree: e.degree,
      institution: e.institution,
      period: e.period ?? "",
    })),
    languages: languages.map((l) => ({
      id: l.id,
      name: l.name,
      level: l.level,
    })),
  }
}

export function SkillsEducationForm({
  skillGroups,
  education,
  languages,
  onSaved,
}: SkillsEducationFormProps) {
  const [serverError, setServerError] = React.useState<string | null>(null)

  const form = useForm<SkillsAndEducationFormValues>({
    resolver: zodResolver(skillsAndEducationFormSchema),
    defaultValues: toDefaults(skillGroups, education, languages),
  })

  React.useEffect(() => {
    form.reset(toDefaults(skillGroups, education, languages))
  }, [skillGroups, education, languages, form])

  const skillArrays = useFieldArray({
    control: form.control,
    name: "skillGroups",
  })

  const eduArrays = useFieldArray({
    control: form.control,
    name: "education",
  })

  const langArrays = useFieldArray({
    control: form.control,
    name: "languages",
  })

  const onSubmit = async (values: SkillsAndEducationFormValues) => {
    setServerError(null)
    const normalizedSkills = values.skillGroups.map((g) => ({
      id: g.id,
      category: g.category,
      items: g.itemsText
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
    }))

    try {
      const [skillsRes, eduRes] = await Promise.all([
        fetch("/api/skills", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ skillGroups: normalizedSkills }),
        }),
        fetch("/api/education", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            education: values.education,
            languages: values.languages,
          }),
        }),
      ])

      if (!skillsRes.ok || !eduRes.ok) {
        setServerError("Failed to save skills or education.")
        return
      }
      await onSaved("Skills, education, and languages saved.")
    } catch {
      setServerError("Network error while saving skills and education.")
    }
  }

  return (
    <Card className="rounded-3xl border border-border/70 bg-card/80 p-6 ring-0">
      <form onSubmit={form.handleSubmit(onSubmit)} noValidate>
        <FieldGroup className="gap-5">
          <FieldSet>
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-semibold">
                  Technical Skill Groups
                </h3>
                <p className="text-xs text-muted-foreground">
                  Separate skills with commas.
                </p>
              </div>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() =>
                  skillArrays.append({
                    id: `group-${Date.now()}`,
                    category: "",
                    itemsText: "",
                  })
                }
                className="rounded-full text-xs"
              >
                <Plus className="mr-1 size-3.5" />
                Add Group
              </Button>
            </div>

            <div className="space-y-3">
              {skillArrays.fields.map((item, idx) => (
                <div
                  key={item.id}
                  className="grid grid-cols-1 items-start gap-2 rounded-2xl border border-border/60 bg-muted/25 p-3 sm:grid-cols-[180px_1fr_auto]"
                >
                  <Controller
                    name={`skillGroups.${idx}.category`}
                    control={form.control}
                    render={({ field, fieldState }) => (
                      <Field data-invalid={fieldState.invalid}>
                        <Input
                          {...field}
                          placeholder="Category"
                          aria-invalid={fieldState.invalid}
                          className="h-9 rounded-xl text-xs font-medium"
                        />
                        {fieldState.invalid && (
                          <FieldError
                            className="text-[11px]"
                            errors={[fieldState.error]}
                          />
                        )}
                      </Field>
                    )}
                  />

                  <Controller
                    name={`skillGroups.${idx}.itemsText`}
                    control={form.control}
                    render={({ field, fieldState }) => (
                      <Field data-invalid={fieldState.invalid}>
                        <Input
                          {...field}
                          placeholder="Skill 1, Skill 2, ..."
                          aria-invalid={fieldState.invalid}
                          className="h-9 rounded-xl text-xs"
                        />
                        {fieldState.invalid && (
                          <FieldError
                            className="text-[11px]"
                            errors={[fieldState.error]}
                          />
                        )}
                      </Field>
                    )}
                  />

                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    onClick={() => skillArrays.remove(idx)}
                    className="rounded-full text-destructive hover:text-destructive"
                  >
                    <Trash2 className="size-3.5" />
                  </Button>
                </div>
              ))}
            </div>
          </FieldSet>

          <div className="grid grid-cols-1 gap-5 border-t border-border/50 pt-5 sm:grid-cols-2">
            <FieldSet className="gap-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold">Education</h3>
                <Button
                  type="button"
                  variant="outline"
                  size="xs"
                  onClick={() =>
                    eduArrays.append({
                      id: `edu-${Date.now()}`,
                      degree: "",
                      institution: "",
                      period: "",
                    })
                  }
                  className="rounded-full"
                >
                  <Plus className="mr-1 size-3" />
                  Add
                </Button>
              </div>

              {eduArrays.fields.map((item, idx) => (
                <div
                  key={item.id}
                  className="space-y-2 rounded-2xl border border-border/60 bg-muted/25 p-3"
                >
                  <div className="flex items-start gap-2">
                    <Controller
                      name={`education.${idx}.degree`}
                      control={form.control}
                      render={({ field, fieldState }) => (
                        <Field data-invalid={fieldState.invalid}>
                          <Input
                            {...field}
                            placeholder="Degree / Certificate"
                            aria-invalid={fieldState.invalid}
                            className="h-8 rounded-xl text-xs"
                          />
                          {fieldState.invalid && (
                            <FieldError
                              className="text-[11px]"
                              errors={[fieldState.error]}
                            />
                          )}
                        </Field>
                      )}
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-xs"
                      onClick={() => eduArrays.remove(idx)}
                      className="mt-1 rounded-full text-destructive"
                    >
                      <Trash2 className="size-3" />
                    </Button>
                  </div>

                  <Controller
                    name={`education.${idx}.institution`}
                    control={form.control}
                    render={({ field, fieldState }) => (
                      <Field data-invalid={fieldState.invalid}>
                        <Input
                          {...field}
                          placeholder="Institution"
                          aria-invalid={fieldState.invalid}
                          className="h-8 rounded-xl text-xs"
                        />
                        {fieldState.invalid && (
                          <FieldError
                            className="text-[11px]"
                            errors={[fieldState.error]}
                          />
                        )}
                      </Field>
                    )}
                  />
                </div>
              ))}
            </FieldSet>

            <FieldSet className="gap-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold">Languages</h3>
                <Button
                  type="button"
                  variant="outline"
                  size="xs"
                  onClick={() =>
                    langArrays.append({
                      id: `lang-${Date.now()}`,
                      name: "",
                      level: "Fluent",
                    })
                  }
                  className="rounded-full"
                >
                  <Plus className="mr-1 size-3" />
                  Add
                </Button>
              </div>

              {langArrays.fields.map((item, idx) => (
                <div
                  key={item.id}
                  className="flex items-start gap-2 rounded-2xl border border-border/60 bg-muted/25 p-3"
                >
                  <Controller
                    name={`languages.${idx}.name`}
                    control={form.control}
                    render={({ field, fieldState }) => (
                      <Field data-invalid={fieldState.invalid}>
                        <Input
                          {...field}
                          placeholder="Language"
                          aria-invalid={fieldState.invalid}
                          className="h-8 rounded-xl text-xs"
                        />
                        {fieldState.invalid && (
                          <FieldError
                            className="text-[11px]"
                            errors={[fieldState.error]}
                          />
                        )}
                      </Field>
                    )}
                  />
                  <Controller
                    name={`languages.${idx}.level`}
                    control={form.control}
                    render={({ field, fieldState }) => (
                      <Field data-invalid={fieldState.invalid}>
                        <Input
                          {...field}
                          placeholder="Proficiency"
                          aria-invalid={fieldState.invalid}
                          className="h-8 rounded-xl text-xs"
                        />
                        {fieldState.invalid && (
                          <FieldError
                            className="text-[11px]"
                            errors={[fieldState.error]}
                          />
                        )}
                      </Field>
                    )}
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-xs"
                    onClick={() => langArrays.remove(idx)}
                    className="mt-1 rounded-full text-destructive"
                  >
                    <Trash2 className="size-3" />
                  </Button>
                </div>
              ))}
            </FieldSet>
          </div>

          {serverError && (
            <FieldError
              className="text-xs"
              errors={[{ message: serverError }]}
            />
          )}

          <div className="flex justify-end pt-2">
            <Button
              type="submit"
              disabled={form.formState.isSubmitting}
              className="h-9 rounded-full px-5 text-xs"
            >
              {form.formState.isSubmitting ? (
                <Loader2 className="mr-1.5 size-3.5 animate-spin" />
              ) : (
                <Save className="mr-1.5 size-3.5" />
              )}
              Save Skills &amp; Education
            </Button>
          </div>
        </FieldGroup>
      </form>
    </Card>
  )
}

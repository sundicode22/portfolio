"use client"

import * as React from "react"
import { Controller, useForm, useWatch } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Loader2, Save } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"
import { CloudinaryUploader } from "@/components/cloudinary-uploader"
import {
  profileFormSchema,
  type ProfileFormValues,
} from "@/lib/validations"
import type { ProfileData } from "@/types/portfolio"

interface ProfileFormProps {
  profile: ProfileData
  cloudinaryConfigured: boolean
  onSaved: (message: string) => Promise<void>
}

export function ProfileForm({
  profile,
  cloudinaryConfigured,
  onSaved,
}: ProfileFormProps) {
  const [serverError, setServerError] = React.useState<string | null>(null)

  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileFormSchema),
    defaultValues: {
      name: profile.name,
      handle: profile.handle,
      role: profile.role,
      location: profile.location,
      timezone: profile.timezone,
      email: profile.email,
      phone: profile.phone,
      github: profile.github,
      linkedin: profile.linkedin ?? "",
      website: profile.website,
      availability: profile.availability,
      available: profile.available,
      summary: profile.summary,
      avatarUrl: profile.avatarUrl,
      avatarPublicId: profile.avatarPublicId,
      highlights: profile.highlights,
    },
  })

  const avatarPublicId = useWatch({
    control: form.control,
    name: "avatarPublicId",
  })

  React.useEffect(() => {
    form.reset({
      name: profile.name,
      handle: profile.handle,
      role: profile.role,
      location: profile.location,
      timezone: profile.timezone,
      email: profile.email,
      phone: profile.phone,
      github: profile.github,
      linkedin: profile.linkedin ?? "",
      website: profile.website,
      availability: profile.availability,
      available: profile.available,
      summary: profile.summary,
      avatarUrl: profile.avatarUrl,
      avatarPublicId: profile.avatarPublicId,
      highlights: profile.highlights,
    })
  }, [profile, form])

  const onSubmit = async (values: ProfileFormValues) => {
    setServerError(null)
    try {
      const res = await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      })
      if (!res.ok) {
        const err = (await res.json()) as { error?: string }
        setServerError(err.error || "Failed to save profile.")
        return
      }
      await onSaved("Profile saved.")
    } catch {
      setServerError("Network error while saving profile.")
    }
  }

  return (
    <Card className="rounded-3xl border border-border/70 bg-card/80 p-6 ring-0">
      <form onSubmit={form.handleSubmit(onSubmit)} noValidate>
        <FieldGroup className="gap-5">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Controller
              name="name"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="prof-name" className="text-xs">
                    Full Name *
                  </FieldLabel>
                  <Input
                    {...field}
                    id="prof-name"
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
              name="handle"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="prof-handle" className="text-xs">
                    Brand Handle *
                  </FieldLabel>
                  <Input
                    {...field}
                    id="prof-handle"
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
              name="role"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field
                  data-invalid={fieldState.invalid}
                  className="sm:col-span-2"
                >
                  <FieldLabel htmlFor="prof-role" className="text-xs">
                    Headline / Role *
                  </FieldLabel>
                  <Input
                    {...field}
                    id="prof-role"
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
              name="location"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="prof-location" className="text-xs">
                    Location *
                  </FieldLabel>
                  <Input
                    {...field}
                    id="prof-location"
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
              name="timezone"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="prof-tz" className="text-xs">
                    Timezone *
                  </FieldLabel>
                  <Input
                    {...field}
                    id="prof-tz"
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
              name="email"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="prof-email" className="text-xs">
                    Email *
                  </FieldLabel>
                  <Input
                    {...field}
                    id="prof-email"
                    type="email"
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
              name="phone"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="prof-phone" className="text-xs">
                    Phone *
                  </FieldLabel>
                  <Input
                    {...field}
                    id="prof-phone"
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
              name="github"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="prof-github" className="text-xs">
                    GitHub URL *
                  </FieldLabel>
                  <Input
                    {...field}
                    id="prof-github"
                    type="url"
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
              name="linkedin"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="prof-linkedin" className="text-xs">
                    LinkedIn URL
                  </FieldLabel>
                  <Input
                    {...field}
                    id="prof-linkedin"
                    type="url"
                    placeholder="https://www.linkedin.com/in/..."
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
              name="availability"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="prof-availability" className="text-xs">
                    Availability Badge Text *
                  </FieldLabel>
                  <Input
                    {...field}
                    id="prof-availability"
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
            name="available"
            control={form.control}
            render={({ field }) => (
              <Field
                orientation="horizontal"
                className="justify-between rounded-2xl border border-border/60 bg-muted/30 px-4 py-3"
              >
                <FieldContent>
                  <FieldLabel
                    htmlFor="prof-available"
                    className="text-xs font-medium"
                  >
                    Show Open-to-Work Status
                  </FieldLabel>
                  <FieldDescription className="text-[11px]">
                    Displays the animated availability pill in your hero.
                  </FieldDescription>
                </FieldContent>
                <Switch
                  id="prof-available"
                  checked={field.value}
                  onCheckedChange={field.onChange}
                />
              </Field>
            )}
          />

          <Controller
            name="summary"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="prof-summary" className="text-xs">
                  Professional Summary *
                </FieldLabel>
                <Textarea
                  {...field}
                  id="prof-summary"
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
            name="avatarUrl"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel className="text-xs">
                  Profile Photo / Avatar (Cloudinary)
                </FieldLabel>
                <CloudinaryUploader
                  value={field.value}
                  publicId={avatarPublicId}
                  cloudinaryConfigured={cloudinaryConfigured}
                  folder="sundicode-portfolio/avatar"
                  onChange={({ url, publicId }) => {
                    field.onChange(url)
                    form.setValue("avatarPublicId", publicId)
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

          {serverError && (
            <FieldError
              className="text-xs"
              errors={[{ message: serverError }]}
            />
          )}

          <div className="flex justify-end">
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
              Save Profile
            </Button>
          </div>
        </FieldGroup>
      </form>
    </Card>
  )
}

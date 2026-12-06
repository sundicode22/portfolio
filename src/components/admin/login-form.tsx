"use client"

import * as React from "react"
import { Controller, useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { motion } from "framer-motion"
import { Loader2, Lock } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { loginFormSchema, type LoginFormValues } from "@/lib/validations"

interface LoginFormProps {
  usingDefaultPassword: boolean
  onSuccess: () => Promise<void>
}

export function LoginForm({ usingDefaultPassword, onSuccess }: LoginFormProps) {
  const [serverError, setServerError] = React.useState<string | null>(null)

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginFormSchema),
    defaultValues: { password: "" },
  })

  const onSubmit = async (values: LoginFormValues) => {
    setServerError(null)
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      })
      const payload = (await res.json()) as {
        authenticated?: boolean
        error?: string
      }
      if (!res.ok || !payload.authenticated) {
        setServerError(payload.error || "Invalid admin password.")
        return
      }
      form.reset()
      await onSuccess()
    } catch {
      setServerError("Unable to sign in right now.")
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      className="mx-auto mt-10 max-w-md"
    >
      <Card className="rounded-3xl border border-border/70 bg-card/85 p-6 ring-0 sm:p-8">
        <CardHeader className="space-y-2 p-0 pb-5 text-center">
          <div className="mx-auto flex size-12 items-center justify-center rounded-2xl border border-border/70 bg-muted/60">
            <Lock className="size-5 text-foreground" />
          </div>
          <CardTitle className="text-xl font-semibold">
            Portfolio Admin
          </CardTitle>
          <CardDescription className="text-xs leading-relaxed">
            Sign in to add projects, upload images to Cloudinary, and update
            dynamic CV sections.
          </CardDescription>
        </CardHeader>

        <CardContent className="p-0">
          <form onSubmit={form.handleSubmit(onSubmit)} noValidate>
            <FieldGroup className="gap-4">
              <Controller
                name="password"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="admin-password" className="text-xs">
                      Admin Password
                    </FieldLabel>
                    <Input
                      {...field}
                      id="admin-password"
                      type="password"
                      placeholder="Enter admin password"
                      aria-invalid={fieldState.invalid}
                      className="h-10 rounded-xl"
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

              {usingDefaultPassword && (
                <p className="rounded-2xl border border-border/60 bg-muted/40 p-3 text-[11px] leading-relaxed text-muted-foreground">
                  No <code className="font-mono">ADMIN_PASSWORD</code> env var
                  detected. Default local password:{" "}
                  <code className="font-mono font-semibold text-foreground">
                    sundicode-admin
                  </code>
                </p>
              )}

              {serverError && (
                <FieldError
                  className="text-xs"
                  errors={[{ message: serverError }]}
                />
              )}

              <Button
                type="submit"
                disabled={form.formState.isSubmitting}
                className="h-10 w-full rounded-full text-sm"
              >
                {form.formState.isSubmitting && (
                  <Loader2 className="mr-2 size-4 animate-spin" />
                )}
                Sign In
              </Button>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </motion.div>
  )
}

import { z } from "zod"

export const PROJECT_CATEGORIES = [
  "Fintech",
  "Logistics",
  "SaaS & Hiring",
  "SaaS",
  "E-Commerce",
  "Infrastructure",
  "API",
  "Other",
] as const

const optionalUrlSchema = z
  .string()
  .trim()
  .refine(
    (val) => {
      if (!val) return true
      try {
        const parsed = new URL(val)
        return parsed.protocol === "http:" || parsed.protocol === "https:"
      } catch {
        return false
      }
    },
    { message: "Must be a valid http:// or https:// URL." }
  )

const optionalMediaUrlSchema = z
  .string()
  .trim()
  .refine(
    (val) => {
      if (!val) return true
      if (val.startsWith("/")) return true
      try {
        const parsed = new URL(val)
        return parsed.protocol === "http:" || parsed.protocol === "https:"
      } catch {
        return false
      }
    },
    { message: "Must be a valid image URL or uploaded path." }
  )

const requiredHttpUrlSchema = z
  .string()
  .trim()
  .min(1, "URL is required.")
  .refine(
    (val) => {
      try {
        const parsed = new URL(val)
        return parsed.protocol === "http:" || parsed.protocol === "https:"
      } catch {
        return false
      }
    },
    { message: "Must be a valid http:// or https:// URL." }
  )

export const loginFormSchema = z.object({
  password: z.string().min(1, "Admin password is required."),
})

export type LoginFormValues = z.infer<typeof loginFormSchema>

export const projectFormSchema = z.object({
  id: z.string().optional(),
  title: z
    .string()
    .trim()
    .min(2, "Title must be at least 2 characters.")
    .max(100, "Title must be 100 characters or less."),
  slug: z
    .string()
    .trim()
    .max(120, "Slug must be 120 characters or less.")
    .refine(
      (val) => !val || /^[a-z0-9-]+$/i.test(val),
      "Slug can only contain letters, numbers, and hyphens."
    ),
  tagline: z
    .string()
    .trim()
    .min(4, "Tagline must be at least 4 characters.")
    .max(180, "Tagline must be 180 characters or less."),
  description: z
    .string()
    .trim()
    .max(2000, "Description must be 2000 characters or less."),
  category: z.enum(PROJECT_CATEGORIES),
  stackText: z
    .string()
    .trim()
    .refine(
      (val) =>
        val
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean).length > 0,
      "Add at least one technology (comma-separated)."
    ),
  platformsText: z
    .string()
    .trim()
    .refine(
      (val) =>
        val
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean).length > 0,
      "Add at least one platform (e.g. Web, Android)."
    ),
  liveUrl: optionalUrlSchema,
  playStoreUrl: optionalUrlSchema,
  githubUrl: optionalUrlSchema,
  imageUrl: optionalMediaUrlSchema,
  imagePublicId: z.string().optional(),
  highlightsText: z
    .string()
    .max(2000, "Highlights must be 2000 characters or less."),
  featured: z.boolean(),
  published: z.boolean(),
  order: z
    .number()
    .int("Order must be a whole number.")
    .min(1, "Order must be at least 1.")
    .max(999, "Order must be 999 or less."),
})

export type ProjectFormValues = z.infer<typeof projectFormSchema>

export const projectApiSchema = z.object({
  title: z.string().trim().min(2).max(100),
  slug: z.string().trim().max(120).optional(),
  tagline: z.string().trim().min(4).max(180),
  description: z.string().trim().max(2000).optional(),
  category: z.enum(PROJECT_CATEGORIES),
  stack: z.array(z.string().trim().min(1)).min(1),
  platforms: z.array(z.string().trim().min(1)).min(1),
  liveUrl: optionalUrlSchema.optional(),
  playStoreUrl: optionalUrlSchema.optional(),
  githubUrl: optionalUrlSchema.optional(),
  imageUrl: optionalMediaUrlSchema.optional(),
  imagePublicId: z.string().optional(),
  highlights: z.array(z.string().trim().min(1)).optional(),
  featured: z.boolean().optional(),
  published: z.boolean().optional(),
  order: z.number().int().min(1).max(999).optional(),
})

export const experienceFormSchema = z.object({
  id: z.string().optional(),
  role: z
    .string()
    .trim()
    .min(2, "Role title must be at least 2 characters.")
    .max(120, "Role title must be 120 characters or less."),
  company: z
    .string()
    .trim()
    .min(2, "Company name must be at least 2 characters.")
    .max(120, "Company name must be 120 characters or less."),
  period: z
    .string()
    .trim()
    .min(2, "Period is required (e.g. Jan 2025 – Present).")
    .max(60, "Period must be 60 characters or less."),
  location: z.string().trim().max(80, "Location must be 80 characters or less."),
  summary: z.string().trim().max(600, "Summary must be 600 characters or less."),
  highlightsText: z
    .string()
    .max(2000, "Highlights must be 2000 characters or less."),
  current: z.boolean(),
  order: z
    .number()
    .int("Order must be a whole number.")
    .min(1, "Order must be at least 1.")
    .max(999, "Order must be 999 or less."),
})

export type ExperienceFormValues = z.infer<typeof experienceFormSchema>

export const experienceApiSchema = z.object({
  role: z.string().trim().min(2).max(120),
  company: z.string().trim().min(2).max(120),
  period: z.string().trim().min(2).max(60),
  location: z.string().trim().max(80).optional(),
  summary: z.string().trim().max(600).optional(),
  highlights: z.array(z.string().trim().min(1)).optional(),
  current: z.boolean().optional(),
  order: z.number().int().min(1).max(999).optional(),
})

export const profileFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Full name must be at least 2 characters.")
    .max(100, "Full name must be 100 characters or less."),
  handle: z
    .string()
    .trim()
    .min(2, "Handle must be at least 2 characters.")
    .max(40, "Handle must be 40 characters or less.")
    .regex(
      /^[a-z0-9_-]+$/i,
      "Handle may only contain letters, numbers, hyphens, and underscores."
    ),
  role: z
    .string()
    .trim()
    .min(2, "Headline is required.")
    .max(140, "Headline must be 140 characters or less."),
  location: z
    .string()
    .trim()
    .min(2, "Location is required.")
    .max(100, "Location must be 100 characters or less."),
  timezone: z
    .string()
    .trim()
    .min(2, "Timezone is required.")
    .max(40, "Timezone must be 40 characters or less."),
  email: z.string().trim().email("Enter a valid email address."),
  phone: z
    .string()
    .trim()
    .min(5, "Phone number must be at least 5 characters.")
    .max(40, "Phone number must be 40 characters or less."),
  github: requiredHttpUrlSchema,
  linkedin: optionalUrlSchema,
  website: optionalUrlSchema,
  availability: z
    .string()
    .trim()
    .min(2, "Availability text is required.")
    .max(120, "Availability text must be 120 characters or less."),
  available: z.boolean(),
  summary: z
    .string()
    .trim()
    .min(20, "Summary must be at least 20 characters.")
    .max(1200, "Summary must be 1200 characters or less."),
  avatarUrl: optionalMediaUrlSchema,
  avatarPublicId: z.string().optional(),
  highlights: z.array(
    z.object({
      label: z.string().trim().min(1, "Label is required."),
      value: z.string().trim().min(1, "Value is required."),
    })
  ),
})

export type ProfileFormValues = z.infer<typeof profileFormSchema>

export const skillsAndEducationFormSchema = z.object({
  skillGroups: z.array(
    z.object({
      id: z.string().min(1),
      category: z
        .string()
        .trim()
        .min(1, "Skill group category is required.")
        .max(60),
      itemsText: z
        .string()
        .trim()
        .refine(
          (val) =>
            val
              .split(",")
              .map((s) => s.trim())
              .filter(Boolean).length > 0,
          "Add at least one skill."
        ),
    })
  ),
  education: z.array(
    z.object({
      id: z.string().min(1),
      degree: z
        .string()
        .trim()
        .min(2, "Degree or certificate is required.")
        .max(140),
      institution: z
        .string()
        .trim()
        .min(2, "Institution is required.")
        .max(140),
      period: z.string().trim().max(60).optional(),
    })
  ),
  languages: z.array(
    z.object({
      id: z.string().min(1),
      name: z.string().trim().min(2, "Language name is required.").max(60),
      level: z
        .string()
        .trim()
        .min(2, "Proficiency level is required.")
        .max(60),
    })
  ),
})

export type SkillsAndEducationFormValues = z.infer<
  typeof skillsAndEducationFormSchema
>

export const skillsApiSchema = z.object({
  skillGroups: z.array(
    z.object({
      id: z.string().min(1),
      category: z.string().trim().min(1).max(60),
      items: z.array(z.string().trim().min(1)).min(1),
    })
  ),
})

export const educationApiSchema = z.object({
  education: z
    .array(
      z.object({
        id: z.string().min(1),
        degree: z.string().trim().min(2).max(140),
        institution: z.string().trim().min(2).max(140),
        period: z.string().trim().max(60).optional(),
      })
    )
    .optional(),
  languages: z
    .array(
      z.object({
        id: z.string().min(1),
        name: z.string().trim().min(2).max(60),
        level: z.string().trim().min(2).max(60),
      })
    )
    .optional(),
})

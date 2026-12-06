export type ProjectCategory =
  | "Fintech"
  | "Logistics"
  | "SaaS & Hiring"
  | "SaaS"
  | "E-Commerce"
  | "Infrastructure"
  | "API"
  | "Other"

export interface ProfileData {
  name: string
  handle: string
  role: string
  location: string
  timezone: string
  email: string
  phone: string
  github: string
  linkedin?: string
  website: string
  availability: string
  available: boolean
  summary: string
  avatarUrl: string
  avatarPublicId?: string
  highlights: {
    label: string
    value: string
  }[]
}

export interface ProjectItem {
  id: string
  slug: string
  title: string
  tagline: string
  description: string
  category: ProjectCategory
  stack: string[]
  platforms: string[]
  liveUrl?: string
  playStoreUrl?: string
  githubUrl?: string
  imageUrl?: string
  imagePublicId?: string
  highlights: string[]
  featured: boolean
  published: boolean
  order: number
  createdAt: string
  updatedAt: string
}

export interface ExperienceItem {
  id: string
  role: string
  company: string
  period: string
  location?: string
  summary?: string
  highlights: string[]
  current?: boolean
  order: number
}

export interface SkillGroup {
  id: string
  category: string
  items: string[]
}

export interface EducationItem {
  id: string
  degree: string
  institution: string
  period?: string
}

export interface LanguageItem {
  id: string
  name: string
  level: string
}

export interface PortfolioData {
  profile: ProfileData
  projects: ProjectItem[]
  experiences: ExperienceItem[]
  skillGroups: SkillGroup[]
  education: EducationItem[]
  languages: LanguageItem[]
  updatedAt: string
}

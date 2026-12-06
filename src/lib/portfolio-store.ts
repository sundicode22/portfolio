import fs from "node:fs/promises"
import path from "node:path"
import crypto from "node:crypto"
import { SEED_PORTFOLIO } from "@/lib/seed-data"
import type {
  EducationItem,
  ExperienceItem,
  LanguageItem,
  PortfolioData,
  ProfileData,
  ProjectItem,
  SkillGroup,
} from "@/types/portfolio"

const DATA_DIR = path.join(process.cwd(), "data")
const DATA_FILE = path.join(DATA_DIR, "portfolio.json")

let writeQueue: Promise<unknown> = Promise.resolve()

function enqueueWrite<T>(task: () => Promise<T>): Promise<T> {
  const next = writeQueue.then(task, task)
  writeQueue = next.then(
    () => undefined,
    () => undefined
  )
  return next
}

async function ensureDataFile(): Promise<PortfolioData> {
  try {
    const raw = await fs.readFile(DATA_FILE, "utf8")
    return JSON.parse(raw) as PortfolioData
  } catch (err: unknown) {
    const code = (err as NodeJS.ErrnoException).code
    if (code === "ENOENT") {
      await fs.mkdir(DATA_DIR, { recursive: true })
      await fs.writeFile(
        DATA_FILE,
        JSON.stringify(SEED_PORTFOLIO, null, 2),
        "utf8"
      )
      return structuredClone(SEED_PORTFOLIO)
    }
    throw err
  }
}

export async function readPortfolio(): Promise<PortfolioData> {
  const data = await ensureDataFile()
  return {
    ...data,
    projects: [...data.projects].sort((a, b) => a.order - b.order),
    experiences: [...data.experiences].sort((a, b) => a.order - b.order),
  }
}

async function writePortfolio(data: PortfolioData): Promise<PortfolioData> {
  const updated: PortfolioData = {
    ...data,
    updatedAt: new Date().toISOString(),
  }
  await fs.mkdir(DATA_DIR, { recursive: true })
  const tmpPath = `${DATA_FILE}.${crypto.randomUUID()}.tmp`
  await fs.writeFile(tmpPath, JSON.stringify(updated, null, 2), "utf8")
  await fs.rename(tmpPath, DATA_FILE)
  return updated
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "")
}

export async function updateProfile(
  patch: Partial<ProfileData>
): Promise<PortfolioData> {
  return enqueueWrite(async () => {
    const data = await ensureDataFile()
    const next: PortfolioData = {
      ...data,
      profile: {
        ...data.profile,
        ...patch,
      },
    }
    return writePortfolio(next)
  })
}

export async function createProject(
  input: Omit<ProjectItem, "id" | "slug" | "createdAt" | "updatedAt"> & {
    slug?: string
  }
): Promise<{ portfolio: PortfolioData; project: ProjectItem }> {
  return enqueueWrite(async () => {
    const data = await ensureDataFile()
    const now = new Date().toISOString()
    const baseSlug = slugify(input.slug || input.title) || `project-${Date.now()}`
    const existingSlugs = new Set(data.projects.map((p) => p.slug))
    let uniqueSlug = baseSlug
    let counter = 2
    while (existingSlugs.has(uniqueSlug)) {
      uniqueSlug = `${baseSlug}-${counter++}`
    }

    const project: ProjectItem = {
      ...input,
      id: crypto.randomUUID(),
      slug: uniqueSlug,
      createdAt: now,
      updatedAt: now,
    }

    const portfolio = await writePortfolio({
      ...data,
      projects: [...data.projects, project],
    })
    return { portfolio, project }
  })
}

export async function updateProject(
  id: string,
  patch: Partial<Omit<ProjectItem, "id" | "createdAt">>
): Promise<{ portfolio: PortfolioData; project: ProjectItem | null }> {
  return enqueueWrite(async () => {
    const data = await ensureDataFile()
    const idx = data.projects.findIndex((p) => p.id === id)
    if (idx === -1) {
      return { portfolio: data, project: null }
    }
    const existing = data.projects[idx]
    const updatedProject: ProjectItem = {
      ...existing,
      ...patch,
      id: existing.id,
      slug: patch.slug ? slugify(patch.slug) : existing.slug,
      updatedAt: new Date().toISOString(),
    }
    const projects = [...data.projects]
    projects[idx] = updatedProject
    const portfolio = await writePortfolio({ ...data, projects })
    return { portfolio, project: updatedProject }
  })
}

export async function deleteProject(
  id: string
): Promise<{ portfolio: PortfolioData; deleted: ProjectItem | null }> {
  return enqueueWrite(async () => {
    const data = await ensureDataFile()
    const target = data.projects.find((p) => p.id === id) ?? null
    if (!target) return { portfolio: data, deleted: null }
    const portfolio = await writePortfolio({
      ...data,
      projects: data.projects.filter((p) => p.id !== id),
    })
    return { portfolio, deleted: target }
  })
}

export async function createExperience(
  input: Omit<ExperienceItem, "id">
): Promise<{ portfolio: PortfolioData; experience: ExperienceItem }> {
  return enqueueWrite(async () => {
    const data = await ensureDataFile()
    const experience: ExperienceItem = {
      ...input,
      id: crypto.randomUUID(),
    }
    const portfolio = await writePortfolio({
      ...data,
      experiences: [...data.experiences, experience],
    })
    return { portfolio, experience }
  })
}

export async function updateExperience(
  id: string,
  patch: Partial<Omit<ExperienceItem, "id">>
): Promise<{ portfolio: PortfolioData; experience: ExperienceItem | null }> {
  return enqueueWrite(async () => {
    const data = await ensureDataFile()
    const idx = data.experiences.findIndex((e) => e.id === id)
    if (idx === -1) return { portfolio: data, experience: null }
    const updated: ExperienceItem = {
      ...data.experiences[idx],
      ...patch,
      id,
    }
    const experiences = [...data.experiences]
    experiences[idx] = updated
    const portfolio = await writePortfolio({ ...data, experiences })
    return { portfolio, experience: updated }
  })
}

export async function deleteExperience(
  id: string
): Promise<{ portfolio: PortfolioData; deleted: boolean }> {
  return enqueueWrite(async () => {
    const data = await ensureDataFile()
    const exists = data.experiences.some((e) => e.id === id)
    if (!exists) return { portfolio: data, deleted: false }
    const portfolio = await writePortfolio({
      ...data,
      experiences: data.experiences.filter((e) => e.id !== id),
    })
    return { portfolio, deleted: true }
  })
}

export async function replaceSkillGroups(
  skillGroups: SkillGroup[]
): Promise<PortfolioData> {
  return enqueueWrite(async () => {
    const data = await ensureDataFile()
    return writePortfolio({ ...data, skillGroups })
  })
}

export async function replaceEducationAndLanguages(payload: {
  education?: EducationItem[]
  languages?: LanguageItem[]
}): Promise<PortfolioData> {
  return enqueueWrite(async () => {
    const data = await ensureDataFile()
    return writePortfolio({
      ...data,
      education: payload.education ?? data.education,
      languages: payload.languages ?? data.languages,
    })
  })
}

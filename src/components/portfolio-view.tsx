"use client"

import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  ArrowDownRight,
  ArrowUpRight,
  Briefcase,
  Check,
  ChevronDown,
  Download,
  ExternalLink,
  Globe,
  GraduationCap,
  Layers,
  Mail,
  MapPin,
  Phone,
  Search,
  Smartphone,
  Sparkles,
  Terminal,
  X,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardDescription,
  CardTitle,
} from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { SiteHeader } from "@/components/site-header"
import { SkillLogo } from "@/components/skill-logo"
import { cn } from "@/lib/utils"
import type { PortfolioData, ProjectItem } from "@/types/portfolio"

const CATEGORY_GRADIENTS: Record<string, string> = {
  Fintech:
    "from-emerald-500/15 via-teal-500/10 to-transparent dark:from-emerald-400/15 dark:via-teal-500/10",
  Logistics:
    "from-sky-500/15 via-blue-500/10 to-transparent dark:from-sky-400/15 dark:via-blue-500/10",
  "SaaS & Hiring":
    "from-violet-500/15 via-indigo-500/10 to-transparent dark:from-violet-400/15 dark:via-indigo-500/10",
  SaaS:
    "from-[#6495ED]/20 via-indigo-500/10 to-transparent dark:from-[#6495ED]/20 dark:via-indigo-500/10",
  "E-Commerce":
    "from-amber-500/15 via-orange-500/10 to-transparent dark:from-amber-400/15 dark:via-orange-500/10",
  Infrastructure:
    "from-zinc-500/15 via-slate-500/10 to-transparent dark:from-zinc-400/15 dark:via-slate-500/10",
  API:
    "from-cyan-500/15 via-[#6495ED]/15 to-transparent dark:from-cyan-400/15 dark:via-[#6495ED]/15",
  Other:
    "from-rose-500/15 via-pink-500/10 to-transparent dark:from-rose-400/15 dark:via-pink-500/10",
}

const fadeUp = {
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
}

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.78-.25.78-.55v-2.16c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.29 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.16 1.18a10.9 10.9 0 0 1 5.76 0c2.19-1.49 3.16-1.18 3.16-1.18.62 1.59.23 2.76.11 3.05.74.8 1.18 1.83 1.18 3.09 0 4.41-2.69 5.39-5.26 5.67.42.36.79 1.07.79 2.15v3.19c0 .31.21.66.79.55A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  )
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z" />
    </svg>
  )
}

export function PortfolioView({ data }: { data: PortfolioData }) {
  const { profile, projects, experiences, skillGroups, education, languages } =
    data

  const publishedProjects = React.useMemo(
    () => projects.filter((p) => p.published),
    [projects]
  )

  const categories = React.useMemo(() => {
    const unique = Array.from(
      new Set([...publishedProjects.map((p) => p.category), "API"])
    )
    return ["All", ...unique]
  }, [publishedProjects])

  const skillCategories = React.useMemo(
    () => ["All", ...skillGroups.map((g) => g.category)],
    [skillGroups]
  )

  const [selectedCategory, setSelectedCategory] = React.useState("All")
  const [selectedSkillCategory, setSelectedSkillCategory] =
    React.useState("All")
  const [skillQuery, setSkillQuery] = React.useState("")
  const [activeProject, setActiveProject] = React.useState<ProjectItem | null>(
    null
  )
  const [copiedEmail, setCopiedEmail] = React.useState(false)
  const [showAllExperience, setShowAllExperience] = React.useState(false)

  const filteredProjects = React.useMemo(() => {
    if (selectedCategory === "All") return publishedProjects
    return publishedProjects.filter((p) => p.category === selectedCategory)
  }, [publishedProjects, selectedCategory])

  const filteredSkillGroups = React.useMemo(() => {
    const q = skillQuery.trim().toLowerCase()
    return skillGroups
      .filter(
        (group) =>
          selectedSkillCategory === "All" ||
          group.category === selectedSkillCategory
      )
      .map((group) => {
        if (!q) return group
        const categoryMatches = group.category.toLowerCase().includes(q)
        const matchingItems = categoryMatches
          ? group.items
          : group.items.filter((item) => item.toLowerCase().includes(q))
        return { ...group, items: matchingItems }
      })
      .filter((group) => group.items.length > 0)
  }, [skillGroups, selectedSkillCategory, skillQuery])

  const visibleExperiences = showAllExperience
    ? experiences
    : experiences.slice(0, 4)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopiedEmail(true)
      setTimeout(() => setCopiedEmail(false), 2200)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <div className="relative min-h-screen bg-background">
      {/* Subtle ambient dot background */}
      <div
        aria-hidden="true"
        className="bg-grid-subtle pointer-events-none fixed inset-0 opacity-45 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]"
      />

      <SiteHeader handle={profile.handle} />

      {/* Centered Container directly on main background */}
      <main className="relative mx-auto w-full max-w-4xl px-4 pt-14 pb-28 sm:px-6 sm:pt-20 sm:pb-32">
        <div className="pointer-events-none absolute top-0 left-1/2 size-80 -translate-x-1/2 rounded-full bg-[#6495ED]/[0.07] blur-3xl dark:bg-[#6495ED]/[0.12]" />

        <div className="relative flex flex-col gap-20 sm:gap-24">
            {/* CENTERED DOCUMENT HEADER / ABOUT ME */}
            <motion.section
              id="overview"
              aria-labelledby="hero-heading"
              initial="initial"
              animate="animate"
              variants={fadeUp}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="scroll-mt-28 flex flex-col items-center py-4 text-center sm:py-6"
            >
              {/* Centered Avatar */}
              <motion.div
                whileHover={{ scale: 1.04 }}
                transition={{ type: "spring", stiffness: 350, damping: 22 }}
                className="relative flex size-24 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-[#6495ED]/40 bg-muted/70 shadow-sm sm:size-28"
              >
                {profile.avatarUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={profile.avatarUrl}
                    alt={`${profile.name} — ${profile.role}`}
                    className="size-full object-cover object-top"
                  />
                ) : (
                  <span className="font-mono text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                    ECS
                  </span>
                )}
              </motion.div>

              {/* Name & Title Below */}
              <h1
                id="hero-heading"
                className="mt-6 text-2xl font-semibold tracking-tight sm:text-3xl"
              >
                {profile.name}
              </h1>
              <p className="mt-2 text-sm font-medium text-[#4b7ee6] sm:text-base dark:text-[#8ab4ff]">
                {profile.role}
              </p>

              {/* Location & Availability */}
              <div className="mt-4 flex flex-wrap items-center justify-center gap-3 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="size-3.5 text-[#6495ED]" />
                  {profile.location} ({profile.timezone})
                </span>

                {profile.available && (
                  <Badge
                    variant="outline"
                    className="h-6 gap-1.5 rounded-full border-[#6495ED]/35 bg-[#6495ED]/10 px-3 text-[11px] font-medium text-[#3b6fd8] dark:border-[#6495ED]/35 dark:bg-[#6495ED]/15 dark:text-[#9ec1ff]"
                  >
                    <span className="relative flex size-1.5">
                      <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#6495ED] opacity-75" />
                      <span className="relative inline-flex size-1.5 rounded-full bg-[#6495ED]" />
                    </span>
                    {profile.availability}
                  </Badge>
                )}
              </div>

              {/* Centered Summary */}
              <p className="mt-6 max-w-2xl text-sm leading-[1.75] text-muted-foreground sm:text-[15px]">
                {profile.summary}
              </p>

              {/* Centered Action Buttons & Clean Icon Links */}
              <div className="mt-8 flex flex-col items-center gap-4">
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <Button
                    onClick={() => {
                      document
                        .getElementById("projects")
                        ?.scrollIntoView({ behavior: "smooth" })
                    }}
                    className="h-9 rounded-full px-5 text-xs font-medium sm:text-sm"
                  >
                    Explore Projects
                    <ArrowDownRight className="ml-1 size-4" />
                  </Button>

                  <a
                    href="/EKEMA%20CHARLES%20SUNDI.pdf"
                    download="EKEMA-CHARLES-SUNDI-CV.pdf"
                    className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#6495ED]/40 bg-[#6495ED]/10 px-4 text-xs font-medium text-[#3b6fd8] transition-colors hover:bg-[#6495ED]/20 sm:text-sm dark:text-[#9ec1ff]"
                  >
                    <Download className="size-3.5" />
                    Download CV
                  </a>
                </div>

                <div className="flex items-center justify-center gap-2.5">
                  <Tooltip>
                    <TooltipTrigger
                      render={
                        <a
                          href={profile.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="GitHub profile"
                          className="inline-flex size-9 items-center justify-center rounded-full border border-border/70 bg-card/70 text-foreground transition-all hover:-translate-y-0.5 hover:border-[#6495ED]/50 hover:text-[#6495ED]"
                        />
                      }
                    >
                      <GitHubIcon className="size-4" />
                    </TooltipTrigger>
                    <TooltipContent side="bottom">GitHub</TooltipContent>
                  </Tooltip>

                  {profile.linkedin && (
                    <Tooltip>
                      <TooltipTrigger
                        render={
                          <a
                            href={profile.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="LinkedIn profile"
                            className="inline-flex size-9 items-center justify-center rounded-full border border-border/70 bg-card/70 text-foreground transition-all hover:-translate-y-0.5 hover:border-[#6495ED]/50 hover:text-[#6495ED]"
                          />
                        }
                      >
                        <LinkedInIcon className="size-4" />
                      </TooltipTrigger>
                      <TooltipContent side="bottom">LinkedIn</TooltipContent>
                    </Tooltip>
                  )}

                  <Tooltip>
                    <TooltipTrigger
                      render={
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={copyEmail}
                          aria-label={`Copy email ${profile.email}`}
                          className="size-9 rounded-full border-border/70 bg-card/70 transition-all hover:-translate-y-0.5 hover:border-[#6495ED]/50 hover:text-[#6495ED]"
                        />
                      }
                    >
                      {copiedEmail ? (
                        <Check className="size-4 text-emerald-500" />
                      ) : (
                        <Mail className="size-4" />
                      )}
                    </TooltipTrigger>
                    <TooltipContent side="bottom">
                      {copiedEmail
                        ? "Email copied!"
                        : `Copy ${profile.email}`}
                    </TooltipContent>
                  </Tooltip>
                </div>
              </div>
            </motion.section>

            <Separator className="bg-border/60" />

            {/* PROJECTS SECTION */}
            <section
              id="projects"
              aria-labelledby="projects-heading"
              className="scroll-mt-28 space-y-7"
            >
              <div className="flex flex-col gap-4">
                <div>
                  <div className="flex items-center gap-2 text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
                    <Layers className="size-3.5 text-[#6495ED]" />
                    01 · Selected Work
                  </div>
                  <h2
                    id="projects-heading"
                    className="mt-1.5 text-xl font-semibold tracking-tight sm:text-2xl"
                  >
                    Products Shipped
                  </h2>
                </div>

                {/* Animated Project Category Filter Pills */}
                <div className="flex flex-wrap items-center gap-2">
                  {categories.map((category) => {
                    const active = selectedCategory === category
                    return (
                      <button
                        key={category}
                        type="button"
                        onClick={() => setSelectedCategory(category)}
                        className={cn(
                          "relative cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
                          active
                            ? "border-transparent text-white"
                            : "border-border/70 bg-muted/35 text-muted-foreground hover:bg-muted/70 hover:text-foreground"
                        )}
                      >
                        {active && (
                          <motion.span
                            layoutId="project-category-pill"
                            transition={{
                              type: "spring",
                              stiffness: 400,
                              damping: 32,
                            }}
                            className="absolute inset-0 rounded-full bg-[#6495ED] shadow-xs shadow-[#6495ED]/30"
                          />
                        )}
                        <span className="relative z-10">{category}</span>
                      </button>
                    )
                  })}
                </div>
              </div>

              {filteredProjects.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-border/70 px-4 py-8 text-center text-xs text-muted-foreground">
                  No projects published under {selectedCategory} yet.
                </div>
              ) : (
              <motion.div
                layout
                className="grid grid-cols-1 gap-5 md:grid-cols-2"
              >
                <AnimatePresence mode="popLayout">
                  {filteredProjects.map((project, index) => {
                    const gradient =
                      CATEGORY_GRADIENTS[project.category] ??
                      CATEGORY_GRADIENTS.Other

                    return (
                      <motion.article
                        key={project.id}
                        layout
                        initial={{ opacity: 0, scale: 0.96, y: 12 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.96 }}
                        transition={{
                          duration: 0.25,
                          delay: Math.min(index * 0.04, 0.2),
                        }}
                      >
                        <Card
                          onClick={() => setActiveProject(project)}
                          className="card-border-beam group flex h-full cursor-pointer flex-col justify-between rounded-3xl border border-border/60 bg-card/70 p-4 ring-0 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#6495ED]/10"
                        >
                          <div className="space-y-3.5">
                            {project.imageUrl ? (
                              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-border/50 bg-muted">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                  src={project.imageUrl}
                                  alt={`${project.title} — ${project.tagline}`}
                                  loading="lazy"
                                  className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                                />
                              </div>
                            ) : (
                              <div
                                className={cn(
                                  "relative flex h-24 items-end justify-between overflow-hidden rounded-2xl border border-border/50 bg-gradient-to-br p-3.5",
                                  gradient
                                )}
                              >
                                <div className="flex flex-wrap items-center gap-1.5">
                                  {project.platforms.map((platform) => (
                                    <span
                                      key={platform}
                                      className="inline-flex items-center gap-1 rounded-full bg-background/85 px-2.5 py-0.5 text-[11px] font-medium text-foreground shadow-2xs backdrop-blur-sm"
                                    >
                                      {platform
                                        .toLowerCase()
                                        .includes("android") ? (
                                        <Smartphone className="size-3" />
                                      ) : platform
                                          .toLowerCase()
                                          .includes("api") ? (
                                        <Terminal className="size-3" />
                                      ) : (
                                        <Globe className="size-3" />
                                      )}
                                      {platform}
                                    </span>
                                  ))}
                                </div>
                                <span className="font-mono text-[11px] font-medium text-muted-foreground">
                                  {project.category}
                                </span>
                              </div>
                            )}

                            <div className="space-y-1.5 px-1">
                              <div className="flex items-start justify-between gap-2">
                                <div className="flex items-center gap-2">
                                  <CardTitle className="text-base font-semibold tracking-tight">
                                    {project.title}
                                  </CardTitle>
                                  {project.featured && (
                                    <Badge
                                      variant="secondary"
                                      className="h-5 rounded-full px-2 text-[10px] font-medium"
                                    >
                                      <Sparkles className="mr-0.5 size-2.5 text-[#6495ED]" />
                                      Featured
                                    </Badge>
                                  )}
                                </div>
                                <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
                              </div>

                              <CardDescription className="line-clamp-2 text-[13px] leading-relaxed">
                                {project.tagline}
                              </CardDescription>
                            </div>
                          </div>

                          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border/50 px-1 pt-3">
                            <div className="flex flex-wrap gap-1.5">
                              {project.stack.slice(0, 3).map((tech) => (
                                <Badge
                                  key={tech}
                                  variant="outline"
                                  className="h-6 gap-1.5 rounded-full border-border/70 bg-muted/30 px-2.5 py-0.5 text-[11px] font-normal"
                                >
                                  <SkillLogo name={tech} className="size-3 shrink-0" />
                                  {tech}
                                </Badge>
                              ))}
                              {project.stack.length > 3 && (
                                <Badge
                                  variant="outline"
                                  className="rounded-full border-border/70 px-2 py-0.5 text-[11px] text-muted-foreground"
                                >
                                  +{project.stack.length - 3}
                                </Badge>
                              )}
                            </div>

                            {project.liveUrl && (
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                className="inline-flex items-center gap-1 text-xs font-medium text-[#4b7ee6] transition-colors hover:text-[#6495ED] dark:text-[#8ab4ff]"
                              >
                                Live
                                <ExternalLink className="size-3" />
                              </a>
                            )}
                          </div>
                        </Card>
                      </motion.article>
                    )
                  })}
                </AnimatePresence>
              </motion.div>
              )}
            </section>

            <Separator className="bg-border/60" />

            {/* EXPERIENCE TIMELINE (Document Section) */}
            <section
              id="experience"
              aria-labelledby="experience-heading"
              className="scroll-mt-28 space-y-7"
            >
              <div>
                <div className="flex items-center gap-2 text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
                  <Briefcase className="size-3.5 text-[#6495ED]" />
                  02 · Career Track
                </div>
                <h2
                  id="experience-heading"
                  className="mt-1.5 text-xl font-semibold tracking-tight sm:text-2xl"
                >
                  Professional Experience
                </h2>
              </div>

              <div className="relative space-y-8 pl-1 before:absolute before:top-2 before:bottom-2 before:left-[11px] before:w-px before:bg-border/80">
                <AnimatePresence initial={false}>
                  {visibleExperiences.map((exp, idx) => (
                    <motion.div
                      key={exp.id}
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{
                        duration: 0.3,
                        delay: Math.min(idx * 0.05, 0.2),
                      }}
                      className="relative pl-7"
                    >
                      <span
                        className={cn(
                          "absolute top-1.5 left-0 flex size-3.5 items-center justify-center rounded-full border-2 bg-background",
                          exp.current
                            ? "border-[#6495ED]"
                            : "border-muted-foreground/45"
                        )}
                      >
                        {exp.current && (
                          <span className="size-1.5 rounded-full bg-[#6495ED]" />
                        )}
                      </span>

                      <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                        <div>
                          <h3 className="text-sm font-semibold tracking-tight sm:text-base">
                            {exp.role}
                          </h3>
                          <p className="text-xs font-medium text-muted-foreground sm:text-sm">
                            {exp.company}
                            {exp.location ? ` · ${exp.location}` : ""}
                          </p>
                        </div>
                        <Badge
                          variant="secondary"
                          className="w-fit rounded-full px-2.5 py-0.5 font-mono text-[11px] font-normal"
                        >
                          {exp.period}
                        </Badge>
                      </div>

                      {exp.summary && (
                        <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                          {exp.summary}
                        </p>
                      )}

                      {exp.highlights.length > 0 && (
                        <ul className="mt-2 space-y-1 text-xs leading-relaxed text-muted-foreground sm:text-[13px]">
                          {exp.highlights.map((bullet, bIdx) => (
                            <li key={bIdx} className="flex gap-2">
                              <span className="mt-2 size-1 shrink-0 rounded-full bg-muted-foreground/50" />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              {experiences.length > 4 && (
                <div className="flex justify-center pt-1">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowAllExperience((prev) => !prev)}
                    className="rounded-full px-4 text-xs"
                  >
                    {showAllExperience
                      ? "Show fewer roles"
                      : `Show all ${experiences.length} roles`}
                    <ChevronDown
                      className={cn(
                        "ml-1 size-3.5 transition-transform duration-200",
                        showAllExperience && "rotate-180"
                      )}
                    />
                  </Button>
                </div>
              )}
            </section>

            <Separator className="bg-border/60" />

            {/* FILTERABLE TECHNICAL SKILLS SECTION */}
            <section
              id="skills"
              aria-labelledby="skills-heading"
              className="scroll-mt-28 space-y-7"
            >
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <div className="flex items-center gap-2 text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
                    <Terminal className="size-3.5 text-[#6495ED]" />
                    03 · Capabilities
                  </div>
                  <h2
                    id="skills-heading"
                    className="mt-1.5 text-xl font-semibold tracking-tight sm:text-2xl"
                  >
                    Technical Skills &amp; Frameworks
                  </h2>
                </div>

                {/* Framework / Skill Search Filter */}
                <div className="relative w-full sm:w-64">
                  <Search className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    type="search"
                    value={skillQuery}
                    onChange={(e) => setSkillQuery(e.target.value)}
                    placeholder="Filter frameworks (e.g. Next.js, Go)..."
                    aria-label="Filter frameworks and technical skills"
                    className="h-8 rounded-full pr-8 pl-8 text-xs"
                  />
                  {skillQuery && (
                    <button
                      type="button"
                      onClick={() => setSkillQuery("")}
                      aria-label="Clear skill filter"
                      className="absolute top-1/2 right-2.5 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    >
                      <X className="size-3.5" />
                    </button>
                  )}
                </div>
              </div>

              {/* Animated Category Filter Pills for Skills */}
              <div className="flex flex-wrap items-center gap-2">
                {skillCategories.map((category) => {
                  const active = selectedSkillCategory === category
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setSelectedSkillCategory(category)}
                      className={cn(
                        "relative cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
                        active
                          ? "border-transparent text-white"
                          : "border-border/70 bg-muted/35 text-muted-foreground hover:bg-muted/70 hover:text-foreground"
                      )}
                    >
                      {active && (
                        <motion.span
                          layoutId="skill-category-pill"
                          transition={{
                            type: "spring",
                            stiffness: 400,
                            damping: 32,
                          }}
                          className="absolute inset-0 rounded-full bg-[#6495ED] shadow-xs shadow-[#6495ED]/30"
                        />
                      )}
                      <span className="relative z-10">{category}</span>
                    </button>
                  )
                })}
              </div>

              {/* Document-style Structured Skills List */}
              {filteredSkillGroups.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-border/70 px-4 py-6 text-center text-xs text-muted-foreground">
                  No skills or frameworks matched &ldquo;{skillQuery}&rdquo;.
                </div>
              ) : (
                <motion.div layout className="divide-y divide-border/50">
                  <AnimatePresence mode="popLayout">
                    {filteredSkillGroups.map((group) => (
                      <motion.div
                        key={group.id}
                        layout
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.2 }}
                        className="grid grid-cols-1 gap-2 py-3.5 first:pt-1 last:pb-1 sm:grid-cols-[190px_1fr] sm:items-baseline sm:gap-4"
                      >
                        <h3 className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                          {group.category}
                        </h3>
                        <div className="flex flex-wrap gap-2.5">
                          {group.items.map((skill) => {
                            const highlighted =
                              skillQuery.trim().length > 0 &&
                              skill
                                .toLowerCase()
                                .includes(skillQuery.trim().toLowerCase())
                            return (
                              <span
                                key={skill}
                                className={cn(
                                  "inline-flex h-9 items-center gap-2.5 rounded-full border px-3.5 py-1.5 text-[13px] font-normal transition-colors",
                                  highlighted
                                    ? "border-transparent bg-[#6495ED] text-white shadow-xs"
                                    : "border-border/70 bg-card/60 text-foreground hover:bg-muted/70"
                                )}
                              >
                                <SkillLogo name={skill} className="size-5 shrink-0" />
                                <span>{skill}</span>
                              </span>
                            )
                          })}
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </motion.div>
              )}

              {/* Education & Languages directly on main background */}
              <div className="grid grid-cols-1 gap-8 border-t border-border/50 pt-8 sm:grid-cols-3">
                <div className="space-y-3 sm:col-span-2">
                  <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                    <GraduationCap className="size-4 text-[#6495ED]" />
                    Education
                  </div>
                  <ul className="space-y-2.5">
                    {education.map((edu) => (
                      <li key={edu.id} className="text-sm">
                        <p className="font-medium text-foreground">
                          {edu.degree}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {edu.institution}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-3 border-t border-border/50 pt-4 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-6">
                  <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                    <Globe className="size-4 text-[#6495ED]" />
                    Languages
                  </div>
                  <ul className="space-y-2.5">
                    {languages.map((lang) => (
                      <li
                        key={lang.id}
                        className="flex items-center justify-between text-sm"
                      >
                        <span className="font-medium">{lang.name}</span>
                        <Badge
                          variant="outline"
                          className="rounded-full text-xs"
                        >
                          {lang.level}
                        </Badge>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            <Separator className="bg-border/60" />

            {/* DOCUMENT FOOTER / CONTACT */}
            <footer id="contact" className="scroll-mt-28 space-y-8">
              <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
                <div className="space-y-1.5">
                  <h2 className="text-xl font-semibold tracking-tight">
                    Let&apos;s build something reliable.
                  </h2>
                  <p className="max-w-md text-xs leading-relaxed text-muted-foreground sm:text-sm">
                    {profile.availability}. Reach out directly for web, mobile,
                    fintech, or backend architecture work.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <a
                    href={`mailto:${profile.email}`}
                    className="btn-cornflower-shiny inline-flex h-9 items-center gap-1.5 rounded-full px-4 text-xs font-medium transition-all active:scale-95"
                  >
                    <Mail className="size-3.5" />
                    Email Me
                  </a>
                  <a
                    href="/EKEMA%20CHARLES%20SUNDI.pdf"
                    download="EKEMA-CHARLES-SUNDI-CV.pdf"
                    className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#6495ED]/40 bg-[#6495ED]/10 px-4 text-xs font-medium text-[#3b6fd8] transition-colors hover:bg-[#6495ED]/20 dark:text-[#9ec1ff]"
                  >
                    <Download className="size-3.5" />
                    Download CV
                  </a>
                  <a
                    href={`tel:${profile.phone.replace(/\s+/g, "")}`}
                    className="inline-flex h-9 items-center gap-1.5 rounded-full border border-border/70 bg-background/70 px-4 text-xs font-medium transition-colors hover:bg-muted"
                  >
                    <Phone className="size-3.5" />
                    {profile.phone}
                  </a>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border/50 pt-4 text-xs text-muted-foreground">
                <span>
                  © {new Date().getFullYear()} {profile.name} · {profile.handle}
                </span>
                <div className="flex items-center gap-3">
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="inline-flex items-center gap-1.5 hover:text-foreground"
                  >
                    <GitHubIcon className="size-3.5" />
                    GitHub
                  </a>
                  {profile.linkedin && (
                    <a
                      href={profile.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="LinkedIn"
                      className="inline-flex items-center gap-1.5 hover:text-foreground"
                    >
                      <LinkedInIcon className="size-3.5" />
                      LinkedIn
                    </a>
                  )}
                  <a
                    href={`mailto:${profile.email}`}
                    className="hover:text-foreground"
                  >
                    {profile.email}
                  </a>
                </div>
              </div>
            </footer>
          </div>
      </main>

      {/* PROJECT DETAILS MODAL */}
      <Dialog
        open={Boolean(activeProject)}
        onOpenChange={(open) => {
          if (!open) setActiveProject(null)
        }}
      >
        <DialogContent className="max-h-[88vh] overflow-y-auto rounded-3xl p-6 sm:max-w-lg">
          {activeProject && (
            <>
              <DialogHeader className="space-y-2 text-left">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="secondary" className="rounded-full text-xs">
                    {activeProject.category}
                  </Badge>
                  {activeProject.platforms.map((platform) => (
                    <Badge
                      key={platform}
                      variant="outline"
                      className="rounded-full text-xs"
                    >
                      {platform}
                    </Badge>
                  ))}
                </div>
                <DialogTitle className="text-xl font-semibold tracking-tight">
                  {activeProject.title}
                </DialogTitle>
                <DialogDescription className="text-sm">
                  {activeProject.tagline}
                </DialogDescription>
              </DialogHeader>

              {activeProject.imageUrl && (
                <div className="overflow-hidden rounded-2xl border border-border/60 bg-muted">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={activeProject.imageUrl}
                    alt={activeProject.title}
                    className="aspect-[16/9] w-full object-cover"
                  />
                </div>
              )}

              <div className="space-y-4 text-sm">
                <p className="leading-relaxed text-muted-foreground">
                  {activeProject.description}
                </p>

                {activeProject.highlights.length > 0 && (
                  <div className="space-y-2 rounded-2xl border border-border/60 bg-muted/35 p-4">
                    <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                      Key Highlights
                    </p>
                    <ul className="space-y-1.5 text-xs leading-relaxed text-foreground sm:text-[13px]">
                      {activeProject.highlights.map((item, idx) => (
                        <li key={idx} className="flex gap-2">
                          <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="space-y-2">
                  <p className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                    Tech Stack
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {activeProject.stack.map((tech) => (
                      <Badge
                        key={tech}
                        variant="outline"
                        className="h-7 gap-1.5 rounded-full px-3 py-0.5 text-xs"
                      >
                        <SkillLogo name={tech} className="size-3.5 shrink-0" />
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 pt-2">
                  {activeProject.liveUrl && (
                    <a
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-cornflower-shiny inline-flex h-9 items-center gap-1.5 rounded-full px-4 text-xs font-medium transition-all active:scale-95"
                    >
                      <Globe className="size-3.5" />
                      Visit Live
                      <ExternalLink className="size-3" />
                    </a>
                  )}
                  {activeProject.playStoreUrl && (
                    <a
                      href={activeProject.playStoreUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-9 items-center gap-1.5 rounded-full border border-border/70 bg-background px-4 text-xs font-medium transition-colors hover:bg-muted"
                    >
                      <Smartphone className="size-3.5" />
                      Google Play
                      <ExternalLink className="size-3" />
                    </a>
                  )}
                  {activeProject.githubUrl && (
                    <a
                      href={activeProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-9 items-center gap-1.5 rounded-full border border-border/70 bg-background px-4 text-xs font-medium transition-colors hover:bg-muted"
                    >
                      <GitHubIcon className="size-3.5" />
                      Source
                      <ExternalLink className="size-3" />
                    </a>
                  )}
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}

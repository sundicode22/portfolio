"use client"

import * as React from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, ArrowUpRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { ThemeToggle } from "@/components/theme-toggle"
import { cn } from "@/lib/utils"

export interface NavItem {
  id: string
  label: string
  href: string
}

const NAV_ITEMS: NavItem[] = [
  { id: "overview", label: "Overview", href: "#overview" },
  { id: "projects", label: "Projects", href: "#projects" },
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "contact", label: "Contact", href: "#contact" },
]

interface SiteHeaderProps {
  handle?: string
}

export function SiteHeader({ handle = "sundicode" }: SiteHeaderProps) {
  const [activeId, setActiveId] = React.useState<string>("overview")
  const [hoveredId, setHoveredId] = React.useState<string | null>(null)
  const [scrolled, setScrolled] = React.useState(false)
  const [mobileOpen, setMobileOpen] = React.useState(false)

  React.useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  React.useEffect(() => {
    const sections = NAV_ITEMS.map((item) =>
      document.getElementById(item.id)
    ).filter(Boolean) as HTMLElement[]

    if (sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id)
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const scrollToSection = (id: string) => {
    setActiveId(id)
    setMobileOpen(false)
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" })
    }
  }

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="sticky top-4 z-40 mx-auto w-full max-w-4xl px-4 sm:px-6"
    >
      <div
        className={cn(
          "flex items-center justify-between gap-2 rounded-full border px-3 py-2 transition-all duration-300",
          scrolled
            ? "border-border/80 bg-background/80 shadow-lg shadow-black/[0.04] backdrop-blur-xl dark:shadow-black/30"
            : "border-border/60 bg-background/70 backdrop-blur-md"
        )}
      >
        {/* Minimal Brand */}
        <Link
          href="#overview"
          onClick={(e) => {
            e.preventDefault()
            scrollToSection("overview")
          }}
          className="group flex items-center gap-2.5 rounded-full pl-1 pr-2.5 py-1 transition-colors hover:bg-muted/60"
        >
          <motion.span
            whileHover={{ rotate: -6, scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex size-7 items-center justify-center rounded-full bg-[#6495ED] text-[11px] font-semibold tracking-tight text-white shadow-xs shadow-[#6495ED]/40"
          >
            EC
          </motion.span>
          <span className="text-sm font-medium tracking-tight">
            {handle}
          </span>
        </Link>

        {/* Animated Pill Navigation (Desktop) */}
        <nav
          aria-label="Primary"
          onMouseLeave={() => setHoveredId(null)}
          className="hidden items-center gap-0.5 rounded-full bg-muted/50 p-1 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id
            const isHovered = hoveredId === item.id

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                onMouseEnter={() => setHoveredId(item.id)}
                className={cn(
                  "relative cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors duration-200",
                  isActive
                    ? "text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <AnimatePresence>
                  {isHovered && !isActive && (
                    <motion.span
                      layoutId="nav-hover-pill"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 34,
                      }}
                      className="absolute inset-0 rounded-full bg-background/80 shadow-xs dark:bg-muted"
                    />
                  )}
                </AnimatePresence>

                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{
                      type: "spring",
                      stiffness: 380,
                      damping: 30,
                    }}
                    className="absolute inset-0 rounded-full bg-[#6495ED] shadow-sm shadow-[#6495ED]/35"
                  />
                )}

                <span className="relative z-10">{item.label}</span>
              </button>
            )
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-1.5">
          <ThemeToggle />

          {/* Mobile Menu Sheet */}
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Open navigation menu"
                  className="size-9 rounded-full border border-border/60 md:hidden"
                />
              }
            >
              <Menu className="size-4" />
            </SheetTrigger>
            <SheetContent side="right" className="rounded-l-3xl border-l p-6">
              <SheetHeader className="p-0 pb-4 text-left">
                <SheetTitle className="flex items-center gap-2.5 text-base">
                  <span className="flex size-7 items-center justify-center rounded-full bg-[#6495ED] text-[11px] font-semibold text-white">
                    EC
                  </span>
                  {handle}
                </SheetTitle>
              </SheetHeader>
              <div className="flex flex-col gap-2 pt-2">
                {NAV_ITEMS.map((item, idx) => {
                  const isActive = activeId === item.id
                  return (
                    <motion.button
                      key={item.id}
                      type="button"
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.04 }}
                      onClick={() => scrollToSection(item.id)}
                      className={cn(
                        "flex items-center justify-between rounded-2xl px-4 py-3 text-left text-sm font-medium transition-colors",
                        isActive
                          ? "bg-primary text-primary-foreground"
                          : "bg-muted/40 text-foreground hover:bg-muted"
                      )}
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="size-4 opacity-70" />
                    </motion.button>
                  )
                })}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </motion.header>
  )
}

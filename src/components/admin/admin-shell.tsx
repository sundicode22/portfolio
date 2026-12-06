"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import {
  ArrowLeft,
  Briefcase,
  Cloud,
  CloudOff,
  FolderGit2,
  LogOut,
  Menu,
  User,
  Wrench,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { LoginForm } from "@/components/admin/login-form"
import { ThemeToggle } from "@/components/theme-toggle"
import { cn } from "@/lib/utils"

const ADMIN_NAV = [
  { href: "/admin", label: "Projects", icon: FolderGit2, exact: true },
  {
    href: "/admin/experience",
    label: "Experience",
    icon: Briefcase,
    exact: false,
  },
  { href: "/admin/profile", label: "Profile", icon: User, exact: false },
  {
    href: "/admin/skills",
    label: "Skills & Edu",
    icon: Wrench,
    exact: false,
  },
]

interface AdminShellProps {
  authenticated: boolean
  cloudinaryConfigured: boolean
  usingDefaultPassword: boolean
  children: React.ReactNode
}

export function AdminShell({
  authenticated,
  cloudinaryConfigured,
  usingDefaultPassword,
  children,
}: AdminShellProps) {
  const pathname = usePathname()
  const router = useRouter()
  const [hoveredHref, setHoveredHref] = React.useState<string | null>(null)
  const [mobileOpen, setMobileOpen] = React.useState(false)

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" })
    router.refresh()
  }

  const isRouteActive = (href: string, exact: boolean) =>
    exact ? pathname === href : pathname.startsWith(href)

  return (
    <div className="relative min-h-screen bg-background">
      <div
        aria-hidden="true"
        className="bg-grid-subtle pointer-events-none fixed inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]"
      />

      {/* Minimal Admin Header inside Container */}
      <header className="sticky top-4 z-40 mx-auto w-full max-w-4xl px-4 sm:px-6">
        <div className="flex items-center justify-between gap-2 rounded-full border border-border/75 bg-background/80 px-3 py-2 shadow-sm backdrop-blur-xl">
          <Link
            href="/"
            className="inline-flex h-8 items-center gap-1.5 rounded-full border border-border/60 bg-muted/50 px-3 text-xs font-medium transition-colors hover:bg-muted"
          >
            <ArrowLeft className="size-3.5" />
            <span className="hidden sm:inline">Portfolio</span>
          </Link>

          {authenticated ? (
            <nav
              aria-label="Admin sections"
              onMouseLeave={() => setHoveredHref(null)}
              className="hidden items-center gap-0.5 rounded-full bg-muted/50 p-1 md:flex"
            >
              {ADMIN_NAV.map((item) => {
                const active = isRouteActive(item.href, item.exact)
                const hovered = hoveredHref === item.href
                const Icon = item.icon

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onMouseEnter={() => setHoveredHref(item.href)}
                    className={cn(
                      "relative inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors",
                      active
                        ? "text-white"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    <AnimatePresence>
                      {hovered && !active && (
                        <motion.span
                          layoutId="admin-nav-hover"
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

                    {active && (
                      <motion.span
                        layoutId="admin-nav-active"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 30,
                        }}
                        className="absolute inset-0 rounded-full bg-[#6495ED] shadow-xs shadow-[#6495ED]/35"
                      />
                    )}

                    <Icon className="relative z-10 size-3.5" />
                    <span className="relative z-10">{item.label}</span>
                  </Link>
                )
              })}
            </nav>
          ) : (
            <span className="text-xs font-medium text-muted-foreground">
              Admin Studio
            </span>
          )}

          <div className="flex items-center gap-1.5">
            <Badge
              variant="outline"
              className="hidden h-7 gap-1.5 rounded-full px-2.5 text-[11px] lg:inline-flex"
            >
              {cloudinaryConfigured ? (
                <>
                  <Cloud className="size-3 text-[#6495ED]" />
                  Cloudinary
                </>
              ) : (
                <>
                  <CloudOff className="size-3 text-amber-500" />
                  Local fallback
                </>
              )}
            </Badge>

            <ThemeToggle />

            {authenticated && (
              <>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleLogout}
                  className="hidden h-8 rounded-full px-3 text-xs sm:inline-flex"
                >
                  <LogOut className="mr-1.5 size-3.5" />
                  Sign out
                </Button>

                <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
                  <SheetTrigger
                    render={
                      <Button
                        variant="ghost"
                        size="icon"
                        aria-label="Open admin navigation"
                        className="size-9 rounded-full border border-border/60 md:hidden"
                      />
                    }
                  >
                    <Menu className="size-4" />
                  </SheetTrigger>
                  <SheetContent
                    side="right"
                    className="rounded-l-3xl border-l p-6"
                  >
                    <SheetHeader className="p-0 pb-4 text-left">
                      <SheetTitle className="text-base">
                        Admin Studio
                      </SheetTitle>
                    </SheetHeader>
                    <div className="flex flex-col gap-2 pt-2">
                      {ADMIN_NAV.map((item) => {
                        const active = isRouteActive(item.href, item.exact)
                        const Icon = item.icon
                        return (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setMobileOpen(false)}
                            className={cn(
                              "flex items-center gap-2.5 rounded-2xl px-4 py-3 text-sm font-medium transition-colors",
                              active
                                ? "bg-[#6495ED] text-white"
                                : "bg-muted/40 text-foreground hover:bg-muted"
                            )}
                          >
                            <Icon className="size-4" />
                            {item.label}
                          </Link>
                        )
                      })}
                      <button
                        type="button"
                        onClick={() => {
                          setMobileOpen(false)
                          void handleLogout()
                        }}
                        className="mt-4 flex items-center gap-2.5 rounded-2xl border border-border/70 px-4 py-3 text-left text-sm font-medium text-destructive hover:bg-muted"
                      >
                        <LogOut className="size-4" />
                        Sign out
                      </button>
                    </div>
                  </SheetContent>
                </Sheet>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Main Container Body */}
      <main className="relative mx-auto w-full max-w-4xl px-4 pt-8 pb-20 sm:px-6">
        {authenticated ? (
          <div className="space-y-6">
            {!cloudinaryConfigured && (
              <div className="rounded-2xl border border-[#6495ED]/25 bg-[#6495ED]/5 px-4 py-3 text-xs leading-relaxed text-muted-foreground">
                <span className="font-medium text-foreground">
                  Cloudinary local fallback active:
                </span>{" "}
                Set <code className="font-mono">CLOUDINARY_CLOUD_NAME</code>,{" "}
                <code className="font-mono">CLOUDINARY_API_KEY</code>, and{" "}
                <code className="font-mono">CLOUDINARY_API_SECRET</code> in{" "}
                <code className="font-mono">.env.local</code> for cloud uploads.
              </div>
            )}
            {children}
          </div>
        ) : (
          <LoginForm
            usingDefaultPassword={usingDefaultPassword}
            onSuccess={async () => {
              router.refresh()
            }}
          />
        )}
      </main>
    </div>
  )
}
